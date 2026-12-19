# AGENTS.md — CI

ワークフローはすべて `workflows/` に置く。

| ワークフロー | name | 内容 | paths · いつ |
| --- | --- | --- | --- |
| `package-ci.yml` | `Package / CI` | format:check · lint · typecheck · test（Vitest） | `src/**` `tests/**` `scripts/**` `specs/**` + パッケージの設定 |
| `package-build.yml` | `Package / Build` | build（ESM と型定義）· check:size（1 種の圧縮後の大きさ · tree-shaking）· check:package（publint）· Storybook のビルド | `src/**` `scripts/**` + パッケージの設定 |
| `storybook-deploy.yml` | `Storybook / Deploy` | カタログ（Storybook）を GitHub Pages（<https://uno-takashi.github.io/reptiles-spinner/>）へ | main のみ（`src/**` `.storybook/**` + パッケージの設定）· 手動 |
| `repo-ci.yml` | `Repo / CI` | actionlint · shellcheck · yamllint · zizmor（ワークフローの安全性）· gitleaks（チェックアウトしたコミットから辿れる履歴の全体）· CodeQL（`actions` · `javascript-typescript` · `python`） | PR · main · 毎週 |

- `name` は `<Scope> / <Kind>`、ファイル名は `<scope>-<kind>.yml`。`CI` は lint · 型 · テスト、`Build` は出荷物が
  組み上がって動くか、`Deploy` は公開。
- actionlint は reviewdog の `fail_level: any` で、指摘があれば失敗させる（既定の `none` は成功扱いになる）。
- `uses:` はコミット SHA で固定し、版をコメントに書く（`uses: actions/checkout@<40 桁の SHA>  # v7.0.1`）。
  タグ（`@v7`）は後から別のコミットへ付け替えられる。Dependabot は SHA とコメントをまとめて上げる。
  action を足すときは、リリースのタグが指すコミットを `git ls-remote --tags https://github.com/<owner>/<repo>`
  で引く（注釈付きタグは `^{}` の行がコミット）。
- zizmor は `ZIZMOR_IMAGE` の版のイメージを `docker run` し、指摘が 1 件でもあれば重さを問わず失敗させる。
  指摘は直すのが原則。基準を変えるときはルートの `zizmor.yml` に、その場で外すときは
  `# zizmor: ignore[<規則>]` のコメントに、理由を添えて書く。
- `run:` の中に `${{ }}` を書かない。値は `env:` で渡してシェルの変数として読む。
- gitleaks は `GITLEAKS_IMAGE` の版のイメージを `docker run` する。秘密ではないと確かめた値は、ルートの
  `.gitleaks.toml` に値そのものを足して許す。本物の鍵が引っかかったら、許す前に鍵を失効させる。
- 依存のコード（`pnpm install` の後の build · test）を動かすジョブには書き込み権限を渡さない
  （`permissions: contents: read`、checkout は `persist-credentials: false`）。
- Spec Kit の生成物（`.specify/`）は shellcheck と CodeQL の対象から外している（上流のコードで、手で直さない）。
- CI と Dependabot の対象ブランチは `main`。

手元では `.claude/skills/open-pull-request/scripts/gates.sh repo` が同じ検査を回す（gitleaks と CodeQL は CI だけ）。

## リポジトリ側で 1 度だけ要る設定

| 何 | どこ | 未設定だと |
| --- | --- | --- |
| Pages のソースを GitHub Actions にする | Settings → Pages（`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`） | `Storybook / Deploy` の deploy が 404 で落ちる |
