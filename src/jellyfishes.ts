// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the jellyfishes.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { JELLYFISHES, JellyfishSpinner } from "./registry/jellyfishes.js";
export type { JellyfishId, JellyfishSpinnerByNameProps } from "./registry/jellyfishes.js";

// The species, in spec number order.
export * from "./jellyfishes/moon-jellyfish.js";
