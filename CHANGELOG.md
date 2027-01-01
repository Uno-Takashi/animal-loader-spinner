# Changelog

All notable changes to the `animal-loader-spinner` package are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). While the version is `0.x`, a breaking change
comes in a minor version and is listed under "Changed" or "Removed".

Only changes that users of the package can see are listed: species, morphs, behaviors, props, artwork and
motion, types, and what the package requires. Changes to tests, tooling and documents are not.

## [Unreleased]

What the first release, 0.1.0, will contain.

### Added

- **Animal spinners for React**. Each is a component of its own (`LeopardGeckoSpinner`,
  `BallPythonSpinner`, …), and its motion is a behavior observed in that species:
  - Geckos: leopard gecko, crested gecko, Schlegel's Japanese gecko, tokay gecko.
  - Lizards: central bearded dragon, blue-tongued skink, frilled lizard, green iguana, armadillo girdled
    lizard, Japanese grass lizard, Japanese five-lined skink, plumed basilisk, spiny-tailed lizard
    (uromastyx), savannah monitor, Asian water monitor.
  - Chameleons: veiled chameleon, panther chameleon.
  - Snakes: corn snake, ball python, western hognose snake, Japanese rat snake, green tree python, Japanese
    mamushi.
  - Turtles and tortoises: Hermann's tortoise, Japanese pond turtle, Chinese softshell turtle, loggerhead
    sea turtle, Aldabra giant tortoise, alligator snapping turtle.
  - Crocodilians: saltwater crocodile.
  - Amphibians: axolotl, red-eyed tree frog, American bullfrog.
  - Mammals: cat, dog (Shiba Inu), rabbit, golden hamster, four-toed hedgehog, Ezo flying squirrel, sea
    otter, red panda, giant panda, western lowland gorilla, red kangaroo, capybara, lion, African
    elephant, bottlenose dolphin, giraffe, koala, tiger, orca, brown-throated sloth, horse, polar bear, gray wolf, hippopotamus, humpback whale, cow (Holstein Friesian), red fox, indian flying fox, platypus, brown bear, sheep (Suffolk), pig (Large White), chimpanzee, north American beaver, Eurasian red squirrel, raccoon, dromedary camel, harbor seal, plains zebra, white rhinoceros, house mouse, sika deer, domestic goat, reindeer.
  - Insects: Japanese rhinoceros beetle, Hercules beetle, Asian swallowtail, Genji firefly, red runner
    cockroach, western honey bee, seven-spot ladybird, European mantis, leafcutter ant, emperor dragonfly, orange oakleaf, sacred scarab.
  - Birds: Humboldt penguin, griffon vulture, Eurasian goshawk, Eurasian eagle-owl, American flamingo,
    ruby-throated hummingbird, Indian peafowl, sulphur-crested cockatoo, toco toucan, chicken, blue-footed booby, mallard, common ostrich, rock pigeon (feral pigeon), emperor penguin, Atlantic puffin, white stork, mute swan, north Island brown kiwi, great white pelican, bald eagle.
  - Fishes: spotted garden eel, ocellaris clownfish, common seahorse, great white shark, reef manta ray,
    whale shark, long-spine porcupinefish, ocean sunfish, goldfish, koi, freshwater angelfish.
  - Arachnids: earth tiger tarantula (cobalt blue), peacock spider.
  - Reptiles: rhombic egg-eater, king cobra.
  - Crustaceans: Caribbean hermit crab, ring-legged fiddler crab, Pacific cleaner shrimp, American lobster.
  - Jellyfishes: moon jellyfish.
  - Mollusks: common octopus, garden snail, chambered nautilus, common cuttlefish.
- **Behaviors** (`behavior`): every species has one to three motions to choose from, such as the
  leopard gecko's tail wave and tongue flick. The first is the default.
- **Morphs** (`morph`): many species have two to six color and pattern varieties that really exist, such as
  the ball python's Albino, Pastel, Piebald, Banana and Mojave; the others have the wild type.
  The first is the default.
- **Color and mono** (`variant`): color uses the species' natural body colors; mono draws a silhouette in
  the surrounding text color, with the details cut out, and reads on light and dark backgrounds.
- **The same props on every spinner**: `loading`, `size`, `variant`, `morph`, `behavior`, `color`,
  `secondaryColor`, `speedMultiplier` and `label`, plus any attribute of a `span` (`className`, `style`,
  `data-*`, `aria-*`). `loading`, `color`, `size` and `speedMultiplier` mean what they mean in
  react-spinners, and `secondaryColor` what it means in react-loader-spinner. A morph or behavior name the
  species does not have gives the default.
- **Imports by group or by species**: `animal-loader-spinner/reptiles` has the reptiles only (`animal-loader-spinner/amphibians` the amphibians), and
  `animal-loader-spinner/reptiles/leopard-gecko` one species, without loading any other. The package itself has
  everything.
- **`AnimalSpinner`**, which takes the species as a string (`species="leopard-gecko"`), and **`SPECIES`**,
  the metadata of every species: identifier, Japanese, English and scientific names, and the behaviors (with
  a description of each) and morphs that can be chosen.
- **Accessibility**: a spinner is a `role="status"` element with a label for assistive technology
  ("Loading…" unless `label` is given). Under `prefers-reduced-motion: reduce` the body parts stop moving and
  only a gentle change in brightness remains.
- **Nothing to set up**: no CSS import, provider or configuration. React 18 or later is the only peer
  dependency, and there is no other runtime dependency.
- **Server rendering**: the components use no hooks, so they render on the server without an error or a
  hydration mismatch, and can be used from React Server Components.
- **Small bundles**: a bundler keeps only the species that are imported. One species adds 2.5 to 5 kB
  (minified and gzipped; the limit checked for each is 5 kB).
- **TypeScript types**, included in the package. `morph` and `behavior` accept only the names of that
  species. They work with TypeScript 5.0 or later under `moduleResolution` `bundler`, `node16` and
  `nodenext`, and with `@types/react` 18.2.6 or later.
- **ES modules**. `import` works everywhere, and `require` works on runtimes that can require
  an ES module.
- **The catalog** at <https://animal-loader-spinner.u-not.app/>: every species in motion, in color
  and mono, with its behaviors and morphs side by side and controls for each prop.

[Unreleased]: https://github.com/Uno-Takashi/animal-loader-spinner/commits/main
