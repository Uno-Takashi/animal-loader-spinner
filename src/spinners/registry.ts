// 生成物。手で直さない。種のファイル（src/spinners/）を足したら `pnpm run registry` で作り直す。

import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
import { LeopardGeckoSpinner } from "./LeopardGecko";

// 種ごとの部品は、モルフと行動の名前をその種のものに絞っている。汎用の部品は名前を文字列で受け、
// 知らない名前は枠（SpinnerFrame）が既定に落とす。
type AnySpinner = ComponentType<ReptileSpinnerProps>;

/** 種の識別子 → 部品。汎用の部品（ReptileSpinner）が使う。 */
export const SPINNERS: Record<SpeciesId, AnySpinner> = {
  "leopard-gecko": LeopardGeckoSpinner as AnySpinner,
};
