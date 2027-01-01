# Feature Specification: Spinner core (PoC)

**Feature Branch**: `001-spinner-core` (the spec directory name; git branches follow GitHub Flow and are cut
per group of tasks)

**Created**: 2026-12-19

**Status**: Draft

**Scope**: Behavior common to every species (placement, options, color and mono, accessibility, catalog).
The look and motion of each species are written in the per-species specs (`specs/002-…` onward; see the
"Per-species specs" table below).

**Input**: User description: "爬虫類をモチーフとして、React 向けの spinner（ローディング画面で出すぐるぐる）を作成する。爬虫類は日本で人気なものを中心に種類を適切に選定する。アニメーションには特徴的な生態を正しく取り込む。アニメーションはカラーと白黒を想定する。spinner として読み込むために既存のスタンダードなリポジトリを調査して実装する。Storybook を公開する。PoC となるバージョンを作成する。出来れば 30 種類くらいはほしい。レオパードゲッコーなどはモルフがあるため変更できるようにしてほしい。同じ種類でもいくつかのアニメーションの選択肢があるのが良い。"
(Create a spinner for React — the spinning indicator shown on loading screens — with reptiles as the motif.
Choose the species appropriately, centered on those popular in Japan. Build their characteristic natural
behavior into the animations accurately. The animations should come in color and in monochrome. Research the
existing standard repositories so that it can be imported as a spinner, and implement it. Publish a
Storybook. Build a PoC version. About 30 species if possible. Species such as the leopard gecko have morphs,
so make the morph selectable. It would be good to have several animation options for the same species.)

**Later input** (2026-12-25): "ちょっとリポジトリ名とスタンスを変更します。… 爬虫類だけではなくて、両生類、哺乳類、昆虫類などの動物のローダーを作っていきます。 … import だけを類と種で分ける形でお願いします。"
(Change the repository name and the stance: from now on, build loaders of amphibians, mammals, insects and other
animals, not only reptiles. Split the import by group and by species, in one package.)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Place a spinner in one line (Priority: P1)

An app developer wants to put an animal spinner on a loading screen. Installing the package, importing one
spinner and placing it on the screen is enough to show a moving spinner. When loading finishes, a single flag
makes it disappear. The size and speed can be set.

**Why this priority**: Without this, the library cannot be used. If even one species works this way, the PoC
shows its value.

**Independent Test**: Import only one species' spinner (the leopard gecko), place it on the screen, and
confirm that showing, hiding, size and speed all follow the options.

**Acceptance Scenarios**:

1. **Given** an app with the package installed, **When** one spinner is imported and placed on the screen,
   **Then** a moving spinner is shown without loading any extra styles or doing any setup.
2. **Given** a visible spinner, **When** the "loading" flag is set to false, **Then** the spinner disappears
   from the screen and takes up no space.
3. **Given** a spinner, **When** the size is given as a number (pixels) or a length string, **Then** it is
   shown fitted inside a square of that size.
4. **Given** a spinner, **When** the speed multiplier is set to 2, **Then** the motion runs twice as fast
   (0.5 makes it half as fast).
5. **Given** an app that renders on the server first, **When** a page containing a spinner is rendered,
   **Then** no error occurs and the appearance does not switch when the browser starts displaying it.
6. **Given** a TypeScript app, whichever way its compiler is set to look up packages (the bundler-style
   lookup or either of the Node-style ones), **When** a spinner is imported and given options, **Then** the
   options are checked against the package's types, and the package's own type information raises no error
   even when the app has the compiler check library types.
7. **Given** a module that loads packages with `require` on a runtime that can require ES modules, **When**
   it requires the package, **Then** it gets the same public names as an `import` does.

---

### User Story 2 - Choose color or mono (Priority: P2)

A developer picks the display that suits the app's look. There is color, which shows off the species' body
colors, and mono (a single color), which blends into an existing UI. Mono is drawn in the surrounding text
color, and a color can also be specified.

**Why this priority**: Color alone limits where the spinner can be used. With mono, it can replace an
ordinary spinner.

**Independent Test**: Put the same spinner side by side in color and in mono, and confirm that it can be
made out on both a light background and a dark background.

**Acceptance Scenarios**:

1. **Given** a spinner, **When** no display variant is specified, **Then** it is shown in color (the species'
   natural body colors).
2. **Given** a spinner, **When** mono is specified, **Then** it is drawn in the single surrounding text
   color, and its outline and motion are clear on both light and dark backgrounds.
3. **Given** a mono spinner, **When** a color is specified, **Then** it is drawn in that color.
4. **Given** a color spinner, **When** a color is specified, **Then** the main body color is replaced with
   that color.

---

### User Story 3 - Choose a species (Priority: P3)

A developer picks a favorite animal. Species popular around the world are there, and every species takes the
same options (loading, size, display variant, color, speed, label). A species can also be chosen by passing
its name as a string, and the list of species with their descriptions can be looked up.

**Why this priority**: Being true to the animal is what gives this library its character. But it works with a
single species, so this can come after US1 and US2.

**Independent Test**: Show each provided species with the same options, and confirm that they all behave the
same way and that every species appears in the species list. Whether the look and motion are correct is
checked in the per-species specs.

**Acceptance Scenarios**:

1. **Given** the spinners of every provided species, **When** they are shown with the same options (size,
   display variant, speed), **Then** every species fits inside a square of the same size and the options take
   effect in the same way.
2. **Given** an app that receives a species name as a string, **When** it passes the species name to show a
   spinner, **Then** the spinner of that species is shown.
3. **Given** a developer who wants the list of species, **When** they look up the species metadata, **Then**
   they get each species' Japanese name, English name, scientific name and a description of its signature
   behavior.

#### Per-species specs

Species are chosen from those that are popular, familiar or well known around the world, picking ones with distinctive
behavior that is easy to tell apart as motion. The PoC provided 30 species, chosen by what is popular in Japan. The look, motion, palette
and what must not be drawn are written in the per-species specs.

Every species in the table has its own spec, written before the implementation. While writing each one the
literature was checked; where a candidate behavior could not be confirmed for that species it was replaced
by one that could, or dropped (constitution II). The table is the list that shipped.

