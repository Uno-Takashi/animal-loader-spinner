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
import { BallPythonSpinner } from "./BallPython";
import { WesternHognoseSnakeSpinner } from "./WesternHognoseSnake";
import { BlueTonguedSkinkSpinner } from "./BlueTonguedSkink";
import { FrilledLizardSpinner } from "./FrilledLizard";
import { GreenIguanaSpinner } from "./GreenIguana";
import { PantherChameleonSpinner } from "./PantherChameleon";
import { ArmadilloLizardSpinner } from "./ArmadilloLizard";
import { JapaneseGrassLizardSpinner } from "./JapaneseGrassLizard";
import { JapaneseSkinkSpinner } from "./JapaneseSkink";
import { JapaneseRatSnakeSpinner } from "./JapaneseRatSnake";
import { JapanesePondTurtleSpinner } from "./JapanesePondTurtle";
import { ChineseSoftshellTurtleSpinner } from "./ChineseSoftshellTurtle";
import { LoggerheadSeaTurtleSpinner } from "./LoggerheadSeaTurtle";
import { GreenBasiliskSpinner } from "./GreenBasilisk";
import { UromastyxSpinner } from "./Uromastyx";
import { SavannahMonitorSpinner } from "./SavannahMonitor";
import { GreenTreePythonSpinner } from "./GreenTreePython";
import { SaltwaterCrocodileSpinner } from "./SaltwaterCrocodile";
import { AldabraGiantTortoiseSpinner } from "./AldabraGiantTortoise";
import { JapaneseMamushiSpinner } from "./JapaneseMamushi";
import { AlligatorSnappingTurtleSpinner } from "./AlligatorSnappingTurtle";
import { WaterMonitorSpinner } from "./WaterMonitor";
import { TokayGeckoSpinner } from "./TokayGecko";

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
