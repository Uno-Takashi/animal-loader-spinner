import type { Messages } from "./en.js";

export const de: Messages = {
  groups: {
    reptiles: "Reptilien",
    amphibians: "Amphibien",
    mammals: "Säugetiere",
    insects: "Insekten",
    birds: "Vögel",
    fishes: "Fische",
    arachnids: "Spinnentiere",
    mollusks: "Weichtiere",
    jellyfishes: "Quallen",
    crustaceans: "Krebstiere",
  },
  names: {
    Gallery: "Galerie",
    "All Species": "Alle Arten",
    Small: "Kleine Größen",
    Core: "Grundlagen",
    "Common props": "Gemeinsame Props",
    Docs: "Dokumentation",
    Playground: "Playground",
    Mono: "Einfarbig",
    Fast: "Schnell",
    Showcase: "Showcase",
    Behaviors: "Verhaltensweisen",
    Morphs: "Morphen",
  },
  stories: {
    Playground: "Hier lassen sich die Props über die Steuerelemente ausprobieren.",
    Mono: "Gezeichnet in der Textfarbe der Umgebung; die Aussparungen haben die Hintergrundfarbe (`Canvas`).",
    Fast: "Doppelte Geschwindigkeit.",
    Showcase: "Farbig und einfarbig, jeweils auf hellem und dunklem Hintergrund.",
    Behaviors: "Alle verfügbaren Verhaltensweisen, farbig und einfarbig.",
    Morphs: "Alle verfügbaren Morphen.",
    LifeStages:
      "Alle verfügbaren Lebensstadien. Die „Morphen“ dieser Art sind Lebensstadien, keine Zuchtformen.",
    Locales:
      "Alle verfügbaren Lokalformen. Die „Morphen“ dieser Art sind regionale Formen, keine Zuchtformen.",
    NaturalForms:
      "Alle verfügbaren Formen. Die „Morphen“ dieser Art kommen in der Natur vor (Geschlechter, Altersstufen, Jahreszeiten oder Färbungen) und sind keine Zuchtformen.",
  },
  props: {
    loading: "Bei false wird nichts gerendert.",
    size: "Seitenlänge des Quadrats. Zahlen gelten als px, Strings als CSS-Längen (eine positive Zahl mit `%` oder einer CSS-Längeneinheit außer `lh` oder ein Ausdruck mit `calc()`, `min()`, `max()`, `clamp()` oder `var()`). Bei allen anderen Werten gilt der Standardwert.",
    variant:
      "color (die natürlichen Körperfarben der Art) oder mono (eine einfarbige Silhouette mit Aussparungen).",
    color:
      "Bei mono: die Zeichenfarbe (Standard: Textfarbe). Bei color: ersetzt die Hauptfarbe des Körpers.",
    secondaryColor:
      "Bei mono: die Farbe der Aussparungen (Standard: Canvas). Bei color: ersetzt die zweite Farbe (Zeichnung und Ähnliches).",
    speedMultiplier: "Multiplikator für die Geschwindigkeit der Bewegung.",
    label: "Beschriftung, die assistive Technologien vorlesen.",
    behavior: "Verhaltensweise (die Art der Animation). Jede Tierart hat eigene Namen.",
    morph: "Morphe (eine Farb- und Zeichnungsvariante). Jede Tierart hat eigene Namen.",
  },
  core: [
    "Alle Spinner nehmen dieselben Props entgegen. Hier lassen sie sich an einer Beispielgrafik ausprobieren, die von keiner Tierart abhängt (ein Ei, das nicht veröffentlicht wird).",
    "",
    "`loading`, `color`, `size` und `speedMultiplier` haben dieselben Namen und Bedeutungen wie in react-spinners, `secondaryColor` wie in react-loader-spinner.",
    "Alle anderen Attribute (`className`, `style`, `data-*`, `aria-*`) werden an das äußere `span[role=status]` weitergegeben.",
    "",
    "Welche Namen für `behavior` und `morph` zur Auswahl stehen, legt jede Tierart selbst fest. Die Namen beim Ei sind erfunden und zeigen nur, wie der Mechanismus funktioniert.",
  ].join("\n"),
  behaviors: "Verhaltensweisen",
  morphs: "Morphen",
  byDefault: "Standard",
  scientificName: "Wissenschaftlicher Name",
  importHeading: "Import",
  spec: "Spezifikation (Aussehen, Bewegung, was nicht gezeichnet werden darf, Quellen; auf Englisch)",
  color: "farbig",
  mono: "einfarbig",
  light: "hell",
  dark: "dunkel",
  colon: ": ",
};
