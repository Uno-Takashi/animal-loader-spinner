import type { SpeciesInfo } from "../core/types.js";
import type { Locale } from "./messages.js";
import { TRANSLATIONS } from "./translations/index.js";

// The names and the descriptions of a species, its behaviors and its morphs, in each language of the
// catalog (FR-047). English and Japanese are in the species' metadata, which ships with the package; the
// other languages are in translations/<species>.ts, which does not.

/** The languages that are not in the metadata of a species. */
type TranslatedLocale = Exclude<Locale, "en" | "ja">;

/**
 * What translations/<species>.ts holds. With the type of the species' metadata, a behavior or a morph that
 * is missing in a language, or that the species does not have, is a type error.
 */
export type SpeciesTranslations<Info extends SpeciesInfo = SpeciesInfo> = Record<
  TranslatedLocale,
  {
    name: string;
    behaviors: Record<Info["behaviors"][number]["id"], { name: string; description: string }>;
    morphs: Record<Info["morphs"][number]["id"], string>;
  }
>;

export interface SpeciesTexts {
  name: string;
  behaviors: { id: string; name: string; description: string }[];
  morphs: { id: string; name: string }[];
}

/**
 * The texts of a species in that language. Those of a species that is not registered yet (`pnpm run
 * registry`) are in English where its translations would be needed.
 */
export function speciesTexts(locale: Locale, species: SpeciesInfo): SpeciesTexts {
  const own =
    locale === "en" || locale === "ja" ? undefined : TRANSLATIONS.get(species.id)?.[locale];
  const inJapanese = locale === "ja";
  return {
    name: own?.name ?? (inJapanese ? species.nameJa : species.nameEn),
    behaviors: species.behaviors.map((behavior) => ({
      id: behavior.id,
      name: inJapanese ? behavior.nameJa : behavior.nameEn,
      description: inJapanese ? behavior.descriptionJa : behavior.descriptionEn,
      ...own?.behaviors[behavior.id],
    })),
    morphs: species.morphs.map((morph) => ({
      id: morph.id,
      name: own?.morphs[morph.id] ?? (inJapanese ? morph.nameJa : morph.nameEn),
    })),
  };
}
