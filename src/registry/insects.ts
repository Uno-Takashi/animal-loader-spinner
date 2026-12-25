// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { RHINOCEROS_BEETLE_INFO, RhinocerosBeetleSpinner } from "../insects/rhinoceros-beetle.js";

/** The metadata of the insects, ordered by spec number. */
export const INSECTS = [RHINOCEROS_BEETLE_INFO] as const satisfies readonly SpeciesInfo[];

/** IDs of the insects. */
export type InsectId = (typeof INSECTS)[number]["id"];

/** Props of `InsectSpinner`. */
export type InsectSpinnerByNameProps = SpinnerByNameProps<InsectId>;

const SPINNERS: Record<InsectId, AnySpinner> = {
  "rhinoceros-beetle": RhinocerosBeetleSpinner as AnySpinner,
};

/**
 * Picks one of the insects by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `RhinocerosBeetleSpinner`) makes the bundle smaller.
 */
export function InsectSpinner(props: InsectSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
