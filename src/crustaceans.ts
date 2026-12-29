// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

// Every name of the crustaceans.
export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { CRUSTACEANS, CrustaceanSpinner } from "./registry/crustaceans.js";
export type { CrustaceanId, CrustaceanSpinnerByNameProps } from "./registry/crustaceans.js";

// The species, in spec number order.
export * from "./crustaceans/hermit-crab.js";
export * from "./crustaceans/fiddler-crab.js";
export * from "./crustaceans/cleaner-shrimp.js";
export * from "./crustaceans/american-lobster.js";
