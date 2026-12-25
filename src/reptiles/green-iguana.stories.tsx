import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREEN_IGUANA_INFO, GreenIguanaSpinner } from "./green-iguana.js";

const meta = {
  ...speciesMeta(GREEN_IGUANA_INFO),
  title: "Reptiles/GreenIguana",
  component: GreenIguanaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreenIguanaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(GreenIguanaSpinner, GREEN_IGUANA_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(GreenIguanaSpinner, GREEN_IGUANA_INFO, "behaviors");

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(GreenIguanaSpinner, GREEN_IGUANA_INFO, "morphs");
