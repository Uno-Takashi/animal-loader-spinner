import type { ArgTypes } from "@storybook/react-vite";
import type { SpeciesInfo } from "../core/types.js";
import { spinnerArgTypes } from "./argTypes.js";
import { descriptionIn, MESSAGES, nameIn } from "./messages.js";
import type { Locale } from "./messages.js";

const SPEC_URL = "https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs";

/**
 * The description of a species at the top of its Docs page, in one language. Built from the species
 * metadata. The scientific name and the identifiers are the same in every language.
 */
export function speciesDocs(species: SpeciesInfo, locale: Locale): string {
  const t = MESSAGES[locale];
  const byDefault = (i: number) => (i === 0 ? ` (${t.byDefault})` : "");
  const component = `${species.id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")}Spinner`;
  return [
    `${t.scientificName}${t.colon}*${species.scientificName}*`,
    "",
    `### ${t.importHeading}`,
    "",
    "```tsx",
    `import { ${component} } from "animal-loader-spinner/${species.group}/${species.id}";`,
    "```",
    "",
    `### ${t.behaviors} (\`behavior\`)`,
    "",
    ...species.behaviors.map(
      (b, i) =>
        `- \`${b.id}\`${byDefault(i)} — **${nameIn(locale, b)}**${t.colon}${descriptionIn(locale, b)}`,
    ),
    "",
    `### ${t.morphs} (\`morph\`)`,
    "",
    ...species.morphs.map((m, i) => `- \`${m.id}\`${byDefault(i)} — ${nameIn(locale, m)}`),
    "",
    `${t.spec}${t.colon}[specs/${species.spec}/spec.md](${SPEC_URL}/${species.spec}/spec.md)`,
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
      table: { defaultValue: { summary: species.behaviors[0]?.id } },
    },
    morph: {
      control: "select",
      options: species.morphs.map((m) => m.id),
      table: { defaultValue: { summary: species.morphs[0]?.id } },
    },
  } satisfies ArgTypes;
}
