---
name: open-pull-request
description: Use when asked to open or send a reptiles-spinner PR ("PR を作って", "PR を出して", "プルリクにして"), to attach images or videos to a PR, or to refresh a PR's artifacts after new commits. Covers GitHub Flow branch, gates.sh, Conventional Commits, a self-contained body, and GitHub pull request artifacts (スクリーンショット, 検証レポート) published with scripts/artifact.py.
---

# Open pull request (reptiles-spinner)

変更を `main` への PR にするまでの手順。GitHub Flow で、PR は小さく分ける。
**どの PR にも画像か動画を必ず添付する。** 置き場は PR のアーティファクト（GitHub の
[pull request artifacts](https://docs.github.com/ja/pull-requests/reference/pull-request-artifacts)。パブリックプレビュー）で、
要の 1〜3 枚は本文にも貼る。

| § | 段階 | すること |
| --- | --- | --- |
| 1 | ブランチ | `main` から `feature/*` · `fix/*` · `chore/*` · `docs/*` · `ci/*` を切る |
| 2 | 変更とコミット | 直しながら検査を回し、Conventional Commits でコミットする |
| 3 | 検証 | コミットした状態で `gates.sh` を回し直す。画像 · 動画を撮る |
| 4 | PR | push して `gh pr create`。本文はテンプレートの節で、本文だけで判断できるように |
| 5 | アーティファクト | `scripts/artifact.py publish` で上げ、本文に貼る |
| 6 | push のあと | CI を見る。コミットを足したら §3 · §5 をやり直す |

コマンドは Dev Container の中で動かす（`devcontainer exec --workspace-folder . <コマンド>`）。

## 1. ブランチ

- `main` から切る。`main` へ直接コミットしない。名前は小文字の kebab-case。
- 1 本の PR は 1 つのことだけをする（種を 1 つ足す · ワークフローを 1 本足す · 仕様を 1 つ書く）。

## 2. 変更とコミット

- Conventional Commits。スコープでどこを触ったかを示す（`feat(spinner): …` · `docs(spec): …` · `ci: …`）。要約は日本語。
- `git status` で意図しない変更を入れない。証跡のために撮った画像 · 動画はコミットしない（リポジトリの外に置く）。

## 3. 検証

```bash
W=<scratchpad>/pr                      # 作業用（リポジトリの外）
G="$W/gates-$(git rev-parse --short HEAD)-$(date +%H%M%S)"
GATES_LOG_DIR="$G" .claude/skills/open-pull-request/scripts/gates.sh   # 区分: repo package
cat "$G/summary.md"
```

- 結果は**コミットした状態（作業ツリーがクリーン）で回したもの**を使う。FAIL を残したまま上げない。
  `SKIP` は通ったことにならない（CI で補う）。
- 撮るもの:
  - スピナーを足す · 変える PR: カラーと白黒のそれぞれについて、動き（webm）と静止画。
  - 画面を変えない PR（CI · 開発環境 · 仕様）: 確認した結果が分かる画像（検査の表 · 生成物の表示 · 文書の表示）。

## 4. PR を作る

```bash
git push -u origin <branch>
gh pr create --base main --title "<主なコミットと同じ形>" --body-file "$W/body.md"
```

本文は `.github/PULL_REQUEST_TEMPLATE.md` の節で書く。**本文だけで判断できるようにする。** アーティファクトは
Feature preview（Pull Request Artifacts）を有効にした人にしか見えない。

- 本文に必ず書く: 変更の理由 · 確認の結論の 1 行 · 確かめていないこと。
- アーティファクトは PR が無いと上げられない。先に PR を作り、上げてから `gh pr edit <PR> --body-file` で本文を仕上げる。

## 5. アーティファクト

最初に一度だけ `gh extension install github/gh-pr-artifact`（Dev Container では `post-create.sh` が入れる）。

```bash
S=.claude/skills/open-pull-request/scripts/artifact.py
python3 "$S" publish <PR> スクリーンショット "$W/screenshots.md"   # ./ の画像 · 動画を添付して上げる
python3 "$S" publish <PR> 検証レポート "$W/report.md"
python3 "$S" links <PR>                                          # 本文に貼るリンクの行
python3 "$S" retag <PR> [名前...]                                # 中身はそのまま、版を今の head に結び付ける
```

`publish` は Markdown の `./` から始まる画像 · 動画を添付して URL を埋め、最後に
`{"artifact": <URL>, "assets": {"./x.png": "https://github.com/user-attachments/assets/<id>"}}` を出す。
本文に貼る画像はこの URL を使う。

| 名前 | いつ | 中身 |
| --- | --- | --- |
| スクリーンショット | すべての PR | 画像 · 動画（スピナーならカラーと白黒）· 撮っていないもの |
| 検証レポート | コードや CI を変えた PR | `gates.sh` の表 · テストの件数 · CI に任せたもの · 確かめていないこと |

- 動画は `![説明](./x.webm)` を**単独の段落**に書く（プレーヤーになる。`<video>` タグは使えない）。
- 名前に使えるのは文字 · 数字 · 空白 · `.` · `-` · `_`。リンクは絶対 URL で書く。
- 公開リポジトリなので、誰でも見られる前提で書く。秘密 · 個人情報を載せない。
- 添付は 1 回に 50 個まで、画像は 10 MB、動画は 100 MB まで。

## 6. push のあと

- `gh pr checks <PR> --watch` で CI を見る。落ちたら直してコミットし、push する。
- push したら、アーティファクトを今の head に合わせる。検証レポートは §3 を回し直して上げ直す。
  スクリーンショットは中身が変わったら撮り直し、変わらなければ `artifact.py retag <PR> スクリーンショット`。
