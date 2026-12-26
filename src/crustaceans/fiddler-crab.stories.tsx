import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { FIDDLER_CRAB_INFO, FiddlerCrabSpinner } from "./fiddler-crab.js";

const meta = {
  ...speciesMeta(FIDDLER_CRAB_INFO),
  title: "Crustaceans/FiddlerCrab",
  component: FiddlerCrabSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof FiddlerCrabSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(FiddlerCrabSpinner);

export const Behaviors: Story = variationsStory(FiddlerCrabSpinner, FIDDLER_CRAB_INFO, "behaviors");

export const Morphs: Story = variationsStory(
  FiddlerCrabSpinner,
  FIDDLER_CRAB_INFO,
  "morphs",
  "NaturalForms",
);
