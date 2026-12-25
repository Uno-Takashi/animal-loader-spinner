import { execFileSync, spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

// scripts/gen-registry.mjs on a small repository of its own with two groups, which this repository may not
// have. That the committed files are what it generates is checked in tests/species.test.ts.

const file = (id: string, group: string, spec: string, extra = "") => {
  const name = id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  const info = `${id.replaceAll("-", "_").toUpperCase()}_INFO`;
  return `import type { SpeciesInfo } from "../core/types.js";
export const ${info} = {
  id: "${id}",
  group: "${group}",
  nameJa: "${id}",
  nameEn: "${name}",
  scientificName: "Genus species",
  behaviors: [{ id: "walk", nameJa: "歩く", nameEn: "Walk", descriptionJa: "", descriptionEn: "", cycleSeconds: 2 }],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "${spec}",
} as const satisfies SpeciesInfo;
export type { AnimalSpinnerProps } from "../core/types.js";
export type ${name}Morph = "normal";
export type ${name}Behavior = "walk";
export function ${name}Spinner() {
  return null;
}
${extra}`;
};

describe("scripts/gen-registry.mjs", () => {
  let root = "";
  const write = (path: string, text: string) => writeFileSync(join(root, path), text);
  const read = (path: string) => readFileSync(join(root, path), "utf8");
  const generate = (...args: string[]) =>
    spawnSync("node", ["scripts/gen-registry.mjs", ...args], { cwd: root, encoding: "utf8" });

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "registry-test-"));
    for (const dir of ["scripts", "src/core", "src/reptiles", "src/amphibians"]) {
      mkdirSync(join(root, dir), { recursive: true });
    }
    cpSync("scripts/gen-registry.mjs", join(root, "scripts/gen-registry.mjs"));
    symlinkSync(resolve("node_modules"), join(root, "node_modules"));
    write(
      "src/core/groups.ts",
      'export const GROUPS = ["reptiles", "amphibians"] as const;\nexport const SINGULAR = { reptiles: "Reptile", amphibians: "Amphibian" };\n',
    );
    write(
      "package.json",
      '{ "name": "pkg", "type": "module", "repository": { "url": "git+https://example.com/a/b.git" } }\n',
    );
    write("README.md", "# pkg\n\n<!-- species:start -->\n<!-- species:end -->\n");
    write("src/reptiles/tokay-gecko.tsx", file("tokay-gecko", "reptiles", "002-tokay-gecko"));
    write("src/amphibians/axolotl.tsx", file("axolotl", "amphibians", "003-axolotl"));
    write("src/reptiles/corn-snake.tsx", file("corn-snake", "reptiles", "004-corn-snake"));
  });
  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it("writes an entry and a registry per group, each with its own species only (FR-044)", () => {
    expect(generate().stderr).toBe("");
    const amphibians = read("src/amphibians.ts") + read("src/registry/amphibians.ts");
    expect(amphibians).toContain('export * from "./amphibians/axolotl.js";');
    expect(amphibians).toContain("export const AMPHIBIANS = [AXOLOTL_INFO]");
    expect(amphibians).toContain("export type AmphibianId");
    expect(amphibians).toContain("export function AmphibianSpinner(");
    expect(amphibians).not.toMatch(/reptile|gecko|snake/i);
    const reptiles = read("src/reptiles.ts") + read("src/registry/reptiles.ts");
    expect(reptiles).toContain("export function ReptileSpinner(");
    expect(reptiles).not.toMatch(/amphibian|axolotl/i);
  });

  it("the package's entry has every group, and SPECIES goes group by group, by spec number within each", () => {
    generate();
    expect(read("src/index.ts")).toMatch(
      /export \* from "\.\/reptiles\.js";\nexport \* from "\.\/amphibians\.js";/,
    );
    const all = read("src/registry/all.ts").replaceAll(/\s+/g, " ");
    expect(all).toMatch(/SPECIES = \[ ?TOKAY_GECKO_INFO, CORN_SNAKE_INFO, AXOLOTL_INFO,? ?\]/);
  });

  it("the README gets one table per group", () => {
    generate();
    const readme = read("README.md");
    expect(readme.match(/^### .+$/gm)).toEqual(["### Reptiles", "### Amphibians"]);
    expect(readme).toContain("`pkg/amphibians/<id>`");
    const [reptiles = "", amphibians = ""] = readme.split("### Amphibians");
    expect(reptiles).toContain("TokayGeckoSpinner");
    expect(reptiles).not.toContain("AxolotlSpinner");
    expect(amphibians).toContain("https://example.com/a/b/blob/main/specs/003-axolotl/spec.md");
  });

  it("--check passes on what was generated, also with a species not registered yet, and writes nothing", () => {
    generate();
    write("src/amphibians/newt.tsx", file("newt", "amphibians", "005-newt"));
    const before = read("src/amphibians.ts");
    const result = generate("--check");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("not registered yet: newt");
    expect(read("src/amphibians.ts")).toBe(before);
  });

  it("--check fails on a stale entry and on a registered species without a file", () => {
    generate();
    write("src/reptiles.ts", `${read("src/reptiles.ts")}// edited\n`);
    const stale = generate("--check");
    expect(stale.status).toBe(1);
    expect(stale.stderr).toContain("src/reptiles.ts is stale");
    rmSync(join(root, "src/amphibians/axolotl.tsx"));
    const missing = generate("--check");
    expect(missing.status).toBe(1);
    expect(missing.stderr).toContain("amphibians/axolotl");
  });

  it.each([
    [
      "a group that is not the folder",
      "axolotl",
      file("axolotl", "reptiles", "003-axolotl"),
      "the group (reptiles) and the folder (amphibians) do not match",
    ],
    [
      "an id that is not the file name",
      "axolotl",
      file("newt", "amphibians", "003-newt"),
      "do not match: expected newt.tsx",
    ],
    [
      "a spec number that is taken",
      "axolotl",
      file("axolotl", "amphibians", "002-axolotl"),
      "Two species have the spec number 002",
    ],
  ])("stops on %s, before writing", (_what, name, source, message) => {
    write(`src/amphibians/${name}.tsx`, source);
    const result = generate();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(message);
    expect(() => read("src/index.ts")).toThrow();
  });

  it("lists the catalog's translations, and does not register a species without them (FR-047)", () => {
    const folder = "src/stories/translations";
    mkdirSync(join(root, folder), { recursive: true });
    for (const id of ["tokay-gecko", "axolotl"]) write(`${folder}/${id}.ts`, "");
    const missing = generate();
    expect(missing.status).toBe(1);
    expect(missing.stderr).toContain(`${folder}/corn-snake.ts`);
    expect(() => read("src/index.ts")).toThrow();
    write(`${folder}/corn-snake.ts`, "");
    expect(generate().status).toBe(0);
    expect(read(`${folder}/index.ts`)).toContain('["corn-snake", cornSnake]');
  });

  it("--check --all fails while a species is not registered, for the release", () => {
    generate();
    expect(generate("--check", "--all").status).toBe(0);
    write("src/reptiles/gila-monster.tsx", file("gila-monster", "reptiles", "005-gila-monster"));
    expect(generate("--check").status).toBe(0);
    const all = generate("--check", "--all");
    expect(all.status).toBe(1);
    expect(all.stdout).toContain("gila-monster");
  });

  it("names a group's component after the singular that is written down, not after a rule", () => {
    write(
      "src/core/groups.ts",
      'export const GROUPS = ["octopuses"] as const;\nexport const SINGULAR = { octopuses: "Octopus" };\n',
    );
    mkdirSync(join(root, "src/octopuses"));
    write(
      "src/octopuses/mimic-octopus.tsx",
      file("mimic-octopus", "octopuses", "005-mimic-octopus"),
    );
    expect(generate().stderr).toBe("");
    expect(read("src/registry/octopuses.ts")).toContain("export function OctopusSpinner(");
  });

  it("refuses a species file that does not export the type of the props", () => {
    const source = read("src/amphibians/axolotl.tsx");
    write(
      "src/amphibians/axolotl.tsx",
      source.replace(/export type \{ AnimalSpinnerProps.*\n/, ""),
    );
    expect(generate().stderr).toContain("AnimalSpinnerProps");
  });

  it("refuses an argument it does not know, before writing", () => {
    expect(generate("--chek").status).toBe(2);
    expect(() => read("src/index.ts")).toThrow();
  });

  it("the generated files type-check", () => {
    cpSync("src/core/types.ts", join(root, "src/core/types.ts"));
    cpSync("src/core/byName.ts", join(root, "src/core/byName.ts"));
    write(
      "src/core/groups.ts",
      `${read("src/core/groups.ts")}export type AnimalGroup = (typeof GROUPS)[number];\n`,
    );
    generate();
    cpSync("tsconfig.json", join(root, "tsconfig.json"));
    expect(() =>
      execFileSync("node", ["node_modules/typescript/bin/tsc", "--noEmit", "-p", "."], {
        cwd: root,
        stdio: "pipe",
      }),
    ).not.toThrow();
  });
});