| Spec                                                                      | Species                                                                | Scientific name             | Behaviors (the first is the default)                                  | Morphs |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------- | ------ |
| [002-leopard-gecko](../002-leopard-gecko/spec.md)                         | Leopard gecko (ヒョウモントカゲモドキ)                                 | _Eublepharis macularius_    | Tail wave, Tongue flick                                               | 6      |
| [003-bearded-dragon](../003-bearded-dragon/spec.md)                       | Central bearded dragon (フトアゴヒゲトカゲ)                            | _Pogona vitticeps_          | Arm wave, Head bob, Gaping                                            | 5      |
| [004-veiled-chameleon](../004-veiled-chameleon/spec.md)                   | Veiled chameleon (エボシカメレオン)                                    | _Chamaeleo calyptratus_     | Look around, Tongue strike, Colour display                            | 2      |
| [005-corn-snake](../005-corn-snake/spec.md)                               | Corn snake (コーンスネーク)                                            | _Pantherophis guttatus_     | Slither, Tail rattle                                                  | 5      |
| [006-hermann-tortoise](../006-hermann-tortoise/spec.md)                   | Hermann's tortoise (ヘルマンリクガメ)                                  | _Testudo hermanni_          | Retreat into the shell, Walk                                          | 1      |
| [007-japanese-gecko](../007-japanese-gecko/spec.md)                       | Schlegel's Japanese gecko (ニホンヤモリ)                               | _Gekko japonicus_           | Wall walk, Eye lick, Ambush                                           | 1      |
| [008-crested-gecko](../008-crested-gecko/spec.md)                         | Crested gecko (クレステッドゲッコー)                                   | _Correlophus ciliatus_      | Eye lick, Leap                                                        | 6      |
| [009-ball-python](../009-ball-python/spec.md)                             | Ball python (ボールパイソン)                                           | _Python regius_             | Curl into a ball, Tongue flick                                        | 6      |
| [010-western-hognose-snake](../010-western-hognose-snake/spec.md)         | Western hognose snake (セイブシシバナヘビ)                             | _Heterodon nasicus_         | Play dead, Hood bluff, Dig with the snout                             | 5      |
| [011-blue-tongued-skink](../011-blue-tongued-skink/spec.md)               | Blue-tongued skink (アオジタトカゲ)                                    | _Tiliqua scincoides_        | Tongue display, Tongue flick, Belly walk                              | 3      |
| [012-frilled-lizard](../012-frilled-lizard/spec.md)                       | Frilled lizard (エリマキトカゲ)                                        | _Chlamydosaurus kingii_     | Frill display, Bipedal run, Freeze                                    | 1      |
| [013-green-iguana](../013-green-iguana/spec.md)                           | Green iguana (グリーンイグアナ)                                        | _Iguana iguana_             | Head bob, Tail whip, Basking                                          | 4      |
| [014-panther-chameleon](../014-panther-chameleon/spec.md)                 | Panther chameleon (パンサーカメレオン)                                 | _Furcifer pardalis_         | Tongue strike, Excited colours, Sway and scan                         | 5      |
| [015-armadillo-lizard](../015-armadillo-lizard/spec.md)                   | Armadillo girdled lizard (アルマジロトカゲ)                            | _Ouroborus cataphractus_    | Tail-biting ring                                                      | 1      |
| [016-japanese-grass-lizard](../016-japanese-grass-lizard/spec.md)         | Japanese grass lizard (ニホンカナヘビ)                                 | _Takydromus tachydromoides_ | Dash, Bask, Tongue flick                                              | 1      |
| [017-japanese-skink](../017-japanese-skink/spec.md)                       | Japanese five-lined skink (ニホントカゲ)                               | _Plestiodon japonicus_      | Dart for cover, Tail autotomy, Bask                                   | 3      |
| [018-japanese-rat-snake](../018-japanese-rat-snake/spec.md)               | Japanese rat snake (アオダイショウ)                                    | _Elaphe climacophora_       | Climb a tree trunk, Slither                                           | 3      |
| [019-japanese-pond-turtle](../019-japanese-pond-turtle/spec.md)           | Japanese pond turtle (ニホンイシガメ)                                  | _Mauremys japonica_         | Bask, Swim                                                            | 1      |
| [020-chinese-softshell-turtle](../020-chinese-softshell-turtle/spec.md)   | Chinese softshell turtle (ニホンスッポン)                              | _Pelodiscus sinensis_       | Snorkel, Swim, Strike                                                 | 2      |
| [021-loggerhead-sea-turtle](../021-loggerhead-sea-turtle/spec.md)         | Loggerhead sea turtle (アカウミガメ)                                   | _Caretta caretta_           | Swim, Surface to breathe, Crawl up the beach                          | 1      |
| [022-green-basilisk](../022-green-basilisk/spec.md)                       | Plumed basilisk (グリーンバシリスク)                                   | _Basiliscus plumifrons_     | Water run, Perching                                                   | 2      |
| [023-uromastyx](../023-uromastyx/spec.md)                                 | Spiny-tailed lizard (トゲオアガマ)                                     | _Uromastyx geyri_           | Tail lash, Basking                                                    | 3      |
| [024-savannah-monitor](../024-savannah-monitor/spec.md)                   | Savannah monitor (サバンナモニター)                                    | _Varanus exanthematicus_    | Tongue-flicking walk, Defensive tail lash, Digging                    | 1      |
| [025-green-tree-python](../025-green-tree-python/spec.md)                 | Green tree python (ミドリニシキヘビ)                                   | _Morelia viridis_           | Rest in a saddle coil, Lure with the tail tip, Tongue flick           | 2      |
| [026-saltwater-crocodile](../026-saltwater-crocodile/spec.md)             | Saltwater crocodile (イリエワニ)                                       | _Crocodylus porosus_        | Death roll, Low float, Mouth gaping                                   | 1      |
| [027-aldabra-giant-tortoise](../027-aldabra-giant-tortoise/spec.md)       | Aldabra giant tortoise (アルダブラゾウガメ)                            | _Aldabrachelys gigantea_    | Walk with the shell held high, Stretch the neck up, Withdraw the head | 1      |
| [028-japanese-mamushi](../028-japanese-mamushi/spec.md)                   | Japanese mamushi (ニホンマムシ)                                        | _Gloydius blomhoffii_       | Vibrate the tail, Tongue flick, Ambush among fallen leaves            | 3      |
| [029-alligator-snapping-turtle](../029-alligator-snapping-turtle/spec.md) | Alligator snapping turtle (ワニガメ)                                   | _Macrochelys temminckii_    | Snap, Lure, Walk on the bottom                                        | 1      |
| [030-water-monitor](../030-water-monitor/spec.md)                         | Asian water monitor (ミズオオトカゲ)                                   | _Varanus salvator_          | Swimming, Tongue-flicking walk, Tail lash                             | 2      |
| [031-tokay-gecko](../031-tokay-gecko/spec.md)                             | Tokay gecko (トッケイヤモリ)                                           | _Gekko gecko_               | Threat gape, Wall walk, Call                                          | 4      |
| [032-axolotl](../032-axolotl/spec.md)                                     | Axolotl (ウーパールーパー)                                             | _Ambystoma mexicanum_       | Gill flick, Suction feeding                                           | 5      |
| [033-cat](../033-cat/spec.md)                                             | Cat (ネコ)                                                             | _Felis catus_               | Tail up, Slow blink, Kneading                                         | 6      |
| [034-rhinoceros-beetle](../034-rhinoceros-beetle/spec.md)                 | Japanese rhinoceros beetle (カブトムシ)                                | _Trypoxylus dichotomus_     | Horn pry, Sap feeding, Wing spread                                    | 3      |
| [035-humboldt-penguin](../035-humboldt-penguin/spec.md)                   | Humboldt penguin (フンボルトペンギン)                                  | _Spheniscus humboldti_      | Hurdle, Bray, Waddle                                                  | 2      |
| [036-garden-eel](../036-garden-eel/spec.md)                               | Spotted garden eel (チンアナゴ)                                        | _Heteroconger hassi_        | Down into the burrow, Sway and feed, Lean into a strong current       | 2      |
| [037-earth-tiger](../037-earth-tiger/spec.md)                             | Earth tiger tarantula (cobalt blue) (アースタイガー（コバルトブルー）) | _Melopoeus lividus_         | Emerge, Dig, Walk                                                     | 2      |
| [038-shiba-inu](../038-shiba-inu/spec.md)                                 | Dog (Shiba Inu) (イヌ（柴犬）)                                         | _Canis familiaris_          | Play bow, Shaking off, Following a scent                              | 4      |
| [039-rabbit](../039-rabbit/spec.md)                                       | Rabbit (ウサギ)                                                        | _Oryctolagus cuniculus_     | Binky, Standing up                                                    | 6      |
| [040-golden-hamster](../040-golden-hamster/spec.md)                       | Golden hamster (ゴールデンハムスター)                                  | _Mesocricetus auratus_      | Wheel run, Stuffing its cheeks                                        | 5      |
| [041-hedgehog](../041-hedgehog/spec.md)                                   | Four-toed hedgehog (ヨツユビハリネズミ)                                | _Atelerix albiventris_      | Rolling up, Self-anointing, Foraging                                  | 4      |
| [042-ezo-flying-squirrel](../042-ezo-flying-squirrel/spec.md)             | Ezo flying squirrel (エゾモモンガ)                                     | _Pteromys volans_           | Glide, Nibble, Peek out                                               | 2      |
| [043-sea-otter](../043-sea-otter/spec.md)                                 | Sea otter (ラッコ)                                                     | _Enhydra lutris_            | Cracking a shell, Roll, Back paddle                                   | 3      |
| [044-red-panda](../044-red-panda/spec.md)                                 | Red panda (レッサーパンダ)                                             | _Ailurus fulgens_           | Standing up, Resting on a branch, Walking                             | 2      |
| [045-giant-panda](../045-giant-panda/spec.md)                             | Giant panda (ジャイアントパンダ)                                       | _Ailuropoda melanoleuca_    | Eating bamboo, Somersault                                             | 3      |
| [046-gorilla](../046-gorilla/spec.md)                                     | Western lowland gorilla (ニシローランドゴリラ)                         | _Gorilla gorilla_           | Chest beating, Knuckle-walking                                        | 3      |
| [047-red-kangaroo](../047-red-kangaroo/spec.md)                           | Red kangaroo (アカカンガルー)                                          | _Osphranter rufus_          | Hop, Tail walk, Forearm lick                                          | 2      |
| [048-capybara](../048-capybara/spec.md)                                   | Capybara (カピバラ)                                                    | _Hydrochoerus hydrochaeris_ | Hot-spring soak, Swimming, Peeking out                                | 1      |
| [049-hercules-beetle](../049-hercules-beetle/spec.md)                     | Hercules beetle (ヘラクレスオオカブト)                                 | _Dynastes hercules_         | Pincer, Rear up, Bow                                                  | 2      |
| [050-asian-swallowtail](../050-asian-swallowtail/spec.md)                 | Asian swallowtail (アゲハ)                                             | _Papilio xuthus_            | Egg laying, Sipping nectar, Fluttering flight                         | 2      |
| [051-genji-firefly](../051-genji-firefly/spec.md)                         | Genji firefly (ゲンジボタル)                                           | _Nipponoluciola cruciata_   | Glow in flight, Glow together, Glow on a leaf                         | 1      |
| [052-red-runner-roach](../052-red-runner-roach/spec.md)                   | Red runner cockroach (レッドローチ)                                    | _Periplaneta lateralis_     | Walking around, Antenna search                                        | 3      |
| [053-griffon-vulture](../053-griffon-vulture/spec.md)                     | Griffon vulture (シロエリハゲワシ)                                     | _Gyps fulvus_               | Spread wings, Tuck in the head                                        | 1      |
| [054-goshawk](../054-goshawk/spec.md)                                     | Eurasian goshawk (オオタカ)                                            | _Astur gentilis_            | Flap and glide, Soar, Sky dance                                       | 3      |
| [055-eagle-owl](../055-eagle-owl/spec.md)                                 | Eurasian eagle-owl (ワシミミズク)                                      | _Bubo bubo_                 | Hoot, Head turn, Blink                                                | 2      |
| [056-lion](../056-lion/spec.md)                                           | Lion (ライオン)                                                        | _Panthera leo_              | Roar, Walk, Yawn                                                      | 4      |
| [057-african-elephant](../057-african-elephant/spec.md)                   | African elephant (アフリカゾウ)                                        | _Loxodonta africana_        | Dust bath, Ear flap, Walk                                             | 3      |
| [058-bottlenose-dolphin](../058-bottlenose-dolphin/spec.md)               | Bottlenose dolphin (バンドウイルカ)                                    | _Tursiops truncatus_        | Leap, Swim, Spy-hop                                                   | 2      |
| [059-clownfish](../059-clownfish/spec.md)                                 | Ocellaris clownfish (カクレクマノミ)                                   | _Amphiprion ocellaris_      | Nestle in the anemone, Fan the eggs                                   | 4      |
| [061-common-octopus](../061-common-octopus/spec.md)                       | Common octopus (チチュウカイマダコ)                                    | _Octopus vulgaris_          | Jet, Camouflage                                                       | 3      |
| [060-honey-bee](../060-honey-bee/spec.md)                                 | Western honey bee (セイヨウミツバチ)                                   | _Apis mellifera_            | Waggle dance, Flower visit                                            | 3      |
| [062-giraffe](../062-giraffe/spec.md)                                     | Giraffe (キリン)                                                       | _Giraffa camelopardalis_    | Browse, Drink                                                         | 3      |
| [063-american-flamingo](../063-american-flamingo/spec.md)                 | American flamingo (ベニイロフラミンゴ)                                 | _Phoenicopterus ruber_      | Filter feeding, Head flagging, One-leg stand                          | 2      |
| [064-seven-spot-ladybird](../064-seven-spot-ladybird/spec.md)             | Seven-spot ladybird (ナナホシテントウ)                                 | _Coccinella septempunctata_ | Take off, Walk                                                        | 1      |
| [066-moon-jellyfish](../066-moon-jellyfish/spec.md)                       | Moon jellyfish (ミズクラゲ)                                            | _Aurelia aurita_            | Pulse, Turn                                                           | 4      |
| [069-koala](../069-koala/spec.md)                                         | Koala (コアラ)                                                         | _Phascolarctos cinereus_    | Sleeping, Eating eucalyptus                                           | 3      |
| [065-seahorse](../065-seahorse/spec.md)                                   | Common seahorse (クロウミウマ)                                         | _Hippocampus kuda_          | Hold on by the tail, Flick and suck in prey                           | 3      |
| [068-ruby-throated-hummingbird](../068-ruby-throated-hummingbird/spec.md) | Ruby-throated hummingbird (ノドアカハチドリ)                           | _Archilochus colubris_      | Hovering at a flower, Keeping watch                                   | 2      |
| [067-tiger](../067-tiger/spec.md)                                         | Tiger (トラ)                                                           | _Panthera tigris_           | Stalk, Swim                                                           | 3      |
| [071-hermit-crab](../071-hermit-crab/spec.md)                             | Caribbean hermit crab (カリブオカヤドカリ)                             | _Coenobita clypeatus_       | Hide in its shell, Walk                                               | 2      |
| [070-great-white-shark](../070-great-white-shark/spec.md)                 | Great white shark (ホホジロザメ)                                       | _Carcharodon carcharias_    | Swim up, glide down, Spy-hop                                          | 1      |
| [072-orca](../072-orca/spec.md)                                           | Orca (シャチ)                                                          | _Orcinus orca_              | Spy-hop, Surfacing                                                    | 2      |
| [073-indian-peafowl](../073-indian-peafowl/spec.md)                       | Indian peafowl (インドクジャク)                                        | _Pavo cristatus_            | Train display, Turn with the fan open                                 | 4      |
| [074-three-toed-sloth](../074-three-toed-sloth/spec.md)                   | Brown-throated sloth (ノドチャミユビナマケモノ)                        | _Bradypus variegatus_       | Travel under a branch, Look around                                    | 3      |
| [075-praying-mantis](../075-praying-mantis/spec.md)                       | European mantis (ウスバカマキリ)                                       | _Mantis religiosa_          | Peer from side to side, Threat display                                | 3      |
| [076-horse](../076-horse/spec.md)                                         | Horse (ウマ)                                                           | _Equus caballus_            | Gallop, Graze                                                         | 6      |
| [077-reef-manta-ray](../077-reef-manta-ray/spec.md)                       | Reef manta ray (ナンヨウマンタ)                                        | _Mobula alfredi_            | Somersault feeding, Cruise                                            | 2      |
| [078-sulphur-crested-cockatoo](../078-sulphur-crested-cockatoo/spec.md)   | Sulphur-crested cockatoo (キバタン)                                    | _Cacatua galerita_          | Dance, Crest raise                                                    | 1      |
| [079-leafcutter-ant](../079-leafcutter-ant/spec.md)                       | Leafcutter ant (ハキリアリ)                                            | _Atta cephalotes_           | Carrying a leaf, Rider on the leaf                                    | 1      |
| [080-red-eyed-tree-frog](../080-red-eyed-tree-frog/spec.md)               | Red-eyed tree frog (アカメアマガエル)                                  | _Agalychnis callidryas_     | Waking up, Shaking the branch                                         | 3      |
| [081-polar-bear](../081-polar-bear/spec.md)                               | Polar bear (ホッキョクグマ)                                            | _Ursus maritimus_           | Swimming, Waiting at a breathing hole                                 | 2      |
| [082-whale-shark](../082-whale-shark/spec.md)                             | Whale shark (ジンベエザメ)                                             | _Rhincodon typus_           | Vertical feeding, Swim                                                | 1      |
| [083-toco-toucan](../083-toco-toucan/spec.md)                             | Toco toucan (オニオオハシ)                                             | _Ramphastos toco_           | Berry toss, Sleep with the bill on the back                           | 1      |
| [084-garden-snail](../084-garden-snail/spec.md)                           | Garden snail (ヒメリンゴマイマイ)                                      | _Cornu aspersum_            | Glide on its foot, Hide in its shell                                  | 5      |
| [085-emperor-dragonfly](../085-emperor-dragonfly/spec.md)                 | Emperor dragonfly (コウテイギンヤンマ)                                 | _Anax imperator_            | Patrol flight, Grooming                                               | 2      |
| [101-orange-oakleaf](../101-orange-oakleaf/spec.md)                       | Orange oakleaf (コノハチョウ)                                          | _Kallima inachus_           | Wing opening, Sap feeding                                             | 2      |
| [089-porcupinefish](../089-porcupinefish/spec.md)                         | Long-spine porcupinefish (ハリセンボン)                                | _Diodon holocanthus_        | Inflate, Swim                                                         | 1      |
| [088-chicken](../088-chicken/spec.md)                                     | Chicken (ニワトリ)                                                     | _Gallus domesticus_         | Scratch and peck, Crow                                                | 3      |
| [086-gray-wolf](../086-gray-wolf/spec.md)                                 | Gray wolf (タイリクオオカミ)                                           | _Canis lupus_               | Howl, Trot                                                            | 3      |
| [087-hippopotamus](../087-hippopotamus/spec.md)                           | Hippopotamus (カバ)                                                    | _Hippopotamus amphibius_    | Wide gape, Coming up for air                                          | 2      |
| [090-peacock-spider](../090-peacock-spider/spec.md)                       | Peacock spider (ピーコックスパイダー)                                  | _Maratus volans_            | Fan dance, Fan raise, Jump                                            | 1      |
| [091-humpback-whale](../091-humpback-whale/spec.md)                       | Humpback whale (ザトウクジラ)                                          | _Megaptera novaeangliae_    | Fluking dive, Breach                                                  | 4      |
| [092-cow](../092-cow/spec.md)                                             | Cow (Holstein Friesian) (ウシ（ホルスタイン）)                         | _Bos taurus_                | Chewing the cud, Licking its nose, Shooing flies                      | 2      |
| [093-blue-footed-booby](../093-blue-footed-booby/spec.md)                 | Blue-footed booby (アオアシカツオドリ)                                 | _Sula nebouxii_             | Courtship dance, Sky-pointing                                         | 1      |
| [094-fiddler-crab](../094-fiddler-crab/spec.md)                           | Ring-legged fiddler crab (インドシオマネキ)                            | _Austruca annulipes_        | Claw wave, Feed                                                       | 3      |
| [095-sacred-scarab](../095-sacred-scarab/spec.md)                         | Sacred scarab (ヒジリタマオシコガネ)                                   | _Scarabaeus sacer_          | Ball rolling, Turning on the ball                                     | 1      |
| [096-red-fox](../096-red-fox/spec.md)                                     | Red fox (アカギツネ)                                                   | _Vulpes vulpes_             | Mousing, Sleeping                                                     | 3      |
| [099-indian-flying-fox](../099-indian-flying-fox/spec.md)                 | Indian flying fox (インドオオコウモリ)                                 | _Pteropus medius_           | Spread the wings, Fan with one wing, Rest wrapped in the wings        | 1      |
| [097-platypus](../097-platypus/spec.md)                                   | Platypus (カモノハシ)                                                  | _Ornithorhynchus anatinus_  | Swim, Chew at the surface                                             | 2      |
| [098-mallard](../098-mallard/spec.md)                                     | Mallard (マガモ)                                                       | _Anas platyrhynchos_        | Dabbling, Swimming                                                    | 3      |
| [100-ostrich](../100-ostrich/spec.md)                                     | Common ostrich (ダチョウ)                                              | _Struthio camelus_          | Run, Kantling                                                         | 2      |
| [102-brown-bear](../102-brown-bear/spec.md)                               | Brown bear (ヒグマ)                                                    | _Ursus arctos_              | Tree rubbing, Waiting for salmon                                      | 3      |
| [103-rock-pigeon](../103-rock-pigeon/spec.md)                             | Rock pigeon (feral pigeon) (カワラバト（ドバト）)                      | _Columba livia_             | Walk, Bow and coo                                                     | 5      |
| [104-sheep](../104-sheep/spec.md)                                         | Sheep (Suffolk) (ヒツジ（サフォーク）)                                 | _Ovis aries_                | Springing, Graze                                                      | 3      |
| [106-emperor-penguin](../106-emperor-penguin/spec.md)                     | Emperor penguin (コウテイペンギン)                                     | _Aptenodytes forsteri_      | Feeding the chick on its feet, Tobogganing                            | 1      |
| [105-pig](../105-pig/spec.md)                                             | Pig (Large White) (ブタ（大ヨークシャー）)                             | _Sus domesticus_            | Wallowing, Rooting                                                    | 1      |
| [107-chimpanzee](../107-chimpanzee/spec.md)                               | Chimpanzee (チンパンジー)                                              | _Pan troglodytes_           | Termite fishing, Knuckle-walking                                      | 2      |
| [108-ocean-sunfish](../108-ocean-sunfish/spec.md)                         | Ocean sunfish (マンボウ)                                               | _Mola mola_                 | Swim, Basking on its side                                             | 1      |
| [110-beaver](../110-beaver/spec.md)                                       | North American beaver (アメリカビーバー)                               | _Castor canadensis_         | Gnaw a tree, Carry material for dam and lodge                         | 3      |
| [109-red-squirrel](../109-red-squirrel/spec.md)                           | Eurasian red squirrel (キタリス)                                       | _Sciurus vulgaris_          | Strip a cone, Bury a nut                                              | 3      |
| [115-chambered-nautilus](../115-chambered-nautilus/spec.md)               | Chambered nautilus (オウムガイ)                                        | _Nautilus pompilius_        | Jet, Hide in its shell                                                | 1      |
| [111-atlantic-puffin](../111-atlantic-puffin/spec.md)                     | Atlantic puffin (ニシツノメドリ)                                       | _Fratercula arctica_        | Billing, Whirring flight                                              | 2      |
| [116-raccoon](../116-raccoon/spec.md)                                     | Raccoon (アライグマ)                                                   | _Procyon lotor_             | Feeling for food under water, Climbing down head first                | 4      |
| [113-goldfish](../113-goldfish/spec.md)                                   | Goldfish (キンギョ)                                                    | _Carassius auratus_         | Sift gravel, Feed at the surface                                      | 4      |
| [112-dromedary](../112-dromedary/spec.md)                                 | Dromedary camel (ヒトコブラクダ)                                       | _Camelus dromedarius_       | Walk, Sit down and get up                                             | 4      |
| [122-egg-eating-snake](../122-egg-eating-snake/spec.md)                   | Rhombic egg-eater (アフリカタマゴヘビ)                                 | _Dasypeltis scabra_         | Eat an egg, Smell the egg                                             | 4      |
| [114-common-cuttlefish](../114-common-cuttlefish/spec.md)                 | Common cuttlefish (ヨーロッパコウイカ)                                 | _Sepia officinalis_         | Hover, Passing cloud                                                  | 3      |
| [117-harbor-seal](../117-harbor-seal/spec.md)                             | Harbor seal (ゼニガタアザラシ)                                         | _Phoca vitulina_            | Banana pose, Bottling, Belly crawl                                    | 2      |
| [120-cleaner-shrimp](../120-cleaner-shrimp/spec.md)                       | Pacific cleaner shrimp (アカシマシラヒゲエビ)                          | _Lysmata amboinensis_       | Signal to fish, Clean a fish                                          | 1      |
| [119-bullfrog](../119-bullfrog/spec.md)                                   | American bullfrog (ウシガエル)                                         | _Lithobates catesbeianus_   | Call, Leap                                                            | 4      |
| [118-white-stork](../118-white-stork/spec.md)                             | White stork (シュバシコウ)                                             | _Ciconia ciconia_           | Bill clattering, Walk                                                 | 2      |
| [124-mute-swan](../124-mute-swan/spec.md)                                 | Mute swan (コブハクチョウ)                                             | _Cygnus olor_               | Courtship, Carrying cygnets                                           | 1      |
| [123-plains-zebra](../123-plains-zebra/spec.md)                           | Plains zebra (サバンナシマウマ)                                        | _Equus quagga_              | Chin resting, Mutual grooming                                         | 2      |
| [125-white-rhinoceros](../125-white-rhinoceros/spec.md)                   | White rhinoceros (シロサイ)                                            | _Ceratotherium simum_       | Rubbing its face on a stump, Oxpecker on its back                     | 1      |
| [121-brown-kiwi](../121-brown-kiwi/spec.md)                               | North Island brown kiwi (キタキーウィ)                                 | _Apteryx mantelli_          | Probe the soil, Sniff                                                 | 2      |
| [127-house-mouse](../127-house-mouse/spec.md)                             | House mouse (ハツカネズミ)                                             | _Mus musculus_              | Wash its face, Rear up and sniff                                      | 4      |
| [126-koi](../126-koi/spec.md)                                             | Koi (ニシキゴイ)                                                       | _Cyprinus rubrofuscus_      | Swim in circles, Hover                                                | 6      |
| [129-sika-deer](../129-sika-deer/spec.md)                                 | Sika deer (ニホンジカ)                                                 | _Cervus nippon_             | Bow, Eat a fallen leaf                                                | 4      |
| [131-american-lobster](../131-american-lobster/spec.md)                   | American lobster (アメリカンロブスター)                                | _Homarus americanus_        | Push out sand, Claw spread                                            | 5      |
| [130-great-white-pelican](../130-great-white-pelican/spec.md)             | Great white pelican (モモイロペリカン)                                 | _Pelecanus onocrotalus_     | Scooping, Yawn                                                        | 3      |
| [128-king-cobra](../128-king-cobra/spec.md)                               | King cobra (キングコブラ)                                              | _Ophiophagus hannah_        | Spread the hood, Build a nest                                         | 3      |
| [132-domestic-goat](../132-domestic-goat/spec.md)                         | Domestic goat (ヤギ)                                                   | _Capra hircus_              | Reach up for leaves, Feed in a tree                                   | 4      |
| [133-bald-eagle](../133-bald-eagle/spec.md)                               | Bald eagle (ハクトウワシ)                                              | _Haliaeetus leucocephalus_  | Arrange sticks, Settle on the eggs                                    | 2      |
| [134-freshwater-angelfish](../134-freshwater-angelfish/spec.md)           | Freshwater angelfish (エンゼルフィッシュ)                              | _Pterophyllum scalare_      | Turn around, Tend the eggs                                            | 5      |
| [135-reindeer](../135-reindeer/spec.md)                                   | Reindeer (トナカイ)                                                    | _Rangifer tarandus_         | Dig through snow to feed, Trot                                        | 3      |

