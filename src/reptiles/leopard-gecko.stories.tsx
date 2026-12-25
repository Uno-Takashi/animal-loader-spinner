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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(LeopardGeckoSpinner);

export const Behaviors: Story = variationsStory(
  LeopardGeckoSpinner,
  LEOPARD_GECKO_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(LeopardGeckoSpinner, LEOPARD_GECKO_INFO, "morphs");
