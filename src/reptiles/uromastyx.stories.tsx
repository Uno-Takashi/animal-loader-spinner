import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { UROMASTYX_INFO, UromastyxSpinner } from "./uromastyx.js";

const meta = {
  ...speciesMeta(UROMASTYX_INFO),
  title: "Reptiles/Uromastyx",
  component: UromastyxSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof UromastyxSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(UromastyxSpinner);

export const Behaviors: Story = variationsStory(UromastyxSpinner, UROMASTYX_INFO, "behaviors");

export const Morphs: Story = variationsStory(UromastyxSpinner, UROMASTYX_INFO, "morphs");
