// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { HERMIT_CRAB_INFO, HermitCrabSpinner } from "../crustaceans/hermit-crab.js";
import { FIDDLER_CRAB_INFO, FiddlerCrabSpinner } from "../crustaceans/fiddler-crab.js";
import { CLEANER_SHRIMP_INFO, CleanerShrimpSpinner } from "../crustaceans/cleaner-shrimp.js";
import { AMERICAN_LOBSTER_INFO, AmericanLobsterSpinner } from "../crustaceans/american-lobster.js";

/** The metadata of the crustaceans, ordered by spec number. */
export const CRUSTACEANS = [
  HERMIT_CRAB_INFO,
  FIDDLER_CRAB_INFO,
  CLEANER_SHRIMP_INFO,
  AMERICAN_LOBSTER_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the crustaceans. */
export type CrustaceanId = (typeof CRUSTACEANS)[number]["id"];

/** Props of `CrustaceanSpinner`. */
export type CrustaceanSpinnerByNameProps = SpinnerByNameProps<CrustaceanId>;

const SPINNERS: Record<CrustaceanId, AnySpinner> = {
  "hermit-crab": HermitCrabSpinner as AnySpinner,
  "fiddler-crab": FiddlerCrabSpinner as AnySpinner,
  "cleaner-shrimp": CleanerShrimpSpinner as AnySpinner,
  "american-lobster": AmericanLobsterSpinner as AnySpinner,
};

/**
 * Picks one of the crustaceans by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `HermitCrabSpinner`) makes the bundle smaller.
 */
export function CrustaceanSpinner(props: CrustaceanSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
