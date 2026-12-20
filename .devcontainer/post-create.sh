#!/usr/bin/env bash
# Runs once, right after the Dev Container is created (postCreateCommand in devcontainer.json).
set -euo pipefail

# git authentication is left to gh (the remote is https; the host's ~/.config/gh is mounted).
git config --global credential.helper '!gh auth git-credential'

# The gh extension that handles PR artifacts (pull request artifacts).
# Container creation does not stop when unauthenticated or offline.
extensions="$(gh extension list || true)"
if [[ "$extensions" != *gh-pr-artifact* ]]; then
  gh extension install github/gh-pr-artifact ||
    echo "warn: could not install gh-pr-artifact. Run gh extension install github/gh-pr-artifact later" >&2
fi

pnpm install --frozen-lockfile

# Headless Chromium for checking the screen and recording (the images and videos attached to PRs;
# scripts/capture.mjs).
pnpm exec playwright install --with-deps --only-shell chromium
