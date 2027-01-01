// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { GARDEN_EEL_INFO, GardenEelSpinner } from "../fishes/garden-eel.js";
import { CLOWNFISH_INFO, ClownfishSpinner } from "../fishes/clownfish.js";
import { SEAHORSE_INFO, SeahorseSpinner } from "../fishes/seahorse.js";
import { GREAT_WHITE_SHARK_INFO, GreatWhiteSharkSpinner } from "../fishes/great-white-shark.js";
import { REEF_MANTA_RAY_INFO, ReefMantaRaySpinner } from "../fishes/reef-manta-ray.js";
import { WHALE_SHARK_INFO, WhaleSharkSpinner } from "../fishes/whale-shark.js";
import { PORCUPINEFISH_INFO, PorcupinefishSpinner } from "../fishes/porcupinefish.js";
import { OCEAN_SUNFISH_INFO, OceanSunfishSpinner } from "../fishes/ocean-sunfish.js";
import { GOLDFISH_INFO, GoldfishSpinner } from "../fishes/goldfish.js";
import { KOI_INFO, KoiSpinner } from "../fishes/koi.js";
import {
  FRESHWATER_ANGELFISH_INFO,
  FreshwaterAngelfishSpinner,
} from "../fishes/freshwater-angelfish.js";

/** The metadata of the fishes, ordered by spec number. */
export const FISHES = [
  GARDEN_EEL_INFO,
  CLOWNFISH_INFO,
  SEAHORSE_INFO,
  GREAT_WHITE_SHARK_INFO,
  REEF_MANTA_RAY_INFO,
  WHALE_SHARK_INFO,
  PORCUPINEFISH_INFO,
  OCEAN_SUNFISH_INFO,
  GOLDFISH_INFO,
  KOI_INFO,
  FRESHWATER_ANGELFISH_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the fishes. */
export type FishId = (typeof FISHES)[number]["id"];

/** Props of `FishSpinner`. */
export type FishSpinnerByNameProps = SpinnerByNameProps<FishId>;

const SPINNERS: Record<FishId, AnySpinner> = {
  "garden-eel": GardenEelSpinner as AnySpinner,
  clownfish: ClownfishSpinner as AnySpinner,
  seahorse: SeahorseSpinner as AnySpinner,
  "great-white-shark": GreatWhiteSharkSpinner as AnySpinner,
  "reef-manta-ray": ReefMantaRaySpinner as AnySpinner,
  "whale-shark": WhaleSharkSpinner as AnySpinner,
  porcupinefish: PorcupinefishSpinner as AnySpinner,
  "ocean-sunfish": OceanSunfishSpinner as AnySpinner,
  goldfish: GoldfishSpinner as AnySpinner,
  koi: KoiSpinner as AnySpinner,
  "freshwater-angelfish": FreshwaterAngelfishSpinner as AnySpinner,
};

/**
 * Picks one of the fishes by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as `GardenEelSpinner`) makes the bundle smaller.
 */
export function FishSpinner(props: FishSpinnerByNameProps) {
  return spinnerByName(SPINNERS, props);
}
