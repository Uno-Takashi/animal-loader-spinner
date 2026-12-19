import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      expanded: true,
      matchers: { color: /color$/i },
    },
    options: {
      storySort: { order: ["Gallery", "Spinners", "Core"] },
    },
  },
};

export default preview;
