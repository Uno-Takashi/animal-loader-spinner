// 生成物。手で直さない。種のファイル（src/spinners/）を足したら `pnpm run registry` で作り直す。

// reptiles-spinner が公開する名前のすべて。
export type {
  BehaviorInfo,
  MorphInfo,
  ReptileSpinnerProps,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types";
export { SPECIES } from "./species";
export type { SpeciesId } from "./species";
export { ReptileSpinner } from "./spinners/ReptileSpinner";
export type { ReptileSpinnerByNameProps } from "./spinners/ReptileSpinner";

// 種ごとの部品（仕様の番号順）。
export { LeopardGeckoSpinner } from "./spinners/LeopardGecko";
export type { LeopardGeckoBehavior, LeopardGeckoMorph } from "./spinners/LeopardGecko";
export { BeardedDragonSpinner } from "./spinners/BeardedDragon";
export type { BeardedDragonBehavior, BeardedDragonMorph } from "./spinners/BeardedDragon";
export { VeiledChameleonSpinner } from "./spinners/VeiledChameleon";
export type { VeiledChameleonBehavior, VeiledChameleonMorph } from "./spinners/VeiledChameleon";
export { CornSnakeSpinner } from "./spinners/CornSnake";
export type { CornSnakeBehavior, CornSnakeMorph } from "./spinners/CornSnake";
export { HermannTortoiseSpinner } from "./spinners/HermannTortoise";
export type { HermannTortoiseBehavior, HermannTortoiseMorph } from "./spinners/HermannTortoise";
export { JapaneseGeckoSpinner } from "./spinners/JapaneseGecko";
export type { JapaneseGeckoBehavior, JapaneseGeckoMorph } from "./spinners/JapaneseGecko";
