// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the mollusks.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { MOLLUSKS, MolluskSpinner } from "./registry/mollusks.js";
export type { MolluskId, MolluskSpinnerByNameProps } from "./registry/mollusks.js";

// The species, in spec number order.
export * from "./mollusks/common-octopus.js";
export * from "./mollusks/garden-snail.js";
export * from "./mollusks/common-cuttlefish.js";
export * from "./mollusks/chambered-nautilus.js";
