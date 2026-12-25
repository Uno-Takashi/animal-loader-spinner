import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { JAPANESE_POND_TURTLE_INFO, JapanesePondTurtleSpinner } from "./japanese-pond-turtle.js";

const meta = {
  ...speciesMeta(JAPANESE_POND_TURTLE_INFO),
  title: "Reptiles/JapanesePondTurtle",
  component: JapanesePondTurtleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof JapanesePondTurtleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(JapanesePondTurtleSpinner);

export const Behaviors: Story = variationsStory(
  JapanesePondTurtleSpinner,
  JAPANESE_POND_TURTLE_INFO,
  "behaviors",
);
