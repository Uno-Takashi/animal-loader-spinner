// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { EARTH_TIGER_INFO, EarthTigerSpinner } from "../arachnids/earth-tiger.js";
import { PEACOCK_SPIDER_INFO, PeacockSpiderSpinner } from "../arachnids/peacock-spider.js";

/** The metadata of the arachnids, ordered by spec number. */
export const ARACHNIDS = [
  EARTH_TIGER_INFO,
  PEACOCK_SPIDER_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the arachnids. */
export type ArachnidId = (typeof ARACHNIDS)[number]["id"];

/** Props of `ArachnidSpinner`. */
export type ArachnidSpinnerByNameProps = SpinnerByNameProps<ArachnidId>;

const SPINNERS: Record<ArachnidId, AnySpinner> = {
  "earth-tiger": EarthTigerSpinner as AnySpinner,
  "peacock-spider": PeacockSpiderSpinner as AnySpinner,
};

/**
 * Picks one of the arachnids by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `EarthTigerSpinner`) makes the bundle smaller.
 */
export function ArachnidSpinner(props: ArachnidSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
