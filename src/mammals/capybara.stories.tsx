import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { CAPYBARA_INFO, CapybaraSpinner } from "./capybara.js";

const meta = {
  ...speciesMeta(CAPYBARA_INFO),
  title: "Mammals/Capybara",
  component: CapybaraSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof CapybaraSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(CapybaraSpinner);

export const Behaviors: Story = variationsStory(CapybaraSpinner, CAPYBARA_INFO, "behaviors");
