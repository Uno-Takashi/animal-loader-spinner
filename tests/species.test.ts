import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { createElement } from "react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import type { AnimalSpinnerProps, SpeciesInfo } from "../src/core/types";
import * as api from "../src/index";
import { GROUPS } from "../src/core/groups";
import { SPECIES } from "../src/registry/all";
import { expectDelaysApply, speciesCss, styleSelectors } from "./helpers";

// Species metadata (SpeciesInfo in specs/001-spinner-core/data-model.md).

const pascal = (id: string) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("Species registry (generated files)", () => {
  it("the entries (src/index.ts, src/<group>.ts) and src/registry/ match what is regenerated from the registered species files", () => {
    // If they are stale, the script exits non-zero and this throws (regenerate with
    // pnpm run registry).
    // Files of species that are not registered yet are fine (so that the PR adding a species and
    // the PR registering it can be separate).
    execFileSync("node", ["scripts/gen-registry.mjs", "--check"], { stdio: "pipe" });
  });

  it("the species table in the README says what the metadata says", () => {
    // The generator reads the metadata from the text of the species files; here it is the real objects.
    const readme = readFileSync("README.md", "utf8");
    const table = readme.slice(
      readme.indexOf("<!-- species:start -->"),
      readme.indexOf("<!-- species:end -->"),
    );
    const rows = table
      .split("\n")
      .filter((line) => line.startsWith("| ["))
      .map((line) =>
        line
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim()),
      );
    const list = (items: readonly { id: string; nameEn: string }[]) =>
      items.map((item) => `\`${item.id}\` (${item.nameEn})`).join("<br>");
    const specs = "https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs";
    expect(rows).toEqual(
      SPECIES.map((s) => [
        `[${s.nameEn}](${specs}/${s.spec}/spec.md)<br>${s.nameJa}`,
        `_${s.scientificName}_`,
        `\`${pascal(s.id)}Spinner\`<br>\`"${s.id}"\``,
        list(s.behaviors),
        list(s.morphs),
      ]),
    );
  });
});

