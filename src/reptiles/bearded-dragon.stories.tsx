import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BEARDED_DRAGON_INFO, BeardedDragonSpinner } from "./bearded-dragon.js";

const meta = {
  ...speciesMeta(BEARDED_DRAGON_INFO),
  title: "Reptiles/BeardedDragon",
  component: BeardedDragonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BeardedDragonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(BeardedDragonSpinner, BEARDED_DRAGON_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  BeardedDragonSpinner,
  BEARDED_DRAGON_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(BeardedDragonSpinner, BEARDED_DRAGON_INFO, "morphs");
