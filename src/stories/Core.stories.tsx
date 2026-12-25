import type { Meta, StoryObj } from "@storybook/react-vite";
import { spinnerArgs, spinnerArgTypes } from "./argTypes.js";
import { EGG_BEHAVIORS, EGG_MORPHS, EggSpinner } from "./fixtures/EggSpinner.js";
import { showcaseStory } from "./speciesStories.js";

// Tries the common props (specs/001-spinner-core) with sample artwork (an egg) that does not
// depend on any species. The egg is not published. The per-species spinners are under
// the group of the animal ("Reptiles").

const meta = {
  title: "Core/Common props",
  component: EggSpinner,
  tags: ["autodocs"],
  argTypes: {
    ...spinnerArgTypes,
    behavior: {
      control: "select",
      options: [...EGG_BEHAVIORS],
      table: { defaultValue: { summary: EGG_BEHAVIORS[0] } },
    },
    morph: {
      control: "select",
      options: [...EGG_MORPHS],
      table: { defaultValue: { summary: EGG_MORPHS[0] } },
    },
  },
  args: spinnerArgs,
} satisfies Meta<typeof EggSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Fast: Story = { args: { speedMultiplier: 2 } };

export const Showcase: Story = showcaseStory(EggSpinner);
