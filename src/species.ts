// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { SpeciesInfo } from "./core/types";
import { LEOPARD_GECKO_INFO } from "./spinners/LeopardGecko";
import { BEARDED_DRAGON_INFO } from "./spinners/BeardedDragon";
import { VEILED_CHAMELEON_INFO } from "./spinners/VeiledChameleon";
import { CORN_SNAKE_INFO } from "./spinners/CornSnake";
import { HERMANN_TORTOISE_INFO } from "./spinners/HermannTortoise";
import { JAPANESE_GECKO_INFO } from "./spinners/JapaneseGecko";
import { CRESTED_GECKO_INFO } from "./spinners/CrestedGecko";
import { BALL_PYTHON_INFO } from "./spinners/BallPython";
import { WESTERN_HOGNOSE_SNAKE_INFO } from "./spinners/WesternHognoseSnake";
import { BLUE_TONGUED_SKINK_INFO } from "./spinners/BlueTonguedSkink";
import { FRILLED_LIZARD_INFO } from "./spinners/FrilledLizard";
import { GREEN_IGUANA_INFO } from "./spinners/GreenIguana";
import { PANTHER_CHAMELEON_INFO } from "./spinners/PantherChameleon";
import { ARMADILLO_LIZARD_INFO } from "./spinners/ArmadilloLizard";
import { JAPANESE_GRASS_LIZARD_INFO } from "./spinners/JapaneseGrassLizard";
import { JAPANESE_SKINK_INFO } from "./spinners/JapaneseSkink";
import { JAPANESE_RAT_SNAKE_INFO } from "./spinners/JapaneseRatSnake";
import { JAPANESE_POND_TURTLE_INFO } from "./spinners/JapanesePondTurtle";
import { CHINESE_SOFTSHELL_TURTLE_INFO } from "./spinners/ChineseSoftshellTurtle";
import { LOGGERHEAD_SEA_TURTLE_INFO } from "./spinners/LoggerheadSeaTurtle";
import { SALTWATER_CROCODILE_INFO } from "./spinners/SaltwaterCrocodile";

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
  SALTWATER_CROCODILE_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
