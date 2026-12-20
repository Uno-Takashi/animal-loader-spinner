// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { SpeciesInfo } from "./core/types";
import { LEOPARD_GECKO_INFO } from "./spinners/LeopardGecko";
import { BEARDED_DRAGON_INFO } from "./spinners/BeardedDragon";
import { VEILED_CHAMELEON_INFO } from "./spinners/VeiledChameleon";
import { CORN_SNAKE_INFO } from "./spinners/CornSnake";
import { HERMANN_TORTOISE_INFO } from "./spinners/HermannTortoise";
import { JAPANESE_GECKO_INFO } from "./spinners/JapaneseGecko";

/** The available species, ordered by spec number. */
export const SPECIES = [
  LEOPARD_GECKO_INFO,
  BEARDED_DRAGON_INFO,
  VEILED_CHAMELEON_INFO,
  CORN_SNAKE_INFO,
  HERMANN_TORTOISE_INFO,
  JAPANESE_GECKO_INFO,
] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
