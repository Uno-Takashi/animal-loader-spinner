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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(BallPythonSpinner);

export const Behaviors: Story = variationsStory(BallPythonSpinner, BALL_PYTHON_INFO, "behaviors");

export const Morphs: Story = variationsStory(BallPythonSpinner, BALL_PYTHON_INFO, "morphs");