---

### User Story 8 - Import by group or by species (Priority: P2)

The library holds many animals of many groups. A developer who wants an amphibian looks only among the
amphibians: the import path names the group, and the editor offers the names of that group only. A developer who
knows the species imports it by its own path, and nothing else is loaded, not even by a development server that
does not drop unused code. There is still one package to install and one version to update.

**Why this priority**: The names of every species in one list stop being readable as the groups grow, and the
paths are part of the public contract, so they are fixed before the first version is published.

**Independent Test**: Install the packed package into a project, import the same species from the package, from
its group and from its own path, and confirm that all three give the same component, that each is type-checked,
and that an app importing from the species' path loads no other species.

**Acceptance Scenarios**:

1. **Given** the installed package, **When** a species is imported from `animal-loader-spinner`, from
   `animal-loader-spinner/<group>` and from `animal-loader-spinner/<group>/<species>`, **Then** each gives the
   same component.
2. **Given** a group's path, **When** its names are listed, **Then** they are the species of that group, its
   metadata list and a component that picks one of its species by name, and no species of another group.
3. **Given** a species' own path, **When** it is loaded without a bundler, **Then** no file of another species is
   loaded.
4. **Given** a path that does not exist (an unknown group, an unknown species, or an internal file), **When** it
   is imported, **Then** the import fails; internal files cannot be reached.

