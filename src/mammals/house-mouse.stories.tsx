import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { HOUSE_MOUSE_INFO, HouseMouseSpinner } from "./house-mouse.js";

const meta = {
  ...speciesMeta(HOUSE_MOUSE_INFO),
  title: "Mammals/HouseMouse",
  component: HouseMouseSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof HouseMouseSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(HouseMouseSpinner);

export const Behaviors: Story = variationsStory(HouseMouseSpinner, HOUSE_MOUSE_INFO, "behaviors");

export const Morphs: Story = variationsStory(HouseMouseSpinner, HOUSE_MOUSE_INFO, "morphs");
