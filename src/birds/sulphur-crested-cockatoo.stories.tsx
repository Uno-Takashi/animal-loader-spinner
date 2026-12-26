import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import {
  SULPHUR_CRESTED_COCKATOO_INFO,
  SulphurCrestedCockatooSpinner,
} from "./sulphur-crested-cockatoo.js";

const meta = {
  ...speciesMeta(SULPHUR_CRESTED_COCKATOO_INFO),
  title: "Birds/SulphurCrestedCockatoo",
  component: SulphurCrestedCockatooSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SulphurCrestedCockatooSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SulphurCrestedCockatooSpinner);

export const Behaviors: Story = variationsStory(
  SulphurCrestedCockatooSpinner,
  SULPHUR_CRESTED_COCKATOO_INFO,
  "behaviors",
);
