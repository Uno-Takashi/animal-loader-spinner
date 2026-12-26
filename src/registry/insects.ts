// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { RHINOCEROS_BEETLE_INFO, RhinocerosBeetleSpinner } from "../insects/rhinoceros-beetle.js";
import { HERCULES_BEETLE_INFO, HerculesBeetleSpinner } from "../insects/hercules-beetle.js";
import { ASIAN_SWALLOWTAIL_INFO, AsianSwallowtailSpinner } from "../insects/asian-swallowtail.js";
import { GENJI_FIREFLY_INFO, GenjiFireflySpinner } from "../insects/genji-firefly.js";
import { RED_RUNNER_ROACH_INFO, RedRunnerRoachSpinner } from "../insects/red-runner-roach.js";
import { HONEY_BEE_INFO, HoneyBeeSpinner } from "../insects/honey-bee.js";
import {
  SEVEN_SPOT_LADYBIRD_INFO,
  SevenSpotLadybirdSpinner,
} from "../insects/seven-spot-ladybird.js";
import { PRAYING_MANTIS_INFO, PrayingMantisSpinner } from "../insects/praying-mantis.js";
import { LEAFCUTTER_ANT_INFO, LeafcutterAntSpinner } from "../insects/leafcutter-ant.js";
import { EMPEROR_DRAGONFLY_INFO, EmperorDragonflySpinner } from "../insects/emperor-dragonfly.js";
import { SACRED_SCARAB_INFO, SacredScarabSpinner } from "../insects/sacred-scarab.js";
import { ORANGE_OAKLEAF_INFO, OrangeOakleafSpinner } from "../insects/orange-oakleaf.js";

/** The metadata of the insects, ordered by spec number. */
export const INSECTS = [
  RHINOCEROS_BEETLE_INFO,
  HERCULES_BEETLE_INFO,
  ASIAN_SWALLOWTAIL_INFO,
  GENJI_FIREFLY_INFO,
  RED_RUNNER_ROACH_INFO,
  HONEY_BEE_INFO,
  SEVEN_SPOT_LADYBIRD_INFO,
  PRAYING_MANTIS_INFO,
  LEAFCUTTER_ANT_INFO,
  EMPEROR_DRAGONFLY_INFO,
  SACRED_SCARAB_INFO,
  ORANGE_OAKLEAF_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the insects. */
export type InsectId = (typeof INSECTS)[number]["id"];

/** Props of `InsectSpinner`. */
export type InsectSpinnerByNameProps = SpinnerByNameProps<InsectId>;

const SPINNERS: Record<InsectId, AnySpinner> = {
  "rhinoceros-beetle": RhinocerosBeetleSpinner as AnySpinner,
  "hercules-beetle": HerculesBeetleSpinner as AnySpinner,
  "asian-swallowtail": AsianSwallowtailSpinner as AnySpinner,
  "genji-firefly": GenjiFireflySpinner as AnySpinner,
  "red-runner-roach": RedRunnerRoachSpinner as AnySpinner,
  "honey-bee": HoneyBeeSpinner as AnySpinner,
  "seven-spot-ladybird": SevenSpotLadybirdSpinner as AnySpinner,
  "praying-mantis": PrayingMantisSpinner as AnySpinner,
  "leafcutter-ant": LeafcutterAntSpinner as AnySpinner,
  "emperor-dragonfly": EmperorDragonflySpinner as AnySpinner,
  "sacred-scarab": SacredScarabSpinner as AnySpinner,
  "orange-oakleaf": OrangeOakleafSpinner as AnySpinner,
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
