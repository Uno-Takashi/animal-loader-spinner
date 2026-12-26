import type { Meta, StoryObj } from "@storybook/react-vite";
import { showcaseStory, speciesMeta, variationsStory } from "../stories/speciesStories.js";
import { PEACOCK_SPIDER_INFO, PeacockSpiderSpinner } from "./peacock-spider.js";

const meta = {
  ...speciesMeta(PEACOCK_SPIDER_INFO),
  title: "Arachnids/PeacockSpider",
  component: PeacockSpiderSpinner,
  tags: ["autodocs"],
} satisfies Meta<typeof PeacockSpiderSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mono: Story = { args: { variant: "mono" } };

export const Showcase: Story = showcaseStory(PeacockSpiderSpinner);

export const Behaviors: Story = variationsStory(
  PeacockSpiderSpinner,
  PEACOCK_SPIDER_INFO,
  "behaviors",
);
