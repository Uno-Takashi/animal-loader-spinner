// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.

import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "./core/types.js";
import type { SpeciesId } from "./species.js";
import { LeopardGeckoSpinner } from "./reptiles/leopard-gecko.js";
import { BeardedDragonSpinner } from "./reptiles/bearded-dragon.js";
import { VeiledChameleonSpinner } from "./reptiles/veiled-chameleon.js";
import { CornSnakeSpinner } from "./reptiles/corn-snake.js";
import { HermannTortoiseSpinner } from "./reptiles/hermann-tortoise.js";
import { JapaneseGeckoSpinner } from "./reptiles/japanese-gecko.js";
import { CrestedGeckoSpinner } from "./reptiles/crested-gecko.js";
import { BallPythonSpinner } from "./reptiles/ball-python.js";
import { WesternHognoseSnakeSpinner } from "./reptiles/western-hognose-snake.js";
import { BlueTonguedSkinkSpinner } from "./reptiles/blue-tongued-skink.js";
import { FrilledLizardSpinner } from "./reptiles/frilled-lizard.js";
import { GreenIguanaSpinner } from "./reptiles/green-iguana.js";
import { PantherChameleonSpinner } from "./reptiles/panther-chameleon.js";
import { ArmadilloLizardSpinner } from "./reptiles/armadillo-lizard.js";
import { JapaneseGrassLizardSpinner } from "./reptiles/japanese-grass-lizard.js";
import { JapaneseSkinkSpinner } from "./reptiles/japanese-skink.js";
import { JapaneseRatSnakeSpinner } from "./reptiles/japanese-rat-snake.js";
import { JapanesePondTurtleSpinner } from "./reptiles/japanese-pond-turtle.js";
import { ChineseSoftshellTurtleSpinner } from "./reptiles/chinese-softshell-turtle.js";
import { LoggerheadSeaTurtleSpinner } from "./reptiles/loggerhead-sea-turtle.js";
import { GreenBasiliskSpinner } from "./reptiles/green-basilisk.js";
import { UromastyxSpinner } from "./reptiles/uromastyx.js";
import { SavannahMonitorSpinner } from "./reptiles/savannah-monitor.js";
import { GreenTreePythonSpinner } from "./reptiles/green-tree-python.js";
import { SaltwaterCrocodileSpinner } from "./reptiles/saltwater-crocodile.js";
import { AldabraGiantTortoiseSpinner } from "./reptiles/aldabra-giant-tortoise.js";
import { JapaneseMamushiSpinner } from "./reptiles/japanese-mamushi.js";
import { AlligatorSnappingTurtleSpinner } from "./reptiles/alligator-snapping-turtle.js";
import { WaterMonitorSpinner } from "./reptiles/water-monitor.js";
import { TokayGeckoSpinner } from "./reptiles/tokay-gecko.js";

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
