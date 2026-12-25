import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { BALL_PYTHON_INFO, BallPythonSpinner } from "./ball-python.js";

const meta = {
  ...speciesMeta(BALL_PYTHON_INFO),
  title: "Reptiles/BallPython",
  component: BallPythonSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof BallPythonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(BallPythonSpinner, BALL_PYTHON_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(BallPythonSpinner, BALL_PYTHON_INFO, "behaviors");

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(BallPythonSpinner, BALL_PYTHON_INFO, "morphs");
