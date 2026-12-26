// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the arachnids.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { ARACHNIDS, ArachnidSpinner } from "./registry/arachnids.js";
export type { ArachnidId, ArachnidSpinnerByNameProps } from "./registry/arachnids.js";

// The species, in spec number order.
export * from "./arachnids/earth-tiger.js";
export * from "./arachnids/peacock-spider.js";
