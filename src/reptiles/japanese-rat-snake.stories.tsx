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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(JapaneseRatSnakeSpinner, JAPANESE_RAT_SNAKE_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  JapaneseRatSnakeSpinner,
  JAPANESE_RAT_SNAKE_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  JapaneseRatSnakeSpinner,
  JAPANESE_RAT_SNAKE_INFO,
  "morphs",
);
