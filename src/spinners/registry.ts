// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.

import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types.js";
import type { SpeciesId } from "../species.js";
import { LeopardGeckoSpinner } from "./LeopardGecko.js";
import { BeardedDragonSpinner } from "./BeardedDragon.js";
import { VeiledChameleonSpinner } from "./VeiledChameleon.js";
import { CornSnakeSpinner } from "./CornSnake.js";
import { HermannTortoiseSpinner } from "./HermannTortoise.js";
import { JapaneseGeckoSpinner } from "./JapaneseGecko.js";
import { CrestedGeckoSpinner } from "./CrestedGecko.js";
import { BallPythonSpinner } from "./BallPython.js";
import { WesternHognoseSnakeSpinner } from "./WesternHognoseSnake.js";
import { BlueTonguedSkinkSpinner } from "./BlueTonguedSkink.js";
import { FrilledLizardSpinner } from "./FrilledLizard.js";
import { GreenIguanaSpinner } from "./GreenIguana.js";
import { PantherChameleonSpinner } from "./PantherChameleon.js";
import { ArmadilloLizardSpinner } from "./ArmadilloLizard.js";
import { JapaneseGrassLizardSpinner } from "./JapaneseGrassLizard.js";
import { JapaneseSkinkSpinner } from "./JapaneseSkink.js";
import { JapaneseRatSnakeSpinner } from "./JapaneseRatSnake.js";
import { JapanesePondTurtleSpinner } from "./JapanesePondTurtle.js";
import { ChineseSoftshellTurtleSpinner } from "./ChineseSoftshellTurtle.js";
import { LoggerheadSeaTurtleSpinner } from "./LoggerheadSeaTurtle.js";
import { GreenBasiliskSpinner } from "./GreenBasilisk.js";
import { UromastyxSpinner } from "./Uromastyx.js";
import { SavannahMonitorSpinner } from "./SavannahMonitor.js";
import { GreenTreePythonSpinner } from "./GreenTreePython.js";
import { SaltwaterCrocodileSpinner } from "./SaltwaterCrocodile.js";
import { AldabraGiantTortoiseSpinner } from "./AldabraGiantTortoise.js";
import { JapaneseMamushiSpinner } from "./JapaneseMamushi.js";
import { AlligatorSnappingTurtleSpinner } from "./AlligatorSnappingTurtle.js";
import { WaterMonitorSpinner } from "./WaterMonitor.js";
import { TokayGeckoSpinner } from "./TokayGecko.js";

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
  "ball-python": BallPythonSpinner as AnySpinner,
  "western-hognose-snake": WesternHognoseSnakeSpinner as AnySpinner,
  "blue-tongued-skink": BlueTonguedSkinkSpinner as AnySpinner,
  "frilled-lizard": FrilledLizardSpinner as AnySpinner,
  "green-iguana": GreenIguanaSpinner as AnySpinner,
  "panther-chameleon": PantherChameleonSpinner as AnySpinner,
  "armadillo-lizard": ArmadilloLizardSpinner as AnySpinner,
  "japanese-grass-lizard": JapaneseGrassLizardSpinner as AnySpinner,
  "japanese-skink": JapaneseSkinkSpinner as AnySpinner,
  "japanese-rat-snake": JapaneseRatSnakeSpinner as AnySpinner,
  "japanese-pond-turtle": JapanesePondTurtleSpinner as AnySpinner,
  "chinese-softshell-turtle": ChineseSoftshellTurtleSpinner as AnySpinner,
  "loggerhead-sea-turtle": LoggerheadSeaTurtleSpinner as AnySpinner,
  "green-basilisk": GreenBasiliskSpinner as AnySpinner,
  uromastyx: UromastyxSpinner as AnySpinner,
  "savannah-monitor": SavannahMonitorSpinner as AnySpinner,
  "green-tree-python": GreenTreePythonSpinner as AnySpinner,
  "saltwater-crocodile": SaltwaterCrocodileSpinner as AnySpinner,
  "aldabra-giant-tortoise": AldabraGiantTortoiseSpinner as AnySpinner,
  "japanese-mamushi": JapaneseMamushiSpinner as AnySpinner,
  "alligator-snapping-turtle": AlligatorSnappingTurtleSpinner as AnySpinner,
  "water-monitor": WaterMonitorSpinner as AnySpinner,
  "tokay-gecko": TokayGeckoSpinner as AnySpinner,
};
