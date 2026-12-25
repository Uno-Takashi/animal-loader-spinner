import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { WATER_MONITOR_INFO, WaterMonitorSpinner } from "./water-monitor.js";

const meta = {
  ...speciesMeta(WATER_MONITOR_INFO),
  title: "Reptiles/WaterMonitor",
  component: WaterMonitorSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof WaterMonitorSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try the props with the controls. */
export const Playground: Story = {};

/** Mono. */
export const Mono: Story = { args: { variant: "mono" } };

// Color and mono on light and dark backgrounds. The description is written from the metadata.
export const Showcase: Story = showcaseStory(WaterMonitorSpinner, WATER_MONITOR_INFO);

/** Lays out every available behavior. */
export const Behaviors: Story = variationsStory(
  WaterMonitorSpinner,
  WATER_MONITOR_INFO,
  "behaviors",
);

/** Lays out every available morph. */
export const Morphs: Story = variationsStory(WaterMonitorSpinner, WATER_MONITOR_INFO, "morphs");
