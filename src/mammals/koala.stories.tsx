import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { KOALA_INFO, KoalaSpinner } from "./koala.js";

const meta = {
  ...speciesMeta(KOALA_INFO),
  title: "Mammals/Koala",
  component: KoalaSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof KoalaSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(KoalaSpinner);

export const Behaviors: Story = variationsStory(KoalaSpinner, KOALA_INFO, "behaviors");

export const Morphs: Story = variationsStory(KoalaSpinner, KOALA_INFO, "morphs", "NaturalForms");
