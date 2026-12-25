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
  nameIn,
  propDescription,
  toLocale,
} from "../src/stories/messages";
import type { Locale } from "../src/stories/messages";
import { toScheme } from "../src/stories/scheme";
import { speciesArgTypes, speciesDocs } from "../src/stories/speciesDocs";

// The languages and the color schemes of the catalog (specs/001-spinner-core, FR-047 and FR-048).

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;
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
    expect(toLocale("ja")).toBe("ja");
    for (const value of [undefined, "", "fr", "toString", 1]) expect(toLocale(value)).toBe("en");
  });

  it("has no Japanese in the English texts, and Japanese in every Japanese sentence", () => {
    for (const [path, text] of texts(MESSAGES.en)) expect(text, path).not.toMatch(JAPANESE);
    for (const [path, text] of texts(MESSAGES.ja)) {
      expect(text.trim(), path).not.toBe("");
      if (/^\.(stories|props|core)/.test(path)) expect(text, path).toMatch(JAPANESE);
    }
  });

  it.each(locales)("describes every prop that has a control (%s)", (locale) => {
    const first = species[0];
    if (!first) throw new Error("no species");
    for (const name of Object.keys({ ...spinnerArgTypes, ...speciesArgTypes(first) })) {
      expect(propDescription(locale, name), name).toBeTruthy();
    }
    expect(propDescription(locale, "constructor", "as given")).toBe("as given");
  });

  it.each(species.map((s) => [s.id, s] as const))(
    "%s is described in one language at a time, with the scientific name in both",
    (_, info) => {
      const [en, ja] = [speciesDocs(info, "en"), speciesDocs(info, "ja")];
      expect(en).not.toMatch(JAPANESE);
      expect(en).toContain(`*${info.scientificName}*`);
      expect(ja).toContain(`*${info.scientificName}*`);
      for (const item of [...info.behaviors, ...info.morphs]) {
        expect(en).toContain(item.nameEn);
        expect(ja).toContain(item.nameJa);
        expect(item.nameJa, item.id).toMatch(JAPANESE);
      }
      for (const behavior of info.behaviors) {
        expect(en).toContain(behavior.descriptionEn);
        expect(ja).toContain(behavior.descriptionJa);
        expect(ja).not.toContain(behavior.descriptionEn);
      }
    },
  );

  it("names and describes every story of a species in both languages", () => {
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
    expect(names).toEqual(species.map((s) => nameIn(locale, s)));
    const captions = [...container.querySelectorAll("p")].map((p) => p.textContent).join("\n");
    if (locale === "en") expect(captions).not.toMatch(JAPANESE);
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
