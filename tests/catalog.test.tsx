import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GROUPS } from "../src/core/groups";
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
import type { SpeciesTranslations } from "../src/stories/speciesTexts";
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
/**
 * Names that many species share, by their English name, in zh-CN, ko, es, fr, de and pt-BR. A name whose
 * words depend on the group (a young bird is a "Jungvogel", a young snake is not) has the group before it.
 */
const SHARED_NAMES = new Map([
  ["walk", ["行走", "걷기", "Caminar", "Marcher", "Gehen", "Andar"]],
  ["swim", ["游泳", "헤엄치기", "Nadar", "Nager", "Schwimmen", "Nadar"]],
  ["normal", ["原色", "노멀", "Normal", "Normal", "Normal", "Normal"]],
  ["albino", ["白化", "알비노", "Albino", "Albinos", "Albino", "Albino"]],
  ["birds/adult", ["成鸟", "성조", "Adulto", "Adulte", "Altvogel", "Adulto"]],
  ["birds/juvenile", ["幼鸟", "유조", "Juvenil", "Juvénile", "Jungvogel", "Juvenil"]],
]);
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

  it("a name that many species share has the same wording in all of them", async () => {
    // "Normal" of "Normal (wild type)", "swim" of "Swimming"
    const word = (name: string) => name.split(/\s*[(（]/)[0] ?? "";
    const base = (nameEn: string) =>
      word(nameEn)
        .toLowerCase()
        .replace(/^(walk|swim)m?ing$/, "$1");
    const languages = ["zh-CN", "ko", "es", "fr", "de", "pt-BR"] as const;
    const used = new Set<string>();
    const first = new Map<string, { id: string; names: string[] }>();
    // From the files and not from the registry, so that a species that is not registered yet is checked too.
    for (const file of readdirSync("src/stories/translations")) {
      if (file === "index.ts") continue;
      const id = file.replace(/\.ts$/, "");
      const group = GROUPS.find((name) => existsSync(`src/${name}/${id}.tsx`));
      const component = (await import(`../src/${group}/${id}.tsx`)) as object;
      const info = Object.entries(component).find(([key]) => key.endsWith("_INFO"))?.[1];
      const { behaviors, morphs } = info as SpeciesInfo;
      const translations = (await import(`../src/stories/translations/${id}.ts`)) as object;
      const byLanguage = Object.values(translations)[0] as SpeciesTranslations;
      const own = languages.map((language) => byLanguage[language]);
      for (const [{ nameEn, nameJa }, names] of [
        ...behaviors.map((b) => [b, own.map((t) => t.behaviors[b.id]?.name ?? "")] as const),
        ...morphs.map((m) => [m, own.map((t) => t.morphs[m.id] ?? "")] as const),
      ]) {
        const key = [`${group}/${base(nameEn)}`, base(nameEn)].find((k) => SHARED_NAMES.has(k));
        if (!key) continue;
        used.add(key);
        expect.soft(names.map(word), `${id}: ${nameEn}`).toEqual(SHARED_NAMES.get(key));
        // What stands in the parenthesis is the same too where it is in English and in Japanese.
        const both = `${nameEn} / ${nameJa}`;
        const other = first.get(both) ?? { id, names };
        first.set(both, other);
        expect.soft(names, `${id} and ${other.id}: ${nameEn}`).toEqual(other.names);
      }
    }
    expect([...used].sort()).toEqual([...SHARED_NAMES.keys()].sort());
  });

  it("an apostrophe in or after a word is the curved one (’)", async () => {
    // From the files, so that a species that is not registered yet is checked too.
    for (const folder of ["messages", "translations"]) {
      for (const file of readdirSync(`src/stories/${folder}`)) {
        if (file === "index.ts") continue;
        const name = file.replace(/\.ts$/, "");
        const content = (await import(`../src/stories/${folder}/${name}.ts`)) as object;
        for (const [path, text] of texts(content))
          expect.soft(text, `${folder}/${file}${path}`).not.toMatch(/\p{L}'/u);
      }
    }
  });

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
        <Gallery {...gallery.args} {...AllSpecies.args} perPage={species.length} />
      </CatalogProvider>,
    );
    const names = [...container.querySelectorAll("h2")].map((heading) => heading.textContent);
    expect(names).toEqual(species.map((s) => speciesTexts(locale, s).name));
    const captions = [...container.querySelectorAll("p")].map((p) => p.textContent).join("\n");
    expect(captions).not.toMatch(SCRIPT[locale].not);
    for (const { scientificName } of species) expect(captions).toContain(scientificName);
  });

  it("a name in the Gallery is a link to the page of its species, in the same language", () => {
    system(false);
    const Gallery = gallery.component;
    const onOpen = vi.fn();
    render(
      <CatalogProvider globals={{ locale: "ja" }}>
        <Gallery {...gallery.args} onOpen={onOpen} />
      </CatalogProvider>,
    );
    const [gecko] = species;
    if (!gecko) throw new Error("no species");
    const link = screen.getByRole("link", { name: gecko.nameJa });
    expect(link.getAttribute("href")).toBe(
      "./?path=/docs/reptiles-leopardgecko--docs&globals=locale:ja",
    );
    // The catalog is around the frame the Gallery is in
    expect(link.getAttribute("target")).toBe("_top");
    expect(fireEvent.click(link)).toBe(false);
    expect(onOpen.mock.calls).toEqual([["reptiles-leopardgecko--docs"]]);
    fireEvent.click(link, { ctrlKey: true });
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  describe("The pages and the groups of the Gallery", () => {
    const Gallery = gallery.component;
    /** Renders the Gallery and returns the names on it. */
    const open = (args: Partial<Parameters<typeof Gallery>[0]> = {}) => {
      system(false);
      cleanup();
      const { container } = render(<Gallery {...gallery.args} {...args} />);
      return [...container.querySelectorAll("h2")].map((heading) => heading.textContent);
    };
    const namesOf = (group: string) =>
      species.filter((s) => s.group === group).map((s) => s.nameEn);
    const last = Math.ceil(species.length / gallery.args.perPage);

    it("a page has at most 30 species, and the pages together have every species once, in order", () => {
      const pages = Array.from({ length: last }, (_, i) => open({ page: i + 1 }));
      for (const page of pages) {
        expect(page.length).toBeGreaterThan(0);
        expect(page.length).toBeLessThanOrEqual(30);
      }
      expect(pages.flat()).toEqual(species.map((s) => s.nameEn));
    });

    it("the buttons above and below the list change the page", () => {
      const onShow = vi.fn();
      open({ page: 2, onShow });
      expect(screen.getAllByRole("navigation", { name: "Pages" })).toHaveLength(1);
      expect(screen.getAllByRole("button", { current: "page" })).toHaveLength(2);
      for (const current of screen.getAllByRole("button", { current: "page" }))
        expect(current.textContent).toBe("2");
      for (const name of ["Previous", "Next", String(last)])
        for (const button of screen.getAllByRole("button", { name })) fireEvent.click(button);
      expect(onShow.mock.calls.flat()).toEqual([1, 1, 3, 3, last, last].map((page) => ({ page })));
    });

    it("the pages end at the first and the last, whatever is asked for", () => {
      const [first, end] = [open(), open({ page: last })];
      const disabled = () =>
        screen
          .getAllByRole<HTMLButtonElement>("button")
          .flatMap((b) => (b.disabled ? [b.textContent] : []));
      expect(disabled()).toEqual(["Next", "Next"]);
      expect(open({ page: last + 1 })).toEqual(end);
      for (const page of [0, -1, Number.NaN]) expect(open({ page })).toEqual(first);
      expect(disabled()).toEqual(["Previous", "Previous"]);
    });

    it("there are no buttons for pages when one page is enough", () => {
      expect(open({ perPage: species.length })).toHaveLength(species.length);
      expect(screen.queryByRole("navigation")).toBeNull();
      expect(screen.queryByRole("button", { name: "Next" })).toBeNull();
    });

    it("a group shows its species alone, in order, over as many pages as they need", () => {
      for (const group of GROUPS) {
        const names = namesOf(group);
        expect(open({ group, perPage: species.length }), group).toEqual(names);
        expect(open({ group, perPage: 1, page: 999 }), group).toEqual(names.slice(-1));
        if (names.length > 1)
          expect(screen.getByRole("navigation").textContent).toContain(
            `${names.length}–${names.length} / ${names.length}`,
          );
      }
    });

    it("the buttons of the groups say how many species they have, and start at the first page", () => {
      const onShow = vi.fn();
      open({ group: "birds", page: 2, perPage: 1, onShow });
      const buttons = within(screen.getByRole("group", { name: "Filter by group" })).getAllByRole(
        "button",
      );
      expect(buttons.map((b) => b.textContent)).toEqual([
        `All ${species.length}`,
        ...GROUPS.map((group) => `${MESSAGES.en.groups[group]} ${namesOf(group).length}`),
      ]);
      expect(screen.getByRole("button", { pressed: true }).textContent).toMatch(/^Birds /);
      for (const button of buttons) fireEvent.click(button);
      expect(onShow.mock.calls.flat()).toEqual(
        ["all", ...GROUPS].map((group) => ({ group, page: 1 })),
      );
    });

    it("a group that does not exist, from an old or mistyped link, shows every species", () => {
      expect(open({ group: "dragons" as "all" })).toEqual(open());
      expect(screen.getByRole("button", { pressed: true }).textContent).toMatch(/^All /);
    });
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
