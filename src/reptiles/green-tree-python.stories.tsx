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

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(GreenTreePythonSpinner, GREEN_TREE_PYTHON_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  GreenTreePythonSpinner,
  GREEN_TREE_PYTHON_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(
  GreenTreePythonSpinner,
  GREEN_TREE_PYTHON_INFO,
  "morphs",
);
