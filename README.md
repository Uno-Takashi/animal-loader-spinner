# reptiles-spinner

Reptile-themed spinners (loading indicators) for React. The species are ones that are popular in Japan, and
each spinner takes **a behavior characteristic of that species** as its motion. There are two variants, color
and mono, and for each species you can pick a morph (a color and pattern variety) and a behavior (the kind of
motion).

- Catalog (Storybook): <https://uno-takashi.github.io/reptiles-spinner/>
- Status: PoC (`0.x`). Not published to npm yet.

## Usage

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```

No CSS import, provider, or initialization is needed. The only runtime dependency is React (18 or later). It
uses no hooks, so it works as is with server rendering and from React Server Components. The consumer's
bundler drops the species you do not use from the bundle.

```tsx
// Mono (drawn in the surrounding text color), size, speed
<LeopardGeckoSpinner variant="mono" size={32} speedMultiplier={1.5} />

// Pick a morph and a behavior
<LeopardGeckoSpinner morph="albino" behavior="tongue-flick" />

// Remove it when loading finishes
<LeopardGeckoSpinner loading={isLoading} label="Loading data" />

// Pick the species by name (this imports every species, so the bundle gets larger)
import { ReptileSpinner, SPECIES } from "reptiles-spinner";
<ReptileSpinner species="leopard-gecko" morph="blizzard" />
```

### Props

`loading`, `color`, `size`, and `speedMultiplier` have the same names and meanings as in
[react-spinners](https://github.com/davidhu2000/react-spinners), and `secondaryColor` as in
[react-loader-spinner](https://github.com/mhnpd/react-loader-spinner).

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | Renders nothing when false |
| `size` | `number \| string` | `64` | Side of the square. Numbers are px; strings are CSS lengths |
| `variant` | `"color" \| "mono"` | `"color"` | Color (the species' natural body colors) or mono (a one-color silhouette with cut-outs) |
| `morph` | Per-species names | The species' first morph | Morph (a color and pattern variety). A name the species does not have gives the default |
| `behavior` | Per-species names | The species' first behavior | Behavior (the kind of motion). A name the species does not have gives the default |
| `color` | `string` | — | Mono: the drawing color (defaults to the text color). Color: replaces the main body color |
| `secondaryColor` | `string` | — | Mono: the cut-out color (defaults to `Canvas`). Color: replaces the second color (markings and the like) |
| `speedMultiplier` | `number` | `1` | Speed multiplier for the motion |
| `label` | `string` | `"Loading…"` | Label read by assistive technology |
| Others | `span` attributes | — | `className`, `style`, `data-*`, `aria-*` and so on are passed to the outer `span` |

- **Mono** draws, by default, in a single color: the surrounding text color. Spots and eyes are drawn in the
  "cut-out color", which defaults to `Canvas` (the background color that follows the page's `color-scheme`).
  If you paint the background in a color of your own, pass that color as `secondaryColor` or set
  `--reptiles-spinner-paper` in CSS.
- **Accessibility**: the outer element is `role="status"` and holds the label as visually hidden text. Under
  `prefers-reduced-motion: reduce`, the motion of each body part stops and only a gentle pulse in brightness
  remains.
- The species metadata (Japanese name, English name, scientific name, and the available behaviors and morphs)
  can be read from `SPECIES`.

## Species

<!-- species:start -->
Species available: 30. For behaviors and morphs, the first one is the default.

| Species | Scientific name | Component | Behaviors (`behavior`) | Morphs (`morph`) |
| --- | --- | --- | --- | --- |
| [Leopard gecko](specs/002-leopard-gecko/spec.md)<br>ヒョウモントカゲモドキ | *Eublepharis macularius* | `LeopardGeckoSpinner`<br>`"leopard-gecko"` | `tail-wave` (Tail wave)<br>`tongue-flick` (Tongue flick) | `normal` (Normal (High Yellow))<br>`albino` (Albino)<br>`mack-snow` (Mack Snow)<br>`blizzard` (Blizzard)<br>`tangerine` (Tangerine)<br>`black-night` (Black Night) |
| [Central bearded dragon](specs/003-bearded-dragon/spec.md)<br>フトアゴヒゲトカゲ | *Pogona vitticeps* | `BeardedDragonSpinner`<br>`"bearded-dragon"` | `arm-wave` (Arm wave)<br>`head-bob` (Head bob)<br>`gaping` (Gaping) | `normal` (Normal)<br>`hypo` (Hypo)<br>`red` (Red)<br>`citrus` (Citrus)<br>`zero` (Zero) |
| [Veiled chameleon](specs/004-veiled-chameleon/spec.md)<br>エボシカメレオン | *Chamaeleo calyptratus* | `VeiledChameleonSpinner`<br>`"veiled-chameleon"` | `look-around` (Look around)<br>`tongue-strike` (Tongue strike)<br>`display` (Colour display) | `normal` (Normal)<br>`translucent` (Translucent) |
| [Corn snake](specs/005-corn-snake/spec.md)<br>コーンスネーク | *Pantherophis guttatus* | `CornSnakeSpinner`<br>`"corn-snake"` | `slither` (Slither)<br>`tail-rattle` (Tail rattle) | `normal` (Normal)<br>`amelanistic` (Amelanistic)<br>`anerythristic` (Anerythristic)<br>`caramel` (Caramel)<br>`lavender` (Lavender) |
| [Hermann's tortoise](specs/006-hermann-tortoise/spec.md)<br>ヘルマンリクガメ | *Testudo hermanni* | `HermannTortoiseSpinner`<br>`"hermann-tortoise"` | `retreat` (Retreat into the shell)<br>`walk` (Walk) | `normal` (Normal (wild type)) |
| [Schlegel's Japanese gecko](specs/007-japanese-gecko/spec.md)<br>ニホンヤモリ | *Gekko japonicus* | `JapaneseGeckoSpinner`<br>`"japanese-gecko"` | `wall-walk` (Wall walk)<br>`eye-lick` (Eye lick)<br>`ambush` (Ambush) | `normal` (Normal (wild type)) |
| [Crested gecko](specs/008-crested-gecko/spec.md)<br>クレステッドゲッコー | *Correlophus ciliatus* | `CrestedGeckoSpinner`<br>`"crested-gecko"` | `eye-lick` (Eye lick)<br>`leap` (Leap) | `normal` (Normal (Patternless))<br>`tiger` (Tiger)<br>`flame` (Flame)<br>`harlequin` (Harlequin)<br>`pinstripe` (Pinstripe)<br>`dalmatian` (Dalmatian) |
| [Ball python](specs/009-ball-python/spec.md)<br>ボールパイソン | *Python regius* | `BallPythonSpinner`<br>`"ball-python"` | `ball` (Curl into a ball)<br>`tongue-flick` (Tongue flick) | `normal` (Normal)<br>`albino` (Albino)<br>`pastel` (Pastel)<br>`piebald` (Piebald (Pied))<br>`banana` (Banana)<br>`mojave` (Mojave) |
| [Western hognose snake](specs/010-western-hognose-snake/spec.md)<br>セイブシシバナヘビ | *Heterodon nasicus* | `WesternHognoseSnakeSpinner`<br>`"western-hognose-snake"` | `play-dead` (Play dead)<br>`hood-bluff` (Hood bluff)<br>`dig` (Dig with the snout) | `normal` (Normal)<br>`albino` (Albino)<br>`anaconda` (Anaconda (Conda))<br>`arctic` (Arctic)<br>`axanthic` (Axanthic) |
| [Blue-tongued skink](specs/011-blue-tongued-skink/spec.md)<br>アオジタトカゲ | *Tiliqua scincoides* | `BlueTonguedSkinkSpinner`<br>`"blue-tongued-skink"` | `tongue-display` (Tongue display)<br>`tongue-flick` (Tongue flick)<br>`walk` (Belly walk) | `normal` (Normal)<br>`albino` (Albino)<br>`hypermelanistic` (Hypermelanistic) |
| [Frilled lizard](specs/012-frilled-lizard/spec.md)<br>エリマキトカゲ | *Chlamydosaurus kingii* | `FrilledLizardSpinner`<br>`"frilled-lizard"` | `frill-display` (Frill display)<br>`bipedal-run` (Bipedal run)<br>`freeze` (Freeze) | `normal` (Normal (wild type)) |
| [Green iguana](specs/013-green-iguana/spec.md)<br>グリーンイグアナ | *Iguana iguana* | `GreenIguanaSpinner`<br>`"green-iguana"` | `head-bob` (Head bob)<br>`tail-whip` (Tail whip)<br>`bask` (Basking) | `normal` (Normal (Green))<br>`red` (Red)<br>`blue` (Blue (Axanthic))<br>`albino` (Albino) |
| [Panther chameleon](specs/014-panther-chameleon/spec.md)<br>パンサーカメレオン | *Furcifer pardalis* | `PantherChameleonSpinner`<br>`"panther-chameleon"` | `tongue-strike` (Tongue strike)<br>`excited-colour` (Excited colours)<br>`sway-scan` (Sway and scan) | `ambilobe` (Ambilobe)<br>`nosy-be` (Nosy Be)<br>`ambanja` (Ambanja)<br>`sambava` (Sambava)<br>`tamatave` (Tamatave) |
| [Armadillo girdled lizard](specs/015-armadillo-lizard/spec.md)<br>アルマジロトカゲ | *Ouroborus cataphractus* | `ArmadilloLizardSpinner`<br>`"armadillo-lizard"` | `tail-bite` (Tail-biting ring) | `normal` (Normal (wild type)) |
| [Japanese grass lizard](specs/016-japanese-grass-lizard/spec.md)<br>ニホンカナヘビ | *Takydromus tachydromoides* | `JapaneseGrassLizardSpinner`<br>`"japanese-grass-lizard"` | `bask` (Bask)<br>`dash` (Dash)<br>`tongue-flick` (Tongue flick) | `normal` (Normal (wild type)) |
| [Japanese five-lined skink](specs/017-japanese-skink/spec.md)<br>ニホントカゲ | *Plestiodon japonicus* | `JapaneseSkinkSpinner`<br>`"japanese-skink"` | `tail-autotomy` (Tail autotomy)<br>`bask` (Bask)<br>`dart` (Dart for cover) | `juvenile` (Juvenile)<br>`adult-female` (Adult female)<br>`adult-male` (Adult male) |
| [Japanese rat snake](specs/018-japanese-rat-snake/spec.md)<br>アオダイショウ | *Elaphe climacophora* | `JapaneseRatSnakeSpinner`<br>`"japanese-rat-snake"` | `climb` (Climb a tree trunk)<br>`slither` (Slither) | `normal` (Normal (adult))<br>`albino` (Albino (white snake of Iwakuni))<br>`juvenile` (Juvenile) |
| [Japanese pond turtle](specs/019-japanese-pond-turtle/spec.md)<br>ニホンイシガメ | *Mauremys japonica* | `JapanesePondTurtleSpinner`<br>`"japanese-pond-turtle"` | `bask` (Bask)<br>`swim` (Swim) | `normal` (Normal (wild type)) |
| [Chinese softshell turtle](specs/020-chinese-softshell-turtle/spec.md)<br>ニホンスッポン | *Pelodiscus sinensis* | `ChineseSoftshellTurtleSpinner`<br>`"chinese-softshell-turtle"` | `snorkel` (Snorkel)<br>`swim` (Swim)<br>`strike` (Strike) | `normal` (Normal (wild type))<br>`albino` (Albino) |
| [Loggerhead sea turtle](specs/021-loggerhead-sea-turtle/spec.md)<br>アカウミガメ | *Caretta caretta* | `LoggerheadSeaTurtleSpinner`<br>`"loggerhead-sea-turtle"` | `swim` (Swim)<br>`breathe` (Surface to breathe)<br>`crawl` (Crawl up the beach) | `normal` (Normal (wild type)) |
| [Plumed basilisk](specs/022-green-basilisk/spec.md)<br>グリーンバシリスク | *Basiliscus plumifrons* | `GreenBasiliskSpinner`<br>`"green-basilisk"` | `water-run` (Water run)<br>`perch` (Perching) | `normal` (Normal (adult male))<br>`female` (Adult female) |
| [Spiny-tailed lizard](specs/023-uromastyx/spec.md)<br>トゲオアガマ | *Uromastyx geyri* | `UromastyxSpinner`<br>`"uromastyx"` | `tail-lash` (Tail lash)<br>`bask` (Basking) | `red` (Red)<br>`yellow` (Yellow)<br>`tan` (Tan) |
| [Savannah monitor](specs/024-savannah-monitor/spec.md)<br>サバンナモニター | *Varanus exanthematicus* | `SavannahMonitorSpinner`<br>`"savannah-monitor"` | `walk` (Tongue-flicking walk)<br>`tail-lash` (Defensive tail lash)<br>`dig` (Digging) | `normal` (Normal (wild type)) |
| [Green tree python](specs/025-green-tree-python/spec.md)<br>ミドリニシキヘビ | *Morelia viridis* | `GreenTreePythonSpinner`<br>`"green-tree-python"` | `perch` (Rest in a saddle coil)<br>`caudal-lure` (Lure with the tail tip)<br>`tongue-flick` (Tongue flick) | `normal` (Normal (adult))<br>`yellow-juvenile` (Yellow juvenile) |
| [Saltwater crocodile](specs/026-saltwater-crocodile/spec.md)<br>イリエワニ | *Crocodylus porosus* | `SaltwaterCrocodileSpinner`<br>`"saltwater-crocodile"` | `death-roll` (Death roll)<br>`float` (Low float)<br>`gape` (Mouth gaping) | `normal` (Normal (wild type)) |
| [Aldabra giant tortoise](specs/027-aldabra-giant-tortoise/spec.md)<br>アルダブラゾウガメ | *Aldabrachelys gigantea* | `AldabraGiantTortoiseSpinner`<br>`"aldabra-giant-tortoise"` | `walk` (Walk with the shell held high)<br>`neck-stretch` (Stretch the neck up)<br>`withdraw` (Withdraw the head) | `normal` (Normal (wild type)) |
| [Japanese mamushi](specs/028-japanese-mamushi/spec.md)<br>ニホンマムシ | *Gloydius blomhoffii* | `JapaneseMamushiSpinner`<br>`"japanese-mamushi"` | `tail-vibrate` (Vibrate the tail)<br>`tongue-flick` (Tongue flick)<br>`ambush` (Ambush among fallen leaves) | `normal` (Normal)<br>`red` (Red (akamamushi))<br>`melanistic` (Melanistic) |
| [Alligator snapping turtle](specs/029-alligator-snapping-turtle/spec.md)<br>ワニガメ | *Macrochelys temminckii* | `AlligatorSnappingTurtleSpinner`<br>`"alligator-snapping-turtle"` | `lure` (Lure)<br>`snap` (Snap)<br>`walk` (Walk on the bottom) | `normal` (Normal (wild type)) |
| [Asian water monitor](specs/030-water-monitor/spec.md)<br>ミズオオトカゲ | *Varanus salvator* | `WaterMonitorSpinner`<br>`"water-monitor"` | `swim` (Swimming)<br>`tongue-flick` (Tongue-flicking walk)<br>`tail-lash` (Tail lash) | `normal` (Normal)<br>`black-dragon` (Black Dragon (melanistic)) |
| [Tokay gecko](specs/031-tokay-gecko/spec.md)<br>トッケイヤモリ | *Gekko gecko* | `TokayGeckoSpinner`<br>`"tokay-gecko"` | `gape` (Threat gape)<br>`wall-walk` (Wall walk)<br>`call` (Call) | `normal` (Normal (wild type))<br>`powder-blue` (Powder Blue)<br>`granite` (Granite)<br>`leucistic` (Leucistic) |
<!-- species:end -->

For every species, the per-species spec (`specs/<number>-<species>/spec.md`) records the behaviors it takes
in, the morphology to respect, **what must not be drawn**, and the sources.

## Development

Spec-driven development ([GitHub Spec Kit](https://github.com/github/spec-kit)). The constitution is
[`.specify/memory/constitution.md`](.specify/memory/constitution.md), the spinner core spec is
[`specs/001-spinner-core/`](specs/001-spinner-core/), and the per-species specs are in
`specs/<number>-<species>/`. The steps and conventions are in [`AGENTS.md`](AGENTS.md).

```bash
devcontainer up --workspace-folder .                # the tools live inside the Dev Container
devcontainer exec --workspace-folder . pnpm install --frozen-lockfile
devcontainer exec --workspace-folder . pnpm run storybook        # runs the catalog on :6006
devcontainer exec --workspace-folder . pnpm run test
```

- The steps for adding a species are in the skill [`add-species`](.claude/skills/add-species/SKILL.md) (spec
  and sources → plan and tasks → implementation → stories → tests → check by eye → register → PR).
- PRs follow GitHub Flow, are kept small, and always come with images or videos (skill
  [`open-pull-request`](.claude/skills/open-pull-request/SKILL.md)).

## License

[MIT](LICENSE)
