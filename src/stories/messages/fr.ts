import type { Messages } from "./en.js";

export const fr: Messages = {
  groups: {
    reptiles: "Reptiles",
    amphibians: "Amphibiens",
    mammals: "Mammifères",
    insects: "Insectes",
    birds: "Oiseaux",
    fishes: "Poissons",
    arachnids: "Arachnides",
    mollusks: "Mollusques",
    jellyfishes: "Méduses",
    crustaceans: "Crustacés",
  },
  names: {
    Gallery: "Galerie",
    "All Species": "Toutes les espèces",
    Small: "Petites tailles",
    Core: "Base commune",
    "Common props": "Props communes",
    Docs: "Documentation",
    Playground: "Bac à sable",
    Mono: "Mono",
    Fast: "Rapide",
    Showcase: "Vitrine",
    Behaviors: "Comportements",
    Morphs: "Morphs",
  },
  stories: {
    Playground: "Essayez les props à l’aide des contrôles.",
    Mono: "Dessiné dans la couleur du texte environnant ; les découpes prennent la couleur de l’arrière-plan (`Canvas`).",
    Fast: "Deux fois plus rapide.",
    Showcase: "Versions couleur et mono, sur fond clair et sur fond sombre.",
    Behaviors: "Tous les comportements disponibles, en couleur et en mono.",
    Morphs: "Tous les morphs disponibles.",
    LifeStages:
      "Tous les stades de vie disponibles. Les « morphs » de cette espèce sont des stades de vie, et non des variétés d’élevage.",
    Locales:
      "Toutes les localités disponibles. Les « morphs » de cette espèce sont des formes régionales, et non des variétés d’élevage.",
    NaturalForms:
      "Toutes les formes disponibles. Les « morphs » de cette espèce existent dans la nature (sexes, âges, saisons ou colorations) et ne sont pas des variétés d’élevage.",
  },
  props: {
    loading: "N’affiche rien si la valeur est false.",
    size: "Côté du carré. Les nombres sont en px ; les chaînes sont des longueurs CSS (un nombre positif suivi de `%` ou d’une unité de longueur CSS autre que `lh`, ou une expression `calc()`, `min()`, `max()`, `clamp()` ou `var()`). Toute autre valeur donne la taille par défaut.",
    variant:
      "color (les couleurs naturelles de l’espèce) ou mono (une silhouette d’une seule couleur, avec des découpes).",
    color:
      "En mono : la couleur du dessin (par défaut, celle du texte). En color : remplace la couleur principale du corps.",
    secondaryColor:
      "En mono : la couleur des découpes (par défaut, Canvas). En color : remplace la deuxième couleur (motifs, etc.).",
    speedMultiplier: "Multiplicateur de la vitesse du mouvement.",
    label: "Libellé lu par les technologies d’assistance.",
    behavior: "Comportement (le type d’animation). Les noms disponibles varient selon l’espèce.",
    morph:
      "Morph (une variété de couleur et de motif). Les noms disponibles varient selon l’espèce.",
    page: "Page de la liste. La première est la page 1.",
    perPage: "Nombre d’espèces par page.",
  },
  core: [
    "Tous les spinners acceptent les mêmes props. Vous pouvez les essayer ici sur un dessin d’exemple qui ne dépend d’aucune espèce (un œuf, qui n’est pas publié).",
    "",
    "`loading`, `color`, `size` et `speedMultiplier` ont les mêmes noms et la même signification que dans react-spinners, et `secondaryColor` que dans react-loader-spinner.",
    "Tout autre attribut (`className`, `style`, `data-*`, `aria-*`) est transmis à l’élément externe `span[role=status]`.",
    "",
    "Chaque espèce définit les noms utilisables pour `behavior` et `morph`. Ceux de l’œuf sont inventés pour montrer le fonctionnement du mécanisme.",
  ].join("\n"),
  behaviors: "Comportements",
  morphs: "Morphs",
  byDefault: "par défaut",
  scientificName: "Nom scientifique",
  importHeading: "Importation",
  spec: "Spécification (apparence, mouvement, ce qu’il ne faut pas dessiner, sources ; en anglais)",
  color: "couleur",
  mono: "mono",
  light: "clair",
  dark: "sombre",
  pages: "Pages",
  previousPage: "Précédent",
  nextPage: "Suivant",
  colon: " : ",
};
