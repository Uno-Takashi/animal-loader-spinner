// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
import { CAT_INFO, CatSpinner } from "../mammals/cat.js";
import { SHIBA_INU_INFO, ShibaInuSpinner } from "../mammals/shiba-inu.js";
import { RABBIT_INFO, RabbitSpinner } from "../mammals/rabbit.js";
import { GOLDEN_HAMSTER_INFO, GoldenHamsterSpinner } from "../mammals/golden-hamster.js";
import { HEDGEHOG_INFO, HedgehogSpinner } from "../mammals/hedgehog.js";
import {
  EZO_FLYING_SQUIRREL_INFO,
  EzoFlyingSquirrelSpinner,
} from "../mammals/ezo-flying-squirrel.js";
import { SEA_OTTER_INFO, SeaOtterSpinner } from "../mammals/sea-otter.js";
import { RED_PANDA_INFO, RedPandaSpinner } from "../mammals/red-panda.js";
import { GIANT_PANDA_INFO, GiantPandaSpinner } from "../mammals/giant-panda.js";
import { GORILLA_INFO, GorillaSpinner } from "../mammals/gorilla.js";
import { RED_KANGAROO_INFO, RedKangarooSpinner } from "../mammals/red-kangaroo.js";
import { CAPYBARA_INFO, CapybaraSpinner } from "../mammals/capybara.js";
import { LION_INFO, LionSpinner } from "../mammals/lion.js";
import { AFRICAN_ELEPHANT_INFO, AfricanElephantSpinner } from "../mammals/african-elephant.js";
import {
  BOTTLENOSE_DOLPHIN_INFO,
  BottlenoseDolphinSpinner,
} from "../mammals/bottlenose-dolphin.js";
import { GIRAFFE_INFO, GiraffeSpinner } from "../mammals/giraffe.js";
import { TIGER_INFO, TigerSpinner } from "../mammals/tiger.js";
import { KOALA_INFO, KoalaSpinner } from "../mammals/koala.js";
import { ORCA_INFO, OrcaSpinner } from "../mammals/orca.js";
import { THREE_TOED_SLOTH_INFO, ThreeToedSlothSpinner } from "../mammals/three-toed-sloth.js";
import { HORSE_INFO, HorseSpinner } from "../mammals/horse.js";
import { POLAR_BEAR_INFO, PolarBearSpinner } from "../mammals/polar-bear.js";
import { GRAY_WOLF_INFO, GrayWolfSpinner } from "../mammals/gray-wolf.js";
import { HIPPOPOTAMUS_INFO, HippopotamusSpinner } from "../mammals/hippopotamus.js";
import { HUMPBACK_WHALE_INFO, HumpbackWhaleSpinner } from "../mammals/humpback-whale.js";
import { COW_INFO, CowSpinner } from "../mammals/cow.js";
import { RED_FOX_INFO, RedFoxSpinner } from "../mammals/red-fox.js";
import { PLATYPUS_INFO, PlatypusSpinner } from "../mammals/platypus.js";
import { INDIAN_FLYING_FOX_INFO, IndianFlyingFoxSpinner } from "../mammals/indian-flying-fox.js";
import { BROWN_BEAR_INFO, BrownBearSpinner } from "../mammals/brown-bear.js";
import { SHEEP_INFO, SheepSpinner } from "../mammals/sheep.js";
import { PIG_INFO, PigSpinner } from "../mammals/pig.js";
import { CHIMPANZEE_INFO, ChimpanzeeSpinner } from "../mammals/chimpanzee.js";
import { RED_SQUIRREL_INFO, RedSquirrelSpinner } from "../mammals/red-squirrel.js";
import { BEAVER_INFO, BeaverSpinner } from "../mammals/beaver.js";
import { DROMEDARY_INFO, DromedarySpinner } from "../mammals/dromedary.js";
import { RACCOON_INFO, RaccoonSpinner } from "../mammals/raccoon.js";
import { HARBOR_SEAL_INFO, HarborSealSpinner } from "../mammals/harbor-seal.js";
import { PLAINS_ZEBRA_INFO, PlainsZebraSpinner } from "../mammals/plains-zebra.js";
import { WHITE_RHINOCEROS_INFO, WhiteRhinocerosSpinner } from "../mammals/white-rhinoceros.js";
import { HOUSE_MOUSE_INFO, HouseMouseSpinner } from "../mammals/house-mouse.js";
import { SIKA_DEER_INFO, SikaDeerSpinner } from "../mammals/sika-deer.js";
import { DOMESTIC_GOAT_INFO, DomesticGoatSpinner } from "../mammals/domestic-goat.js";
import { REINDEER_INFO, ReindeerSpinner } from "../mammals/reindeer.js";

