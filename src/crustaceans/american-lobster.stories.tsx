import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { AMERICAN_LOBSTER_INFO, AmericanLobsterSpinner } from "./american-lobster.js";

const meta = {
  ...speciesMeta(AMERICAN_LOBSTER_INFO),
  title: "Crustaceans/AmericanLobster",
  component: AmericanLobsterSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof AmericanLobsterSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(AmericanLobsterSpinner);

export const Behaviors: Story = variationsStory(
  AmericanLobsterSpinner,
  AMERICAN_LOBSTER_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  AmericanLobsterSpinner,
  AMERICAN_LOBSTER_INFO,
  "morphs",
  "NaturalForms",
);
