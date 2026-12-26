import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { REEF_MANTA_RAY_INFO, ReefMantaRaySpinner } from "./reef-manta-ray.js";

const meta = {
  ...speciesMeta(REEF_MANTA_RAY_INFO),
  title: "Fishes/ReefMantaRay",
  component: ReefMantaRaySpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ReefMantaRaySpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ReefMantaRaySpinner);

export const Behaviors: Story = variationsStory(
  ReefMantaRaySpinner,
  REEF_MANTA_RAY_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  ReefMantaRaySpinner,
  REEF_MANTA_RAY_INFO,
  "morphs",
  "NaturalForms",
);
