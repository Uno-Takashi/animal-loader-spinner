import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    // Library mode. Emits ESM only (type declarations come from tsc).
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    rolldownOptions: {
      // React is the only runtime dependency. It is not bundled; the consumer's copy is used.
      external: ["react", "react/jsx-runtime"],
    },
    // The consumer's bundler minifies, so the output stays readable.
    minify: false,
    // No source map: the output is not minified, so it is already readable in a debugger, and the map
    // (which embeds every source file) was about half of the installed size.
    sourcemap: false,
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
  },
});
