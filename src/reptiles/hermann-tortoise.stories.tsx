import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HERMANN_TORTOISE_INFO, HermannTortoiseSpinner } from "./hermann-tortoise.js";

const meta = {
  ...speciesMeta(HERMANN_TORTOISE_INFO),
  title: "Reptiles/HermannTortoise",
  component: HermannTortoiseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HermannTortoiseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(HermannTortoiseSpinner, HERMANN_TORTOISE_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  HermannTortoiseSpinner,
  HERMANN_TORTOISE_INFO,
  "behaviors",
);
