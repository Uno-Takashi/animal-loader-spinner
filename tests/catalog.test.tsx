import { act, cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SpeciesInfo } from "../src/core/types";
import { SPECIES } from "../src/registry/all";
import { spinnerArgTypes } from "../src/stories/argTypes";
import { CatalogProvider, useCatalog } from "../src/stories/catalog";
import { AllSpecies, default as gallery } from "../src/stories/Gallery.stories";
import {
  DEFAULT_LOCALE,
  LOCALES,
  MESSAGES,
  propDescription,
  toLocale,
} from "../src/stories/messages";
import type { Locale } from "../src/stories/messages";
import { toScheme } from "../src/stories/scheme";
import { speciesArgTypes, speciesDocs } from "../src/stories/speciesDocs";
import { speciesTexts } from "../src/stories/speciesTexts";
import { TRANSLATIONS } from "../src/stories/translations/index";

// The languages and the color schemes of the catalog (specs/001-spinner-core, FR-047 and FR-048).

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;
/** The characters a text of that language has to have, or must not have. */
const SCRIPT: Record<Locale, { has?: RegExp; not: RegExp }> = {
  en: { not: /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/ },
  ja: { has: JAPANESE, not: /[\uac00-\ud7af]/ },
  "zh-CN": { has: /[\u4e00-\u9fff]/, not: /[\u3040-\u30ff\uac00-\ud7af]/ },
  ko: { has: /[\uac00-\ud7af]/, not: /[\u3040-\u30ff\u4e00-\u9fff]/ },
  es: { not: /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/ },
  fr: { not: /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/ },
  de: { not: /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/ },
  "pt-BR": { not: /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/ },
};
const locales = Object.keys(LOCALES) as Locale[];
const species: readonly SpeciesInfo[] = SPECIES;

/** Every text in a language's messages, with where it is. */
function texts(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value as object).flatMap(([key, item]) => texts(item, `${path}.${key}`));
}

