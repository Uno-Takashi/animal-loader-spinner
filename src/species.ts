// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import type { SpeciesInfo } from "./core/types.js";
import { LEOPARD_GECKO_INFO } from "./reptiles/leopard-gecko.js";
import { BEARDED_DRAGON_INFO } from "./reptiles/bearded-dragon.js";
import { VEILED_CHAMELEON_INFO } from "./reptiles/veiled-chameleon.js";
import { CORN_SNAKE_INFO } from "./reptiles/corn-snake.js";
import { HERMANN_TORTOISE_INFO } from "./reptiles/hermann-tortoise.js";
import { JAPANESE_GECKO_INFO } from "./reptiles/japanese-gecko.js";
import { CRESTED_GECKO_INFO } from "./reptiles/crested-gecko.js";
import { BALL_PYTHON_INFO } from "./reptiles/ball-python.js";
import { WESTERN_HOGNOSE_SNAKE_INFO } from "./reptiles/western-hognose-snake.js";
import { BLUE_TONGUED_SKINK_INFO } from "./reptiles/blue-tongued-skink.js";
import { FRILLED_LIZARD_INFO } from "./reptiles/frilled-lizard.js";
import { GREEN_IGUANA_INFO } from "./reptiles/green-iguana.js";
import { PANTHER_CHAMELEON_INFO } from "./reptiles/panther-chameleon.js";
import { ARMADILLO_LIZARD_INFO } from "./reptiles/armadillo-lizard.js";
import { JAPANESE_GRASS_LIZARD_INFO } from "./reptiles/japanese-grass-lizard.js";
import { JAPANESE_SKINK_INFO } from "./reptiles/japanese-skink.js";
import { JAPANESE_RAT_SNAKE_INFO } from "./reptiles/japanese-rat-snake.js";
import { JAPANESE_POND_TURTLE_INFO } from "./reptiles/japanese-pond-turtle.js";
import { CHINESE_SOFTSHELL_TURTLE_INFO } from "./reptiles/chinese-softshell-turtle.js";
import { LOGGERHEAD_SEA_TURTLE_INFO } from "./reptiles/loggerhead-sea-turtle.js";
import { GREEN_BASILISK_INFO } from "./reptiles/green-basilisk.js";
import { UROMASTYX_INFO } from "./reptiles/uromastyx.js";
import { SAVANNAH_MONITOR_INFO } from "./reptiles/savannah-monitor.js";
import { GREEN_TREE_PYTHON_INFO } from "./reptiles/green-tree-python.js";
import { SALTWATER_CROCODILE_INFO } from "./reptiles/saltwater-crocodile.js";
import { ALDABRA_GIANT_TORTOISE_INFO } from "./reptiles/aldabra-giant-tortoise.js";
import { JAPANESE_MAMUSHI_INFO } from "./reptiles/japanese-mamushi.js";
import { ALLIGATOR_SNAPPING_TURTLE_INFO } from "./reptiles/alligator-snapping-turtle.js";
import { WATER_MONITOR_INFO } from "./reptiles/water-monitor.js";
import { TOKAY_GECKO_INFO } from "./reptiles/tokay-gecko.js";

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
