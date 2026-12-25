import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { SAVANNAH_MONITOR_INFO, SavannahMonitorSpinner } from "./savannah-monitor.js";

const meta = {
  ...speciesMeta(SAVANNAH_MONITOR_INFO),
  title: "Reptiles/SavannahMonitor",
  component: SavannahMonitorSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof SavannahMonitorSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(SavannahMonitorSpinner, SAVANNAH_MONITOR_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  SavannahMonitorSpinner,
  SAVANNAH_MONITOR_INFO,
  "behaviors",
);
