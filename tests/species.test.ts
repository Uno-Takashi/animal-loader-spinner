import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as api from "../src/index";
import { SPECIES } from "../src/species";

// 種のメタデータ（specs/001-spinner-core/data-model.md の SpeciesInfo）。

const pascal = (id: string) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("種の登録（生成物）", () => {
  it("src/species.ts · src/spinners/registry.ts · src/index.ts が、種のファイルから作り直したものと同じ", () => {
    // 古ければ、スクリプトが 0 以外で終わって例外になる（pnpm run registry で作り直す）
    execFileSync("node", ["scripts/gen-registry.mjs", "--check"], { stdio: "pipe" });
  });
});

describe("SPECIES", () => {
  it("1 種以上あり、識別子が重複しない", () => {
    expect(SPECIES.length).toBeGreaterThan(0);
    expect(new Set(SPECIES.map((s) => s.id)).size).toBe(SPECIES.length);
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))("%s は全項目を持つ", (_id, species) => {
    expect(species.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    for (const key of ["nameJa", "nameEn", "scientificName", "behaviorJa", "behaviorEn"] as const) {
      expect(species[key].trim().length, key).toBeGreaterThan(0);
    }
    // 学名は「属名 種小名」
    expect(species.scientificName).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
  });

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
