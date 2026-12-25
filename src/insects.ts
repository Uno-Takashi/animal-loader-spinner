// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the insects.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { INSECTS, InsectSpinner } from "./registry/insects.js";
export type { InsectId, InsectSpinnerByNameProps } from "./registry/insects.js";

// The species, in spec number order.
export * from "./insects/rhinoceros-beetle.js";
