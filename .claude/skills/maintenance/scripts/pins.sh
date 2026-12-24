#!/usr/bin/env bash
# Lists every place a runtime or tool version is written in this repository, and flags the places
# that should agree and do not. Dependabot only sees some of them (see toolchain.md).
#
#   pins.sh           every place, grouped, with a WARN line per disagreement
#   pins.sh latest    what upstream has now, next to what is used here (public endpoints only:
#                     endoflife.date, registry.npmjs.org, git ls-remote; no credentials)
#
# Run it inside the Dev Container (it reads node_modules and the installed tools). Needs jq.
set -uo pipefail

# The checkout that contains this script (git is not needed, so it also works in a worktree).
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd) || exit 2
cd "$ROOT" || exit 2

usage() {
  sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'
  exit 2
}

DC=.devcontainer/devcontainer.json
DC_LOCK=.devcontainer/devcontainer-lock.json
WF=.github/workflows
warnings=0

group() { printf '\n== %s\n' "$1"; }
row() { [ -n "$2" ] && printf '  %-58s %s\n' "$1" "$2"; }
warn() {
  printf '  WARN %s\n' "$1"
  warnings=$((warnings + 1))
}

major() { grep -oE '[0-9]+' <<<"$1" | head -n 1; }
pkg() { jq -r "$1 // empty" package.json; }
# The version of an installed package (empty when node_modules is missing).
installed() { jq -r '.version // empty' "node_modules/$1/package.json" 2>/dev/null; }

# agree <what> <value...>: warns when the non-empty values are not all the same.
agree() {
  local what=$1 distinct
  shift
  distinct=$(printf '%s\n' "$@" | grep . | sort -u | paste -sd ' ')
  case "$distinct" in *' '*) warn "$what disagree: $distinct" ;; esac
}

# vle <a> <b>: a <= b as versions.
vle() { [ "$1" = "$2" ] || [ "$(printf '%s\n%s\n' "$1" "$2" | sort -V | head -n 1)" = "$1" ]; }

# in_range <version> <range>: comparator ranges (">=4.8.4 <6.1.0") and caret ranges joined by ||
# ("^0.27.0 || ^0.28.0"). Returns 0 inside, 1 outside, 2 when the range is of another form.
in_range() {
  local v=$1 range=$2 alt c lo ok
  if [[ $range == *'^'* ]]; then
    while IFS= read -r alt; do
      alt=${alt//[[:space:]]/}
      [[ $alt =~ ^\^([0-9]+)\.([0-9]+)\.([0-9]+)$ ]] || return 2
      lo="${BASH_REMATCH[1]}.${BASH_REMATCH[2]}.${BASH_REMATCH[3]}"
      vle "$lo" "$v" || continue
      if [ "${BASH_REMATCH[1]}" != 0 ]; then
        [ "$(major "$v")" = "${BASH_REMATCH[1]}" ] && return 0
      elif [ "${BASH_REMATCH[2]}" != 0 ]; then
        [[ $v == "0.${BASH_REMATCH[2]}."* ]] && return 0
      else
        [ "$v" = "$lo" ] && return 0
      fi
    done <<<"${range//||/$'\n'}"
    return 1
  fi
  ok=0
  for c in $range; do
    case "$c" in
      '>='*) vle "${c#>=}" "$v" || ok=1 ;;
      '<='*) vle "$v" "${c#<=}" || ok=1 ;;
      '>'*) { vle "${c#>}" "$v" && [ "${c#>}" != "$v" ]; } || ok=1 ;;
      '<'*) { vle "$v" "${c#<}" && [ "${c#<}" != "$v" ]; } || ok=1 ;;
      *) return 2 ;;
    esac
  done
  return "$ok"
}

# check_range <what> <version> <range>
check_range() {
  [ -n "$2" ] && [ -n "$3" ] || return 0
  in_range "$2" "$3"
  case $? in
    1) warn "$1 $2 is outside $3" ;;
    2) row "(range not evaluated)" "$3" ;;
  esac
}

