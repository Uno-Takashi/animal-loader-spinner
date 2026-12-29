import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { WHITE_RHINOCEROS_INFO, WhiteRhinocerosSpinner } from "./white-rhinoceros.js";

const meta = {
  ...speciesMeta(WHITE_RHINOCEROS_INFO),
  title: "Mammals/WhiteRhinoceros",
  component: WhiteRhinocerosSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof WhiteRhinocerosSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(WhiteRhinocerosSpinner);

export const Behaviors: Story = variationsStory(
  WhiteRhinocerosSpinner,
  WHITE_RHINOCEROS_INFO,
  "behaviors",
);
