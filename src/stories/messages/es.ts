import type { Messages } from "./en.js";

export const es: Messages = {
  groups: {
    reptiles: "Reptiles",
    amphibians: "Anfibios",
    mammals: "Mamíferos",
    insects: "Insectos",
    birds: "Aves",
    fishes: "Peces",
    arachnids: "Arácnidos",
    mollusks: "Moluscos",
    jellyfishes: "Medusas",
    crustaceans: "Crustáceos",
  },
  names: {
    Gallery: "Galería",
    "All Species": "Todas las especies",
    Small: "Tamaños pequeños",
    Core: "Común",
    "Common props": "Props comunes",
    Docs: "Documentación",
    Playground: "Zona de pruebas",
    Mono: "Monocromo",
    Fast: "Rápido",
    Showcase: "Muestra",
    Behaviors: "Comportamientos",
    Morphs: "Morfos",
  },
  stories: {
    Playground: "Prueba las props con los controles.",
    Mono: "Se dibuja con el color del texto que lo rodea; los recortes toman el color del fondo (`Canvas`).",
    Fast: "Al doble de velocidad.",
    Showcase: "En color y en monocromo, sobre fondo claro y oscuro.",
    Behaviors: "Todos los comportamientos disponibles, en color y en monocromo.",
    Morphs: "Todos los morfos disponibles.",
    LifeStages:
      "Todas las etapas de vida disponibles. Los «morfos» de esta especie son etapas de vida, no variedades de cría.",
    Locales:
      "Todas las localidades disponibles. Los «morfos» de esta especie son formas regionales, no variedades de cría.",
    NaturalForms:
      "Todas las formas disponibles. Los «morfos» de esta especie se dan en la naturaleza (sexos, edades, estaciones o coloraciones) y no son variedades de cría.",
  },
  props: {
    loading: "Si es false, no se muestra nada.",
    size: "Lado del cuadrado. Los números son px; las cadenas son longitudes CSS (un número positivo con `%` o una unidad de longitud CSS distinta de `lh`, o una expresión `calc()`, `min()`, `max()`, `clamp()` o `var()`). Con cualquier otro valor se usa el predeterminado.",
    variant:
      "color (los colores naturales de la especie) o mono (una silueta de un solo color con recortes).",
    color:
      "En mono: el color del dibujo (por defecto, el del texto). En color: sustituye el color principal del cuerpo.",
    secondaryColor:
      "En mono: el color de los recortes (por defecto, Canvas). En color: sustituye el segundo color (manchas, dibujos y similares).",
    speedMultiplier: "Multiplicador de la velocidad del movimiento.",
    label: "Etiqueta que leen las tecnologías de asistencia.",
    behavior: "Comportamiento (el tipo de animación). Cada especie tiene sus propios nombres.",
    morph: "Morfo (una variedad de color y patrón). Cada especie tiene sus propios nombres.",
  },
  core: [
    "Todos los spinners aceptan las mismas props. Aquí puedes probarlas con un dibujo de ejemplo que no depende de ninguna especie (un huevo, que no se publica en el paquete).",
    "",
    "`loading`, `color`, `size` y `speedMultiplier` tienen los mismos nombres y significados que en react-spinners, y `secondaryColor`, los mismos que en react-loader-spinner.",
    "Cualquier otro atributo (`className`, `style`, `data-*`, `aria-*`) se pasa al `span[role=status]` exterior.",
    "",
    "Cada especie define los nombres que se pueden elegir en `behavior` y `morph`. Los del huevo son inventados y solo sirven para mostrar cómo funciona el mecanismo.",
  ].join("\n"),
  behaviors: "Comportamientos",
  morphs: "Morfos",
  byDefault: "predeterminado",
  scientificName: "Nombre científico",
  importHeading: "Importación",
  spec: "Especificación (aspecto, movimiento, lo que no se debe dibujar y fuentes; en inglés)",
  color: "color",
  mono: "monocromo",
  light: "claro",
  dark: "oscuro",
  colon: ": ",
};
