import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GORILLA_INFO, GorillaSpinner } from "./gorilla.js";

const meta = {
  ...speciesMeta(GORILLA_INFO),
  title: "Mammals/Gorilla",
  component: GorillaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GorillaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GorillaSpinner);

export const Behaviors: Story = variationsStory(GorillaSpinner, GORILLA_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  GorillaSpinner,
  GORILLA_INFO,
  "morphs",
  "NaturalForms",
);
