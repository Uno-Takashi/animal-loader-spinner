import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CHAMBERED_NAUTILUS_INFO, ChamberedNautilusSpinner } from "./chambered-nautilus.js";

const meta = {
  ...speciesMeta(CHAMBERED_NAUTILUS_INFO),
  title: "Mollusks/ChamberedNautilus",
  component: ChamberedNautilusSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof ChamberedNautilusSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(ChamberedNautilusSpinner);

export const Behaviors: Story = variationsStory(
  ChamberedNautilusSpinner,
  CHAMBERED_NAUTILUS_INFO,
  "behaviors",
);
