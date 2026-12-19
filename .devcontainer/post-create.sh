#!/usr/bin/env bash
# Dev Container を作った直後に 1 度だけ走る（devcontainer.json の postCreateCommand）。
set -euo pipefail

# git の認証は gh に任せる（リモートは https。ホストの ~/.config/gh をマウントしている）。
git config --global credential.helper '!gh auth git-credential'

# PR のアーティファクト（pull request artifacts）を扱う gh の拡張。
# 未認証やオフラインでもコンテナの作成は止めない。
extensions="$(gh extension list || true)"
if [[ "$extensions" != *gh-pr-artifact* ]]; then
  gh extension install github/gh-pr-artifact ||
    echo "warn: gh-pr-artifact を入れられなかった。後で gh extension install github/gh-pr-artifact を実行する" >&2
fi

# パッケージを置くまでは依存が無い。
if [ -f package.json ]; then
  pnpm install --frozen-lockfile
  # 画面の確認と録画（Storybook のテスト · PR に添付する画像と動画）に使うヘッドレスの Chromium。
  pnpm exec playwright install --with-deps --only-shell chromium
fi
