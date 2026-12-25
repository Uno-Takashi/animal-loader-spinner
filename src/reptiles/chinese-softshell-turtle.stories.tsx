import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import {
  CHINESE_SOFTSHELL_TURTLE_INFO,
  ChineseSoftshellTurtleSpinner,
} from "./chinese-softshell-turtle.js";

const meta = {
  ...speciesMeta(CHINESE_SOFTSHELL_TURTLE_INFO),
  title: "Reptiles/ChineseSoftshellTurtle",
  component: ChineseSoftshellTurtleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ChineseSoftshellTurtleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  ChineseSoftshellTurtleSpinner,
  CHINESE_SOFTSHELL_TURTLE_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  ChineseSoftshellTurtleSpinner,
  CHINESE_SOFTSHELL_TURTLE_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  ChineseSoftshellTurtleSpinner,
  CHINESE_SOFTSHELL_TURTLE_INFO,
  "morphs",
);
