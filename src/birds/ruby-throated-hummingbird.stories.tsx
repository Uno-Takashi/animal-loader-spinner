import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import {
  RUBY_THROATED_HUMMINGBIRD_INFO,
  RubyThroatedHummingbirdSpinner,
} from "./ruby-throated-hummingbird.js";

const meta = {
  ...speciesMeta(RUBY_THROATED_HUMMINGBIRD_INFO),
  title: "Birds/RubyThroatedHummingbird",
  component: RubyThroatedHummingbirdSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof RubyThroatedHummingbirdSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(RubyThroatedHummingbirdSpinner);

export const Behaviors: Story = variationsStory(
  RubyThroatedHummingbirdSpinner,
  RUBY_THROATED_HUMMINGBIRD_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(
  RubyThroatedHummingbirdSpinner,
  RUBY_THROATED_HUMMINGBIRD_INFO,
  "morphs",
  "NaturalForms",
);