---

### User Story 4 - Compare in the catalog (Priority: P4)

Someone considering adoption compares the spinners of every species in the published catalog (a web page).
They can switch between color and mono and change the size and speed on the spot, and read the description
of each species (its name, scientific name, the behavior built in) in a language they read, on a light or a dark page.

**Why this priority**: A visual component cannot be chosen without seeing it move. But this can come after
the library itself works.

**Independent Test**: Open the published URL and confirm that every provided species can be seen in color and in
mono, and that the species descriptions are there.

**Acceptance Scenarios**:

1. **Given** the published catalog, **When** it is opened, **Then** the spinners of every species are listed
   in motion, 30 to a page, and the buttons above and below the list lead to the other pages.
   The buttons with the names of the groups leave the species of that group. The name of a species leads to its own page.
2. **Given** one species' page in the catalog, **When** the display variant, size, speed or color is changed,
   **Then** the spinner reflects it on the spot.
3. **Given** one species' page in the catalog, **When** the description is read, **Then** it gives the
   name of the species, the scientific name and the behavior built in, in the language that is picked.
4. **Given** a change has landed on `main`, **When** a little time passes, **Then** the published catalog
   shows the new content.
5. **Given** any page of the catalog, **When** another language is picked in the toolbar, **Then** the names
   and descriptions change to that language, no text of the first language is left among them, and the
   scientific name stays.
