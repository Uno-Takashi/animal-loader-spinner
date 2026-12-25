import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {
      // The root vite.config.ts is in library mode (the entry is src/index.ts and React is
      // externalized). The catalog is built as an app, so it loads a separate config.
      builder: { viteConfigPath: ".storybook/vite.config.ts" },
    },
  },
  core: {
    disableTelemetry: true,
  },
};

export default config;
