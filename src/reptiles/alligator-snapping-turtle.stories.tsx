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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  AlligatorSnappingTurtleSpinner,
  ALLIGATOR_SNAPPING_TURTLE_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  AlligatorSnappingTurtleSpinner,
  ALLIGATOR_SNAPPING_TURTLE_INFO,
  "behaviors",
);
