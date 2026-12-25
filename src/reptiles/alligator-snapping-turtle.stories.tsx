import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import {
  ALLIGATOR_SNAPPING_TURTLE_INFO,
  AlligatorSnappingTurtleSpinner,
} from "./alligator-snapping-turtle.js";

const meta = {
  ...speciesMeta(ALLIGATOR_SNAPPING_TURTLE_INFO),
  title: "Reptiles/AlligatorSnappingTurtle",
  component: AlligatorSnappingTurtleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AlligatorSnappingTurtleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AlligatorSnappingTurtleSpinner);

export const Behaviors: Story = variationsStory(
  AlligatorSnappingTurtleSpinner,
  ALLIGATOR_SNAPPING_TURTLE_INFO,
  "behaviors",
);
