import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { RHINOCEROS_BEETLE_INFO, RhinocerosBeetleSpinner } from "./rhinoceros-beetle.js";

const meta = {
  ...speciesMeta(RHINOCEROS_BEETLE_INFO),
  title: "Insects/RhinocerosBeetle",
  component: RhinocerosBeetleSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RhinocerosBeetleSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RhinocerosBeetleSpinner);

export const Behaviors: Story = variationsStory(
  RhinocerosBeetleSpinner,
  RHINOCEROS_BEETLE_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  RhinocerosBeetleSpinner,
  RHINOCEROS_BEETLE_INFO,
  "morphs",
);
