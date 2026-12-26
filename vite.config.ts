import { readdirSync } from "node:fs";
import { defineConfig } from "vitest/config";
import { GROUPS } from "./src/core/groups";

// The entries of the package (FR-043): all of it, each group, and each species. The name of an entry is
// its path under src/ without the extension, and so is the path of what is built from it under dist/.
const entries = [
  "index.ts",
  ...GROUPS.flatMap((group) => [
    `${group}.ts`,
    ...readdirSync(`src/${group}`)
      .filter((file) => file.endsWith(".tsx") && !file.endsWith(".stories.tsx"))
      .map((file) => `${group}/${file}`),
  ]),
];

export default defineConfig({
  build: {
    // Library mode. Emits ESM only (type declarations come from tsc).
    lib: {
      entry: Object.fromEntries(
        entries.map((file) => [file.replace(/\.tsx?$/, ""), `src/${file}`]),
      ),
      formats: ["es"],
    },
    rolldownOptions: {
      // React is the only runtime dependency. It is not bundled; the consumer's copy is used.
      external: ["react", "react/jsx-runtime"],
      output: {
        // One module per source file, so that loading one species loads no other (FR-045).
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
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
    // Some tests follow every point of a drawing over a whole cycle: up to 2.5 s alone, and more than the
    // default 5 s on a busy machine.
    testTimeout: 20_000,
    // Setting up and cleaning up slow down in the same way (default 10 s).
    hookTimeout: 20_000,
  },
});
