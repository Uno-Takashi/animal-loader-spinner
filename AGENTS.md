# AGENTS.md — reptiles-spinner

爬虫類をモチーフにした React 向けのスピナー（ローディング表示）のライブラリ。日本で人気のある種を選び、
その種に特徴的な生態を動きとして正しく取り込む。表示はカラーと白黒の 2 通り。

## 開発の進め方

仕様駆動開発。GitHub Spec Kit の流れ（憲章 → 仕様 → 計画 → タスク → 実装）で進め、仕様に無いものは
作らない。仕様は `specs/<番号>-<名前>/` に、憲章は `.specify/memory/constitution.md` に置く。

GitHub Flow。`main` から `feature/*` · `fix/*` · `chore/*` · `docs/*` · `ci/*` のブランチを切り、PR でマージする。
`main` へ直接コミットしない。

- コミットは Conventional Commits（`feat(spinner): …` · `ci: …` · `docs(spec): …`）。要約は日本語。
- PR は小さく分ける。1 本の PR は 1 つのことだけをする（種を 1 つ足す · ワークフローを 1 本足す、など）。
- **PR には必ず画像か動画を添付する。** PR のアーティファクト（pull request artifacts）に上げ、本文にも貼る。
  画面を変えない PR でも、確認した結果が分かる画像（検査の結果 · 生成物の表示など）を付ける。
- PR は skill `open-pull-request` の手順で作る。

## Dev Container

道具は Dev Container に入っている（Node 26 · pnpm · uv · gh · Claude Code · actionlint · shellcheck）。
ホストには入れず、コンテナの中で動かす。

```bash
devcontainer up --workspace-folder .                       # 作る · 起動する
devcontainer exec --workspace-folder . <コマンド>           # 中で動かす
```

- Claude Code と gh の設定 · 認証は、ホストの `~/.claude` と `~/.config/gh` をマウントして使う。
- git のリモートは https。認証は gh に任せる（`credential.helper` は `post-create.sh` が設定する）。
- Python の道具（Spec Kit の `specify` · yamllint · zizmor）はコンテナに入れず、`uvx` で使い捨てにする。

## CI

ワークフローは `.github/workflows/` に置く。`name` は `<Scope> / <Kind>`（`CI` は lint · 型 · テスト、
`Build` は出荷物が組み上がって動くか）、ファイル名は `<scope>-<kind>.yml`。詳細は `.github/AGENTS.md`。

手元では `.claude/skills/open-pull-request/scripts/gates.sh` が CI と同じ検査を回し、結果を表で出す。
