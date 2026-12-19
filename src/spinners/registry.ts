// 生成物。手で直さない。種のファイル（src/spinners/）を足したら `pnpm run registry` で作り直す。

import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
import { LeopardGeckoSpinner } from "./LeopardGecko";

/** 種の識別子 → 部品。汎用の部品（ReptileSpinner）が使う。 */
export const SPINNERS: Record<SpeciesId, ComponentType<ReptileSpinnerProps>> = {
  "leopard-gecko": LeopardGeckoSpinner,
};
