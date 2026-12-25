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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ChineseSoftshellTurtleSpinner);

export const Behaviors: Story = variationsStory(
  ChineseSoftshellTurtleSpinner,
  CHINESE_SOFTSHELL_TURTLE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  ChineseSoftshellTurtleSpinner,
  CHINESE_SOFTSHELL_TURTLE_INFO,
  "morphs",
);
