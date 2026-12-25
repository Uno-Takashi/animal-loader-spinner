// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the birds.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { BIRDS, BirdSpinner } from "./registry/birds.js";
export type { BirdId, BirdSpinnerByNameProps } from "./registry/birds.js";

// The species, in spec number order.
export * from "./birds/humboldt-penguin.js";
