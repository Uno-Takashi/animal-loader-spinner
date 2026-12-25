import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { LOGGERHEAD_SEA_TURTLE_INFO, LoggerheadSeaTurtleSpinner } from "./loggerhead-sea-turtle.js";

const meta = {
  ...speciesMeta(LOGGERHEAD_SEA_TURTLE_INFO),
  title: "Reptiles/LoggerheadSeaTurtle",
  component: LoggerheadSeaTurtleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof LoggerheadSeaTurtleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  LoggerheadSeaTurtleSpinner,
  LOGGERHEAD_SEA_TURTLE_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  LoggerheadSeaTurtleSpinner,
  LOGGERHEAD_SEA_TURTLE_INFO,
  "behaviors",
);
