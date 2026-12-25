import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { EZO_FLYING_SQUIRREL_INFO, EzoFlyingSquirrelSpinner } from "./ezo-flying-squirrel.js";

const meta = {
  ...speciesMeta(EZO_FLYING_SQUIRREL_INFO),
  title: "Mammals/EzoFlyingSquirrel",
  component: EzoFlyingSquirrelSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof EzoFlyingSquirrelSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(EzoFlyingSquirrelSpinner);

export const Behaviors: Story = variationsStory(
  EzoFlyingSquirrelSpinner,
  EZO_FLYING_SQUIRREL_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  EzoFlyingSquirrelSpinner,
  EZO_FLYING_SQUIRREL_INFO,
  "morphs",
  "NaturalForms",
);
