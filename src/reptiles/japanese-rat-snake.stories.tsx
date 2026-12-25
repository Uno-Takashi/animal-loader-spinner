import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_RAT_SNAKE_INFO, JapaneseRatSnakeSpinner } from "./japanese-rat-snake.js";

const meta = {
  ...speciesMeta(JAPANESE_RAT_SNAKE_INFO),
  title: "Reptiles/JapaneseRatSnake",
  component: JapaneseRatSnakeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapaneseRatSnakeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapaneseRatSnakeSpinner);

export const Behaviors: Story = variationsStory(
  JapaneseRatSnakeSpinner,
  JAPANESE_RAT_SNAKE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  JapaneseRatSnakeSpinner,
  JAPANESE_RAT_SNAKE_INFO,
  "morphs",
);
