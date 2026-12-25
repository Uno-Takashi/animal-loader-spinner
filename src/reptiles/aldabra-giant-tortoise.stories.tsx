import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import {
  ALDABRA_GIANT_TORTOISE_INFO,
  AldabraGiantTortoiseSpinner,
} from "./aldabra-giant-tortoise.js";

const meta = {
  ...speciesMeta(ALDABRA_GIANT_TORTOISE_INFO),
  title: "Reptiles/AldabraGiantTortoise",
  component: AldabraGiantTortoiseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AldabraGiantTortoiseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(
  AldabraGiantTortoiseSpinner,
  ALDABRA_GIANT_TORTOISE_INFO,
);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  AldabraGiantTortoiseSpinner,
  ALDABRA_GIANT_TORTOISE_INFO,
  "behaviors",
);
