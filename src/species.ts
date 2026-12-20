// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { SpeciesInfo } from "./core/types";
import { LEOPARD_GECKO_INFO } from "./spinners/LeopardGecko";
import { BEARDED_DRAGON_INFO } from "./spinners/BeardedDragon";
import { VEILED_CHAMELEON_INFO } from "./spinners/VeiledChameleon";
import { CORN_SNAKE_INFO } from "./spinners/CornSnake";
import { HERMANN_TORTOISE_INFO } from "./spinners/HermannTortoise";
import { JAPANESE_GECKO_INFO } from "./spinners/JapaneseGecko";
import { CRESTED_GECKO_INFO } from "./spinners/CrestedGecko";
import { WESTERN_HOGNOSE_SNAKE_INFO } from "./spinners/WesternHognoseSnake";
import { BLUE_TONGUED_SKINK_INFO } from "./spinners/BlueTonguedSkink";
import { GREEN_IGUANA_INFO } from "./spinners/GreenIguana";
import { JAPANESE_POND_TURTLE_INFO } from "./spinners/JapanesePondTurtle";

/** The available species, ordered by spec number. */
export const SPECIES = [
  LEOPARD_GECKO_INFO,
  BEARDED_DRAGON_INFO,
  VEILED_CHAMELEON_INFO,
  CORN_SNAKE_INFO,
  HERMANN_TORTOISE_INFO,
  JAPANESE_GECKO_INFO,
  CRESTED_GECKO_INFO,
  WESTERN_HOGNOSE_SNAKE_INFO,
  BLUE_TONGUED_SKINK_INFO,
  GREEN_IGUANA_INFO,
  JAPANESE_POND_TURTLE_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
