import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    // .specify/ と .claude/ は Spec Kit とスキルの生成物。
    ignores: [
      "dist/",
      "storybook-static/",
      "coverage/",
      "node_modules/",
      ".specify/",
      ".claude/",
      ".captures/",
    ],
  },
  js.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  {
    files: ["src/**/*.{ts,tsx}", "tests/**/*.{ts,tsx}", ".storybook/**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    languageOptions: { globals: globals.browser },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    files: ["scripts/**/*.mjs", "*.config.{js,ts}"],
    languageOptions: { globals: globals.node },
  },
  ...storybook.configs["flat/recommended"],
  // 整形は Prettier に任せる（整形と重なる規則を切る）。
  prettier,
);
