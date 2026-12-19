import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {
      // ルートの vite.config.ts はライブラリモード（入口が src/index.ts で、React を外部化する）。
      // カタログはアプリとして組むので、別の設定を読ませる。
      builder: { viteConfigPath: ".storybook/vite.config.ts" },
    },
  },
  core: {
    disableTelemetry: true,
  },
};

export default config;