/** Makes the operating system light or dark, and returns how to switch it. */
function system(dark: boolean) {
  const listeners = new Set<() => void>();
  const query = {
    matches: dark,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal("matchMedia", () => query);
  return {
    listeners,
    turn: (next: boolean) => {
      query.matches = next;
      for (const listener of listeners) listener();
    },
  };
}
afterEach(() => vi.unstubAllGlobals());

describe("The languages of the catalog", () => {
  it("starts in English, and falls back to it for a language it does not have", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    for (const locale of locales) expect(toLocale(locale)).toBe(locale);
    for (const value of [undefined, "", "xx", "toString", 1]) expect(toLocale(value)).toBe("en");
  });

  it("offers eight languages, each under its own name", () => {
    expect(locales).toEqual(["en", "ja", "zh-CN", "ko", "es", "fr", "de", "pt-BR"]);
    expect(new Set(Object.values(LOCALES)).size).toBe(locales.length);
  });

  it.each(locales)(
    "the texts are written in the language, and none is left in English (%s)",
    (locale) => {
      const english = new Map(texts(MESSAGES.en));
      const { has, not } = SCRIPT[locale];
      for (const [path, text] of texts(MESSAGES[locale])) {
        expect(text.trim(), path).not.toBe("");
        expect(text, path).not.toMatch(not);
        if (!/^\.(stories|props|core)/.test(path)) continue;
        if (has) expect(text, path).toMatch(has);
        if (locale !== "en") expect(text, path).not.toBe(english.get(path));
        // What is written as code is the same in every language
        const code = (s = "") => [...new Set(s.match(/`[^`]+`/g))].sort();
        expect(code(text), path).toEqual(code(english.get(path)));
      }
    },
  );

  it.each(locales)("describes every prop that has a control (%s)", (locale) => {
    const first = species[0];
    if (!first) throw new Error("no species");
    for (const name of Object.keys({ ...spinnerArgTypes, ...speciesArgTypes(first) })) {
      expect(propDescription(locale, name), name).toBeTruthy();
    }
    expect(propDescription(locale, "constructor", "as given")).toBe("as given");
  });

  it.each(species.map((s) => [s.id, s] as const))(
    "%s is described in one language at a time, with the scientific name in all",
    (_, info) => {
      const english = speciesTexts("en", info);
      expect(TRANSLATIONS.has(info.id)).toBe(true);
      for (const locale of locales) {
        const own = speciesTexts(locale, info);
        const page = speciesDocs(info, locale);
        const { has, not } = SCRIPT[locale];
        expect(page).toContain(`*${info.scientificName}*`);
        expect(page, locale).not.toMatch(not);
        if (has) expect(own.name, locale).toMatch(has);
        for (const { id, name } of [...own.behaviors, ...own.morphs]) {
          expect(name.trim(), `${locale} ${id}`).not.toBe("");
          expect(page).toContain(name);
        }
        own.behaviors.forEach(({ id, name, description }, i) => {
          expect(page).toContain(description);
          if (has) {
            expect(name, `${locale} ${id}`).toMatch(has);
            expect(description, `${locale} ${id}`).toMatch(has);
          }
          if (locale === "en") return;
          expect(description, `${locale} ${id}`).not.toBe(english.behaviors[i]?.description);
        });
      }
    },
  );

  it("a species that is not registered yet is in English where a translation is missing", () => {
    const [first] = species;
    if (!first) throw new Error("no species");
    const unknown = { ...first, id: "not-registered" };
    expect(speciesTexts("fr", unknown)).toEqual(speciesTexts("en", first));
    expect(speciesTexts("ja", unknown)).toEqual(speciesTexts("ja", first));
  });

  it("names and describes every story of a species in every language", () => {
    for (const { group, id } of species) {
      const source = readFileSync(`src/${group}/${id}.stories.tsx`, "utf8");
      for (const [, story = ""] of source.matchAll(/^export const (\w+)/gm)) {
        for (const { names, stories } of Object.values(MESSAGES)) {
          expect(names, `${id}: ${story}`).toHaveProperty([story]);
          expect(stories, `${id}: ${story}`).toHaveProperty([story]);
        }
      }
      // Storybook would show a comment above a story, in one language, wherever it reads them.
      expect(source, id).not.toMatch(/^\/\*\*/m);
    }
  });

  it.each(locales)("the Gallery shows every species in that language only (%s)", (locale) => {
    system(false);
    const Gallery = gallery.component;
    const { container } = render(
      <CatalogProvider globals={{ locale }}>
        <Gallery {...gallery.args} {...AllSpecies.args} />
      </CatalogProvider>,
    );
    const names = [...container.querySelectorAll("h2")].map((heading) => heading.textContent);
    expect(names).toEqual(species.map((s) => speciesTexts(locale, s).name));
    const captions = [...container.querySelectorAll("p")].map((p) => p.textContent).join("\n");
    expect(captions).not.toMatch(SCRIPT[locale].not);
    for (const { scientificName } of species) expect(captions).toContain(scientificName);
  });
});

describe("The color scheme of the catalog", () => {
  it("follows the operating system unless the toolbar says otherwise", () => {
    system(true);
    expect([undefined, "auto", "light", "dark"].map(toScheme)).toEqual([
      "dark",
      "dark",
      "light",
      "dark",
    ]);
  });

  it("switches with the operating system, and stops listening when it leaves the page", () => {
    const os = system(false);
    const Shown = () => <p>{useCatalog().scheme}</p>;
    render(
      <CatalogProvider globals={{ scheme: "auto" }}>
        <Shown />
      </CatalogProvider>,
    );
    expect(screen.getByText("light")).toBeDefined();
    act(() => os.turn(true));
    expect(screen.getByText("dark")).toBeDefined();
    cleanup();
    expect(os.listeners.size).toBe(0);
  });
});
