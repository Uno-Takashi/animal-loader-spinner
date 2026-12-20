// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
import { LeopardGeckoSpinner } from "./LeopardGecko";
import { BeardedDragonSpinner } from "./BeardedDragon";
import { VeiledChameleonSpinner } from "./VeiledChameleon";
import { CornSnakeSpinner } from "./CornSnake";
import { HermannTortoiseSpinner } from "./HermannTortoise";
import { JapaneseGeckoSpinner } from "./JapaneseGecko";
import { CrestedGeckoSpinner } from "./CrestedGecko";
import { WesternHognoseSnakeSpinner } from "./WesternHognoseSnake";
import { BlueTonguedSkinkSpinner } from "./BlueTonguedSkink";
import { GreenIguanaSpinner } from "./GreenIguana";
import { JapanesePondTurtleSpinner } from "./JapanesePondTurtle";

// Each per-species component narrows the morph and behavior names to those of its species. The
// generic component takes the names as strings, and the frame (SpinnerFrame) falls back to the
// default for unknown names.
type AnySpinner = ComponentType<ReptileSpinnerProps>;

/** Species ID → component. Used by the generic component (ReptileSpinner). */
export const SPINNERS: Record<SpeciesId, AnySpinner> = {
  "leopard-gecko": LeopardGeckoSpinner as AnySpinner,
  "bearded-dragon": BeardedDragonSpinner as AnySpinner,
  "veiled-chameleon": VeiledChameleonSpinner as AnySpinner,
  "corn-snake": CornSnakeSpinner as AnySpinner,
  "hermann-tortoise": HermannTortoiseSpinner as AnySpinner,
  "japanese-gecko": JapaneseGeckoSpinner as AnySpinner,
  "crested-gecko": CrestedGeckoSpinner as AnySpinner,
  "western-hognose-snake": WesternHognoseSnakeSpinner as AnySpinner,
  "blue-tongued-skink": BlueTonguedSkinkSpinner as AnySpinner,
  "green-iguana": GreenIguanaSpinner as AnySpinner,
  "japanese-pond-turtle": JapanesePondTurtleSpinner as AnySpinner,
};
