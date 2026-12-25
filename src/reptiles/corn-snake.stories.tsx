import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CORN_SNAKE_INFO, CornSnakeSpinner } from "./corn-snake.js";

const meta = {
  ...speciesMeta(CORN_SNAKE_INFO),
  title: "Reptiles/CornSnake",
  component: CornSnakeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CornSnakeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(CornSnakeSpinner, CORN_SNAKE_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(CornSnakeSpinner, CORN_SNAKE_INFO, "behaviors");

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(CornSnakeSpinner, CORN_SNAKE_INFO, "morphs");
