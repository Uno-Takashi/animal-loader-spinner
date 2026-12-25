import type { ArgTypes } from "@storybook/react-vite";
import type { SpeciesInfo } from "../core/types.js";
import { spinnerArgTypes } from "./argTypes.js";

const SPEC_URL = "https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs";

/**
 * Description for a species' stories (shown at the top of the Docs page). Built from the species
 * metadata.
 */
export function speciesDocs(species: SpeciesInfo): string {
  return [
    `**${species.nameEn}** (${species.nameJa} · *${species.scientificName}*)`,
    "",
    "**Behaviors (`behavior`)**",
    "",
    ...species.behaviors.map(
      (b, i) => `- \`${b.id}\`${i === 0 ? " (default)" : ""} — **${b.nameEn}**: ${b.descriptionEn}`,
    ),
    "",
    "**Morphs (`morph`)**",
    "",
    ...species.morphs.map((m, i) => `- \`${m.id}\`${i === 0 ? " (default)" : ""} — ${m.nameEn}`),
    "",
    `Spec (appearance, motion, what must not be drawn, sources): [specs/${species.spec}/spec.md](${SPEC_URL}/${species.spec}/spec.md)`,
  ].join("\n");
}

/**
 * Controls for a species' stories. Adds the selection of that species' morphs and behaviors to
 * the common props.
 */
export function speciesArgTypes(species: SpeciesInfo) {
  return {
    ...spinnerArgTypes,
    behavior: {
      control: "select",
      options: species.behaviors.map((b) => b.id),
      description: "Behavior (the kind of animation).",
      table: { defaultValue: { summary: species.behaviors[0]?.id } },
    },
    morph: {
      control: "select",
      options: species.morphs.map((m) => m.id),
      description: "Morph (a color and pattern variety).",
      table: { defaultValue: { summary: species.morphs[0]?.id } },
    },
  } satisfies ArgTypes;
}
