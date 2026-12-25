import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SALTWATER_CROCODILE_INFO, SaltwaterCrocodileSpinner } from "./saltwater-crocodile.js";

const meta = {
  ...speciesMeta(SALTWATER_CROCODILE_INFO),
  title: "Reptiles/SaltwaterCrocodile",
  component: SaltwaterCrocodileSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SaltwaterCrocodileSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SaltwaterCrocodileSpinner);

export const Behaviors: Story = variationsStory(
  SaltwaterCrocodileSpinner,
  SALTWATER_CROCODILE_INFO,
  "behaviors",
);
