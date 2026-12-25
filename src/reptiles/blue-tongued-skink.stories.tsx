import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BLUE_TONGUED_SKINK_INFO, BlueTonguedSkinkSpinner } from "./blue-tongued-skink.js";

const meta = {
  ...speciesMeta(BLUE_TONGUED_SKINK_INFO),
  title: "Reptiles/BlueTonguedSkink",
  component: BlueTonguedSkinkSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BlueTonguedSkinkSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(BlueTonguedSkinkSpinner, BLUE_TONGUED_SKINK_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  BlueTonguedSkinkSpinner,
  BLUE_TONGUED_SKINK_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  BlueTonguedSkinkSpinner,
  BLUE_TONGUED_SKINK_INFO,
  "morphs",
);
