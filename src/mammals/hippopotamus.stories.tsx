import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HIPPOPOTAMUS_INFO, HippopotamusSpinner } from "./hippopotamus.js";

const meta = {
  ...speciesMeta(HIPPOPOTAMUS_INFO),
  title: "Mammals/Hippopotamus",
  component: HippopotamusSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HippopotamusSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HippopotamusSpinner);

export const Behaviors: Story = variationsStory(
  HippopotamusSpinner,
  HIPPOPOTAMUS_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  HippopotamusSpinner,
  HIPPOPOTAMUS_INFO,
  "morphs",
  "NaturalForms",
);
