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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BlueTonguedSkinkSpinner);

export const Behaviors: Story = variationsStory(
  BlueTonguedSkinkSpinner,
  BLUE_TONGUED_SKINK_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  BlueTonguedSkinkSpinner,
  BLUE_TONGUED_SKINK_INFO,
  "morphs",
);
