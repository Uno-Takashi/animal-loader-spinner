#!/usr/bin/env bash
# CI と同じ検査を手元（Dev Container の中）で回し、結果を表で出す。
#
#   gates.sh [区分...]        区分: repo package（省略時は全部）
#
# ログと summary.md は GATES_LOG_DIR（既定は一時ディレクトリ）に置く。summary.md はそのまま
# PR のアーティファクト「検証レポート」に貼る（artifact.py が「コミット:」「作業ツリー:」の行を読む）。
set -uo pipefail

# どこから呼ばれても、このスクリプトがあるチェックアウトを対象にする。
ROOT="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)" || exit 1
cd "$ROOT" || exit 1

LOG_DIR="${GATES_LOG_DIR:-$(mktemp -d)}"
mkdir -p "$LOG_DIR"

if [ "$#" -eq 0 ]; then
  set -- repo package
fi

rows=()
failed=0
n=0

# run <区分> <名前> <コマンド...>
run() {
  local section="$1" name="$2"
  shift 2
  n=$((n + 1))
  local log
  log="$(printf '%s/%02d-%s.log' "$LOG_DIR" "$n" "${name// /_}")"
  local start=$SECONDS
  if "$@" >"$log" 2>&1; then
    rows+=("| $section | $name | PASS | $((SECONDS - start))s |")
    printf 'PASS  %s\n' "$name"
  else
    rows+=("| $section | $name | FAIL | $((SECONDS - start))s |")
    printf 'FAIL  %s  (%s)\n' "$name" "$log"
    failed=1
  fi
}

# skip <区分> <名前> <理由>
skip() {
  rows+=("| $1 | $2 | SKIP | $3 |")
  printf 'SKIP  %s  (%s)\n' "$2" "$3"
}

# ワークフローの env に書いた版（ZIZMOR_IMAGE: ghcr.io/zizmorcore/zizmor:1.2.3 → 1.2.3）。
pinned() {
  sed -n "s/^ *$1: .*:v\{0,1\}\([0-9][0-9.]*\) *$/\1/p" .github/workflows/repo-ci.yml 2>/dev/null | head -n 1
}

gate_repo() {
  local scripts
  # .specify/ は Spec Kit の CLI が生成したスクリプトで、手で直さないので見ない。
  mapfile -t scripts < <(git ls-files '*.sh' ':!.specify/')
  if [ "${#scripts[@]}" -gt 0 ]; then
    run repo shellcheck shellcheck "${scripts[@]}"
  else
    skip repo shellcheck "シェルスクリプトが無い"
  fi

  run repo yamllint uvx yamllint .

  if compgen -G '.github/workflows/*.yml' >/dev/null; then
    run repo actionlint actionlint
    local zizmor
    zizmor="$(pinned ZIZMOR_IMAGE)"
    if [ -n "$zizmor" ]; then
      run repo zizmor env GH_TOKEN="$(gh auth token 2>/dev/null)" uvx "zizmor==$zizmor" --no-progress .
    else
      skip repo zizmor "repo-ci.yml に ZIZMOR_IMAGE が無い"
    fi
  else
    skip repo actionlint "ワークフローが無い"
    skip repo zizmor "ワークフローが無い"
  fi

  skip repo gitleaks "CI で見る（Repo / CI）"
  skip repo CodeQL "CI で見る（Repo / CI）"
}

gate_package() {
  if [ ! -f package.json ]; then
    skip package すべて "package.json が無い"
    return
  fi
  run package "pnpm install" pnpm install --frozen-lockfile
  local script
  for script in format:check lint typecheck test build check:size check:package build-storybook; do
    if node -e "process.exit(require('./package.json').scripts?.['$script'] ? 0 : 1)"; then
      run package "$script" pnpm run "$script"
    else
      skip package "$script" "スクリプトが無い"
    fi
  done
}

for section in "$@"; do
  case "$section" in
    repo) gate_repo ;;
    package) gate_package ;;
    *)
      echo "知らない区分: $section（repo package）" >&2
      exit 2
      ;;
  esac
done

if [ -n "$(git status --porcelain)" ]; then
  tree="未コミットの変更あり"
else
  tree="クリーン"
fi

{
  echo "## 検査"
  echo
  echo "- コミット: \`$(git rev-parse HEAD)\`"
  echo "- 作業ツリー: $tree"
  echo "- 区分: $*"
  echo
  echo "| 区分 | 検査 | 結果 | 時間 · 理由 |"
  echo "| --- | --- | --- | --- |"
  printf '%s\n' "${rows[@]}"
} >"$LOG_DIR/summary.md"

echo
echo "summary: $LOG_DIR/summary.md"
exit "$failed"
