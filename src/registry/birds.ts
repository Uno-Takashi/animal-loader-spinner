// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { HUMBOLDT_PENGUIN_INFO, HumboldtPenguinSpinner } from "../birds/humboldt-penguin.js";

/** The metadata of the birds, ordered by spec number. */
export const BIRDS = [HUMBOLDT_PENGUIN_INFO] as const satisfies readonly SpeciesInfo[];

/** IDs of the birds. */
export type BirdId = (typeof BIRDS)[number]["id"];

/** Props of `BirdSpinner`. */
export type BirdSpinnerByNameProps = SpinnerByNameProps<BirdId>;

const SPINNERS: Record<BirdId, AnySpinner> = {
  "humboldt-penguin": HumboldtPenguinSpinner as AnySpinner,
};

/**
 * Picks one of the birds by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `HumboldtPenguinSpinner`) makes the bundle smaller.
 */
export function BirdSpinner(props: BirdSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
