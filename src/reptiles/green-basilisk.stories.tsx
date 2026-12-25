import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREEN_BASILISK_INFO, GreenBasiliskSpinner } from "./green-basilisk.js";

const meta = {
  ...speciesMeta(GREEN_BASILISK_INFO),
  title: "Reptiles/GreenBasilisk",
  component: GreenBasiliskSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreenBasiliskSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(GreenBasiliskSpinner, GREEN_BASILISK_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  GreenBasiliskSpinner,
  GREEN_BASILISK_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(GreenBasiliskSpinner, GREEN_BASILISK_INFO, "morphs");
