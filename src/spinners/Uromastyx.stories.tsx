import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { UROMASTYX_INFO, UromastyxSpinner } from "./Uromastyx.js";

const meta = {
  ...speciesMeta(UROMASTYX_INFO),
  title: "Spinners/Uromastyx",
  component: UromastyxSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof UromastyxSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(UromastyxSpinner, UROMASTYX_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(UromastyxSpinner, UROMASTYX_INFO, "behaviors");

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(UromastyxSpinner, UROMASTYX_INFO, "morphs");
