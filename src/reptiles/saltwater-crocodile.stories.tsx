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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(SaltwaterCrocodileSpinner, SALTWATER_CROCODILE_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  SaltwaterCrocodileSpinner,
  SALTWATER_CROCODILE_INFO,
  "behaviors",
);
