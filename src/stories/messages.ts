import { de } from "./messages/de.js";
import { en } from "./messages/en.js";
import type { Messages } from "./messages/en.js";
import { es } from "./messages/es.js";
import { fr } from "./messages/fr.js";
import { ja } from "./messages/ja.js";
import { ko } from "./messages/ko.js";
import { ptBR } from "./messages/pt-BR.js";
import { zhCN } from "./messages/zh-CN.js";

// The texts of the catalog itself, in each of its languages (FR-047), one file per language in messages/.
// What describes a species is in speciesTexts.ts.

export type { Messages } from "./messages/en.js";

/**
 * The languages of the catalog, by language tag, as the toolbar shows them: each in its own name. The first
 * is the default.
 */
export const LOCALES = {
  en: "English",
  ja: "日本語",
  "zh-CN": "简体中文",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  "pt-BR": "Português (Brasil)",
} as const;
export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = "en";

export const MESSAGES: Record<Locale, Messages> = {
  en,
  ja,
  "zh-CN": zhCN,
  ko,
  es,
  fr,
  de,
  "pt-BR": ptBR,
};

/** The language with that tag, or the default for anything else (a mistyped URL). */
export function toLocale(value: unknown): Locale {
  return typeof value === "string" && Object.hasOwn(LOCALES, value)
    ? (value as Locale)
    : DEFAULT_LOCALE;
}

/** The text for a prop in that language; what is given for one that is not a prop of the spinners. */
export function propDescription(locale: Locale, name: string, otherwise?: string) {
  const { props } = MESSAGES[locale];
  return Object.hasOwn(props, name) ? props[name as keyof Messages["props"]] : otherwise;
}
