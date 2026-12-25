// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { MOON_JELLYFISH_INFO, MoonJellyfishSpinner } from "../jellyfishes/moon-jellyfish.js";

/** The metadata of the jellyfishes, ordered by spec number. */
export const JELLYFISHES = [MOON_JELLYFISH_INFO] as const satisfies readonly SpeciesInfo[];

/** IDs of the jellyfishes. */
export type JellyfishId = (typeof JELLYFISHES)[number]["id"];

/** Props of `JellyfishSpinner`. */
export type JellyfishSpinnerByNameProps = SpinnerByNameProps<JellyfishId>;

const SPINNERS: Record<JellyfishId, AnySpinner> = {
  "moon-jellyfish": MoonJellyfishSpinner as AnySpinner,
};

/**
 * Picks one of the jellyfishes by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `MoonJellyfishSpinner`) makes the bundle smaller.
 */
export function JellyfishSpinner(props: JellyfishSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
