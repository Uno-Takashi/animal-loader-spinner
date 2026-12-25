import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PANTHER_CHAMELEON_INFO, PantherChameleonSpinner } from "./panther-chameleon.js";

const meta = {
  ...speciesMeta(PANTHER_CHAMELEON_INFO),
  title: "Reptiles/PantherChameleon",
  component: PantherChameleonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PantherChameleonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PantherChameleonSpinner);

export const Behaviors: Story = variationsStory(
  PantherChameleonSpinner,
  PANTHER_CHAMELEON_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  PantherChameleonSpinner,
  PANTHER_CHAMELEON_INFO,
  "morphs",
  "Locales",
);