describe("How species files are written", () => {
  // As `<group>/<id>`, from the folders and not from the registry.
  const files = GROUPS.flatMap((group) =>
    readdirSync(`src/${group}`)
      .filter((file) => file.endsWith(".tsx") && !file.endsWith(".stories.tsx"))
      .map((file) => `${group}/${file.replace(/\.tsx$/, "")}`),
  );

  it.each(files.map((file) => [file] as const))(
    "%s: no expressions embedded in the CSS template literal (keeps the CSS of unused species out of what the consumer ships)",
    (file) => {
      const source = readFileSync(`src/${file}.tsx`, "utf8");
      const css = /const CSS = `([^`]*)`/.exec(source)?.[1];
      expect(css, "const CSS = `…` is missing").toBeDefined();
      expect(css).not.toContain("${");
    },
  );

  it.each(files.map((file) => [file] as const))(
    "%s: no template literal with an expression anywhere in the code (a path built from a shared constant in a JSX prop keeps the whole artwork in every consumer bundle)",
    (file) => {
      const code = readFileSync(`src/${file}.tsx`, "utf8")
        .split("\n")
        .filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line))
        .join("\n");
      expect(code).not.toContain("${");
    },
  );

  // The tests every species has to pass run from the species' own test file. A file without one, or
  // one whose test does not call the contract, would go unchecked.
  it.each(files.map((file) => [file] as const))(
    "%s: its test runs the contract shared by every species",
    (file) => {
      const name = pascal(file.slice(file.indexOf("/") + 1));
      const test = `tests/${file}.test.tsx`;
      expect(existsSync(test), test).toBe(true);
      const info = /export const (\w+_INFO)\b/.exec(readFileSync(`src/${file}.tsx`, "utf8"))?.[1];
      expect(readFileSync(test, "utf8")).toMatch(
        new RegExp(`^ *describeSpinnerContract\\(${name}Spinner, ${info}, \\{`, "m"),
      );
    },
  );

  it("every species file has a CSS prefix of its own (class and keyframes names are shared across the whole document)", () => {
    const prefixes = files.map((file) => {
      const found = [
        ...readFileSync(`src/${file}.tsx`, "utf8").matchAll(/\bprefix="([^"]*)"/g),
      ].map((m) => m[1] ?? "");
      expect(found.length, `prefix="…" in ${file}`).toBe(1);
      return found[0] ?? "";
    });
    for (const prefix of prefixes) expect(prefix).toMatch(/^[a-z]+$/);
    expect([...new Set(prefixes)]).toEqual(prefixes);
  });

  it("every per-species spec in specs/ has a species file, and every species file its spec (FR-011)", () => {
    // From the files and not from the registry: a species may be merged before the PR that registers it.
    const written = files.map(
      (file) => /\bspec: "([^"]+)"/.exec(readFileSync(`src/${file}.tsx`, "utf8"))?.[1],
    );
    const specs = readdirSync("specs").filter(
      (dir) =>
        /^\d{3}-/.test(dir) && dir !== "001-spinner-core" && existsSync(`specs/${dir}/spec.md`),
    );
    expect(specs.length).toBeGreaterThan(0);
    expect(written.sort()).toEqual(specs.sort());
  });

  // Listed from the files and not from the registry, so that a species that is not registered yet
  // is checked too.
  it.each(files.map((file) => [file] as const))(
    "%s: rendered in every behavior and morph, every selector of its CSS selects an element and no animation-delay is reset by the animation shorthand",
    async (file) => {
      const [group, id] = file.split("/");
      const exports = (await import(`../src/${group}/${id}.tsx`)) as Record<string, unknown>;
      const named = (suffix: string) =>
        Object.entries(exports)
          .filter(([key]) => key.endsWith(suffix))
          .map(([, value]) => value);
      const [info, ...otherInfos] = named("_INFO") as SpeciesInfo[];
      const [Spinner, ...otherSpinners] = named("Spinner") as ComponentType<AnimalSpinnerProps>[];
      expect(info && Spinner, "exports <SPECIES>_INFO and <Species>Spinner").toBeTruthy();
      expect([...otherInfos, ...otherSpinners]).toEqual([]);
      // The file is the species' own entry, so whatever it exports is public (FR-043)
      expect(Object.keys(exports)).toHaveLength(2);
      if (!info || !Spinner) return;

      let unmatched: string[] | undefined;
      for (const behavior of info.behaviors) {
        for (const morph of info.morphs) {
          const { container, unmount } = render(
            createElement(Spinner, { behavior: behavior.id, morph: morph.id }),
          );
          const frame = container.firstElementChild as HTMLElement;
          expect(frame.getAttribute("data-behavior")).toBe(behavior.id);
          expect(frame.getAttribute("data-morph")).toBe(morph.id);
          // A delay written where the shorthand resets it is in the CSS text and does nothing
          expectDelaysApply(frame);
          unmatched = (unmatched ?? styleSelectors(speciesCss(frame))).filter(
            (selector) => frame.querySelector(selector) === null,
          );
          unmount();
        }
      }
      // A rule whose selector is on no element in any behavior or morph styles and moves nothing
      expect(unmatched).toEqual([]);
    },
  );
});

describe("SPECIES", () => {
  it("has at least one species, and no duplicate ids", () => {
    expect(SPECIES.length).toBeGreaterThan(0);
    expect(new Set(SPECIES.map((s) => s.id)).size).toBe(SPECIES.length);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))("%s has every field", (_id, species) => {
    expect(species.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    for (const key of ["nameJa", "nameEn", "scientificName"] as const) {
      expect(species[key].trim().length, key).toBeGreaterThan(0);
    }
    // The scientific name is "Genus species"
    expect(species.scientificName).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "%s has at least one behavior and at least one morph",
    (_id, species) => {
      const info: SpeciesInfo = species;
      expect(info.behaviors.length).toBeGreaterThan(0);
      expect(info.morphs.length).toBeGreaterThan(0);
      for (const behavior of info.behaviors) {
        expect(behavior.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
        for (const key of ["nameJa", "nameEn", "descriptionJa", "descriptionEn"] as const) {
          expect(behavior[key].trim().length, `${behavior.id}.${key}`).toBeGreaterThan(0);
        }
        expect(behavior.cycleSeconds).toBeGreaterThanOrEqual(2);
        expect(behavior.cycleSeconds).toBeLessThanOrEqual(6);
      }
      for (const morph of info.morphs) {
        expect(morph.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
        expect(morph.nameJa.trim().length, `${morph.id}.nameJa`).toBeGreaterThan(0);
        expect(morph.nameEn.trim().length, `${morph.id}.nameEn`).toBeGreaterThan(0);
      }
      expect(new Set(info.behaviors.map((b) => b.id)).size).toBe(info.behaviors.length);
      expect(new Set(info.morphs.map((m) => m.id)).size).toBe(info.morphs.length);
    },
  );

  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "the spec for %s is in specs/ and is ordered by number",
    (_id, species) => {
      expect(species.spec).toMatch(/^\d{3}-/);
      expect(species.spec.slice(4)).toBe(species.id);
      expect(existsSync(`specs/${species.spec}/spec.md`)).toBe(true);
    },
  );

  it("the order goes group by group, and follows the spec numbers within each", () => {
    const order = SPECIES.map((s) => `${GROUPS.indexOf(s.group)} ${s.spec}`);
    expect([...order].sort()).toEqual(order);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "%s is the same component and metadata from the package, from its group and from its own file (FR-043)",
    async (id, species) => {
      const own = (await import(`../src/${species.group}/${id}.tsx`)) as Record<string, unknown>;
      const group = (await import(`../src/${species.group}.ts`)) as Record<string, unknown>;
      expect(typeof own[`${pascal(id)}Spinner`]).toBe("function");
      for (const [name, value] of Object.entries(own)) {
        expect(group[name], name).toBe(value);
        expect((api as Record<string, unknown>)[name], name).toBe(value);
      }
    },
  );

  it.each(GROUPS)(
    "the entry of the %s holds the species of that group only (FR-044)",
    async (group) => {
      const entry = (await import(`../src/${group}.ts`)) as Record<string, unknown>;
      const members = SPECIES.filter((s) => s.group === group);
      expect(members.length).toBeGreaterThan(0);
      expect(entry[group.toUpperCase().replaceAll("-", "_")]).toEqual(members);
      // One component per species, and the one that picks a species by name
      const components = Object.keys(entry).filter((name) => name.endsWith("Spinner"));
      expect(components).toHaveLength(members.length + 1);
    },
  );
});
