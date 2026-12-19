// reptiles-spinner が公開する名前のすべて。
// 種ごとの部品は、種ごとの仕様（specs/002-… 以降）の実装で足す。
export type { ReptileSpinnerProps, SpinnerVariant } from "./core/types";
export { SPECIES } from "./species";
export type { SpeciesId, SpeciesInfo } from "./species";
export { LeopardGeckoSpinner } from "./spinners/LeopardGecko";
export { ReptileSpinner } from "./spinners/ReptileSpinner";
export type { ReptileSpinnerByNameProps } from "./spinners/ReptileSpinner";
