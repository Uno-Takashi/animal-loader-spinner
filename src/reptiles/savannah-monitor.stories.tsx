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

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(SavannahMonitorSpinner);

export const Behaviors: Story = variationsStory(
  SavannahMonitorSpinner,
  SAVANNAH_MONITOR_INFO,
  "behaviors",
);
