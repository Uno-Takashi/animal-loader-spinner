#!/usr/bin/env bash
# Gathers what a dependency update really changes. Reading it and deciding is investigation.md.
#
#   depdiff.sh lock <base> [<head>]     what the resolution changed between two refs: package.json
#                                       (ranges, peerDependencies, packageManager), the packages
#                                       pnpm-lock.yaml resolves and the settings in pnpm-workspace.yaml.
#                                       Without <head>: the working tree. Needs git and jq.
#   depdiff.sh npm <name> <old> <new>   the difference between two published tarballs: who published
#                                       them and when, the manifest, the files. Needs curl, jq and tar.
#
# `npm` only downloads and unpacks; nothing from a tarball is run. The two trees are left in
# .maintenance/depdiff/<name>-<old>..<new>/{old,new} (the `/` of a scoped name is written `__`; git,
# ESLint, Prettier and yamllint ignore .maintenance/). Read on with
# `git diff --no-index <dir>/old/<path> <dir>/new/<path>`.
set -euo pipefail

usage() {
  sed -n '2,14p' "$0" | sed 's/^# \{0,1\}//'
  exit 2
}

# ── lock ─────────────────────────────────────────────────────────────────────
# read_at <ref|WORKTREE> <path>: empty when the file does not exist there.
read_at() {
  if [ "$1" = WORKTREE ]; then
    cat "$2" 2>/dev/null || true
  else
    git show "$1:$2" 2>/dev/null || true
  fi
}

