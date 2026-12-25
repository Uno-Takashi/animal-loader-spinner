import "./manager-react";
import { GLOBALS_UPDATED, SET_GLOBALS, STORY_PREPARED } from "storybook/internal/core-events";
import { addons } from "storybook/manager-api";
import type { API_HashEntry } from "storybook/internal/types";
import { themes } from "storybook/theming";
import { SPECIES } from "../src/registry/all";
import type { SpeciesInfo } from "../src/core/types";
import { onSystemScheme, toScheme } from "../src/stories/scheme";
import { MESSAGES, propDescription, toLocale } from "../src/stories/messages";
import type { Locale, Messages } from "../src/stories/messages";
import { speciesTexts } from "../src/stories/speciesTexts";

// Storybook's own frame follows the toolbar too: the theme, the names in the sidebar and the
// descriptions in the Controls panel. The rest of its texts are Storybook's, in English.

const speciesByTitle = new Map<string, SpeciesInfo>(
  SPECIES.map((species) => [`${species.group}-${species.id.replaceAll("-", "")}`, species]),
);

/** The name of an entry of the sidebar in that language. */
function label(locale: Locale, item: API_HashEntry) {
  const species = speciesByTitle.get(item.id);
  if (species) return speciesTexts(locale, species).name;
  const { groups, names } = MESSAGES[locale];
  if (Object.hasOwn(groups, item.id)) return groups[item.id as keyof Messages["groups"]];
  return Object.hasOwn(names, item.name) ? names[item.name as keyof Messages["names"]] : item.name;
}

addons.register("catalog", (api) => {
  let globals: Record<string, unknown> = {};
  const apply = () => {
    const locale = toLocale(globals.locale);
    addons.setConfig({
      theme: themes[toScheme(globals.scheme)],
      sidebar: { renderLabel: (item: API_HashEntry) => label(locale, item) },
    });
    describeProps();
  };
  const describeProps = () => {
    const story = api.getCurrentStoryData();
    if (story?.type !== "story" || !story.argTypes) return;
    const locale = toLocale(globals.locale);
    void api.updateStory(story.id, {
      argTypes: Object.fromEntries(
        Object.entries(story.argTypes).map(([name, type]) => [
          name,
          { ...type, description: propDescription(locale, name, type.description) },
        ]),
      ),
    });
  };
  for (const event of [SET_GLOBALS, GLOBALS_UPDATED]) {
    api.on(event, (changed: { globals: Record<string, unknown> }) => {
      globals = changed.globals;
      apply();
    });
  }
  api.on(STORY_PREPARED, describeProps);
  onSystemScheme(apply);
});
