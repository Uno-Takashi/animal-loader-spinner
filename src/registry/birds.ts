// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { HUMBOLDT_PENGUIN_INFO, HumboldtPenguinSpinner } from "../birds/humboldt-penguin.js";
import { GRIFFON_VULTURE_INFO, GriffonVultureSpinner } from "../birds/griffon-vulture.js";
import { GOSHAWK_INFO, GoshawkSpinner } from "../birds/goshawk.js";
import { EAGLE_OWL_INFO, EagleOwlSpinner } from "../birds/eagle-owl.js";
import { AMERICAN_FLAMINGO_INFO, AmericanFlamingoSpinner } from "../birds/american-flamingo.js";
import {
  RUBY_THROATED_HUMMINGBIRD_INFO,
  RubyThroatedHummingbirdSpinner,
} from "../birds/ruby-throated-hummingbird.js";
import { INDIAN_PEAFOWL_INFO, IndianPeafowlSpinner } from "../birds/indian-peafowl.js";
import {
  SULPHUR_CRESTED_COCKATOO_INFO,
  SulphurCrestedCockatooSpinner,
} from "../birds/sulphur-crested-cockatoo.js";
import { TOCO_TOUCAN_INFO, TocoToucanSpinner } from "../birds/toco-toucan.js";
import { CHICKEN_INFO, ChickenSpinner } from "../birds/chicken.js";
import { BLUE_FOOTED_BOOBY_INFO, BlueFootedBoobySpinner } from "../birds/blue-footed-booby.js";
import { MALLARD_INFO, MallardSpinner } from "../birds/mallard.js";
import { OSTRICH_INFO, OstrichSpinner } from "../birds/ostrich.js";
import { ROCK_PIGEON_INFO, RockPigeonSpinner } from "../birds/rock-pigeon.js";
import { EMPEROR_PENGUIN_INFO, EmperorPenguinSpinner } from "../birds/emperor-penguin.js";
import { ATLANTIC_PUFFIN_INFO, AtlanticPuffinSpinner } from "../birds/atlantic-puffin.js";
import { WHITE_STORK_INFO, WhiteStorkSpinner } from "../birds/white-stork.js";
import { BROWN_KIWI_INFO, BrownKiwiSpinner } from "../birds/brown-kiwi.js";
import { MUTE_SWAN_INFO, MuteSwanSpinner } from "../birds/mute-swan.js";
import {
  GREAT_WHITE_PELICAN_INFO,
  GreatWhitePelicanSpinner,
} from "../birds/great-white-pelican.js";
import { BALD_EAGLE_INFO, BaldEagleSpinner } from "../birds/bald-eagle.js";

/** The metadata of the birds, ordered by spec number. */
export const BIRDS = [
  HUMBOLDT_PENGUIN_INFO,
  GRIFFON_VULTURE_INFO,
  GOSHAWK_INFO,
  EAGLE_OWL_INFO,
  AMERICAN_FLAMINGO_INFO,
  RUBY_THROATED_HUMMINGBIRD_INFO,
  INDIAN_PEAFOWL_INFO,
  SULPHUR_CRESTED_COCKATOO_INFO,
  TOCO_TOUCAN_INFO,
  CHICKEN_INFO,
  BLUE_FOOTED_BOOBY_INFO,
  MALLARD_INFO,
  OSTRICH_INFO,
  ROCK_PIGEON_INFO,
  EMPEROR_PENGUIN_INFO,
  ATLANTIC_PUFFIN_INFO,
  WHITE_STORK_INFO,
  BROWN_KIWI_INFO,
  MUTE_SWAN_INFO,
  GREAT_WHITE_PELICAN_INFO,
  BALD_EAGLE_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the birds. */
export type BirdId = (typeof BIRDS)[number]["id"];

/** Props of `BirdSpinner`. */
export type BirdSpinnerByNameProps = SpinnerByNameProps<BirdId>;

const SPINNERS: Record<BirdId, AnySpinner> = {
  "humboldt-penguin": HumboldtPenguinSpinner as AnySpinner,
  "griffon-vulture": GriffonVultureSpinner as AnySpinner,
  goshawk: GoshawkSpinner as AnySpinner,
  "eagle-owl": EagleOwlSpinner as AnySpinner,
  "american-flamingo": AmericanFlamingoSpinner as AnySpinner,
  "ruby-throated-hummingbird": RubyThroatedHummingbirdSpinner as AnySpinner,
  "indian-peafowl": IndianPeafowlSpinner as AnySpinner,
  "sulphur-crested-cockatoo": SulphurCrestedCockatooSpinner as AnySpinner,
  "toco-toucan": TocoToucanSpinner as AnySpinner,
  chicken: ChickenSpinner as AnySpinner,
  "blue-footed-booby": BlueFootedBoobySpinner as AnySpinner,
  mallard: MallardSpinner as AnySpinner,
  ostrich: OstrichSpinner as AnySpinner,
  "rock-pigeon": RockPigeonSpinner as AnySpinner,
  "emperor-penguin": EmperorPenguinSpinner as AnySpinner,
  "atlantic-puffin": AtlanticPuffinSpinner as AnySpinner,
  "white-stork": WhiteStorkSpinner as AnySpinner,
  "brown-kiwi": BrownKiwiSpinner as AnySpinner,
  "mute-swan": MuteSwanSpinner as AnySpinner,
  "great-white-pelican": GreatWhitePelicanSpinner as AnySpinner,
  "bald-eagle": BaldEagleSpinner as AnySpinner,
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
