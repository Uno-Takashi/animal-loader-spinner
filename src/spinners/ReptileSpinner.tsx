import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
import { SPINNERS } from "./registry";

export interface ReptileSpinnerByNameProps extends ReptileSpinnerProps {
  /** 種の識別子。`SPECIES` の `id`。 */
  species: SpeciesId;
  /** モルフの識別子（`SPECIES` の `morphs` の `id`）。その種に無い名前なら、既定のモルフ。 */
  morph?: string;
  /** 行動の識別子（`SPECIES` の `behaviors` の `id`）。その種に無い名前なら、既定の行動。 */
  behavior?: string;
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
