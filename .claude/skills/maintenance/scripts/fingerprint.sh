#!/usr/bin/env bash
# A fingerprint of what ships, so that a maintenance run can say whether an update changed it.
#
#   fingerprint.sh <dir>           from the dist/ that is built now, write into <dir>:
#                                    dist.sha256    sha256, bytes and path of every file in dist/
#                                    size.txt       the table of check:size (one species, minified, gzipped)
#                                    manifest.json  the package.json fields a consumer's tools read
#   fingerprint.sh diff <a> <b>    what differs between two fingerprints. Prints "same" and exits 0
#                                  when nothing does; exits 1 when something does.
#
# Run it inside the Dev Container, right after `gates.sh` (its package section builds dist/).
set -uo pipefail

# The checkout that contains this script (git is not needed).
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd) || exit 2
cd "$ROOT" || exit 2

usage() {
  sed -n '2,11p' "$0" | sed 's/^# \{0,1\}//'
  exit 2
}

cmd_write() {
  local out=$1 file files bytes largest
  [ -f dist/index.js ] || {
    echo "dist/index.js is missing: run gates.sh (or pnpm run build) first" >&2
    exit 2
  }
  mkdir -p "$out"
  while IFS= read -r -d '' file; do
    printf '%s  %s  %s\n' "$(sha256sum <"$file" | cut -d' ' -f1)" "$(stat -c %s "$file")" "$file"
  done < <(find dist -type f -print0 | sort -z) >"$out/dist.sha256"

  node scripts/check-size.mjs >"$out/size.txt" 2>&1 || echo "check:size failed (see $out/size.txt)" >&2

  # Not sorted (-S): the order of the conditions inside `exports` is part of what a resolver reads.
  jq '{ name, version, type, sideEffects, main, module, types, exports, files, bin, engines,
        dependencies, peerDependencies, peerDependenciesMeta, optionalDependencies, publishConfig }
      | with_entries(select(.value != null))' package.json >"$out/manifest.json"

  files=$(wc -l <"$out/dist.sha256")
  bytes=$(awk '{ n += $2 } END { print n + 0 }' "$out/dist.sha256")
  largest=$(awk '$1 ~ /Spinner$/ && $3 == "kB" && !/not subject to the limit/ && $2 + 0 > max { max = $2 + 0; name = $1 }
                 END { if (name) printf "%s %.2f kB", name, max }' "$out/size.txt")
  echo "dist/: $files files, $bytes bytes · largest species: ${largest:-?} · written to $out/"
}

# Lines of size.txt as "component<TAB>size".
sizes() { awk '$1 ~ /Spinner$/ && $3 == "kB" { print $1 "\t" $2 " kB" }' "$1/size.txt"; }

cmd_diff() {
  local a=$1 b=$2 file out
  for file in dist.sha256 size.txt manifest.json; do
    [ -f "$a/$file" ] && [ -f "$b/$file" ] || {
      echo "no fingerprint in $a or $b ($file is missing)" >&2
      exit 2
    }
  done
  out=$(
    awk -v A="$a/dist.sha256" '
      FILENAME == A { sha[$3] = $1; size[$3] = $2; next }
      { seen[$3] = 1 }
      !($3 in sha) { printf "added    %s (%s B)\n", $3, $2; next }
      sha[$3] != $1 { printf "changed  %s (%s B -> %s B)\n", $3, size[$3], $2 }
      END { for (f in sha) if (!(f in seen)) printf "removed  %s (%s B)\n", f, size[f] }' \
      "$a/dist.sha256" "$b/dist.sha256" | sort -k2
    join -t "$(printf '\t')" -a 1 -a 2 -e '(none)' -o 0,1.2,2.2 <(sizes "$a" | sort) <(sizes "$b" | sort) |
      awk -F'\t' '$2 != $3 { printf "size     %s %s -> %s\n", $1, $2, $3 }'
    diff "$a/manifest.json" "$b/manifest.json" | sed -n 's/^\([<>]\)/manifest \1/p'
  )
  if [ -z "$out" ]; then
    echo "same: dist/, the per-species sizes and the shipped package.json fields ($a = $b)"
    return 0
  fi
  printf '%s\n' "$out"
  return 1
}

case "${1:-}" in
  "" | -h | --help) usage ;;
  diff)
    [ $# -eq 3 ] || usage
    cmd_diff "$2" "$3"
    ;;
  *)
    [ $# -eq 1 ] || usage
    cmd_write "$1"
    ;;
esac