6. **Given** a system set to dark, **When** the catalog is opened, **Then** its frame, its Docs pages and the
   canvas are dark, and the toolbar can turn them light.

---

### User Story 6 - Choose a morph and a behavior (Priority: P3)

A developer chooses the look and motion within the same species. For species that have captive-bred varieties
(morphs), a morph can be chosen (e.g. the leopard gecko's Normal, Albino and Mack Snow). For every species,
the motion (behavior) can be chosen from one or more options (e.g. "tail wave", "tongue flick"). Everything
that can be chosen is limited to morphs that really exist and behaviors observed in that species.

**Why this priority**: Even within one species, individuals look very different depending on the morph, and
keepers want to pick the one closest to their own animal. Behavior options make it possible to match the
spinner to the situation in the app (length of the wait, mood). It works with one species and one option, so
this can come after US1 and US2.

**Independent Test**: With a species that has several morphs and behaviors, switch between each of them and
confirm that the look and motion change, that the default is used when nothing is specified, and that the
default is shown even when a name the species does not have is passed.

**Acceptance Scenarios**:

1. **Given** the spinner of a species that has morphs, **When** a morph is specified, **Then** it is shown
   with that morph's palette and pattern.
2. **Given** a spinner, **When** no morph is specified, **Then** it is shown in the species' default morph
   (the wild type, or the most common one).
3. **Given** the spinner of a species that has several behaviors, **When** a behavior is specified, **Then**
   it is shown with that behavior's motion.
4. **Given** a spinner, **When** no behavior is specified, **Then** it is shown with the species' default
   behavior.
5. **Given** a spinner, **When** a morph or behavior name the species does not have is passed, **Then** it is
   shown with the default morph and behavior (no error).
6. **Given** the mono display, **When** a morph is specified, **Then** the colors stay mono and only the
   presence or absence of the pattern follows the morph.
7. **Given** the species metadata, **When** it is looked up, **Then** it gives the list of behaviors (name
   and description) and morphs (name) that can be chosen for that species.

---

### User Story 5 - Everyone can tell that it is "waiting" (Priority: P3)

Screen reader users are also told that something is loading. Users who have turned on reduced motion are not
shown large movements.

**Why this priority**: The job of a loading indicator is to tell everyone that they are waiting. It is a
property that standard spinners have.

**Independent Test**: Check the role and label as seen by assistive technology. Turn on reduced motion and
confirm that the motion stops (or becomes very faint).

**Acceptance Scenarios**:

1. **Given** a visible spinner, **When** assistive technology reads it, **Then** the label (default
   "Loading…") is read as an element that represents a "status".
2. **Given** a spinner, **When** a label is specified, **Then** that label is read.
3. **Given** a user with reduced motion turned on, **When** a spinner is shown, **Then** the movement of each
   body part stops, and the fact that it is showing is conveyed only by a gentle change in brightness.

---

### User Story 7 - Install it from npm (Priority: P2)

An app developer finds the package on the npm registry, reads its page there, and installs it with the
package manager the app already uses. What arrives is only what an app needs: the code, its type information,
the README and the license. The page says how to install and use it and what it requires, shows what the
spinners look like, and every link on it works. When a new version comes out, the developer can read what
changed for them before updating.

**Why this priority**: A library that can only be built from its repository is not adopted. And what is
published cannot be taken back: a version number is used once, and the registry shows that version's README
until the next version. So what goes into the package, and whether it works once installed, is checked before
every change lands, not after publishing.

**Independent Test**: Pack the package the way it is published, install that archive into new projects
outside this repository (one with the current React, one with the last React 18, and one with the oldest
versions the package supports), and there render every spinner on the server, type-check the options, load
the package both ways, bundle one species, and compile the README's examples. List the archive's files and
compare them with what is meant to ship.

**Acceptance Scenarios**:

1. **Given** a project on React 19 or on React 18, **When** the packed package is installed and every
   exported spinner is rendered on the server in color and in mono, **Then** each one renders without an
   error and without a warning from React.
2. **Given** a TypeScript project on the oldest supported versions (FR-038), **When** a file that uses every
   option is type-checked, **Then** it passes, and an option the species does not have is reported as an
   error.
3. **Given** the packed package, **When** its files are listed, **Then** they are the manifest, the README,
   the license, the JavaScript modules and their type definitions, and nothing else.
4. **Given** the package's page on the registry, where the repository's other files are not next to the
   README, **When** the README is read, **Then** it gives the install command for npm, pnpm and yarn, the
   requirements, at least one picture of the spinners, and every link and picture opens.
5. **Given** a developer about to update, **When** they open the changelog, **Then** each released version
   has a dated section that lists what was added, changed, fixed or removed for users of the package.
6. **Given** a version that has been published, **When** a problem is found in it, **Then** the fix is a new
   version; the published one is never replaced.
7. **Given** a commit on `main` whose version has a changelog section, **When** the tag `v<version>` is
   pushed and a maintainer approves the publication, **Then** the registry has that version, built from that
   commit by the release workflow and saying so (provenance), and GitHub has a release for the tag with the
   changelog section as its notes and the published archive attached.
8. **Given** a tag that does not equal `v` + the version in the manifest, a pre-release version, a tag on a
   commit that is not on `main`, or a version without a changelog section, **When** the tag is pushed,
   **Then** the release stops before anything is published and says which of these it found.
9. **Given** a release that stopped after the registry accepted the version, **When** it is run again,
   **Then** the version is not published a second time and the GitHub release is created.

---

### Edge Cases

- When the "loading" flag is false, nothing is rendered (not even an empty element is left).
- When a morph or behavior name the species does not have is passed, the default morph and behavior are
  shown.
- When a unitless string, a string whose unit is not a unit of length, or a negative value is passed as the
  size, the default size is used. A length in a unit of length that browsers define is accepted, however
  the unit is capitalized (the one unit that would always come out as zero for a spinner is treated as
  invalid).
- When an empty string is passed as a color, it is treated as not passed: the default color is used, in
  color and in mono alike.
- When the consumer passes a role of their own for assistive technology, it replaces the "status" role (for
  example when the spinner sits inside a region the consumer already announces). Conveying that something is
  loading is then the consumer's responsibility.
- When zero or less, or a non-number, is passed as the speed multiplier, it is treated as normal speed (1).
- Placing several spinners of the same species on one screen does not make their motion or colors interfere
  with each other.
- Even at a small size of around 16 pixels, the outline does not collapse and it is clear that it is moving
  (details need not be visible).
- In mono, the case where the surrounding text color and the background color are the same (invisible) is the
  consumer's responsibility.
- When the species name is passed as a string, unknown names are prevented by the types. If one arrives at
  runtime, nothing is rendered.
- When the consumer overrides styles or classes such as width, height or margins, those take precedence.
- On a runtime that cannot require ES modules, `require` of the package fails with that runtime's own
  error. The package ships as ES modules only; there is no second build in another module format.
- In a TypeScript project whose React type definitions (`@types/react`) are older than 18.2.6, the package's
  type definitions raise errors: they name `React.JSX`, which older definitions do not have. Rendering is not
  affected. The supported versions are in FR-038.
- A change that users of the package cannot see (tests, tooling, documents that do not ship) gets no
  changelog entry.
- Pre-release versions (such as `0.2.0-rc.1`) are not published. The registry points new installs at the
  version published last unless told otherwise, so a pre-release would become what `npm install` gives. A
  tag for one is refused.
- A version lower than the newest one on the registry is not published either, for the same reason: a fix
  is the next version after the newest, not a patch to an older line.
- The first version cannot be published by the release workflow: the registry lets a workflow publish only
  to a package that already exists. A maintainer publishes it by hand, and the release run for its tag finds
  it on the registry and creates only the GitHub release. That version has no provenance.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The library MUST provide each species' spinner as a named component that can be imported
  individually.
- **FR-002**: A spinner MUST move just by being imported and placed. It MUST NOT require loading styles,
  initialization or configuration.
- **FR-003**: A spinner MUST have a "loading" flag that defaults to true, and MUST NOT render anything when
  it is false.
- **FR-004**: A spinner MUST accept a size and fit inside a square of that size. Numbers are treated as
  pixels.
- **FR-005**: A spinner MUST accept a speed multiplier and change the speed of the whole motion by that
  factor. The default is 1.
- **FR-006**: A spinner MUST accept a display variant (color / mono). The default is color.
- **FR-007**: Color MUST be drawn in the species' natural body colors.
- **FR-008**: Mono MUST use the single surrounding text color by default, and the outline and signature
  behavior MUST be clear on both light and dark backgrounds.
- **FR-009**: A spinner MUST accept a color that replaces the drawing color in mono and the main body color
  in color. It MUST also be possible to specify a second color that fills the details (markings, eyes).
- **FR-010**: The names and meanings of the common options (loading, size, color, speed) MUST match those of
  widely used existing spinner libraries.
- **FR-011**: The PoC MUST provide the species in the "Per-species specs" table (about 30 species). When a
  species is added, its per-species spec is written first.
- **FR-012**: The motion of each spinner MUST contain the signature behavior defined by its per-species spec
  within one cycle, and MUST repeat without the pose jumping at the seam of the cycle.
- **FR-013**: Each spinner MUST respect the morphology and what must not be drawn as defined by its
  per-species spec.
- **FR-023**: The spinner of every species MUST be drawn inside a square with the same coordinate system,
  and the common options MUST take effect with the same meaning.
- **FR-024**: A spinner MUST accept a behavior (the kind of motion). Each species MUST have one or more
  behaviors and MUST move with its default behavior when none is specified. Behaviors are limited to those
  observed in that species (the per-species spec defines them, with sources).
- **FR-025**: A spinner MUST accept a morph (the color and pattern of a variety). Each species MUST have one
  or more morphs and MUST be shown in its default morph (the wild type, or the most common one) when none is
  specified. Morphs are limited to those that really exist (the per-species spec defines them).
- **FR-026**: When a morph or behavior name the species does not have is passed, the spinner MUST be shown
  with the default morph and behavior.
- **FR-027**: A morph MUST change only the palette and pattern, and MUST NOT change the shape or motion. In
  the mono display, a morph changes only the presence or absence of the pattern. Exception: where the
  options are sexes or life stages of the wild type rather than breeds (the per-species spec MUST say so),
  an option MAY also change the outline where the animal's really differs (for example a crest that only
  the adult male has). It still MUST NOT change the motion.
