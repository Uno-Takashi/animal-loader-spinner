#!/usr/bin/env python3
"""Helper for handling PR artifacts (GitHub's pull request artifacts) with gh pr-artifact.

  artifact.py publish <PR> <name> <file.md> [--commit OID | --no-commit]
      Attaches the images and videos in the Markdown that start with ./ and uploads it as the artifact
      <name> (a new version if the name already exists). Finally prints, as JSON, the artifact's URL and
      the mapping from file to attachment URL.
  artifact.py retag <PR> [<name>...]
      For your own artifacts whose latest version is not tied to the PR's head, ties them to the head
      again with the content unchanged (after a push, for content that did not change). A Verification
      report (whose commit in the body differs from the head) is not retied (rerun the checks and publish).
  artifact.py links <PR>
      Prints the PR's artifacts as Markdown link lines to paste into the body.

gh pr-artifact rewrites only Markdown image syntax, links and reference definitions to attachment URLs; it
leaves <img src> and paths inside HTML blocks alone. So as not to rely on what gets rewritten, the ./ paths
in the body are first turned into anchors that gh does not touch (#ATTACH-<k>) and uploaded. Every
attachment then counts as unreferenced and is appended to the end of the body in attachment order (an image
has the alt ATTACH-<k>; a video is a paragraph with only the URL). The paths in the body are filled in with
those URLs, and the artifact is edited with the same commit (one publish creates two versions; the first is
the one before filling in).
"""

import argparse
import json
import re
import subprocess
import sys
import tempfile
import urllib.parse
from pathlib import Path

IMAGE_EXT = ("png", "jpg", "jpeg", "gif", "webp", "svg")
VIDEO_EXT = ("mp4", "mov", "webm")
EXT = "|".join(IMAGE_EXT + VIDEO_EXT)
ANGLE = re.compile(rf"<(\./[^<>\n]+?\.(?:{EXT}))>", re.IGNORECASE)  # ![a](<./my shot.png>)
QUOTED_SRC = re.compile(rf"\bsrc=[\"'](\./[^\"'\n]+?\.(?:{EXT}))[\"']", re.IGNORECASE)  # <img src="./my shot.png">
PLAIN = re.compile(rf"(?<![<\w./])(\./[^\s()\"'<>\[\]]+?\.(?:{EXT}))(?![\w.\-])", re.IGNORECASE)
LINK_TARGET = re.compile(  # link targets: ](…), reference definitions, href= / src= (spaces allowed inside quotes)
    r"\]\(\s*(<[^>\n]*>|[^)\s]+)"
    r"|^ {0,3}\[[^\]\n]+\]:\s*(<[^>\n]*>|\S+)"
    r"|\b(?:href|src)=(?:\"([^\"\n]*)\"|'([^'\n]*)'|([^\s>]+))",
    re.MULTILINE,
)
REMOTE = re.compile(r"^(?:[a-z][a-z0-9+.-]*:|#)", re.IGNORECASE)  # https:, mailto:, #anchor
VIDEO_TAG = re.compile(r"<video\b", re.IGNORECASE)
REPORT_COMMIT = re.compile(r"Commit: `([0-9a-f]{40})`")
REPORT_DIRTY = "Working tree: uncommitted changes"
ASSET = re.compile(r"https://github\.com/user-attachments/assets/[0-9a-f-]{36}")
FENCE_OPEN = re.compile(r"^[ \t]*(?:>[ \t]?)*[ \t]*(`{3,}|~{3,})")

# git and gh are called in the checkout that contains this script (the Markdown may live in the scratchpad)
ROOT = subprocess.run(
    ["git", "-C", str(Path(__file__).resolve().parent), "rev-parse", "--show-toplevel"],
    capture_output=True,
    text=True,
    check=True,
).stdout.strip()