# Values of one workflow key as "value xN, value xN".
workflow_values() {
  grep -rhoE "^ +$1: *[^#]+" "$WF" 2>/dev/null | sed -E "s/^ +$1: *//; s/ +\$//" | tr -d "\"'" |
    sort | uniq -c | awk '{ n = $1; $1 = ""; sub(/^ /, ""); printf "%s%s x%s", (NR > 1 ? ", " : ""), $0, n }'
}

# The "version" option of a feature in devcontainer.json (the file has comments, so jq cannot read it).
feature_option() {
  awk -v feat="$1" '
    index($0, feat) { hit = 1; if ($0 ~ /\{ *\}/) exit; next }
    hit && /"version"/ { gsub(/[",]/, "", $2); print $2; exit }
    hit && /\}/ { exit }' "$DC"
}

# The entries under one top-level key of pnpm-workspace.yaml (comments dropped), on one line.
workspace_entries() {
  awk -v key="$1:" '
    $0 ~ "^" key { on = 1; next }
    /^[^ #]/ { on = 0 }
    on && /^ +[^# ]/ { sub(/^ +(- +)?/, ""); sub(/ +#.*$/, ""); print }' pnpm-workspace.yaml 2>/dev/null |
    paste -sd ',' | sed 's/,/, /g'
}

# Every `uses:` as "owner/repo[/path] <ref> <version comment or ->".
action_uses() {
  grep -rhoE 'uses: *[^ ]+( +# *[^ ]+)?' "$WF" 2>/dev/null |
    sed -E 's/uses: *//; s/ +# */ /' | awk '{ split($1, a, "@"); print a[1], a[2], ($2 == "" ? "-" : $2) }'
}

image_env() { grep -rhoE "$1: *[^ ]+" "$WF" 2>/dev/null | sed -E "s/^$1: *//" | sort -u | paste -sd ' '; }

# ── list ─────────────────────────────────────────────────────────────────────
list_node() {
  local feature types doc here v majors=()
  group "node  (feature: Dependabot devcontainers · @types/node: Dependabot npm · the rest: nobody)"
  feature=$(feature_option 'features/node:')
  row "$DC feature node \"version\"" "$feature"
  row "$WF node-version" "$(workflow_values node-version)"
  types=$(pkg '.devDependencies["@types/node"]')
  row "package.json @types/node" "$types"
  row "package.json engines.node" "$(pkg '.engines.node')"
  doc=$(grep -oE 'Node [0-9]+' AGENTS.md | sort -u | paste -sd ' ')
  row "AGENTS.md" "$doc"
  here=$(node -v 2>/dev/null)
  row "here (node -v, and the npm bundled with it)" "$here, npm $(npm -v 2>/dev/null)"
  while IFS= read -r v; do
    if [[ $v =~ ^[0-9]+(\.[0-9]+)*$ ]]; then
      majors+=("${v%%.*}")
    else
      warn "node-version \"$v\" floats (lts/*, latest, a range)"
    fi
  done < <(grep -rhoE '^ +node-version: *[^#]+' "$WF" 2>/dev/null | sed -E 's/^.*: *//' | tr -d "\"' " | sort -u)
  # shellcheck disable=SC2046  # one argument per version named in AGENTS.md
  agree "Node majors" "$(major "$feature")" "$(major "$types")" "$(major "$here")" \
    ${majors[@]+"${majors[@]}"} $(grep -oE 'Node [0-9]+' AGENTS.md | grep -oE '[0-9]+' | sort -u)
}

# The pnpm that runs for this package.json. Asked from a copy in an empty directory: inside the
# checkout any pnpm command, `pnpm -v` included, switches to packageManager and rewrites the first
# document of pnpm-lock.yaml when the two differ, which would hide the disagreement and dirty the tree.
pnpm_here() {
  local dir version
  dir=$(mktemp -d) || return 0
  cp package.json "$dir/" && version=$(cd "$dir" && pnpm -v 2>/dev/null)
  rm -rf "$dir"
  printf '%s' "${version:-}"
}

list_pnpm() {
  local field lock here
  group "pnpm  (nobody bumps it)"
  field=$(pkg .packageManager)
  row "package.json packageManager" "$field"
  lock=$(awk '/packageManagerDependencies:/ { hit = 1 } hit && $1 == "version:" { print $2; exit }' pnpm-lock.yaml)
  row "pnpm-lock.yaml packageManagerDependencies" "$lock"
  here=$(pnpm_here)
  row "here (pnpm -v for this packageManager)" "$here"
  agree "pnpm versions" "${field#pnpm@}" "$lock" "$here"
}

list_typescript() {
  local ts tse peer hold
  group "typescript  (Dependabot npm; majors ignored on purpose)"
  ts=$(installed typescript)
  row "package.json typescript" "$(pkg .devDependencies.typescript)${ts:+  (installed $ts)}"
  tse=$(installed typescript-eslint)
  peer=$(jq -r '.peerDependencies.typescript // empty' node_modules/typescript-eslint/package.json 2>/dev/null)
  row "typescript-eslint ${tse:-(not installed)} peer typescript" "$peer"
  hold=$(grep -A1 'dependency-name: "typescript"' .github/dependabot.yml 2>/dev/null |
    grep -oE 'version-update:[a-z-]+' | paste -sd ' ')
  row ".github/dependabot.yml ignore typescript" "${hold:-(none)}"
  check_range "typescript" "$ts" "$peer"
}

list_react() {
  local react dom types deps
  group "react  (the peer range: nobody, on purpose · the rest: Dependabot npm)"
  react=$(installed react)
  dom=$(installed react-dom)
  types=$(pkg '.devDependencies["@types/react"]')
  row "package.json peerDependencies" "$(jq -c '.peerDependencies // {}' package.json)"
  row "package.json dependencies" "$(jq -c '.dependencies // {}' package.json)"
  row "package.json react (dev)" "$(pkg .devDependencies.react)${react:+  (installed $react)}"
  row "package.json react-dom" "$(pkg '.devDependencies["react-dom"]')${dom:+  (installed $dom)}"
  row "package.json @types/react, @types/react-dom" "$types, $(pkg '.devDependencies["@types/react-dom"]')"
  agree "React majors (react, react-dom, @types/react)" "$(major "$react")" "$(major "$dom")" "$(major "$types")"
  deps=$(jq -r '(.dependencies // {}) | keys | join(" ")' package.json)
  [ -z "$deps" ] || warn "dependencies is not empty: $deps (only React may be a runtime dependency, as a peer)"
  [ "$(jq -r '(.peerDependencies // {}) | keys | join(" ")' package.json)" = react ] ||
    warn "peerDependencies is not exactly { react }"
}

list_build() {
  local vite esbuild peer
  group "what builds dist/  (Dependabot npm)"
  vite=$(installed vite)
  esbuild=$(installed esbuild)
  peer=$(jq -r '.peerDependencies.esbuild // empty' node_modules/vite/package.json 2>/dev/null)
  row "package.json vite" "$(pkg .devDependencies.vite)${vite:+  (installed $vite)}"
  row "package.json esbuild (check:size)" "$(pkg .devDependencies.esbuild)${esbuild:+  (installed $esbuild)}"
  row "vite ${vite:-(not installed)} peer esbuild" "$peer"
  row "package.json prettier (formats the generated registry)" \
    "$(pkg .devDependencies.prettier)  (installed $(installed prettier))"
  check_range "esbuild" "$esbuild" "$peer"
}

list_playwright() {
  local pw core need cache have
  group "playwright  (the package: Dependabot npm · the browser: nobody)"
  pw=$(installed playwright)
  row "package.json playwright" "$(pkg .devDependencies.playwright)${pw:+  (installed $pw)}"
  row ".devcontainer/post-create.sh" "$(grep -oE 'playwright install.*' .devcontainer/post-create.sh | head -n 1)"
  core=$(dirname "$(realpath node_modules/playwright 2>/dev/null)")/playwright-core/browsers.json
  need=$(jq -r '.browsers[] | select(.name == "chromium-headless-shell") | .revision' "$core" 2>/dev/null)
  row "playwright $pw needs chromium-headless-shell" "${need:+revision $need}"
  cache=${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}
  if [ -d "$cache" ]; then
    have=$(find "$cache" -maxdepth 1 -name 'chromium_headless_shell-*' -printf '%f\n' | sort | paste -sd ' ')
    row "here ($cache)" "${have:-(no chromium headless shell)}"
    [ -z "$need" ] || [ -d "$cache/chromium_headless_shell-$need" ] ||
      warn "the browser for playwright $pw is not installed: pnpm exec playwright install --with-deps --only-shell chromium"
  else
    row "here ($cache)" "(no browser cache: not the Dev Container?)"
  fi
}

list_devcontainer() {
  local ref version
  group "dev container  (features: Dependabot devcontainers · the base image: nobody)"
  row ".devcontainer/Dockerfile FROM" "$(grep -oE '^FROM [^ ]+' .devcontainer/Dockerfile | sed 's/^FROM //' | paste -sd ' ')"
  while IFS= read -r ref; do
    version=$(jq -r --arg f "$ref" '.features[$f].version // empty' "$DC_LOCK" 2>/dev/null)
    row "$ref" "lock ${version:-(missing)}"
    [ -n "$version" ] || warn "$ref is not in $DC_LOCK (devcontainer upgrade --workspace-folder . on the host)"
  done < <(grep -oE '"ghcr\.io/[^"]+"' "$DC" | tr -d '"')
  while IFS= read -r ref; do
    grep -qF "\"$ref\"" "$DC" || warn "$DC_LOCK has $ref, which $DC no longer uses"
  done < <(jq -r '.features | keys[]' "$DC_LOCK" 2>/dev/null)
}

list_speckit() {
  local doc init integ manifests
  group "spec kit  (nobody bumps it; upgrade = its own pull request)"
  doc=$(grep -oE 'spec-kit\.git@v?[0-9][0-9.]*' AGENTS.md | sed 's/.*@v\{0,1\}//' | sort -u | paste -sd ' ')
  row "AGENTS.md (the specify init command)" "$doc"
  init=$(jq -r '.speckit_version // empty' .specify/init-options.json 2>/dev/null)
  row ".specify/init-options.json speckit_version" "$init"
  integ=$(jq -r '.version // empty' .specify/integration.json 2>/dev/null)
  row ".specify/integration.json version" "$integ"
  manifests=$(jq -r '.version // empty' .specify/integrations/*.manifest.json 2>/dev/null | sort -u | paste -sd ' ')
  row ".specify/integrations/*.manifest.json version" "$manifests"
  agree "Spec Kit versions" "$doc" "$init" "$integ" "$manifests"
}

list_policy() {
  local minutes cooldown ecosystems zizmor exclude
  group "install policy  (nobody; the three delays must agree)"
  minutes=$(sed -n 's/^minimumReleaseAge: *\([0-9]*\).*/\1/p' pnpm-workspace.yaml)
  row "pnpm-workspace.yaml minimumReleaseAge" "${minutes:+$minutes minutes}"
  cooldown=$(grep -oE 'default-days: *[0-9]+' .github/dependabot.yml | grep -oE '[0-9]+' | sort | uniq -c |
    awk '{ printf "%s%s x%s", (NR > 1 ? ", " : ""), $2, $1 }')
  ecosystems=$(grep -c 'package-ecosystem:' .github/dependabot.yml)
  row ".github/dependabot.yml cooldown default-days" "$cooldown  ($ecosystems ecosystems)"
  zizmor=$(awk '/dependabot-cooldown:/ { hit = 1 } hit && $1 == "days:" { print $2; exit }' zizmor.yml 2>/dev/null)
  row "zizmor.yml dependabot-cooldown days" "$zizmor"
  exclude=$(workspace_entries minimumReleaseAgeExclude)
  row "pnpm-workspace.yaml minimumReleaseAgeExclude" "${exclude:-(none)}"
  row "pnpm-workspace.yaml allowBuilds" "$(workspace_entries allowBuilds)"
  row "pnpm-workspace.yaml overrides" "$(workspace_entries overrides)"
  if [ -z "$minutes" ]; then
    warn "pnpm-workspace.yaml has no minimumReleaseAge"
  else
    [ $((minutes % 1440)) -eq 0 ] || warn "minimumReleaseAge $minutes minutes is not a whole number of days"
    # shellcheck disable=SC2046  # one argument per cooldown value
    agree "release delays in days" "$((minutes / 1440))" "$zizmor" \
      $(grep -oE 'default-days: *[0-9]+' .github/dependabot.yml | grep -oE '[0-9]+' | sort -u)
  fi
  [ "$(grep -c 'default-days:' .github/dependabot.yml)" = "$ecosystems" ] ||
    warn "a Dependabot ecosystem has no cooldown"
  [ -z "$exclude" ] || warn "minimumReleaseAgeExclude is not empty: each entry needs a reason and an end"
}

list_images() {
  group "images run by Repo / CI  (nobody bumps them)"
  row "ZIZMOR_IMAGE (gates.sh reads the version)" "$(image_env ZIZMOR_IMAGE)"
  row "GITLEAKS_IMAGE (CI only)" "$(image_env GITLEAKS_IMAGE)"
}

list_floating() {
  group "floating  (no pin: these change without a pull request)"
  row "$WF runs-on" "$(workflow_values runs-on)"
  row "uv (the feature installs the latest)" "$(uv --version 2>/dev/null | awk '{ print $2 }')"
  row "actionlint, shellcheck (the features install the latest)" \
    "$(actionlint --version 2>/dev/null | head -n 1), $(shellcheck --version 2>/dev/null | sed -n 's/^version: //p')"
  row "gh-pr-artifact (post-create.sh installs the latest)" \
    "$(gh extension list 2>/dev/null | awk '/gh-pr-artifact/ { print $NF }')"
  row "yamllint, zizmor's Python (uvx, no pin)" \
    "$(grep -c 'uvx yamllint' .claude/skills/open-pull-request/scripts/gates.sh) call in gates.sh"
}

list_actions() {
  local name ref version count sha
  group "actions  (Dependabot github-actions: the SHA and the comment together)"
  while read -r count name ref version; do
    sha=$ref
    [[ $ref =~ ^[0-9a-f]{40}$ ]] && sha=${ref:0:8}
    printf '  %-34s %-10s %-9s x%s\n' "$name" "$sha" "$version" "$count"
    case "$name" in ./*) continue ;; esac
    [[ $ref =~ ^[0-9a-f]{40}$ ]] || warn "$name@$ref is not pinned to a commit SHA"
    [ "$version" != - ] || warn "$name has no version comment"
  done < <(action_uses | sort | uniq -c)
  while read -r count name; do
    [ "$count" -gt 1 ] && warn "$name is used at $count different commits"
  done < <(action_uses | awk '{ split($1, a, "/"); print a[1] "/" a[2], $2 }' | sort -u | awk '{ print $1 }' | uniq -c)
}

cmd_list() {
  command -v jq >/dev/null || {
    echo "jq is missing: run this inside the Dev Container" >&2
    exit 2
  }
  [ -d node_modules ] || echo "note: node_modules is missing (pnpm install --frozen-lockfile); installed versions are not shown"
  list_node
  list_pnpm
  list_typescript
  list_react
  list_build
  list_playwright
  list_devcontainer
  list_speckit
  list_policy
  list_images
  list_floating
  list_actions
  echo
  if [ "$warnings" -gt 0 ]; then
    echo "$warnings warning(s): bring the places in line, or find out why they differ (toolchain.md)."
    exit 1
  fi
  echo "No warnings: the places that must agree do."
}

# ── latest ───────────────────────────────────────────────────────────────────
fetch() { curl -fsS -m 20 "$1" 2>/dev/null; }

# Tags of a public repository, without credentials: "<commit> <tag>" (annotated tags resolved).
remote_tags() {
  GIT_TERMINAL_PROMPT=0 git -C / -c credential.helper= ls-remote --tags "https://github.com/$1" 2>/dev/null |
    awk '{ tag = $2; sub(/^refs\/tags\//, "", tag); peeled = sub(/\^\{\}$/, "", tag); if (peeled || !(tag in sha)) sha[tag] = $1 }
         END { for (t in sha) print sha[t], t }'
}
# The newest x.y.z tag of that output.
newest() { awk '{ print $2 }' | grep -E '^v?[0-9]+\.[0-9]+\.[0-9]+$' | sort -V | tail -n 1; }

latest_line() { printf '  %-28s %-22s %s\n' "$1" "$2" "$3"; }

# eol_line <endoflife.date product> <cycle> <label>: the newest release of the line used here, when
# its support ends, and the newest line that is already LTS.
eol_line() {
  local out
  out=$(fetch "https://endoflife.date/api/$1.json" | jq -r --arg c "$2" '
    (now | strftime("%Y-%m-%d")) as $today
    | (now + 183 * 86400 | strftime("%Y-%m-%d")) as $soon
    | (map(select(.cycle == $c))[0]) as $cur
    | (map(select(.lts == true or ((.lts | type) == "string" and .lts <= $today)))[0]) as $lts
    | "\($cur.latest // "?")  support ends \($cur.eol // "?")"
      + (if ($cur.eol | type) == "string" and $cur.eol < $soon then "  WARN under 6 months left" else "" end)
      + "  ·  newest LTS line: \($lts.cycle // "?")"
      + (if ($lts.lts | type) == "string" then " (LTS since \($lts.lts))" else "" end)
      + (if $lts.cycle != null and $lts.cycle != $c then "  (a newer LTS line than the one here)" else "" end)' 2>/dev/null)
  latest_line "$3" "$2" "${out:-lookup failed}"
}

npm_latest() { fetch "https://registry.npmjs.org/$1/latest" | jq -r "$2 // empty"; }

cmd_latest() {
  local cur now age repo name ref version sha newest_tag note tags ts tse peer vite
  if ! command -v jq >/dev/null || ! command -v curl >/dev/null; then
    echo "jq and curl are needed: run this inside the Dev Container" >&2
    exit 2
  fi
  tmp=$(mktemp -d) # not local: the EXIT trap runs after this function has returned
  trap 'rm -rf "$tmp"' EXIT
  printf '  %-28s %-22s %s\n' "what" "here" "upstream"

  cur=$(feature_option 'features/node:')
  eol_line nodejs "$cur" "node"
  cur=$(grep -E '^FROM ' .devcontainer/Dockerfile | grep -oE 'ubuntu-?[0-9]+\.[0-9]+' | head -n 1 | grep -oE '[0-9]+\.[0-9]+')
  eol_line ubuntu "$cur" "dev container base (ubuntu)"

  cur=$(pkg .packageManager)
  cur=${cur#pnpm@}
  now=$(date -u +%s)
  fetch https://registry.npmjs.org/pnpm >"$tmp/pnpm.json"
  while read -r name version note; do
    if ! age=$(date -u -d "$note" +%s 2>/dev/null); then
      latest_line "pnpm ($name)" "$cur" "$version  published ? (no publish time: check it before using it)"
      continue
    fi
    age=$(((now - age) / 3600))
    [ "$age" -lt 24 ] && note="$note: too new (under a day)"
    latest_line "pnpm ($name)" "$cur" "$version  published ${note/T*Z/} ($age h ago)"
  done < <(jq -r --arg m "latest-${cur%%.*}" '
    . as $p | ."dist-tags" | to_entries[] | select(.key == "latest" or .key == $m)
    | "\(.key) \(.value) \($p.time[.value])"' "$tmp/pnpm.json" 2>/dev/null)
  [ -s "$tmp/pnpm.json" ] || latest_line pnpm "$cur" "lookup failed"

  ts=$(npm_latest typescript .version)
  tse=$(npm_latest typescript-eslint .version)
  peer=$(npm_latest typescript-eslint .peerDependencies.typescript)
  latest_line typescript "$(installed typescript)" "${ts:-lookup failed}"
  note="hold stays: typescript-eslint $tse does not accept typescript $ts"
  if [ -n "$ts" ] && [ -n "$peer" ] && in_range "$ts" "$peer"; then
    note="the hold can be lifted: typescript-eslint $tse accepts typescript $ts"
  fi
  latest_line typescript-eslint "$(installed typescript-eslint)" "${tse:-lookup failed}  peer typescript $peer"
  [ -z "$ts" ] || [ -z "$peer" ] || printf '  %-28s %s\n' "" "$note"
  vite=$(npm_latest vite .version)
  latest_line vite "$(installed vite)" "${vite:-lookup failed}  peer esbuild $(npm_latest vite .peerDependencies.esbuild)"
  note=$(npm_latest esbuild .version)
  latest_line esbuild "$(installed esbuild)" "${note:-lookup failed}"
  note=$(npm_latest react .version)
  latest_line react "$(installed react)" "${note:-lookup failed}  (peer range here: $(pkg .peerDependencies.react))"
  note=$(npm_latest playwright .version)
  latest_line playwright "$(installed playwright)" "${note:-lookup failed}"

  for name in "spec kit:github/spec-kit:$(jq -r '.speckit_version // empty' .specify/init-options.json 2>/dev/null)" \
    "zizmor:zizmorcore/zizmor:$(image_env ZIZMOR_IMAGE | sed 's/.*://')" \
    "gitleaks:gitleaks/gitleaks:$(image_env GITLEAKS_IMAGE | sed 's/.*://')" \
    "gh-pr-artifact:github/gh-pr-artifact:$(gh extension list 2>/dev/null | awk '/gh-pr-artifact/ { print $NF }')" \
    "uv:astral-sh/uv:$(uv --version 2>/dev/null | awk '{ print $2 }')"; do
    IFS=: read -r note repo cur <<<"$name"
    newest_tag=$(remote_tags "$repo" | newest)
    latest_line "$note" "${cur:-?}" "${newest_tag:-lookup failed}"
  done

  printf '\n  %-34s %-10s %s\n' "action" "here" "upstream"
  while read -r name ref version; do
    case "$name" in ./*) continue ;; esac
    repo=$(cut -d/ -f1,2 <<<"$name")
    tags="$tmp/${repo//\//_}.tags"
    [ -f "$tags" ] || remote_tags "$repo" >"$tags"
    newest_tag=$(newest <"$tags")
    note=""
    sha=$(awk -v t="$version" '$2 == t { print $1 }' "$tags")
    if [ -z "$newest_tag" ]; then
      note="lookup failed"
    elif [ -z "$sha" ]; then
      note="WARN no upstream tag $version"
    elif [ "$sha" != "$ref" ]; then
      note="WARN the SHA is not the commit of $version"
    elif [ "$(major "$version")" != "$(major "$newest_tag")" ]; then
      note="WARN a major behind"
    elif [ "${version#v}" != "${newest_tag#v}" ]; then
      note="behind"
    fi
    printf '  %-34s %-10s %-10s %s\n' "$name" "$version" "${newest_tag:-?}" "$note"
  done < <(action_uses | sort -u)

  echo
  if command -v devcontainer >/dev/null 2>&1; then
    devcontainer outdated --workspace-folder . 2>/dev/null | sed 's/^/  /'
  else
    echo "  Dev Container features: run \`devcontainer outdated --workspace-folder .\` on the host (no CLI in here)."
  fi
  echo "  npm packages: \`pnpm outdated\`."
}

case "${1:-list}" in
  list) cmd_list ;;
  latest) cmd_latest ;;
  *) usage ;;
esac
