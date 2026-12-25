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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AldabraGiantTortoiseSpinner);

export const Behaviors: Story = variationsStory(
  AldabraGiantTortoiseSpinner,
  ALDABRA_GIANT_TORTOISE_INFO,
  "behaviors",
);
