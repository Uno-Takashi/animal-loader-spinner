import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { MUTE_SWAN_INFO, MuteSwanSpinner } from "./mute-swan.js";

const meta = {
  ...speciesMeta(MUTE_SWAN_INFO),
  title: "Birds/MuteSwan",
  component: MuteSwanSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof MuteSwanSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(MuteSwanSpinner);

export const Behaviors: Story = variationsStory(MuteSwanSpinner, MUTE_SWAN_INFO, "behaviors");
