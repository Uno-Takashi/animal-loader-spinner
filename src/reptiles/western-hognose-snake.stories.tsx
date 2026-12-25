import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { WESTERN_HOGNOSE_SNAKE_INFO, WesternHognoseSnakeSpinner } from "./western-hognose-snake.js";

const meta = {
  ...speciesMeta(WESTERN_HOGNOSE_SNAKE_INFO),
  title: "Reptiles/WesternHognoseSnake",
  component: WesternHognoseSnakeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof WesternHognoseSnakeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  WesternHognoseSnakeSpinner,
  WESTERN_HOGNOSE_SNAKE_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  WesternHognoseSnakeSpinner,
  WESTERN_HOGNOSE_SNAKE_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  WesternHognoseSnakeSpinner,
  WESTERN_HOGNOSE_SNAKE_INFO,
  "morphs",
);
