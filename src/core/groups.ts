/**
 * The groups of animals (specs/001-spinner-core/spec.md, FR-042). A group is a folder under `src/` with
 * one file per species, and a step of the import path. A group is added here together with its first
 * species. The scripts in `scripts/` read this file too, so it holds nothing but plain TypeScript that
 * Node.js can run by removing the types.
 */
export const GROUPS = [
  "reptiles",
  "amphibians",
  "mammals",
  "insects",
  "birds",
  "fishes",
  "arachnids",
  "mollusks",
  "jellyfishes",
  "crustaceans",
] as const;

/** The group of a species. */
export type AnimalGroup = (typeof GROUPS)[number];

/**
 * One animal of the group, as the public names have it: `Reptile` gives `ReptileSpinner` and `ReptileId`.
 * Written out, because no rule gives `Octopus` from `octopuses` and `Butterfly` from `butterflies`.
 */
export const SINGULAR: Record<AnimalGroup, string> = {
  reptiles: "Reptile",
  amphibians: "Amphibian",
  mammals: "Mammal",
  insects: "Insect",
  birds: "Bird",
  fishes: "Fish",
  arachnids: "Arachnid",
  mollusks: "Mollusk",
  jellyfishes: "Jellyfish",
  crustaceans: "Crustacean",
};
