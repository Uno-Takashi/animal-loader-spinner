// 生成物。手で直さない。種のファイル（src/spinners/）を足したら `pnpm run registry` で作り直す。

import type { SpeciesInfo } from "./core/types";
import { LEOPARD_GECKO_INFO } from "./spinners/LeopardGecko";
import { BEARDED_DRAGON_INFO } from "./spinners/BeardedDragon";
import { VEILED_CHAMELEON_INFO } from "./spinners/VeiledChameleon";
import { CORN_SNAKE_INFO } from "./spinners/CornSnake";
import { HERMANN_TORTOISE_INFO } from "./spinners/HermannTortoise";
import { JAPANESE_GECKO_INFO } from "./spinners/JapaneseGecko";

/** 提供している種。並びは仕様の番号順。 */
export const SPECIES = [
  LEOPARD_GECKO_INFO,
  BEARDED_DRAGON_INFO,
  VEILED_CHAMELEON_INFO,
  CORN_SNAKE_INFO,
  HERMANN_TORTOISE_INFO,
  JAPANESE_GECKO_INFO,
] as const satisfies readonly SpeciesInfo[];

/** 提供している種の識別子。 */
export type SpeciesId = (typeof SPECIES)[number]["id"];
