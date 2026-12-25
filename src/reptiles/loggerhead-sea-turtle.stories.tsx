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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(LoggerheadSeaTurtleSpinner);

export const Behaviors: Story = variationsStory(
  LoggerheadSeaTurtleSpinner,
  LOGGERHEAD_SEA_TURTLE_INFO,
  "behaviors",
);
