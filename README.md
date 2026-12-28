# animal-loader-spinner

[![npm version](https://img.shields.io/npm/v/animal-loader-spinner)](https://www.npmjs.com/package/animal-loader-spinner)
[![Package / CI](https://github.com/Uno-Takashi/animal-loader-spinner/actions/workflows/package-ci.yml/badge.svg?branch=main)](https://github.com/Uno-Takashi/animal-loader-spinner/actions/workflows/package-ci.yml)
[![Package / Build](https://github.com/Uno-Takashi/animal-loader-spinner/actions/workflows/package-build.yml/badge.svg?branch=main)](https://github.com/Uno-Takashi/animal-loader-spinner/actions/workflows/package-build.yml)

Animal-themed spinners (loading indicators) for React: reptiles, amphibians, mammals, birds, fishes, insects and other animals that are popular around the world. Each spinner takes **a behavior characteristic of that species** as its motion. There are two variants, color
and mono, and for each species you can pick a morph (a color and pattern variety) and a behavior (the kind of
motion).

[![Six of the species as the catalog shows them: each in color on a light background and in mono on a dark background, with its name and the behavior it performs](https://raw.githubusercontent.com/Uno-Takashi/animal-loader-spinner/main/docs/images/gallery.png)](https://animal-loader-spinner.u-not.app/)

- Catalog (Storybook), with every species in motion: <https://animal-loader-spinner.u-not.app/>
- Changes per version: [CHANGELOG.md](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/CHANGELOG.md)
- Status: `0.x`. The API can still change in a minor version; the changelog says when it does.

<!-- unpublished:start -->

> **Not on npm yet.** The first version, 0.1.0, is being prepared; the install commands below work once it is published.

<!-- unpublished:end -->

## Install

```bash
npm install animal-loader-spinner
```

```bash
pnpm add animal-loader-spinner
```

```bash
yarn add animal-loader-spinner
```

### Requirements

- **React 18 or later.** `react` is the only peer dependency and there is no other runtime dependency. Each
  change is checked with React 18.0, 18.3 and 19.
- **ES modules.** `import` works everywhere. `require("animal-loader-spinner")`
  works where the runtime can require an ES module (Node.js 22.12 or later, or 20.19 or later in the 20
  line; checked on Node.js 26); on an older runtime use `await import("animal-loader-spinner")`.
- **Types** (optional) are included. They need TypeScript 5.0 or later, with `moduleResolution` set to
  `bundler`, `node16` or `nodenext`, and `@types/react` 18.2.6 or later. On TypeScript 5.0, a library that emits
  declarations of a wrapped spinner has to import it from the package or its group, not from the path of the species.
- **Browsers**: the current versions of Chrome, Edge, Firefox and Safari.

## Usage

```tsx
import { LeopardGeckoSpinner } from "animal-loader-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```

No CSS import, provider, or initialization is needed. It uses no hooks, so it works as is with server
rendering and from React Server Components. The consumer's bundler drops the species you do not use from the
bundle: one species adds 2.5 to 5 kB (minified and gzipped).

```tsx
import { LeopardGeckoSpinner } from "animal-loader-spinner";

// Mono (drawn in the surrounding text color), size, speed
export const Small = () => <LeopardGeckoSpinner variant="mono" size={32} speedMultiplier={1.5} />;

// Pick a morph and a behavior
export const Albino = () => <LeopardGeckoSpinner morph="albino" behavior="tongue-flick" />;

// Remove it when loading finishes
export const Data = ({ isLoading }: { isLoading: boolean }) => (
  <LeopardGeckoSpinner loading={isLoading} label="Loading data" />
);
```

### Import by group or by species

The package, each group of animals and each species have an import path of their own. All three give the same
component, so pick the one that reads best:

```tsx
import { LeopardGeckoSpinner } from "animal-loader-spinner"; // everything
import { BallPythonSpinner } from "animal-loader-spinner/reptiles"; // one group
import { TokayGeckoSpinner } from "animal-loader-spinner/reptiles/tokay-gecko"; // one species

export const Three = () => (
  <>
    <LeopardGeckoSpinner />
    <BallPythonSpinner />
    <TokayGeckoSpinner />
  </>
);
```

The bundle of your app is the same size either way. The path of a species also keeps a development server or
Node.js, which do not drop unused code, from loading the others. The path is `<group>/<id>`; both are in the
[species tables](#species).

### Pick the species by name

```tsx
// This imports every species, so the bundle gets larger. `ReptileSpinner` and `REPTILES`, from
// "animal-loader-spinner/reptiles", do the same for one group.
import { AnimalSpinner, SPECIES, type SpeciesId } from "animal-loader-spinner";

export const ByName = ({ species }: { species: SpeciesId }) => (
  <AnimalSpinner species={species} variant="mono" />
);

// The metadata of every species: names, behaviors and morphs
export const names = SPECIES.map((species) => `${species.nameEn} (${species.scientificName})`);
```

### Props

`loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in
[react-spinners](https://github.com/davidhu2000/react-spinners), and `secondaryColor` as in
[react-loader-spinner](https://github.com/mhnpd/react-loader-spinner).

| Prop              | Type                | Default                     | Meaning                                                                                                                                                                                                                          |
| ----------------- | ------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `loading`         | `boolean`           | `true`                      | Renders nothing when false                                                                                                                                                                                                       |
| `size`            | `number \| string`  | `64`                        | Side of the square. Numbers are px; strings are CSS lengths (a positive number with `%` or a CSS length unit other than `lh`, or a `calc()`, `min()`, `max()`, `clamp()` or `var()` expression). Anything else gives the default |
| `variant`         | `"color" \| "mono"` | `"color"`                   | Color (the species' natural body colors) or mono (a one-color silhouette with cut-outs)                                                                                                                                          |
| `morph`           | Per-species names   | The species' first morph    | Morph (a color and pattern variety). A name the species does not have gives the default                                                                                                                                          |
| `behavior`        | Per-species names   | The species' first behavior | Behavior (the kind of motion). A name the species does not have gives the default                                                                                                                                                |
| `color`           | `string`            | —                           | Mono: the drawing color (defaults to the text color). Color: replaces the main body color                                                                                                                                        |
| `secondaryColor`  | `string`            | —                           | Mono: the cut-out color (defaults to `Canvas`). Color: replaces the second color (markings and the like)                                                                                                                         |
| `speedMultiplier` | `number`            | `1`                         | Speed multiplier for the motion                                                                                                                                                                                                  |
| `label`           | `string`            | `"Loading…"`                | Label read by assistive technology                                                                                                                                                                                               |
| Others            | `span` attributes   | —                           | `className`, `style`, `data-*`, `aria-*`, `role` and so on are passed to the outer `span`                                                                                                                                        |

- **Mono** draws, by default, in a single color: the surrounding text color. Spots and eyes are drawn in the
  "cut-out color", which defaults to `Canvas` (the background color that follows the page's `color-scheme`).
  If you paint the background in a color of your own, pass that color as `secondaryColor` or set
  `--animal-loader-spinner-paper` in CSS.
- **Accessibility**: the outer element is `role="status"` and holds the label as visually hidden text. A
  `role` you pass replaces `status` (for example `role="presentation"` inside a live region of your own);
  announcing that something is loading is then up to you. Under
  `prefers-reduced-motion: reduce`, the motion of each body part stops and only a gentle pulse in brightness
  remains.
- The species metadata (Japanese name, English name, scientific name, and the available behaviors and morphs)
  can be read from `SPECIES`.

## Species

<!-- species:start -->

Species available: 113. For behaviors and morphs, the first one is the default.

### Reptiles

Import path: `animal-loader-spinner/reptiles`, or `animal-loader-spinner/reptiles/<id>` for one species.

| Species                                                                                                                                                 | Scientific name             | Component and id                                                  | Behaviors (`behavior`)                                                                                           | Morphs (`morph`)                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Leopard gecko](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/002-leopard-gecko/spec.md)<br>ヒョウモントカゲモドキ               | _Eublepharis macularius_    | `LeopardGeckoSpinner`<br>`"leopard-gecko"`                        | `tail-wave` (Tail wave)<br>`tongue-flick` (Tongue flick)                                                         | `normal` (Normal (High Yellow))<br>`albino` (Albino)<br>`mack-snow` (Mack Snow)<br>`blizzard` (Blizzard)<br>`tangerine` (Tangerine)<br>`black-night` (Black Night) |
| [Central bearded dragon](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/003-bearded-dragon/spec.md)<br>フトアゴヒゲトカゲ         | _Pogona vitticeps_          | `BeardedDragonSpinner`<br>`"bearded-dragon"`                      | `arm-wave` (Arm wave)<br>`head-bob` (Head bob)<br>`gaping` (Gaping)                                              | `normal` (Normal)<br>`hypo` (Hypo)<br>`red` (Red)<br>`citrus` (Citrus)<br>`zero` (Zero)                                                                            |
| [Veiled chameleon](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/004-veiled-chameleon/spec.md)<br>エボシカメレオン               | _Chamaeleo calyptratus_     | `VeiledChameleonSpinner`<br>`"veiled-chameleon"`                  | `look-around` (Look around)<br>`tongue-strike` (Tongue strike)<br>`display` (Colour display)                     | `normal` (Normal)<br>`translucent` (Translucent)                                                                                                                   |
| [Corn snake](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/005-corn-snake/spec.md)<br>コーンスネーク                             | _Pantherophis guttatus_     | `CornSnakeSpinner`<br>`"corn-snake"`                              | `slither` (Slither)<br>`tail-rattle` (Tail rattle)                                                               | `normal` (Normal)<br>`amelanistic` (Amelanistic)<br>`anerythristic` (Anerythristic)<br>`caramel` (Caramel)<br>`lavender` (Lavender)                                |
| [Hermann's tortoise](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/006-hermann-tortoise/spec.md)<br>ヘルマンリクガメ             | _Testudo hermanni_          | `HermannTortoiseSpinner`<br>`"hermann-tortoise"`                  | `retreat` (Retreat into the shell)<br>`walk` (Walk)                                                              | `normal` (Normal (wild type))                                                                                                                                      |
| [Schlegel's Japanese gecko](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/007-japanese-gecko/spec.md)<br>ニホンヤモリ            | _Gekko japonicus_           | `JapaneseGeckoSpinner`<br>`"japanese-gecko"`                      | `wall-walk` (Wall walk)<br>`eye-lick` (Eye lick)<br>`ambush` (Ambush)                                            | `normal` (Normal (wild type))                                                                                                                                      |
| [Crested gecko](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/008-crested-gecko/spec.md)<br>クレステッドゲッコー                 | _Correlophus ciliatus_      | `CrestedGeckoSpinner`<br>`"crested-gecko"`                        | `eye-lick` (Eye lick)<br>`leap` (Leap)                                                                           | `normal` (Normal (Patternless))<br>`tiger` (Tiger)<br>`flame` (Flame)<br>`harlequin` (Harlequin)<br>`pinstripe` (Pinstripe)<br>`dalmatian` (Dalmatian)             |
| [Ball python](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/009-ball-python/spec.md)<br>ボールパイソン                           | _Python regius_             | `BallPythonSpinner`<br>`"ball-python"`                            | `ball` (Curl into a ball)<br>`tongue-flick` (Tongue flick)                                                       | `normal` (Normal)<br>`albino` (Albino)<br>`pastel` (Pastel)<br>`piebald` (Piebald (Pied))<br>`banana` (Banana)<br>`mojave` (Mojave)                                |
| [Western hognose snake](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/010-western-hognose-snake/spec.md)<br>セイブシシバナヘビ   | _Heterodon nasicus_         | `WesternHognoseSnakeSpinner`<br>`"western-hognose-snake"`         | `play-dead` (Play dead)<br>`hood-bluff` (Hood bluff)<br>`dig` (Dig with the snout)                               | `normal` (Normal)<br>`albino` (Albino)<br>`anaconda` (Anaconda (Conda))<br>`arctic` (Arctic)<br>`axanthic` (Axanthic)                                              |
| [Blue-tongued skink](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/011-blue-tongued-skink/spec.md)<br>アオジタトカゲ             | _Tiliqua scincoides_        | `BlueTonguedSkinkSpinner`<br>`"blue-tongued-skink"`               | `tongue-display` (Tongue display)<br>`tongue-flick` (Tongue flick)<br>`walk` (Belly walk)                        | `normal` (Normal)<br>`albino` (Albino)<br>`hypermelanistic` (Hypermelanistic)                                                                                      |
| [Frilled lizard](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/012-frilled-lizard/spec.md)<br>エリマキトカゲ                     | _Chlamydosaurus kingii_     | `FrilledLizardSpinner`<br>`"frilled-lizard"`                      | `frill-display` (Frill display)<br>`bipedal-run` (Bipedal run)<br>`freeze` (Freeze)                              | `normal` (Normal (wild type))                                                                                                                                      |
| [Green iguana](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/013-green-iguana/spec.md)<br>グリーンイグアナ                       | _Iguana iguana_             | `GreenIguanaSpinner`<br>`"green-iguana"`                          | `head-bob` (Head bob)<br>`tail-whip` (Tail whip)<br>`bask` (Basking)                                             | `normal` (Normal (Green))<br>`red` (Red)<br>`blue` (Blue (Axanthic))<br>`albino` (Albino)                                                                          |
| [Panther chameleon](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/014-panther-chameleon/spec.md)<br>パンサーカメレオン           | _Furcifer pardalis_         | `PantherChameleonSpinner`<br>`"panther-chameleon"`                | `tongue-strike` (Tongue strike)<br>`excited-colour` (Excited colours)<br>`sway-scan` (Sway and scan)             | `ambilobe` (Ambilobe)<br>`nosy-be` (Nosy Be)<br>`ambanja` (Ambanja)<br>`sambava` (Sambava)<br>`tamatave` (Tamatave)                                                |
| [Armadillo girdled lizard](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/015-armadillo-lizard/spec.md)<br>アルマジロトカゲ       | _Ouroborus cataphractus_    | `ArmadilloLizardSpinner`<br>`"armadillo-lizard"`                  | `tail-bite` (Tail-biting ring)                                                                                   | `normal` (Normal (wild type))                                                                                                                                      |
| [Japanese grass lizard](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/016-japanese-grass-lizard/spec.md)<br>ニホンカナヘビ       | _Takydromus tachydromoides_ | `JapaneseGrassLizardSpinner`<br>`"japanese-grass-lizard"`         | `bask` (Bask)<br>`dash` (Dash)<br>`tongue-flick` (Tongue flick)                                                  | `normal` (Normal (wild type))                                                                                                                                      |
| [Japanese five-lined skink](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/017-japanese-skink/spec.md)<br>ニホントカゲ            | _Plestiodon japonicus_      | `JapaneseSkinkSpinner`<br>`"japanese-skink"`                      | `dart` (Dart for cover)<br>`tail-autotomy` (Tail autotomy)<br>`bask` (Bask)                                      | `juvenile` (Juvenile)<br>`adult-female` (Adult female)<br>`adult-male` (Adult male)                                                                                |
| [Japanese rat snake](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/018-japanese-rat-snake/spec.md)<br>アオダイショウ             | _Elaphe climacophora_       | `JapaneseRatSnakeSpinner`<br>`"japanese-rat-snake"`               | `climb` (Climb a tree trunk)<br>`slither` (Slither)                                                              | `normal` (Normal (adult))<br>`albino` (Albino (white snake of Iwakuni))<br>`juvenile` (Juvenile)                                                                   |
| [Japanese pond turtle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/019-japanese-pond-turtle/spec.md)<br>ニホンイシガメ         | _Mauremys japonica_         | `JapanesePondTurtleSpinner`<br>`"japanese-pond-turtle"`           | `bask` (Bask)<br>`swim` (Swim)                                                                                   | `normal` (Normal (wild type))                                                                                                                                      |
| [Chinese softshell turtle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/020-chinese-softshell-turtle/spec.md)<br>ニホンスッポン | _Pelodiscus sinensis_       | `ChineseSoftshellTurtleSpinner`<br>`"chinese-softshell-turtle"`   | `snorkel` (Snorkel)<br>`swim` (Swim)<br>`strike` (Strike)                                                        | `normal` (Normal (wild type))<br>`albino` (Albino)                                                                                                                 |
| [Loggerhead sea turtle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/021-loggerhead-sea-turtle/spec.md)<br>アカウミガメ         | _Caretta caretta_           | `LoggerheadSeaTurtleSpinner`<br>`"loggerhead-sea-turtle"`         | `swim` (Swim)<br>`breathe` (Surface to breathe)<br>`crawl` (Crawl up the beach)                                  | `normal` (Normal (wild type))                                                                                                                                      |
| [Plumed basilisk](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/022-green-basilisk/spec.md)<br>グリーンバシリスク                | _Basiliscus plumifrons_     | `GreenBasiliskSpinner`<br>`"green-basilisk"`                      | `water-run` (Water run)<br>`perch` (Perching)                                                                    | `normal` (Normal (adult male))<br>`female` (Adult female)                                                                                                          |
| [Spiny-tailed lizard](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/023-uromastyx/spec.md)<br>トゲオアガマ                       | _Uromastyx geyri_           | `UromastyxSpinner`<br>`"uromastyx"`                               | `tail-lash` (Tail lash)<br>`bask` (Basking)                                                                      | `red` (Red)<br>`yellow` (Yellow)<br>`tan` (Tan)                                                                                                                    |
| [Savannah monitor](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/024-savannah-monitor/spec.md)<br>サバンナモニター               | _Varanus exanthematicus_    | `SavannahMonitorSpinner`<br>`"savannah-monitor"`                  | `walk` (Tongue-flicking walk)<br>`tail-lash` (Defensive tail lash)<br>`dig` (Digging)                            | `normal` (Normal (wild type))                                                                                                                                      |
| [Green tree python](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/025-green-tree-python/spec.md)<br>ミドリニシキヘビ             | _Morelia viridis_           | `GreenTreePythonSpinner`<br>`"green-tree-python"`                 | `perch` (Rest in a saddle coil)<br>`caudal-lure` (Lure with the tail tip)<br>`tongue-flick` (Tongue flick)       | `normal` (Normal (adult))<br>`yellow-juvenile` (Yellow juvenile)                                                                                                   |
| [Saltwater crocodile](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/026-saltwater-crocodile/spec.md)<br>イリエワニ               | _Crocodylus porosus_        | `SaltwaterCrocodileSpinner`<br>`"saltwater-crocodile"`            | `death-roll` (Death roll)<br>`float` (Low float)<br>`gape` (Mouth gaping)                                        | `normal` (Normal (wild type))                                                                                                                                      |
| [Aldabra giant tortoise](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/027-aldabra-giant-tortoise/spec.md)<br>アルダブラゾウガメ | _Aldabrachelys gigantea_    | `AldabraGiantTortoiseSpinner`<br>`"aldabra-giant-tortoise"`       | `walk` (Walk with the shell held high)<br>`neck-stretch` (Stretch the neck up)<br>`withdraw` (Withdraw the head) | `normal` (Normal (wild type))                                                                                                                                      |
| [Japanese mamushi](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/028-japanese-mamushi/spec.md)<br>ニホンマムシ                   | _Gloydius blomhoffii_       | `JapaneseMamushiSpinner`<br>`"japanese-mamushi"`                  | `tail-vibrate` (Vibrate the tail)<br>`tongue-flick` (Tongue flick)<br>`ambush` (Ambush among fallen leaves)      | `normal` (Normal)<br>`red` (Red (akamamushi))<br>`melanistic` (Melanistic)                                                                                         |
| [Alligator snapping turtle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/029-alligator-snapping-turtle/spec.md)<br>ワニガメ     | _Macrochelys temminckii_    | `AlligatorSnappingTurtleSpinner`<br>`"alligator-snapping-turtle"` | `lure` (Lure)<br>`snap` (Snap)<br>`walk` (Walk on the bottom)                                                    | `normal` (Normal (wild type))                                                                                                                                      |
| [Asian water monitor](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/030-water-monitor/spec.md)<br>ミズオオトカゲ                 | _Varanus salvator_          | `WaterMonitorSpinner`<br>`"water-monitor"`                        | `swim` (Swimming)<br>`tongue-flick` (Tongue-flicking walk)<br>`tail-lash` (Tail lash)                            | `normal` (Normal)<br>`black-dragon` (Black Dragon (melanistic))                                                                                                    |
| [Tokay gecko](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/031-tokay-gecko/spec.md)<br>トッケイヤモリ                           | _Gekko gecko_               | `TokayGeckoSpinner`<br>`"tokay-gecko"`                            | `gape` (Threat gape)<br>`wall-walk` (Wall walk)<br>`call` (Call)                                                 | `normal` (Normal (wild type))<br>`powder-blue` (Powder Blue)<br>`granite` (Granite)<br>`leucistic` (Leucistic)                                                     |

### Amphibians

Import path: `animal-loader-spinner/amphibians`, or `animal-loader-spinner/amphibians/<id>` for one species.

| Species                                                                                                                                       | Scientific name         | Component and id                                   | Behaviors (`behavior`)                                        | Morphs (`morph`)                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [Axolotl](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/032-axolotl/spec.md)<br>ウーパールーパー                       | _Ambystoma mexicanum_   | `AxolotlSpinner`<br>`"axolotl"`                    | `gill-flick` (Gill flick)<br>`suction-feed` (Suction feeding) | `leucistic` (Leucistic)<br>`wild` (Wild type)<br>`golden-albino` (Golden albino)<br>`melanoid` (Melanoid)<br>`copper` (Copper) |
| [Red-eyed tree frog](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/080-red-eyed-tree-frog/spec.md)<br>アカメアマガエル | _Agalychnis callidryas_ | `RedEyedTreeFrogSpinner`<br>`"red-eyed-tree-frog"` | `wake` (Waking up)<br>`shake` (Shaking the branch)            | `blue-flanks` (Blue flanks)<br>`orange-flanks` (Orange flanks)<br>`purple-flanks` (Purple flanks)                              |

### Mammals

Import path: `animal-loader-spinner/mammals`, or `animal-loader-spinner/mammals/<id>` for one species.

| Species                                                                                                                                               | Scientific name             | Component and id                                      | Behaviors (`behavior`)                                                                              | Morphs (`morph`)                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Cat](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/033-cat/spec.md)<br>ネコ                                                   | _Felis catus_               | `CatSpinner`<br>`"cat"`                               | `tail-up` (Tail up)<br>`slow-blink` (Slow blink)<br>`knead` (Kneading)                              | `brown-tabby` (Brown tabby)<br>`red-tabby` (Red (orange) tabby)<br>`calico` (Calico)<br>`tuxedo` (Tuxedo)<br>`black` (Black)<br>`white` (White)             |
| [Dog (Shiba Inu)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/038-shiba-inu/spec.md)<br>イヌ（柴犬）                         | _Canis familiaris_          | `ShibaInuSpinner`<br>`"shiba-inu"`                    | `play-bow` (Play bow)<br>`shake-off` (Shaking off)<br>`sniff-trail` (Following a scent)             | `red` (Red)<br>`black-tan` (Black and tan)<br>`sesame` (Sesame)<br>`white` (White)                                                                          |
| [Rabbit](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/039-rabbit/spec.md)<br>ウサギ                                           | _Oryctolagus cuniculus_     | `RabbitSpinner`<br>`"rabbit"`                         | `binky` (Binky)<br>`stand-up` (Standing up)                                                         | `chestnut` (Chestnut agouti)<br>`orange` (Orange)<br>`black` (Black)<br>`blue` (Blue)<br>`himalayan` (Himalayan)<br>`ruby-eyed-white` (Ruby-eyed white)     |
| [Golden hamster](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/040-golden-hamster/spec.md)<br>ゴールデンハムスター             | _Mesocricetus auratus_      | `GoldenHamsterSpinner`<br>`"golden-hamster"`          | `wheel-run` (Wheel run)<br>`pouch` (Stuffing its cheeks)                                            | `golden` (Golden)<br>`cream` (Black-eyed cream)<br>`banded` (Golden banded)<br>`sable` (Sable)<br>`white` (Flesh-eared white)                               |
| [Four-toed hedgehog](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/041-hedgehog/spec.md)<br>ヨツユビハリネズミ                 | _Atelerix albiventris_      | `HedgehogSpinner`<br>`"hedgehog"`                     | `curl` (Rolling up)<br>`anoint` (Self-anointing)<br>`forage` (Foraging)                             | `salt-and-pepper` (Salt & pepper)<br>`cinnamon` (Cinnamon)<br>`albino` (Albino)<br>`pinto` (Pinto)                                                          |
| [Ezo flying squirrel](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/042-ezo-flying-squirrel/spec.md)<br>エゾモモンガ           | _Pteromys volans_           | `EzoFlyingSquirrelSpinner`<br>`"ezo-flying-squirrel"` | `glide` (Glide)<br>`nibble` (Nibble)<br>`peek` (Peek out)                                           | `winter` (Winter coat)<br>`summer` (Summer coat)                                                                                                            |
| [Sea otter](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/043-sea-otter/spec.md)<br>ラッコ                                     | _Enhydra lutris_            | `SeaOtterSpinner`<br>`"sea-otter"`                    | `crack-shell` (Cracking a shell)<br>`roll` (Roll)<br>`back-paddle` (Back paddle)                    | `normal` (Normal)<br>`white-headed` (White-headed)<br>`dark` (Dark)                                                                                         |
| [Red panda](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/044-red-panda/spec.md)<br>レッサーパンダ                             | _Ailurus fulgens_           | `RedPandaSpinner`<br>`"red-panda"`                    | `stand-up` (Standing up)<br>`branch-rest` (Resting on a branch)<br>`walk` (Walking)                 | `styani` (Chinese red panda)<br>`fulgens` (Himalayan red panda)                                                                                             |
| [Giant panda](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/045-giant-panda/spec.md)<br>ジャイアントパンダ                     | _Ailuropoda melanoleuca_    | `GiantPandaSpinner`<br>`"giant-panda"`                | `eat-bamboo` (Eating bamboo)<br>`somersault` (Somersault)                                           | `normal` (Black and white)<br>`brown` (Brown (Qinling))<br>`white` (White (Wolong))                                                                         |
| [Western lowland gorilla](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/046-gorilla/spec.md)<br>ニシローランドゴリラ           | _Gorilla gorilla_           | `GorillaSpinner`<br>`"gorilla"`                       | `chest-beat` (Chest beating)<br>`knuckle-walk` (Knuckle-walking)                                    | `silverback` (Silverback (adult male))<br>`female` (Adult female)<br>`albino` (Albino (Snowflake))                                                          |
| [Red kangaroo](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/047-red-kangaroo/spec.md)<br>アカカンガルー                       | _Osphranter rufus_          | `RedKangarooSpinner`<br>`"red-kangaroo"`              | `hop` (Hop)<br>`tail-walk` (Tail walk)<br>`forearm-lick` (Forearm lick)                             | `red` (Red)<br>`blue-grey` (Blue-grey)                                                                                                                      |
| [Capybara](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/048-capybara/spec.md)<br>カピバラ                                     | _Hydrochoerus hydrochaeris_ | `CapybaraSpinner`<br>`"capybara"`                     | `soak` (Hot-spring soak)<br>`swim` (Swimming)<br>`peek` (Peeking out)                               | `normal` (Normal (wild type))                                                                                                                               |
| [Lion](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/056-lion/spec.md)<br>ライオン                                             | _Panthera leo_              | `LionSpinner`<br>`"lion"`                             | `roar` (Roar)<br>`walk` (Walk)<br>`yawn` (Yawn)                                                     | `male` (Male)<br>`dark-mane` (Dark-maned male)<br>`female` (Female)<br>`white` (White lion (male))                                                          |
| [African elephant](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/057-african-elephant/spec.md)<br>アフリカゾウ                 | _Loxodonta africana_        | `AfricanElephantSpinner`<br>`"african-elephant"`      | `dust-bath` (Dust bath)<br>`ear-flap` (Ear flap)<br>`walk` (Walk)                                   | `gray` (Gray)<br>`tsavo-red` (Tsavo red)<br>`etosha-white` (Etosha white)                                                                                   |
| [Bottlenose dolphin](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/058-bottlenose-dolphin/spec.md)<br>バンドウイルカ           | _Tursiops truncatus_        | `BottlenoseDolphinSpinner`<br>`"bottlenose-dolphin"`  | `leap` (Leap)<br>`swim` (Swim)<br>`spy-hop` (Spy-hop)                                               | `normal` (Normal)<br>`albino` (Albino)                                                                                                                      |
| [Giraffe](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/062-giraffe/spec.md)<br>キリン                                         | _Giraffa camelopardalis_    | `GiraffeSpinner`<br>`"giraffe"`                       | `browse` (Browse)<br>`drink` (Drink)                                                                | `nubian` (Nubian (Rothschild's))<br>`reticulated` (Reticulated)<br>`masai` (Masai)                                                                          |
| [Tiger](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/067-tiger/spec.md)<br>トラ                                               | _Panthera tigris_           | `TigerSpinner`<br>`"tiger"`                           | `stalk` (Stalk)<br>`swim` (Swim)                                                                    | `normal` (Normal)<br>`white` (White)<br>`golden` (Golden)                                                                                                   |
| [Koala](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/069-koala/spec.md)<br>コアラ                                             | _Phascolarctos cinereus_    | `KoalaSpinner`<br>`"koala"`                           | `sleep` (Sleeping)<br>`eat` (Eating eucalyptus)                                                     | `northern` (Northern (gray))<br>`southern` (Southern (brown))<br>`albino` (Albino)                                                                          |
| [Orca](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/072-orca/spec.md)<br>シャチ                                               | _Orcinus orca_              | `OrcaSpinner`<br>`"orca"`                             | `spy-hop` (Spy-hop)<br>`surface` (Surfacing)                                                        | `normal` (Normal)<br>`white` (White)                                                                                                                        |
| [Brown-throated sloth](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/074-three-toed-sloth/spec.md)<br>ノドチャミユビナマケモノ | _Bradypus variegatus_       | `ThreeToedSlothSpinner`<br>`"three-toed-sloth"`       | `travel` (Travel under a branch)<br>`look-around` (Look around)                                     | `normal` (Normal)<br>`algae` (Green with algae)<br>`male` (Male (back patch))                                                                               |
| [Horse](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/076-horse/spec.md)<br>ウマ                                               | _Equus caballus_            | `HorseSpinner`<br>`"horse"`                           | `gallop` (Gallop)<br>`graze` (Graze)                                                                | `bay` (Bay)<br>`chestnut` (Chestnut)<br>`black` (Black)<br>`grey` (Grey)<br>`palomino` (Palomino)<br>`pinto` (Pinto)                                        |
| [Polar bear](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/081-polar-bear/spec.md)<br>ホッキョクグマ                           | _Ursus maritimus_           | `PolarBearSpinner`<br>`"polar-bear"`                  | `swim` (Swimming)<br>`wait` (Waiting at a breathing hole)                                           | `white` (White)<br>`yellowish` (Yellowish (summer))                                                                                                         |
| [Gray wolf](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/086-gray-wolf/spec.md)<br>タイリクオオカミ                           | _Canis lupus_               | `GrayWolfSpinner`<br>`"gray-wolf"`                    | `howl` (Howl)<br>`trot` (Trot)                                                                      | `normal` (Normal)<br>`black` (Black)<br>`white` (White)                                                                                                     |
| [Hippopotamus](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/087-hippopotamus/spec.md)<br>カバ                                 | _Hippopotamus amphibius_    | `HippopotamusSpinner`<br>`"hippopotamus"`             | `gape` (Wide gape)<br>`surface` (Coming up for air)                                                 | `normal` (Normal (wild type))<br>`pink` (Pink (leucistic))                                                                                                  |
| [Humpback whale](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/091-humpback-whale/spec.md)<br>ザトウクジラ                     | _Megaptera novaeangliae_    | `HumpbackWhaleSpinner`<br>`"humpback-whale"`          | `fluke-dive` (Fluking dive)<br>`breach` (Breach)                                                    | `black-and-white` (Black and white under the flukes)<br>`white-fluke` (White under the flukes)<br>`black-fluke` (Black under the flukes)<br>`white` (White) |
| [Cow (Holstein Friesian)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/092-cow/spec.md)<br>ウシ（ホルスタイン）               | _Bos taurus_                | `CowSpinner`<br>`"cow"`                               | `chew-cud` (Chewing the cud)<br>`lick-nose` (Licking its nose)<br>`shoo-flies` (Shooing flies)      | `black-and-white` (Black and white)<br>`red-and-white` (Red and white)                                                                                      |
| [Red fox](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/096-red-fox/spec.md)<br>アカギツネ                                     | _Vulpes vulpes_             | `RedFoxSpinner`<br>`"red-fox"`                        | `mousing` (Mousing)<br>`sleep` (Sleeping)                                                           | `red` (Red)<br>`cross` (Cross)<br>`silver` (Silver)                                                                                                         |
| [Platypus](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/097-platypus/spec.md)<br>カモノハシ                                   | _Ornithorhynchus anatinus_  | `PlatypusSpinner`<br>`"platypus"`                     | `swim` (Swim)<br>`chew` (Chew at the surface)                                                       | `normal` (Normal)<br>`leucistic` (Leucistic)                                                                                                                |
| [Indian flying fox](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/099-indian-flying-fox/spec.md)<br>インドオオコウモリ         | _Pteropus medius_           | `IndianFlyingFoxSpinner`<br>`"indian-flying-fox"`     | `wing-spread` (Spread the wings)<br>`fan` (Fan with one wing)<br>`rest` (Rest wrapped in the wings) | `normal` (Normal)                                                                                                                                           |
| [Brown bear](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/102-brown-bear/spec.md)<br>ヒグマ                                   | _Ursus arctos_              | `BrownBearSpinner`<br>`"brown-bear"`                  | `rub` (Tree rubbing)<br>`fish` (Waiting for salmon)                                                 | `brown` (Brown)<br>`blond` (Blond)<br>`dark` (Dark brown)                                                                                                   |
| [Sheep (Suffolk)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/104-sheep/spec.md)<br>ヒツジ（サフォーク）                     | _Ovis aries_                | `SheepSpinner`<br>`"sheep"`                           | `spring` (Springing)<br>`graze` (Graze)                                                             | `black-faced` (Black-faced)<br>`white` (White)<br>`black` (Black)                                                                                           |
| [Pig (Large White)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/105-pig/spec.md)<br>ブタ（大ヨークシャー）                   | _Sus domesticus_            | `PigSpinner`<br>`"pig"`                               | `wallow` (Wallowing)<br>`root` (Rooting)                                                            | `normal` (Normal)                                                                                                                                           |
| [Chimpanzee](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/107-chimpanzee/spec.md)<br>チンパンジー                             | _Pan troglodytes_           | `ChimpanzeeSpinner`<br>`"chimpanzee"`                 | `termite-fish` (Termite fishing)<br>`knuckle-walk` (Knuckle-walking)                                | `adult` (Adult)<br>`infant` (Infant)                                                                                                                        |
| [Eurasian red squirrel](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/109-red-squirrel/spec.md)<br>キタリス                    | _Sciurus vulgaris_          | `RedSquirrelSpinner`<br>`"red-squirrel"`              | `strip-cone` (Strip a cone)<br>`bury` (Bury a nut)                                                  | `red` (Red)<br>`brown` (Brown)<br>`black` (Black)                                                                                                           |
| [North American beaver](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/110-beaver/spec.md)<br>アメリカビーバー                  | _Castor canadensis_         | `BeaverSpinner`<br>`"beaver"`                         | `gnaw` (Gnaw a tree)<br>`carry` (Carry material for dam and lodge)                                  | `brown` (Brown)<br>`blond` (Blond)<br>`black` (Black)                                                                                                       |
| [Raccoon](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/116-raccoon/spec.md)<br>アライグマ                                     | _Procyon lotor_             | `RaccoonSpinner`<br>`"raccoon"`                       | `feel` (Feeling for food under water)<br>`descend` (Climbing down head first)                       | `gray` (Normal (gray))<br>`dark` (Dark)<br>`blond` (Blond)<br>`albino` (Albino)                                                                             |

### Insects

Import path: `animal-loader-spinner/insects`, or `animal-loader-spinner/insects/<id>` for one species.

| Species                                                                                                                                         | Scientific name             | Component and id                                      | Behaviors (`behavior`)                                                               | Morphs (`morph`)                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| [Japanese rhinoceros beetle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/034-rhinoceros-beetle/spec.md)<br>カブトムシ  | _Trypoxylus dichotomus_     | `RhinocerosBeetleSpinner`<br>`"rhinoceros-beetle"`    | `horn-pry` (Horn pry)<br>`sap-feed` (Sap feeding)<br>`wing-spread` (Wing spread)     | `normal` (Dark brown)<br>`red` (Red)<br>`black` (Black)                      |
| [Hercules beetle](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/049-hercules-beetle/spec.md)<br>ヘラクレスオオカブト     | _Dynastes hercules_         | `HerculesBeetleSpinner`<br>`"hercules-beetle"`        | `pincer` (Pincer)<br>`rear-up` (Rear up)<br>`bow` (Bow)                              | `normal` (Olive (dry air))<br>`dark` (Black (humid air))                     |
| [Asian swallowtail](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/050-asian-swallowtail/spec.md)<br>アゲハ               | _Papilio xuthus_            | `AsianSwallowtailSpinner`<br>`"asian-swallowtail"`    | `egg-laying` (Egg laying)<br>`sip` (Sipping nectar)<br>`flutter` (Fluttering flight) | `summer` (Summer form)<br>`spring` (Spring form)                             |
| [Genji firefly](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/051-genji-firefly/spec.md)<br>ゲンジボタル                 | _Nipponoluciola cruciata_   | `GenjiFireflySpinner`<br>`"genji-firefly"`            | `glow` (Glow in flight)<br>`sync` (Glow together)<br>`perch` (Glow on a leaf)        | `normal` (Normal (wild type))                                                |
| [Red runner cockroach](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/052-red-runner-roach/spec.md)<br>レッドローチ       | _Periplaneta lateralis_     | `RedRunnerRoachSpinner`<br>`"red-runner-roach"`       | `walk` (Walking around)<br>`antenna-search` (Antenna search)                         | `male` (Male)<br>`female` (Female)<br>`nymph` (Nymph)                        |
| [Western honey bee](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/060-honey-bee/spec.md)<br>セイヨウミツバチ             | _Apis mellifera_            | `HoneyBeeSpinner`<br>`"honey-bee"`                    | `waggle-dance` (Waggle dance)<br>`flower-visit` (Flower visit)                       | `italian` (Italian)<br>`carniolan` (Carniolan)<br>`dark` (European dark bee) |
| [Seven-spot ladybird](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/064-seven-spot-ladybird/spec.md)<br>ナナホシテントウ | _Coccinella septempunctata_ | `SevenSpotLadybirdSpinner`<br>`"seven-spot-ladybird"` | `take-off` (Take off)<br>`walk` (Walk)                                               | `normal` (Normal)                                                            |
| [European mantis](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/075-praying-mantis/spec.md)<br>ウスバカマキリ            | _Mantis religiosa_          | `PrayingMantisSpinner`<br>`"praying-mantis"`          | `peer` (Peer from side to side)<br>`threat` (Threat display)                         | `green` (Green)<br>`brown` (Brown)<br>`yellow` (Yellow)                      |
| [Leafcutter ant](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/079-leafcutter-ant/spec.md)<br>ハキリアリ                 | _Atta cephalotes_           | `LeafcutterAntSpinner`<br>`"leafcutter-ant"`          | `leaf-carry` (Carrying a leaf)<br>`leaf-rider` (Rider on the leaf)                   | `normal` (Normal)                                                            |
| [Emperor dragonfly](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/085-emperor-dragonfly/spec.md)<br>コウテイギンヤンマ   | _Anax imperator_            | `EmperorDragonflySpinner`<br>`"emperor-dragonfly"`    | `patrol` (Patrol flight)<br>`groom` (Grooming)                                       | `male` (Male)<br>`female` (Female)                                           |
| [Sacred scarab](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/095-sacred-scarab/spec.md)<br>ヒジリタマオシコガネ         | _Scarabaeus sacer_          | `SacredScarabSpinner`<br>`"sacred-scarab"`            | `roll` (Ball rolling)<br>`turn` (Turning on the ball)                                | `normal` (Normal)                                                            |
| [Orange oakleaf](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/101-orange-oakleaf/spec.md)<br>コノハチョウ               | _Kallima inachus_           | `OrangeOakleafSpinner`<br>`"orange-oakleaf"`          | `wing-open` (Wing opening)<br>`sap-feed` (Sap feeding)                               | `scrambled` (Scrambled)<br>`plain` (Plain)                                   |

### Birds

Import path: `animal-loader-spinner/birds`, or `animal-loader-spinner/birds/<id>` for one species.

| Species                                                                                                                                                     | Scientific name        | Component and id                                                  | Behaviors (`behavior`)                                                                     | Morphs (`morph`)                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| [Humboldt penguin](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/035-humboldt-penguin/spec.md)<br>フンボルトペンギン                 | _Spheniscus humboldti_ | `HumboldtPenguinSpinner`<br>`"humboldt-penguin"`                  | `hurdle` (Hurdle)<br>`bray` (Bray)<br>`waddle` (Waddle)                                    | `normal` (Adult)<br>`juvenile` (Juvenile)                                                                           |
| [Griffon vulture](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/053-griffon-vulture/spec.md)<br>シロエリハゲワシ                     | _Gyps fulvus_          | `GriffonVultureSpinner`<br>`"griffon-vulture"`                    | `spread-wings` (Spread wings)<br>`tuck` (Tuck in the head)                                 | `normal` (Normal)                                                                                                   |
| [Eurasian goshawk](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/054-goshawk/spec.md)<br>オオタカ                                    | _Astur gentilis_       | `GoshawkSpinner`<br>`"goshawk"`                                   | `flap-glide` (Flap and glide)<br>`soar` (Soar)<br>`sky-dance` (Sky dance)                  | `normal` (Adult)<br>`juvenile` (Juvenile)<br>`white` (White form)                                                   |
| [Eurasian eagle-owl](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/055-eagle-owl/spec.md)<br>ワシミミズク                            | _Bubo bubo_            | `EagleOwlSpinner`<br>`"eagle-owl"`                                | `hoot` (Hoot)<br>`head-turn` (Head turn)<br>`blink` (Blink)                                | `normal` (European (nominate))<br>`siberian` (Siberian)                                                             |
| [American flamingo](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/063-american-flamingo/spec.md)<br>ベニイロフラミンゴ               | _Phoenicopterus ruber_ | `AmericanFlamingoSpinner`<br>`"american-flamingo"`                | `filter-feed` (Filter feeding)<br>`head-flag` (Head flagging)<br>`one-leg` (One-leg stand) | `adult` (Adult)<br>`juvenile` (Juvenile)                                                                            |
| [Ruby-throated hummingbird](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/068-ruby-throated-hummingbird/spec.md)<br>ノドアカハチドリ | _Archilochus colubris_ | `RubyThroatedHummingbirdSpinner`<br>`"ruby-throated-hummingbird"` | `hover` (Hovering at a flower)<br>`perch` (Keeping watch)                                  | `male` (Male)<br>`female` (Female)                                                                                  |
| [Indian peafowl](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/073-indian-peafowl/spec.md)<br>インドクジャク                         | _Pavo cristatus_       | `IndianPeafowlSpinner`<br>`"indian-peafowl"`                      | `display` (Train display)<br>`turn` (Turn with the fan open)                               | `normal` (Normal (wild type))<br>`white` (White)<br>`pied` (Pied)<br>`black-shouldered` (Black-shouldered)          |
| [Sulphur-crested cockatoo](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/078-sulphur-crested-cockatoo/spec.md)<br>キバタン           | _Cacatua galerita_     | `SulphurCrestedCockatooSpinner`<br>`"sulphur-crested-cockatoo"`   | `dance` (Dance)<br>`crest` (Crest raise)                                                   | `normal` (Normal (wild type))                                                                                       |
| [Toco toucan](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/083-toco-toucan/spec.md)<br>オニオオハシ                                 | _Ramphastos toco_      | `TocoToucanSpinner`<br>`"toco-toucan"`                            | `berry-toss` (Berry toss)<br>`sleep` (Sleep with the bill on the back)                     | `normal` (Normal (wild type))                                                                                       |
| [Chicken](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/088-chicken/spec.md)<br>ニワトリ                                             | _Gallus domesticus_    | `ChickenSpinner`<br>`"chicken"`                                   | `scratch` (Scratch and peck)<br>`crow` (Crow)                                              | `white` (White)<br>`brown` (Brown)<br>`black` (Black)                                                               |
| [Blue-footed booby](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/093-blue-footed-booby/spec.md)<br>アオアシカツオドリ               | _Sula nebouxii_        | `BlueFootedBoobySpinner`<br>`"blue-footed-booby"`                 | `dance` (Courtship dance)<br>`sky-point` (Sky-pointing)                                    | `normal` (Normal)                                                                                                   |
| [Mallard](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/098-mallard/spec.md)<br>マガモ                                               | _Anas platyrhynchos_   | `MallardSpinner`<br>`"mallard"`                                   | `dabble` (Dabbling)<br>`swim` (Swimming)                                                   | `drake` (Male)<br>`female` (Female)<br>`white` (White (domestic))                                                   |
| [Common ostrich](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/100-ostrich/spec.md)<br>ダチョウ                                      | _Struthio camelus_     | `OstrichSpinner`<br>`"ostrich"`                                   | `run` (Run)<br>`kantling` (Kantling)                                                       | `male` (Male)<br>`female` (Female)                                                                                  |
| [Rock pigeon (feral pigeon)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/103-rock-pigeon/spec.md)<br>カワラバト（ドバト）          | _Columba livia_        | `RockPigeonSpinner`<br>`"rock-pigeon"`                            | `walk` (Walk)<br>`bow-coo` (Bow and coo)                                                   | `blue-bar` (Blue bar)<br>`checker` (Checker)<br>`ash-red` (Ash-red)<br>`spread` (Black (spread))<br>`white` (White) |
| [Emperor penguin](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/106-emperor-penguin/spec.md)<br>コウテイペンギン                     | _Aptenodytes forsteri_ | `EmperorPenguinSpinner`<br>`"emperor-penguin"`                    | `feed-chick` (Feeding the chick on its feet)<br>`toboggan` (Tobogganing)                   | `normal` (Normal)                                                                                                   |
| [Atlantic puffin](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/111-atlantic-puffin/spec.md)<br>ニシツノメドリ                       | _Fratercula arctica_   | `AtlanticPuffinSpinner`<br>`"atlantic-puffin"`                    | `billing` (Billing)<br>`flight` (Whirring flight)                                          | `normal` (Normal)<br>`white` (White)                                                                                |

### Fishes

Import path: `animal-loader-spinner/fishes`, or `animal-loader-spinner/fishes/<id>` for one species.

| Species                                                                                                                                    | Scientific name          | Component and id                                  | Behaviors (`behavior`)                                                                             | Morphs (`morph`)                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Spotted garden eel](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/036-garden-eel/spec.md)<br>チンアナゴ            | _Heteroconger hassi_     | `GardenEelSpinner`<br>`"garden-eel"`              | `retreat` (Down into the burrow)<br>`feed` (Sway and feed)<br>`brace` (Lean into a strong current) | `normal` (Normal (adult))<br>`juvenile` (Juvenile)                                              |
| [Ocellaris clownfish](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/059-clownfish/spec.md)<br>カクレクマノミ        | _Amphiprion ocellaris_   | `ClownfishSpinner`<br>`"clownfish"`               | `nestle` (Nestle in the anemone)<br>`fan` (Fan the eggs)                                           | `normal` (Normal)<br>`black` (Black (Darwin))<br>`snowflake` (Snowflake)<br>`naked` (Naked)     |
| [Common seahorse](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/065-seahorse/spec.md)<br>クロウミウマ               | _Hippocampus kuda_       | `SeahorseSpinner`<br>`"seahorse"`                 | `hold` (Hold on by the tail)<br>`snick` (Flick and suck in prey)                                   | `yellow` (Yellow)<br>`dark` (Dark)<br>`spotted` (Spotted)                                       |
| [Great white shark](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/070-great-white-shark/spec.md)<br>ホホジロザメ    | _Carcharodon carcharias_ | `GreatWhiteSharkSpinner`<br>`"great-white-shark"` | `swim-glide` (Swim up, glide down)<br>`spy-hop` (Spy-hop)                                          | `normal` (Normal)                                                                               |
| [Reef manta ray](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/077-reef-manta-ray/spec.md)<br>ナンヨウマンタ        | _Mobula alfredi_         | `ReefMantaRaySpinner`<br>`"reef-manta-ray"`       | `somersault` (Somersault feeding)<br>`cruise` (Cruise)                                             | `normal` (Normal)<br>`black` (Black (melanistic))                                               |
| [Whale shark](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/082-whale-shark/spec.md)<br>ジンベエザメ                | _Rhincodon typus_        | `WhaleSharkSpinner`<br>`"whale-shark"`            | `vertical-feeding` (Vertical feeding)<br>`swim` (Swim)                                             | `normal` (Normal)                                                                               |
| [Long-spine porcupinefish](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/089-porcupinefish/spec.md)<br>ハリセンボン | _Diodon holocanthus_     | `PorcupinefishSpinner`<br>`"porcupinefish"`       | `inflate` (Inflate)<br>`swim` (Swim)                                                               | `normal` (Normal)                                                                               |
| [Ocean sunfish](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/108-ocean-sunfish/spec.md)<br>マンボウ                | _Mola mola_              | `OceanSunfishSpinner`<br>`"ocean-sunfish"`        | `swim` (Swim)<br>`bask` (Basking on its side)                                                      | `normal` (Normal)                                                                               |
| [Goldfish](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/113-goldfish/spec.md)<br>キンギョ                          | _Carassius auratus_      | `GoldfishSpinner`<br>`"goldfish"`                 | `sift` (Sift gravel)<br>`surface-feed` (Feed at the surface)                                       | `orange` (Orange)<br>`red-and-white` (Red and white)<br>`calico` (Calico)<br>`wild` (Wild type) |

### Arachnids

Import path: `animal-loader-spinner/arachnids`, or `animal-loader-spinner/arachnids/<id>` for one species.

| Species                                                                                                                                                                 | Scientific name     | Component and id                             | Behaviors (`behavior`)                                              | Morphs (`morph`)                                          |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------- |
| [Earth tiger tarantula (cobalt blue)](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/037-earth-tiger/spec.md)<br>アースタイガー（コバルトブルー） | _Melopoeus lividus_ | `EarthTigerSpinner`<br>`"earth-tiger"`       | `emerge` (Emerge)<br>`dig` (Dig)<br>`walk` (Walk)                   | `normal` (Normal (female))<br>`mature-male` (Mature male) |
| [Peacock spider](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/090-peacock-spider/spec.md)<br>ピーコックスパイダー                               | _Maratus volans_    | `PeacockSpiderSpinner`<br>`"peacock-spider"` | `fan-dance` (Fan dance)<br>`fan-raise` (Fan raise)<br>`jump` (Jump) | `normal` (Normal (male))                                  |

### Mollusks

Import path: `animal-loader-spinner/mollusks`, or `animal-loader-spinner/mollusks/<id>` for one species.

| Species                                                                                                                                 | Scientific name      | Component and id                                     | Behaviors (`behavior`)                                    | Morphs (`morph`)                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ---------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [Common octopus](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/061-common-octopus/spec.md)<br>チチュウカイマダコ | _Octopus vulgaris_   | `CommonOctopusSpinner`<br>`"common-octopus"`         | `jet` (Jet)<br>`camouflage` (Camouflage)                  | `normal` (Normal)<br>`pale` (Pale)<br>`dark` (Dark)                                                                                          |
| [Garden snail](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/084-garden-snail/spec.md)<br>ヒメリンゴマイマイ     | _Cornu aspersum_     | `GardenSnailSpinner`<br>`"garden-snail"`             | `glide` (Glide on its foot)<br>`hide` (Hide in its shell) | `normal` (Normal)<br>`yellow` (Yellow (no bands))<br>`uniform` (Uniform red-brown)<br>`albino` (Albino (shell))<br>`white-body` (White body) |
| [Chambered nautilus](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/115-chambered-nautilus/spec.md)<br>オウムガイ | _Nautilus pompilius_ | `ChamberedNautilusSpinner`<br>`"chambered-nautilus"` | `jet` (Jet)<br>`hide` (Hide in its shell)                 | `normal` (Normal)                                                                                                                            |

### Jellyfishes

Import path: `animal-loader-spinner/jellyfishes`, or `animal-loader-spinner/jellyfishes/<id>` for one species.

| Species                                                                                                                         | Scientific name  | Component and id                             | Behaviors (`behavior`)           | Morphs (`morph`)                                                             |
| ------------------------------------------------------------------------------------------------------------------------------- | ---------------- | -------------------------------------------- | -------------------------------- | ---------------------------------------------------------------------------- |
| [Moon jellyfish](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/066-moon-jellyfish/spec.md)<br>ミズクラゲ | _Aurelia aurita_ | `MoonJellyfishSpinner`<br>`"moon-jellyfish"` | `pulse` (Pulse)<br>`turn` (Turn) | `normal` (Normal)<br>`colorless` (Colorless)<br>`red` (Red)<br>`blue` (Blue) |

### Crustaceans

Import path: `animal-loader-spinner/crustaceans`, or `animal-loader-spinner/crustaceans/<id>` for one species.

| Species                                                                                                                                       | Scientific name       | Component and id                         | Behaviors (`behavior`)                      | Morphs (`morph`)                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ---------------------------------------- | ------------------------------------------- | ----------------------------------------------------------- |
| [Caribbean hermit crab](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/071-hermit-crab/spec.md)<br>カリブオカヤドカリ   | _Coenobita clypeatus_ | `HermitCrabSpinner`<br>`"hermit-crab"`   | `hide` (Hide in its shell)<br>`walk` (Walk) | `adult` (Adult)<br>`juvenile` (Juvenile)                    |
| [Ring-legged fiddler crab](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/specs/094-fiddler-crab/spec.md)<br>インドシオマネキ | _Austruca annulipes_  | `FiddlerCrabSpinner`<br>`"fiddler-crab"` | `wave` (Claw wave)<br>`feed` (Feed)         | `normal` (Normal)<br>`blue` (Blue-striped)<br>`pale` (Pale) |

<!-- species:end -->

For every species, the per-species spec (`specs/<number>-<species>/spec.md`, linked from its name above)
records the behaviors it takes in, the morphology to respect, **what must not be drawn**, and the sources.

## Versions

Versions follow [Semantic Versioning](https://semver.org/). While the version is `0.x`, a breaking change (a
removed or renamed export, prop, species, morph or behavior, or a higher minimum React) comes in a minor
version; a new species, morph, behavior or prop, or a visible change to a species' artwork or motion, is a
minor version too; fixes are patches. Every change you can see is listed in
[CHANGELOG.md](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/CHANGELOG.md).

## Development

Spec-driven development ([GitHub Spec Kit](https://github.com/github/spec-kit)). The constitution is
[`.specify/memory/constitution.md`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/.specify/memory/constitution.md),
the spinner core spec is
[`specs/001-spinner-core/`](https://github.com/Uno-Takashi/animal-loader-spinner/tree/main/specs/001-spinner-core),
and the per-species specs are in `specs/<number>-<species>/`. The steps and conventions are in
[`AGENTS.md`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/AGENTS.md).

```bash
devcontainer up --workspace-folder .                # the tools live inside the Dev Container
devcontainer exec --workspace-folder . pnpm install --frozen-lockfile
devcontainer exec --workspace-folder . pnpm run storybook        # runs the catalog on :6006
devcontainer exec --workspace-folder . pnpm run test
```

- The steps for adding a species are in the skill
  [`add-species`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/.claude/skills/add-species/SKILL.md)
  (spec and sources → plan and tasks → implementation → stories → tests → check by eye → register → PR).
  [`add-animal`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/.claude/skills/add-animal/SKILL.md)
  comes before it: from the name of an animal to what is known about it and what to draw.
- PRs follow GitHub Flow, are kept small, and always come with images or videos (skill
  [`open-pull-request`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/.claude/skills/open-pull-request/SKILL.md)).
- What is published where, and the steps only the owner can take, are in
  [`docs/publishing.md`](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/docs/publishing.md).
- The links in this file are absolute on purpose: it is also the package's page on npm, where the
  repository's other files are not next to it (`pnpm run check:pack` checks them).

## License

[MIT](https://github.com/Uno-Takashi/animal-loader-spinner/blob/main/LICENSE)
