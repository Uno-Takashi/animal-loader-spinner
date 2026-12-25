// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { CAT_INFO, CatSpinner } from "../mammals/cat.js";

/** The metadata of the mammals, ordered by spec number. */
export const MAMMALS = [CAT_INFO] as const satisfies readonly SpeciesInfo[];

/** IDs of the mammals. */
export type MammalId = (typeof MAMMALS)[number]["id"];

/** Props of `MammalSpinner`. */
export type MammalSpinnerByNameProps = SpinnerByNameProps<MammalId>;

const SPINNERS: Record<MammalId, AnySpinner> = {
  cat: CatSpinner as AnySpinner,
};

/**
 * Picks one of the mammals by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `CatSpinner`) makes the bundle smaller.
 */
export function MammalSpinner(props: MammalSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