- **FR-028**: A specified color (FR-009) MUST take precedence over the morph's palette.
- **FR-029**: For each behavior, the motion MUST complete within one cycle and MUST repeat without the pose
  jumping at the seam of the cycle (FR-012 is satisfied per behavior).
- **FR-014**: The library MUST provide a generic component that shows a species specified by name, and a
  list of species metadata (identifier, Japanese name, English name, scientific name, the names and
  descriptions of the behaviors that can be chosen, the names of the morphs that can be chosen).
- **FR-015**: A spinner MUST act as an element that represents a "status" to assistive technology, unless the
  consumer passes a role of their own, which MUST replace it (see "Edge Cases"). It MUST have a label in
  either case. The label can be specified, and the default is "Loading…".
- **FR-016**: When reduced motion is turned on, a spinner MUST stop the movement of each body part and keep
  only a gentle change in brightness.
- **FR-017**: A spinner MUST NOT cause an error when rendered on the server, and MUST NOT cause a mismatch
  when the browser starts displaying it.
- **FR-018**: The consumer MUST be able to pass a class, styles and other attributes (such as a test
  identifier) to a spinner.
- **FR-019**: Spinners of unused species MUST NOT be included in the consumer app's bundle.
- **FR-020**: The library MUST NOT have any runtime dependency other than React.
- **FR-021**: A catalog where the spinners of every species can be compared in color and mono, tried with
  different options, and read about in the species descriptions MUST be published at a URL anyone can open.
  When `main` is updated, the catalog MUST also be updated automatically. The list of every species MUST show at
  most 30 at a time (all of them moving at once slow the browser down), MUST be able to show the species of one group
  alone, and a link MUST open the page and the group its sender saw.
