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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(TokayGeckoSpinner, TOKAY_GECKO_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(TokayGeckoSpinner, TOKAY_GECKO_INFO, "behaviors");

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(TokayGeckoSpinner, TOKAY_GECKO_INFO, "morphs");
