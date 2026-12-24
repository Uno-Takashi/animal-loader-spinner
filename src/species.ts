// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { SpeciesInfo } from "./core/types.js";
import { LEOPARD_GECKO_INFO } from "./spinners/LeopardGecko.js";
import { BEARDED_DRAGON_INFO } from "./spinners/BeardedDragon.js";
import { VEILED_CHAMELEON_INFO } from "./spinners/VeiledChameleon.js";
import { CORN_SNAKE_INFO } from "./spinners/CornSnake.js";
import { HERMANN_TORTOISE_INFO } from "./spinners/HermannTortoise.js";
import { JAPANESE_GECKO_INFO } from "./spinners/JapaneseGecko.js";
import { CRESTED_GECKO_INFO } from "./spinners/CrestedGecko.js";
import { BALL_PYTHON_INFO } from "./spinners/BallPython.js";
import { WESTERN_HOGNOSE_SNAKE_INFO } from "./spinners/WesternHognoseSnake.js";
import { BLUE_TONGUED_SKINK_INFO } from "./spinners/BlueTonguedSkink.js";
import { FRILLED_LIZARD_INFO } from "./spinners/FrilledLizard.js";
import { GREEN_IGUANA_INFO } from "./spinners/GreenIguana.js";
import { PANTHER_CHAMELEON_INFO } from "./spinners/PantherChameleon.js";
import { ARMADILLO_LIZARD_INFO } from "./spinners/ArmadilloLizard.js";
import { JAPANESE_GRASS_LIZARD_INFO } from "./spinners/JapaneseGrassLizard.js";
import { JAPANESE_SKINK_INFO } from "./spinners/JapaneseSkink.js";
import { JAPANESE_RAT_SNAKE_INFO } from "./spinners/JapaneseRatSnake.js";
import { JAPANESE_POND_TURTLE_INFO } from "./spinners/JapanesePondTurtle.js";
import { CHINESE_SOFTSHELL_TURTLE_INFO } from "./spinners/ChineseSoftshellTurtle.js";
import { LOGGERHEAD_SEA_TURTLE_INFO } from "./spinners/LoggerheadSeaTurtle.js";
import { GREEN_BASILISK_INFO } from "./spinners/GreenBasilisk.js";
import { UROMASTYX_INFO } from "./spinners/Uromastyx.js";
import { SAVANNAH_MONITOR_INFO } from "./spinners/SavannahMonitor.js";
import { GREEN_TREE_PYTHON_INFO } from "./spinners/GreenTreePython.js";
import { SALTWATER_CROCODILE_INFO } from "./spinners/SaltwaterCrocodile.js";
import { ALDABRA_GIANT_TORTOISE_INFO } from "./spinners/AldabraGiantTortoise.js";
import { JAPANESE_MAMUSHI_INFO } from "./spinners/JapaneseMamushi.js";
import { ALLIGATOR_SNAPPING_TURTLE_INFO } from "./spinners/AlligatorSnappingTurtle.js";
import { WATER_MONITOR_INFO } from "./spinners/WaterMonitor.js";
import { TOKAY_GECKO_INFO } from "./spinners/TokayGecko.js";

/** The available species, ordered by spec number. */
export const SPECIES = [
  LEOPARD_GECKO_INFO,
  BEARDED_DRAGON_INFO,
  VEILED_CHAMELEON_INFO,
  CORN_SNAKE_INFO,
  HERMANN_TORTOISE_INFO,
  JAPANESE_GECKO_INFO,
  CRESTED_GECKO_INFO,
  BALL_PYTHON_INFO,
  WESTERN_HOGNOSE_SNAKE_INFO,
  BLUE_TONGUED_SKINK_INFO,
  FRILLED_LIZARD_INFO,
  GREEN_IGUANA_INFO,
  PANTHER_CHAMELEON_INFO,
  ARMADILLO_LIZARD_INFO,
  JAPANESE_GRASS_LIZARD_INFO,
  JAPANESE_SKINK_INFO,
  JAPANESE_RAT_SNAKE_INFO,
  JAPANESE_POND_TURTLE_INFO,
  CHINESE_SOFTSHELL_TURTLE_INFO,
  LOGGERHEAD_SEA_TURTLE_INFO,
  GREEN_BASILISK_INFO,
  UROMASTYX_INFO,
  SAVANNAH_MONITOR_INFO,
  GREEN_TREE_PYTHON_INFO,
  SALTWATER_CROCODILE_INFO,
  ALDABRA_GIANT_TORTOISE_INFO,
  JAPANESE_MAMUSHI_INFO,
  ALLIGATOR_SNAPPING_TURTLE_INFO,
  WATER_MONITOR_INFO,
  TOKAY_GECKO_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