- **FR-022**: Type information (the options that can be specified and their values) MUST be bundled.
- **FR-030**: The bundled type information MUST resolve for a TypeScript consumer under each of the module
  resolution modes `bundler`, `node16` and `nodenext`, with the checking of library types turned on: the
  package's own declarations MUST NOT raise an error, and no public name may silently lose its type (become
  `any`). Without this, a consumer on a Node-style resolution mode either cannot compile or, with library
  checking off, gets no type checking of the options at all.
- **FR-031**: The package MUST be loadable with `import`, and with `require` on a runtime that supports
  requiring ES modules. It MUST ship in a single module format (ES modules), so that both ways of loading
  give the same public names from the same files.
- **FR-032**: The published package MUST contain only the manifest (`package.json`), `README.md`, `LICENSE`,
  the JavaScript modules and their type definitions. It MUST NOT contain stories, sample artwork (fixtures),
  tests, source files, source maps, specs, the changelog, or files whose name starts with a dot. A file
  outside that list MUST fail a check before the change lands.
- **FR-033**: The package's manifest MUST say where the catalog is (`homepage`), where to report a problem
  (`bugs`) and where the source is (`repository`, spelled exactly as the GitHub repository, because the
  registry compares it when it records where a version was built), MUST carry the words a developer would
  search for (`keywords`), and MUST mark the package as public. It MUST also name the entry file in the way
  tools that do not read `exports` look for it (`main`).
- **FR-034**: The README MUST work as the package's page on the registry, where none of the repository's
  other files are next to it: it MUST give the install command for npm, pnpm and yarn, the requirements
  (FR-038), and at least one picture of the spinners, and every link and picture in it MUST be an absolute
  URL. Its usage examples MUST compile against the packed package.
- **FR-035**: Versions MUST follow Semantic Versioning. A fix, or an update that users of the package cannot
  see, is a patch. A new species, morph, behavior or option, or a visible change to a species' artwork or
  motion, is a minor version. A breaking change (a removed or renamed public name, option, species
  identifier, morph identifier or behavior identifier; a higher minimum React; a changed `exports` shape) is a
  minor version while the version is `0.x`, and a major version from `1.0.0` on. A published version MUST
  NOT be changed or published again; a fix is a new version.
- **FR-036**: Every change that users of the package can see MUST be recorded in `CHANGELOG.md` (in the Keep
  a Changelog form) under "Unreleased", in the pull request that makes the change. Each released version
  MUST have its own dated section, and each section heading MUST link to that version on GitHub. The
  changelog is read in the repository and is not part of the package (FR-032).
- **FR-037**: Before a change to the package lands, the packed package MUST be installed into projects
  outside this repository and checked there, as an app would use it: with the current React, with the last
  React 18, and with the oldest supported versions (FR-038). In each project, every exported spinner and the
  generic component for every species MUST render on the server in color and in mono; a file that uses every
  option MUST type-check under `bundler`, `node16` and `nodenext` with the checking of library types on, and
  options the species does not have MUST be rejected there; `import` and `require` MUST give the same public
  names; a bundle that imports one species MUST contain that species only; and the README's usage examples
  MUST compile.
- **FR-038**: The package MUST support React 18.0.0 and later. Its type information MUST work with
  TypeScript 5.0 and later (the first version with the `bundler` resolution mode) and with React type
  definitions (`@types/react`) 18.2.6 and later (the first that have `React.JSX`, which the type definitions
  name). The README MUST state these versions, and the consumer check (FR-037) MUST install exactly them in
  one of its projects, so that the statement cannot go stale unnoticed.
- **FR-039**: A version MUST be released by pushing the tag `v<version>` on a commit of `main`, and by
  nothing else. The release MUST run every check that guards a change to the package (formatting, lint,
  types, tests, build, size, FR-032, FR-037) on the tagged commit, and MUST publish the very archive those
  checks ran on, not a second build. It MUST stop before publishing, saying why, when the tag does not equal
  `v` + the version in the manifest; when the version is not of the form `X.Y.Z` (no pre-release versions)
  or is `0.0.0`; when the tagged commit is not on `main`; when the changelog has no section with an entry
  for the version (FR-036); or when the registry already has a newer version. Run again after it stopped
  partway, it MUST NOT publish the version a second time and MUST finish what is missing.
