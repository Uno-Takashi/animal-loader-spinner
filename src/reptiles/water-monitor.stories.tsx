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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(WaterMonitorSpinner);

export const Behaviors: Story = variationsStory(
  WaterMonitorSpinner,
  WATER_MONITOR_INFO,
  "behaviors",
);

export const Morphs: Story = variationsStory(WaterMonitorSpinner, WATER_MONITOR_INFO, "morphs");
