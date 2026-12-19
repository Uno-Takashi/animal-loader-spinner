import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    // ライブラリモード。ESM だけを出す（型定義は tsc が出す）。
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    rolldownOptions: {
      // 実行時の依存は React だけ。束ねずに利用側のものを使う。
      external: ["react", "react/jsx-runtime"],
    },
    // 利用側のバンドラーが縮めるので、読める形のまま出す。
    minify: false,
    sourcemap: true,
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
  },
});