/** The metadata of the mammals, ordered by spec number. */
export const MAMMALS = [
  CAT_INFO,
  SHIBA_INU_INFO,
  RABBIT_INFO,
  GOLDEN_HAMSTER_INFO,
  HEDGEHOG_INFO,
  EZO_FLYING_SQUIRREL_INFO,
  SEA_OTTER_INFO,
  RED_PANDA_INFO,
  GIANT_PANDA_INFO,
  GORILLA_INFO,
  RED_KANGAROO_INFO,
  CAPYBARA_INFO,
  LION_INFO,
  AFRICAN_ELEPHANT_INFO,
  BOTTLENOSE_DOLPHIN_INFO,
  GIRAFFE_INFO,
  TIGER_INFO,
  KOALA_INFO,
  ORCA_INFO,
  THREE_TOED_SLOTH_INFO,
  HORSE_INFO,
  POLAR_BEAR_INFO,
  GRAY_WOLF_INFO,
  HIPPOPOTAMUS_INFO,
  HUMPBACK_WHALE_INFO,
  COW_INFO,
  RED_FOX_INFO,
  PLATYPUS_INFO,
  INDIAN_FLYING_FOX_INFO,
  BROWN_BEAR_INFO,
  SHEEP_INFO,
  PIG_INFO,
  CHIMPANZEE_INFO,
  RED_SQUIRREL_INFO,
  BEAVER_INFO,
  DROMEDARY_INFO,
  RACCOON_INFO,
  HARBOR_SEAL_INFO,
  PLAINS_ZEBRA_INFO,
  WHITE_RHINOCEROS_INFO,
  HOUSE_MOUSE_INFO,
  SIKA_DEER_INFO,
  DOMESTIC_GOAT_INFO,
  REINDEER_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the mammals. */
export type MammalId = (typeof MAMMALS)[number]["id"];

/** Props of `MammalSpinner`. */
export type MammalSpinnerByNameProps = SpinnerByNameProps<MammalId>;

const SPINNERS: Record<MammalId, AnySpinner> = {
  cat: CatSpinner as AnySpinner,
  "shiba-inu": ShibaInuSpinner as AnySpinner,
  rabbit: RabbitSpinner as AnySpinner,
  "golden-hamster": GoldenHamsterSpinner as AnySpinner,
  hedgehog: HedgehogSpinner as AnySpinner,
  "ezo-flying-squirrel": EzoFlyingSquirrelSpinner as AnySpinner,
  "sea-otter": SeaOtterSpinner as AnySpinner,
  "red-panda": RedPandaSpinner as AnySpinner,
  "giant-panda": GiantPandaSpinner as AnySpinner,
  gorilla: GorillaSpinner as AnySpinner,
  "red-kangaroo": RedKangarooSpinner as AnySpinner,
  capybara: CapybaraSpinner as AnySpinner,
  lion: LionSpinner as AnySpinner,
  "african-elephant": AfricanElephantSpinner as AnySpinner,
  "bottlenose-dolphin": BottlenoseDolphinSpinner as AnySpinner,
  giraffe: GiraffeSpinner as AnySpinner,
  tiger: TigerSpinner as AnySpinner,
  koala: KoalaSpinner as AnySpinner,
  orca: OrcaSpinner as AnySpinner,
  "three-toed-sloth": ThreeToedSlothSpinner as AnySpinner,
  horse: HorseSpinner as AnySpinner,
  "polar-bear": PolarBearSpinner as AnySpinner,
  "gray-wolf": GrayWolfSpinner as AnySpinner,
  hippopotamus: HippopotamusSpinner as AnySpinner,
  "humpback-whale": HumpbackWhaleSpinner as AnySpinner,
  cow: CowSpinner as AnySpinner,
  "red-fox": RedFoxSpinner as AnySpinner,
  platypus: PlatypusSpinner as AnySpinner,
  "indian-flying-fox": IndianFlyingFoxSpinner as AnySpinner,
  "brown-bear": BrownBearSpinner as AnySpinner,
  sheep: SheepSpinner as AnySpinner,
  pig: PigSpinner as AnySpinner,
  chimpanzee: ChimpanzeeSpinner as AnySpinner,
  "red-squirrel": RedSquirrelSpinner as AnySpinner,
  beaver: BeaverSpinner as AnySpinner,
  dromedary: DromedarySpinner as AnySpinner,
  raccoon: RaccoonSpinner as AnySpinner,
  "harbor-seal": HarborSealSpinner as AnySpinner,
  "plains-zebra": PlainsZebraSpinner as AnySpinner,
  "white-rhinoceros": WhiteRhinocerosSpinner as AnySpinner,
  "house-mouse": HouseMouseSpinner as AnySpinner,
  "sika-deer": SikaDeerSpinner as AnySpinner,
  "domestic-goat": DomesticGoatSpinner as AnySpinner,
  reindeer: ReindeerSpinner as AnySpinner,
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
