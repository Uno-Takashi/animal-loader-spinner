# AGENTS.md — reptiles-spinner

爬虫類をモチーフにした React 向けのスピナー（ローディング表示）のライブラリ。日本で人気のある種を選び、
その種に特徴的な生態を動きとして正しく取り込む。表示はカラーと白黒の 2 通り。

## 開発の進め方

仕様駆動開発。GitHub Spec Kit の流れ（憲章 → 仕様 → 計画 → タスク → 実装）で進め、仕様に無いものは
作らない。仕様は `specs/<番号>-<名前>/` に、憲章は `.specify/memory/constitution.md` に置く。

**仕様は種ごとに分ける。** すべての種に共通する振る舞い（置き方 · 指定 · カラーと白黒 · アクセシビリティ · カタログ）は
`specs/001-spinner-core/` に、種ごとの姿 · 動き · 配色 · 描いてはいけないもの · 出典は `specs/<番号>-<種>/` に書く。
種を足すときは、その種の仕様を先に書く。

| 段階 | スキル | 出力 |
| --- | --- | --- |
| 憲章 | `/speckit-constitution` | `.specify/memory/constitution.md`（原則。ほかの文書より優先する） |
| 仕様 | `/speckit-specify` | `specs/<番号>-<名前>/spec.md`（何を · なぜ。種ごとに 1 つ） |
| 計画 | `/speckit-plan` | `plan.md` · `research.md` · `data-model.md` · `contracts/` · `quickstart.md`（どう作るか） |
| タスク | `/speckit-tasks` | `tasks.md` |
| 実装 | `/speckit-implement` | コード。終えたタスクは `tasks.md` で `[X]` にする |

- 任意で `/speckit-clarify`（仕様のあいまいさを潰す）· `/speckit-analyze`（仕様 · 計画 · タスクの食い違いを見る）·
  `/speckit-checklist`。
- `.specify/`（憲章を除く）と `.claude/skills/speckit-*` は Spec Kit の CLI が生成したもの。手で直さない。
  版を上げるときは、下のコマンドのタグを変えて入れ直す（憲章は残る）。

```bash
uvx --from git+https://github.com/github/spec-kit.git@v1.5.1 \
  specify init --here --integration claude --script sh --non-interactive --force
```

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

## pnpm

- 版は `package.json` の `packageManager` で固定する。corepack は使わない（Dev Container の node feature が pnpm を入れ、
  pnpm 自身がピンの版に差し替える）。
- 依存を足すときは `pnpm add -D <dep>`。**`dependencies` には何も入れない**（実行時の依存は React だけ。`peerDependencies`）。
- `minimumReleaseAge` は 1 日（`pnpm-workspace.yaml`）。Dependabot の `cooldown` と揃えている。外さない。
- ビルドスクリプトを持つ依存は `pnpm-workspace.yaml` の `allowBuilds` に書く。

| スクリプト | すること |
| --- | --- |
| `pnpm run format:check` / `format` | Prettier（コードと設定。文書と `.github/` は対象外） |
| `pnpm run lint` | ESLint |
| `pnpm run typecheck` | `tsc --noEmit` |
| `pnpm run test` | Vitest（jsdom） |
| `pnpm run build` | `dist/` に ESM（Vite のライブラリモード）と型定義（tsc） |
| `pnpm run check:size` | ビルドした部品を 1 つずつ束ね、圧縮後 5 kB 以下で、ほかの種が混ざらないことを確かめる |
| `pnpm run check:package` | publint（`exports` と型定義） |

## CI

ワークフローは `.github/workflows/` に置く。`name` は `<Scope> / <Kind>`（`CI` は lint · 型 · テスト、
`Build` は出荷物が組み上がって動くか）、ファイル名は `<scope>-<kind>.yml`。詳細は `.github/AGENTS.md`。

手元では `.claude/skills/open-pull-request/scripts/gates.sh` が CI と同じ検査を回し、結果を表で出す。