def run(*args, cwd=ROOT):
    r = subprocess.run(args, capture_output=True, text=True, cwd=cwd)
    if r.returncode != 0:
        sys.exit(f"{' '.join(args[:3])} ...: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def repo_args(repo):
    return ["-R", repo] if repo else []


def blank(s):
    return re.sub(r"[^\n]", " ", s)


def mask_code(text):
    """A copy with code (fences, inline code) and HTML comments replaced by spaces (positions are kept).
    Paths inside them are not attached. Indent-only code blocks are not recognized."""
    out, fence = [], None
    for line in text.split("\n"):
        m = FENCE_OPEN.match(line)
        if fence:
            out.append(blank(line))
            if m and m.group(1)[0] == fence[0] and len(m.group(1)) >= len(fence) and not line[m.end() :].strip():
                fence = None
            continue
        if m:
            fence = m.group(1)
            out.append(blank(line))
            continue
        out.append(line)
    masked = "\n".join(out)  # an unclosed fence runs to the end
    masked = re.sub(r"(`+)(?!`)(.+?)(?<!`)\1(?!`)", lambda m: blank(m.group(0)), masked)
    return re.sub(r"<!--.*?-->", lambda m: blank(m.group(0)), masked, flags=re.DOTALL)


def local_refs(text):
    """Returns the ./ images and videos outside code as (position, as written) (%20 and <> contents kept as is)."""
    masked = mask_code(text)
    hits = {}
    for pattern in (ANGLE, QUOTED_SRC, PLAIN):
        for m in pattern.finditer(masked):
            if not any(s <= m.start(1) < s + len(p) for s, p in hits.items()):
                hits[m.start(1)] = m.group(1)
    return sorted(hits.items())


def file_of(written):
    return urllib.parse.unquote(written)


def is_video(path):
    return path.rsplit(".", 1)[-1].lower() in VIDEO_EXT


def video_paragraph(masked, start, written):
    """Whether the video reference is a paragraph with only ![description](./x.webm) (blank lines before and
    after; inside HTML it is not read as Markdown)."""
    lines = masked.split("\n")
    i = masked.count("\n", 0, start)
    alone = re.fullmatch(rf"!\[[^\]\n]*\]\(<?{re.escape(written)}>?\)[ \t]*", lines[i])
    before = i == 0 or not lines[i - 1].strip()
    after = i == len(lines) - 1 or not lines[i + 1].strip()
    return bool(alone) and before and after


def preflight(text, base, oid):
    """What to stop before uploading. Noticing after uploading leaves a broken version behind.
    Returns the list of files to attach."""
    masked = mask_code(text)
    errors = []
    refs = local_refs(text)
    for m in LINK_TARGET.finditer(masked):
        target = next(g for g in m.groups() if g is not None).strip("<>")
        if REMOTE.match(target) or (target.startswith("./") and re.search(rf"\.(?:{EXT})$", target, re.I)):
            continue
        errors.append(
            f"link target {target} will not resolve (use an absolute URL; only ./ images and videos can be attached)"
        )
    if VIDEO_TAG.search(masked):
        errors.append(
            "the <video> tag cannot be used; write a video as ![description](./x.webm) in a paragraph of its own"
        )
    files = list(dict.fromkeys(file_of(p) for _, p in refs))
    for f in files:
        if not (base / f).is_file():
            errors.append(f"file not found: {f}")
    for start, written in refs:
        if is_video(written) and not video_paragraph(masked, start, written):
            errors.append(
                f"write video {written} as a paragraph with only ![description]({written})"
                " (blank lines before and after; it becomes a player)"
            )
    if len(files) > 50:
        errors.append(f"up to 50 attachments per upload ({len(files)} given); split the artifact")
    for sha in REPORT_COMMIT.findall(text):  # it is inside backticks, so look at the body before masking
        if oid and sha != oid:
            errors.append(
                f"commit {sha[:7]} in the body differs from the commit to tie to, {oid[:7]}"
                " (commit and push, rerun the checks, then paste that summary.md)"
            )
    if REPORT_DIRTY in text:
        errors.append("rerun the checks on a clean working tree (summary.md says there are uncommitted changes)")
    if errors:
        sys.exit("fix before uploading:\n- " + "\n- ".join(dict.fromkeys(errors)))
    return files


def my_artifacts(pr, repo):
    me = json.loads(run("gh", "api", "user"))["login"]
    arts = json.loads(
        run(
            "gh",
            "pr-artifact",
            "list",
            str(pr),
            *repo_args(repo),
            "--commit",
            "all",
            "--json",
            "number,name,creator,url",
        )
    )
    return [a for a in arts if (a.get("creator") or {}).get("login") == me]


def pr_head(pr, repo):
    return json.loads(run("gh", "pr", "view", str(pr), *repo_args(repo), "--json", "headRefOid"))["headRefOid"]


def target_commit(a, exists):
    """The commit to tie the version to (None with --no-commit). Defaults to the PR's head, which must equal
    the local HEAD."""
    if a.no_commit:
        if exists:
            sys.exit("--no-commit works only for a new artifact (an existing version cannot be untied)")
        return None
    if a.commit:
        return a.commit
    head = pr_head(a.pr, a.repo)
    local = run("git", "rev-parse", "HEAD").strip()
    if head != local:
        sys.exit(
            f"the PR's head ({head[:7]}) differs from the local HEAD ({local[:7]});"
            " push before uploading, or pass --commit"
        )
    if run("git", "status", "--porcelain").strip():
        print(
            "warning: the working tree has uncommitted changes (the version is tied to the head commit)",
            file=sys.stderr,
        )
    return head


def write_temp(body, directory=None):
    with tempfile.NamedTemporaryFile("w", suffix=".md", prefix=".artifact-", dir=directory, delete=False) as f:
        f.write(body)
        return Path(f.name)


def read_appended(published, upload, files):
    """Reads the attachment URLs appended to the end, in attachment order. For images, checks that the number
    in the alt matches the order."""
    _, sep, tail = published.partition(upload.rstrip("\n"))
    if not sep:
        sys.exit("uploaded body not found (gh may have changed how it writes it); check with gh pr-artifact view")
    appended = [p.strip() for p in re.split(r"\n\s*\n", tail.strip()) if p.strip()]
    if len(appended) != len(files):
        sys.exit(f"the number of attachments appended to the end does not match ({len(appended)} / {len(files)})")
    urls = {}
    for k, (f, para) in enumerate(zip(files, appended, strict=True)):
        image = re.fullmatch(rf"!\[ATTACH-(\d+)\]\(({ASSET.pattern})\)", para)
        if is_video(f) and ASSET.fullmatch(para):
            urls[f] = para
        elif not is_video(f) and image and int(image.group(1)) == k:
            urls[f] = image.group(2)
        else:
            sys.exit(f"attachment #{k} ({f}) not found at the end: {para[:80]}")
    return urls


def fill(text, refs, urls):
    """Fills the paths in the body with URLs. A video's whole paragraph becomes just the URL (it becomes a player)."""
    body = text
    for start, written in reversed(refs):
        url = urls[file_of(written)]
        if is_video(written):
            line_start = body.rfind("\n", 0, start) + 1
            line_end = body.find("\n", start)
            body = body[:line_start] + url + (body[line_end:] if line_end >= 0 else "")
        else:
            body = body[:start] + url + body[start + len(written) :]
    return body


def publish(a):
    md_path = Path(a.file).resolve()
    base = md_path.parent
    text = md_path.read_text().replace("\r\n", "\n")
    exists = any(x["name"] == a.name for x in my_artifacts(a.pr, a.repo))
    oid = target_commit(a, exists)
    files = preflight(text, base, oid)
    refs = local_refs(text)

    # Upload with the body's ./ paths turned into #ATTACH-<k> (gh does not rewrite anchors, so every
    # attachment lines up at the end)
    index = {f: k for k, f in enumerate(files)}
    upload = text
    for start, written in reversed(refs):
        upload = upload[:start] + f"#ATTACH-{index[file_of(written)]}" + upload[start + len(written) :]
    tmp = write_temp(upload, base)
    try:
        cmd = ["gh", "pr-artifact", "publish", str(a.pr), *repo_args(a.repo), "--name", a.name, "--body-file", tmp.name]
        cmd += ["--commit", oid or ""]  # an empty string ties it to no commit
        for k, f in enumerate(files):
            cmd += ["--attach", f if is_video(f) else f"{f}#ATTACH-{k}"]
        print(run(*cmd, cwd=base).strip(), file=sys.stderr)
    finally:
        tmp.unlink(missing_ok=True)

    mine = [x for x in my_artifacts(a.pr, a.repo) if x["name"] == a.name]
    if len(mine) != 1:
        sys.exit(f'artifact "{a.name}" not found ({len(mine)} matches)')
    art = mine[0]
    view = ["gh", "pr-artifact", "view", str(a.pr), str(art["number"]), *repo_args(a.repo), "--json", "body"]
    if not files:  # with no attachments, the upload is fine as is
        print(json.dumps({"artifact": art["url"], "name": a.name, "assets": {}}, ensure_ascii=False, indent=2))
        return
    urls = read_appended(json.loads(run(*view))["body"], upload, files)
    body = fill(text, refs, urls)
    fixed = write_temp(body)
    try:
        # When --commit is omitted, edit unties the new version (it becomes null), contrary to its help text.
        # The default listing shows the version tied to the head, so an untied one surfaces the version from
        # before filling in
        commit = ["--commit", oid] if oid else []
        edit = ["gh", "pr-artifact", "edit", str(a.pr), str(art["number"]), *repo_args(a.repo)]
        run(*edit, "--body-file", str(fixed), *commit)
    finally:
        fixed.unlink(missing_ok=True)
    final = json.loads(run(*view))["body"]
    if final.rstrip("\n") != body.rstrip("\n"):
        sys.exit("the filled-in body differs from the saved body; check with gh pr-artifact view")
    print(json.dumps({"artifact": art["url"], "name": a.name, "assets": urls}, ensure_ascii=False, indent=2))


def retag(a):
    head = pr_head(a.pr, a.repo)
    arts = my_artifacts(a.pr, a.repo)
    unknown = [n for n in a.names if n not in {x["name"] for x in arts}]
    if unknown:
        sys.exit(f"no such artifact: {', '.join(unknown)}")
    for art in arts:
        if a.names and art["name"] not in a.names:
            continue
        view = ["gh", "pr-artifact", "view", str(a.pr), str(art["number"]), *repo_args(a.repo)]
        cur = json.loads(run(*view, "--json", "commitOid,body"))
        if cur["commitOid"] == head:
            print(f"{art['name']}: already at head")
            continue
        stale = [s for s in REPORT_COMMIT.findall(cur["body"]) if s != head]
        if stale:
            print(f"{art['name']}: commit {stale[0][:7]} in the body differs from head; rerun the checks and publish")
            continue
        run("gh", "pr-artifact", "edit", str(a.pr), str(art["number"]), *repo_args(a.repo), "--commit", head)
        print(f"{art['name']}: {str(cur['commitOid'])[:7]} → {head[:7]}")


def links(a):
    arts = json.loads(
        run("gh", "pr-artifact", "list", str(a.pr), *repo_args(a.repo), "--commit", "all", "--json", "number,name,url")
    )
    for art in sorted(arts, key=lambda x: x["number"]):
        print(f"- [{art['name']}]({art['url']})")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("-R", "--repo", help="OWNER/REPO (defaults to this checkout's repository)")
    sub = p.add_subparsers(dest="cmd", required=True)
    pp = sub.add_parser("publish")
    pp.add_argument("pr", type=int)
    pp.add_argument("name")
    pp.add_argument("file")
    g = pp.add_mutually_exclusive_group()
    g.add_argument(
        "--commit",
        help="commit to tie to (40 characters); defaults to the PR's head (which must equal the local HEAD)",
    )
    g.add_argument("--no-commit", action="store_true", help="tie to no commit (new artifacts only)")
    pr = sub.add_parser("retag")
    pr.add_argument("pr", type=int)
    pr.add_argument("names", nargs="*")
    pl = sub.add_parser("links")
    pl.add_argument("pr", type=int)
    a = p.parse_args()
    if not a.repo:
        a.repo = run("gh", "repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner").strip()
    {"publish": publish, "retag": retag, "links": links}[a.cmd](a)


if __name__ == "__main__":
    main()
