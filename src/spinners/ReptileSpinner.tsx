import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
import { LeopardGeckoSpinner } from "./LeopardGecko";

const SPINNERS: Record<SpeciesId, ComponentType<ReptileSpinnerProps>> = {
  "leopard-gecko": LeopardGeckoSpinner,
};

export interface ReptileSpinnerByNameProps extends ReptileSpinnerProps {
  /** 種の識別子。`SPECIES` の `id`。 */
  species: SpeciesId;
}

/**
 * 種の名前で選ぶ汎用のスピナー。
 *
 * 全種を取り込むので、使う種が決まっているなら、種ごとの部品（`LeopardGeckoSpinner` など）を
 * 直接取り込むほうが配布物が小さくなる。
 */
export function ReptileSpinner({ species, ...props }: ReptileSpinnerByNameProps) {
  // 型で防いでいるが、実行時に知らない名前が来たら何も描画しない。
  if (!Object.hasOwn(SPINNERS, species)) return null;
  const Spinner = SPINNERS[species];
  return <Spinner {...props} />;
}
