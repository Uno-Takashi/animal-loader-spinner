// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { AXOLOTL_INFO, AxolotlSpinner } from "../amphibians/axolotl.js";
import {
  RED_EYED_TREE_FROG_INFO,
  RedEyedTreeFrogSpinner,
} from "../amphibians/red-eyed-tree-frog.js";
import { BULLFROG_INFO, BullfrogSpinner } from "../amphibians/bullfrog.js";

/** The metadata of the amphibians, ordered by spec number. */
export const AMPHIBIANS = [
  AXOLOTL_INFO,
  RED_EYED_TREE_FROG_INFO,
  BULLFROG_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the amphibians. */
export type AmphibianId = (typeof AMPHIBIANS)[number]["id"];

/** Props of `AmphibianSpinner`. */
export type AmphibianSpinnerByNameProps = SpinnerByNameProps<AmphibianId>;

const SPINNERS: Record<AmphibianId, AnySpinner> = {
  axolotl: AxolotlSpinner as AnySpinner,
  "red-eyed-tree-frog": RedEyedTreeFrogSpinner as AnySpinner,
  bullfrog: BullfrogSpinner as AnySpinner,
};

/**
 * Picks one of the amphibians by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `AxolotlSpinner`) makes the bundle smaller.
 */
export function AmphibianSpinner(props: AmphibianSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
