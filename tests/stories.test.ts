import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GROUPS } from "../src/core/groups";
import { SPECIES } from "../src/registry/all";
import { speciesDocsId } from "../src/stories/speciesDocs";

// The catalog pages of the species (specs/001-spinner-core, FR-021 and SC-010).
//
// Storybook makes a story's id from the `title` and the name of the export, as written in the
// source: `Reptiles/LeopardGecko` and `Showcase` give `reptiles-leopardgecko--showcase`. The capture
// commands in AGENTS.md and in the add-species skill, and scripts/capture.mjs, rely on these ids, so
// the title and the exports are read here as text, the way Storybook's index reads them.

const pascal = (id: string) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("Species stories", () => {
  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "%s has a story file with the title and the stories the story ids come from",
    (id, species) => {
      const name = pascal(id);
      const group = GROUPS.find((folder) => existsSync(`src/${folder}/${id}.stories.tsx`));
      expect(group, `${id}.stories.tsx`).toBeDefined();
      if (!group) return;
      const file = `src/${group}/${id}.stories.tsx`;
      const source = readFileSync(file, "utf8");

      expect(source).toContain(`title: "${pascal(group)}/${name}"`);
      // The page the Gallery links to
      expect(source).toContain('tags: ["autodocs"]');
      expect(speciesDocsId(species)).toBe(`${group}-${name.toLowerCase()}--docs`);
      for (const story of ["Playground", "Mono", "Showcase", "Behaviors"]) {
        expect(source, story).toMatch(new RegExp(`^export const ${story}\\b`, "m"));
      }
      // All the morphs side by side (SC-010). With a single morph there is nothing to compare.
      expect(/^export const Morphs\b/m.test(source), "Morphs").toBe(species.morphs.length > 1);
    },
  );
});
