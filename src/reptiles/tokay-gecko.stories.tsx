import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { TOKAY_GECKO_INFO, TokayGeckoSpinner } from "./tokay-gecko.js";

const meta = {
  ...speciesMeta(TOKAY_GECKO_INFO),
  title: "Reptiles/TokayGecko",
  component: TokayGeckoSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof TokayGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(TokayGeckoSpinner);

export const Behaviors: Story = variationsStory(TokayGeckoSpinner, TOKAY_GECKO_INFO, "behaviors");

export const Morphs: Story = variationsStory(TokayGeckoSpinner, TOKAY_GECKO_INFO, "morphs");
