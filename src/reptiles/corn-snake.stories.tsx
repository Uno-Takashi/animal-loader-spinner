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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CornSnakeSpinner);

export const Behaviors: Story = variationsStory(CornSnakeSpinner, CORN_SNAKE_INFO, "behaviors");

export const Morphs: Story = variationsStory(CornSnakeSpinner, CORN_SNAKE_INFO, "morphs");
