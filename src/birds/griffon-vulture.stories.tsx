import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GRIFFON_VULTURE_INFO, GriffonVultureSpinner } from "./griffon-vulture.js";

const meta = {
  ...speciesMeta(GRIFFON_VULTURE_INFO),
  title: "Birds/GriffonVulture",
  component: GriffonVultureSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GriffonVultureSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GriffonVultureSpinner);

export const Behaviors: Story = variationsStory(
  GriffonVultureSpinner,
  GRIFFON_VULTURE_INFO,
  "behaviors",
);
