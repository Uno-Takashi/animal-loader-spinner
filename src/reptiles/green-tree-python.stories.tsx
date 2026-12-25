import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { GREEN_TREE_PYTHON_INFO, GreenTreePythonSpinner } from "./green-tree-python.js";

const meta = {
  ...speciesMeta(GREEN_TREE_PYTHON_INFO),
  title: "Reptiles/GreenTreePython",
  component: GreenTreePythonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof GreenTreePythonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(GreenTreePythonSpinner);

export const Behaviors: Story = variationsStory(
  GreenTreePythonSpinner,
  GREEN_TREE_PYTHON_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  GreenTreePythonSpinner,
  GREEN_TREE_PYTHON_INFO,
  "morphs",
);
