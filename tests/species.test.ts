import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { SpeciesInfo } from "../src/core/types";
import * as api from "../src/index";
import { SPECIES } from "../src/species";

// 種のメタデータ（specs/001-spinner-core/data-model.md の SpeciesInfo）。

const pascal = (id: string) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("種の登録（生成物）", () => {
  it("src/species.ts · src/spinners/registry.ts · src/index.ts が、登録されている種のファイルから作り直したものと同じ", () => {
    // 古ければ、スクリプトが 0 以外で終わって例外になる（pnpm run registry で作り直す）。
    // まだ登録していない種のファイルがあるのは構わない（種を足す PR と、登録する PR を分けるため）。
    execFileSync("node", ["scripts/gen-registry.mjs", "--check"], { stdio: "pipe" });
  });
});

describe("種のファイルの書き方", () => {
  const files = readdirSync("src/spinners").filter(
    (file) => /^[A-Z]\w*\.tsx$/.test(file) && file !== "ReptileSpinner.tsx",
  );

  it.each(files.map((file) => [file] as const))(
    "%s: CSS のテンプレートリテラルに式を埋め込まない（使わない種の CSS を、利用側の配布物に残さない）",
    (file) => {
      const source = readFileSync(`src/spinners/${file}`, "utf8");
      const css = /const CSS = `([^`]*)`/.exec(source)?.[1];
      expect(css, "const CSS = `…` が無い").toBeDefined();
      expect(css).not.toContain("${");
    },
  );
});

describe("SPECIES", () => {
  it("1 種以上あり、識別子が重複しない", () => {
    expect(SPECIES.length).toBeGreaterThan(0);
    expect(new Set(SPECIES.map((s) => s.id)).size).toBe(SPECIES.length);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))("%s は全項目を持つ", (_id, species) => {
    expect(species.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    for (const key of ["nameJa", "nameEn", "scientificName"] as const) {
      expect(species[key].trim().length, key).toBeGreaterThan(0);
    }
    // 学名は「属名 種小名」
    expect(species.scientificName).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "%s は、行動とモルフを 1 つ以上持つ",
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
    "%s の仕様が specs/ にあり、番号順に並ぶ",
    (_id, species) => {
      expect(species.spec).toMatch(/^\d{3}-/);
      expect(species.spec.slice(4)).toBe(species.id);
      expect(existsSync(`specs/${species.spec}/spec.md`)).toBe(true);
    },
  );

  it("並びは仕様の番号順", () => {
    const specs = SPECIES.map((s) => s.spec);
    expect([...specs].sort()).toEqual(specs);
  });

  it.each(SPECIES.map((s) => [s.id] as const))("%s の部品を公開している", (id) => {
    const name = `${pascal(id)}Spinner`;
    expect(typeof (api as Record<string, unknown>)[name], name).toBe("function");
  });
});
