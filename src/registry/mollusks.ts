// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { COMMON_OCTOPUS_INFO, CommonOctopusSpinner } from "../mollusks/common-octopus.js";
import { GARDEN_SNAIL_INFO, GardenSnailSpinner } from "../mollusks/garden-snail.js";
import { COMMON_CUTTLEFISH_INFO, CommonCuttlefishSpinner } from "../mollusks/common-cuttlefish.js";
import {
  CHAMBERED_NAUTILUS_INFO,
  ChamberedNautilusSpinner,
} from "../mollusks/chambered-nautilus.js";

/** The metadata of the mollusks, ordered by spec number. */
export const MOLLUSKS = [
  COMMON_OCTOPUS_INFO,
  GARDEN_SNAIL_INFO,
  COMMON_CUTTLEFISH_INFO,
  CHAMBERED_NAUTILUS_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the mollusks. */
export type MolluskId = (typeof MOLLUSKS)[number]["id"];

/** Props of `MolluskSpinner`. */
export type MolluskSpinnerByNameProps = SpinnerByNameProps<MolluskId>;

const SPINNERS: Record<MolluskId, AnySpinner> = {
  "common-octopus": CommonOctopusSpinner as AnySpinner,
  "garden-snail": GardenSnailSpinner as AnySpinner,
  "common-cuttlefish": CommonCuttlefishSpinner as AnySpinner,
  "chambered-nautilus": ChamberedNautilusSpinner as AnySpinner,
};

/**
 * Picks one of the mollusks by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `CommonOctopusSpinner`) makes the bundle smaller.
 */
export function MolluskSpinner(props: MolluskSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
