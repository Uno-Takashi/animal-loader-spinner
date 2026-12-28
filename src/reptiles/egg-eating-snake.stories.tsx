import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EGG_EATING_SNAKE_INFO, EggEatingSnakeSpinner } from "./egg-eating-snake.js";

const meta = {
  ...speciesMeta(EGG_EATING_SNAKE_INFO),
  title: "Reptiles/EggEatingSnake",
  component: EggEatingSnakeSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EggEatingSnakeSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EggEatingSnakeSpinner);

export const Behaviors: Story = variationsStory(
  EggEatingSnakeSpinner,
  EGG_EATING_SNAKE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  EggEatingSnakeSpinner,
  EGG_EATING_SNAKE_INFO,
  "morphs",
  "NaturalForms",
);