# What package.json asks for, as "kind/name<TAB>range", plus packageManager and engines.
specs() {
  read_at "$1" package.json | jq -r '
    ( [["dep", "dependencies"], ["dev", "devDependencies"], ["peer", "peerDependencies"],
       ["optional", "optionalDependencies"]][] as [$label, $key]
      | (.[$key] // {}) | to_entries[] | "\($label)/\(.key)\t\(.value)" ),
    "packageManager\t\(.packageManager // "(not set)")",
    "engines\t\(.engines // {} | tojson)"' | sort -u
}

# What the lockfile resolves, as "kind<TAB>name<TAB>version". pnpm-lock.yaml holds two YAML documents:
# the one with packageManagerDependencies lists pnpm itself (kind "pnpm"; its per-platform binaries are
# left out), the other one the project's packages (kind "project").
resolved() {
  read_at "$1" pnpm-lock.yaml | awk '
    /^---$/ { kind = "project"; on = 0; next }
    /^ +packageManagerDependencies:/ { kind = "pnpm" }
    /^packages:/ { on = 1; next }
    /^[a-zA-Z]/ { on = 0 }
    on && /^  [^ ].*:$/ {
      key = $0
      sub(/^  /, "", key); sub(/:$/, "", key); gsub(/\047/, "", key)
      i = match(key, /@[^@]*$/)
      name = substr(key, 1, i - 1)
      if (name ~ /^@pnpm\/exe\./) next
      print (kind == "" ? "project" : kind) "\t" name "\t" substr(key, i + 1)
    }' | sort -u
}

# The top-level blocks of the lockfile other than the package lists (lockfileVersion, settings,
# overrides, patchedDependencies, ...).
lock_settings() {
  read_at "$1" pnpm-lock.yaml | awk '
    /^---$/ { on = 0; next }
    /^[a-zA-Z]/ { on = ($1 != "importers:" && $1 != "packages:" && $1 != "snapshots:") }
    on && NF'
}

# pair <old list> <new list>: one line per name whose versions differ. The same name can be installed
# at several versions, so the versions of a name are joined before comparing.
pair() {
  {
    sed 's/^/O\t/' "$1"
    sed 's/^/N\t/' "$2"
  } | awk -F'\t' '
    $1 == "O" { old[$2] = old[$2] (old[$2] ? ", " : "") $3 }
    $1 == "N" { new[$2] = new[$2] (new[$2] ? ", " : "") $3 }
    { names[$2] }
    END {
      for (n in names) {
        if (old[n] == new[n]) continue
        note = ""
        if (old[n] == "") note = "new"
        else if (new[n] == "") note = "removed"
        else if (old[n] !~ /,/ && new[n] !~ /,/) {
          split(old[n], a, "."); split(new[n], b, ".")
          sub(/^[^0-9]*/, "", a[1]); sub(/^[^0-9]*/, "", b[1])
          if (a[1] != b[1]) note = "major"
          else if (a[1] == "0" && a[2] != b[2]) note = "0.x minor (may break)"
        } else note = "several versions"
        change = (old[n] ? old[n] : "(none)") " -> " (new[n] ? new[n] : "(removed)") (note ? "   [" note "]" : "")
        # The per-platform builds of one tool (@esbuild/linux-x64, @rolldown/binding-darwin-arm64, ...)
        # move together: one line for all of those that changed the same way.
        group = n
        if (!sub(/(aix|android|darwin|freebsd|linux|netbsd|openbsd|openharmony|sunos|wasm32|win32)[a-z0-9-]*$/, "*", group))
          group = n
        id = group SUBSEP change
        if (!(id in count)) { label[id] = n; shown[id] = group; text[id] = change }
        count[id]++
      }
      for (id in count) {
        name = (count[id] > 1 ? shown[id] " (" count[id] " platform builds)" : label[id])
        printf "%-44s %s\n", name, text[id]
      }
    }' | sort
}

# section <title> <file>: prints the file, or "(no difference)" when it is empty.
section() {
  echo
  echo "== $1"
  if [ -s "$2" ]; then cat "$2"; else echo "(no difference)"; fi
}

cmd_lock() {
  [ $# -ge 1 ] && [ $# -le 2 ] || usage
  local base=$1 head=${2:-WORKTREE} ref kind
  cd "$(git rev-parse --show-toplevel)"
  for ref in "$base" "$head"; do
    [ "$ref" = WORKTREE ] || git rev-parse --verify --quiet "$ref^{commit}" >/dev/null || {
      echo "unknown ref: $ref" >&2
      exit 2
    }
  done
  tmp=$(mktemp -d) # not local: the EXIT trap runs after this function has returned
  trap 'rm -rf "$tmp"' EXIT

  echo "$base -> $head"

  specs "$base" >"$tmp/spec.old"
  specs "$head" >"$tmp/spec.new"
  pair "$tmp/spec.old" "$tmp/spec.new" >"$tmp/spec.diff"
  section "package.json: what is asked for (dep, dev, peer, optional, packageManager, engines)" "$tmp/spec.diff"

  resolved "$base" >"$tmp/all.old"
  resolved "$head" >"$tmp/all.new"
  for kind in project pnpm; do
    awk -F'\t' -v k="$kind" '$1 == k { print $2 "\t" $3 }' "$tmp/all.old" >"$tmp/$kind.old"
    awk -F'\t' -v k="$kind" '$1 == k { print $2 "\t" $3 }' "$tmp/all.new" >"$tmp/$kind.new"
    pair "$tmp/$kind.old" "$tmp/$kind.new" >"$tmp/$kind.diff"
  done
  section "pnpm-lock.yaml: what is installed" "$tmp/project.diff"
  if [ -s "$tmp/project.diff" ]; then
    printf '%s lines (%s new, %s removed)\n' "$(wc -l <"$tmp/project.diff")" \
      "$(grep -c '\[new\]$' "$tmp/project.diff" || true)" "$(grep -c '\[removed\]$' "$tmp/project.diff" || true)"
  fi
  section "pnpm-lock.yaml: pnpm itself" "$tmp/pnpm.diff"

  diff <(lock_settings "$base") <(lock_settings "$head") >"$tmp/settings.diff" || true
  section "pnpm-lock.yaml: settings and overrides" "$tmp/settings.diff"

  diff <(read_at "$base" pnpm-workspace.yaml | grep -vE '^ *(#|$)') \
    <(read_at "$head" pnpm-workspace.yaml | grep -vE '^ *(#|$)') >"$tmp/workspace.diff" || true
  section "pnpm-workspace.yaml: minimumReleaseAge, minimumReleaseAgeExclude, allowBuilds, overrides" "$tmp/workspace.diff"
}

# ── npm ──────────────────────────────────────────────────────────────────────
# The fields that decide compatibility and where the package comes from.
manifest_view() {
  jq -S '{
    dependencies, peerDependencies, peerDependenciesMeta, optionalDependencies, bundleDependencies,
    engines, os, cpu, type, main, module, types, exports, bin, license, sideEffects,
    installScripts: ((.scripts // {}) | with_entries(select(.key | test("^(pre|post)?install$|^prepare$"))))
  } | with_entries(select(.value != null and .value != {}))' "$1"
}

cmd_npm() {
  [ $# -eq 3 ] || usage
  local name=$1 old=$2 new=$3 root work side v now
  [[ $name =~ ^(@[a-z0-9~._-]+/)?[a-z0-9~._-]+$ ]] || {
    echo "not a package name: $name" >&2
    exit 2
  }
  for v in "$old" "$new"; do
    [[ $v =~ ^[0-9][0-9A-Za-z.+-]*$ ]] || {
      echo "not a version: $v" >&2
      exit 2
    }
  done
  root=$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)
  work="${DEPDIFF_DIR:-$root/.maintenance/depdiff}/${name//\//__}-$old..$new"
  rm -rf "$work"
  mkdir -p "$work"

  # The publish times are only in the full packument.
  curl -fsS -m 60 "https://registry.npmjs.org/$name" -o "$work/packument.json"
  now=$(date -u +%s)

  echo "== published"
  for side in old new; do
    [ "$side" = old ] && v=$old || v=$new
    curl -fsS -m 60 "https://registry.npmjs.org/$name/$v" -o "$work/$side.json"
    jq -r --arg v "$v" --argjson now "$now" --slurpfile p "$work/packument.json" '
      ($p[0].time[$v] // null) as $t
      | (if $t then (($now - ($t | sub("\\.[0-9]+Z$"; "Z") | fromdateiso8601)) / 3600 | floor) else null end) as $age
      | "\($v)  \($t // "?")"
        + (if $age != null and $age < 24 then "  [\($age) h old: under a day, wait]" else "" end)
        + "  by \(._npmUser.name // "?")"
        + (if ._npmUser.trustedPublisher then " (trusted publisher: \(._npmUser.trustedPublisher.id // "yes"))" else "" end)
        + "  provenance: \(if .dist.attestations then "yes" else "no" end)"
        + "  deprecated: \((.deprecated // "no") | tostring | .[0:80])"' "$work/$side.json"
    mkdir "$work/$side"
    curl -fsS -m 300 "$(jq -r '.dist.tarball' "$work/$side.json")" -o "$work/$side.tgz"
    tar -xzf "$work/$side.tgz" -C "$work/$side" --strip-components=1 --no-same-owner --no-same-permissions
  done
  jq -r '"maintainers now: \([.maintainers[]?.name] | join(", "))"' "$work/packument.json"

  echo
  echo "== manifest (dependencies, engines, exports, install scripts, license)"
  if diff -u --label "$old" --label "$new" \
    <(manifest_view "$work/old/package.json") <(manifest_view "$work/new/package.json"); then
    echo "(no difference)"
  fi

  echo
  echo "== files"
  # The ceiling keeps git from looking for a repository above the two trees (--no-index needs none).
  (cd "$work" && GIT_CEILING_DIRECTORIES="$(dirname "$work")" git --no-pager diff --no-index --stat \
    --stat-width=110 old new | tail -n 40) || true

  echo
  echo "unpacked: ${work#"$root"/}/old  ${work#"$root"/}/new"
}

case "${1:-}" in
  lock) shift && cmd_lock "$@" ;;
  npm) shift && cmd_npm "$@" ;;
  *) usage ;;
esac
