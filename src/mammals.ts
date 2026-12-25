// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the mammals.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { MAMMALS, MammalSpinner } from "./registry/mammals.js";
export type { MammalId, MammalSpinnerByNameProps } from "./registry/mammals.js";

// The species, in spec number order.
export * from "./mammals/cat.js";
