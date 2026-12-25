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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(WesternHognoseSnakeSpinner);

export const Behaviors: Story = variationsStory(
  WesternHognoseSnakeSpinner,
  WESTERN_HOGNOSE_SNAKE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  WesternHognoseSnakeSpinner,
  WESTERN_HOGNOSE_SNAKE_INFO,
  "morphs",
);
