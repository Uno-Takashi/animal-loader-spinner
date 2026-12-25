import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "./leopard-gecko.js";

const meta = {
  ...speciesMeta(LEOPARD_GECKO_INFO),
  title: "Reptiles/LeopardGecko",
  component: LeopardGeckoSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof LeopardGeckoSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(LeopardGeckoSpinner, LEOPARD_GECKO_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  LeopardGeckoSpinner,
  LEOPARD_GECKO_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(LeopardGeckoSpinner, LEOPARD_GECKO_INFO, "morphs");