- **FR-040**: Publishing a version MUST need a maintainer's approval at the time of the release, and MUST
  NOT need a credential that is stored anywhere (no registry token in the repository, in its settings or on
  a maintainer's computer between releases). The part of the release that can publish MUST NOT run code
  from the package's dependencies. A version published by the release MUST carry a statement, verifiable by
  anyone, of the repository, the commit and the workflow run it was built by (provenance). The first
  version is the one exception: the registry accepts a workflow only for a package that already exists, so
  a maintainer publishes it by hand, without provenance.
- **FR-041**: Every published version MUST have a GitHub release for its tag, with the version's changelog
  section as its notes and the published archive attached. A tag that has been pushed MUST NOT be moved or
  deleted.

- **FR-042**: Every species MUST belong to exactly one group (the constitution, "Scope"), and its metadata MUST
  name it. A group is opened together with its first species.
- **FR-043**: The package MUST be importable at three depths: the whole package, one group
  (`<package>/<group>`) and one species (`<package>/<group>/<species identifier>`). The same name MUST give the
  same component at each depth, and FR-022, FR-030 and FR-031 MUST hold for each. Each wider path MUST give every
  name the narrower ones give.
- **FR-044**: A group's path MUST give a component that shows a species of that group by name, and the list of
  the metadata of that group's species. Neither may bring in a species of another group.
- **FR-045**: Loading a species' own path MUST NOT load the file of another species, with or without a bundler.
- **FR-046**: Files that are not one of those paths MUST NOT be importable.
- **FR-047**: The catalog MUST be readable in English, Japanese, Simplified Chinese, Korean, Spanish, French, German
  and Brazilian Portuguese, switched in its toolbar, where each language stands under its own name, and MUST start
  in English. The names and the descriptions of species, behaviors, morphs, props and stories MUST be in the
  picked language only; the scientific name and the identifiers used in code are the same in all of them. A morph may keep its
  English trade name where keepers who write in that language use it. The texts of the catalog tool's own interface are not covered.
- **FR-048**: The catalog MUST have a light and a dark appearance for its frame, its Docs pages and the canvas,
  switched in its toolbar, and MUST start with the one the visitor's system asks for. The panels that compare a
  spinner on a light and on a dark background keep their backgrounds in both.

### Key Entities

- **Spinner**: A component that draws one species. It takes options (loading, size, display variant, morph,
  behavior, color, second color, speed, label).
- **Species**: The subject of a spinner. It has an identifier, Japanese name, English name, scientific name,
  the behaviors that can be chosen, the morphs that can be chosen, and the reason it was selected. One-to-one
  with a spinner.
- **Group**: The familiar class of animals a species is looked up under (`reptiles`, `amphibians`, `mammals`,
  `insects`, …), and a step of its import path. Groups follow what a developer would look for, not a strict
  taxonomic rank.
- **Behavior**: A behavior observed in the species, turned into one cycle of motion. It has an identifier,
  name, description and the length of one cycle. One or more per species.
- **Morph**: A variety fixed in captivity (a color and pattern mutation). It has an identifier and a name.
  One or more per species (some species have only the wild type).
- **Display variant (Variant)**: Color or mono. Each species has a color palette (body, markings, eyes and so
  on).
- **Catalog**: The published page that carries the spinners of every species and the species descriptions.
- **Package**: What a developer installs: the archive on the npm registry under the name `animal-loader-spinner`.
  It has a version, a manifest, the README, the license, the JavaScript modules and their type definitions.
- **Changelog**: The list, per version, of what changed for users of the package. It lives in the
  repository.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: After installing the package, a developer can show a spinner by adding no more than 3 lines
  (1 line to import and 1 line to place it).
- **SC-002**: Every provided species can be shown in both color and mono. In mono, the outline can be told
  apart from the background on both a white background and a black background.
- **SC-003**: Every provided species meets the success criteria of its per-species spec (the signature
  behavior appears at least once within one cycle of motion (6 seconds or less)).
- **SC-004**: For every provided species, nothing listed under "what must not be drawn" in its per-species
  spec is drawn.
- **SC-005**: In an app that uses only one species, the transfer size added for the spinner is 5 kB or less
  after compression.
- **SC-006**: In the published catalog, every provided species can be seen in motion in both color and mono.
- **SC-007**: With reduced motion turned on, the movement of each body part stops for every provided species.
- **SC-008**: At any size from 16 pixels to 256 pixels, the spinner does not overflow and fits inside the
  specified square.
- **SC-009**: Every provided species can be shown in every combination of all the behaviors and all the
  morphs that can be chosen, and every behavior repeats seamlessly in one cycle (6 seconds or less).
- **SC-010**: In the published catalog, all the behaviors and morphs that can be chosen are shown side by
  side for each species.
- **SC-011**: A project that installs the built package type-checks a file using the spinner's options with
  zero errors under each of `bundler`, `node16` and `nodenext` with library checking on, an option the
  species does not have is reported as an error under each of them, and both `import` and `require` of the
  package give every public name.
- **SC-012**: The packed package holds `package.json`, `README.md`, `LICENSE`, and JavaScript modules
  each with its type definition file, and no other file.
- **SC-013**: In a project with React 19, in one with the last React 18, and in one with the oldest
  supported React, React type definitions and TypeScript, every exported spinner renders on the server in
  color and in mono with no error and no warning, and the checks of SC-011 pass.
- **SC-014**: In the README as packed, every link and picture is an absolute URL, and every usage example
  compiles against the packed package.
- **SC-015**: The changelog has an "Unreleased" section, and, once the package has a version to publish, a
  dated section for that version with at least one entry and a link.
- **SC-016**: For every published version, the registry's answer for that version, the tag `v<version>` and
  a GitHub release of that tag exist; the release's notes are the version's changelog section and its
  attachment is the package archive. From the first version the release workflow publishes, a signature
  check in a project that installed the version (`npm audit signatures`) reports a verified attestation.
- **SC-017**: A tag for a version that must not be released (FR-039) ends with nothing published: the
  registry has no new version and GitHub has no new release.

- **SC-018**: In a project that installed the packed package, every species imported from the package, from its
  group and from its own path is the same component; the three type-check under `bundler`, `node16` and
  `nodenext`; and loading one species' path in Node.js loads the file of no other species.
- **SC-019**: With each language picked, every species, behavior and morph has its name and every behavior its
  description in that language, and the catalog's own texts have no character of another language's script. A link
  copied from the catalog opens in the language and the appearance its sender saw.

## Assumptions

- The target users are developers who build apps with React. Anything other than React (Vue, Web Components
  and so on) is out of scope for the PoC.
- "Popular" is a judgment, supported where possible by numbers (page views of Wikipedia in several languages), surveys, and
  what zoos, aquariums and pet shops show; it is not a ranking. Species whose keeping is regulated (such as designated dangerous animals and those
  covered by the Invasive Alien Species Act) may also be drawn as well-known species. There is no intention
  to recommend keeping them.
- The PoC covered 30 species, all reptiles (002 to 031 in the "Per-species specs" table). Species of other groups are added one
  at a time, each with its own spec.
- The artwork is a simplified design, not a realistic depiction. Morphs are drawn as differences in palette
  and pattern; differences in shape (build, scale mutations and so on) are not handled.
- A few morphs that are widely known by their trade names are chosen. Covering combination morphs (combos)
  exhaustively is not a goal.
- Wild species and species with no morphs on the market have only one morph (the wild type).
- The motion shows what is characteristic of the behavior as a design; it does not reproduce the actual speed
  or frequency (the speed can be changed with the multiplier).
- Progress (what percentage is done) is not shown. The only thing shown is that something is "loading".
- The package is distributed through the npm registry as `animal-loader-spinner` (public, unscoped), and the
  catalog is published on GitHub Pages. What is distributed, and how it is checked, is FR-032 to FR-038;
  how a version is released is FR-039 to FR-041. Who publishes a version and through which steps is written
  in `docs/publishing.md` and in the `release` skill; what npm requires changes over time, so that document
  carries the date its statements were checked.
- The first published version is `0.1.0`. `0.0.0` is the placeholder used until then and is never published.
- The supported browsers are the current versions of the major browsers (Chrome, Edge, Firefox, Safari).
- As existing standard libraries, the props of react-spinners (`loading`, `color`, `size`,
  `speedMultiplier`) and react-loader-spinner (`secondaryColor`) are studied, and the names and meanings are
  matched to them. react-loader-spinner's `ariaLabel` was studied too, but not taken over: the label is a prop
  of our own, `label`, rendered as visually hidden text.
