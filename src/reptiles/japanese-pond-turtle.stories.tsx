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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(JapanesePondTurtleSpinner, JAPANESE_POND_TURTLE_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  JapanesePondTurtleSpinner,
  JAPANESE_POND_TURTLE_INFO,
  "behaviors",
);
