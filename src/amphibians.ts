// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the amphibians.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { AMPHIBIANS, AmphibianSpinner } from "./registry/amphibians.js";
export type { AmphibianId, AmphibianSpinnerByNameProps } from "./registry/amphibians.js";

// The species, in spec number order.
export * from "./amphibians/axolotl.js";
export * from "./amphibians/red-eyed-tree-frog.js";
export * from "./amphibians/bullfrog.js";
