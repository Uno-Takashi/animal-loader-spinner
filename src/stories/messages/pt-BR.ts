import type { Messages } from "./en.js";

export const ptBR: Messages = {
  groups: {
    reptiles: "Répteis",
    amphibians: "Anfíbios",
    mammals: "Mamíferos",
    insects: "Insetos",
    birds: "Aves",
    fishes: "Peixes",
    arachnids: "Aracnídeos",
    mollusks: "Moluscos",
    jellyfishes: "Águas-vivas",
    crustaceans: "Crustáceos",
  },
  names: {
    Gallery: "Galeria",
    "All Species": "Todas as espécies",
    Small: "Tamanhos pequenos",
    Core: "Base comum",
    "Common props": "Props comuns",
    Docs: "Documentação",
    Playground: "Playground",
    Mono: "Monocromático",
    Fast: "Rápido",
    Showcase: "Vitrine",
    Behaviors: "Comportamentos",
    Morphs: "Morfos",
  },
  stories: {
    Playground: "Experimente as props com os controles.",
    Mono: "Desenhado na cor do texto ao redor; os recortes ficam na cor de fundo (`Canvas`).",
    Fast: "O dobro da velocidade.",
    Showcase: "Em cores e monocromático, sobre fundos claro e escuro.",
    Behaviors: "Todos os comportamentos disponíveis, em cores e em versão monocromática.",
    Morphs: "Todos os morfos disponíveis.",
    LifeStages:
      "Todas as fases da vida disponíveis. Os “morfos” desta espécie são fases da vida, não variedades de criação.",
    Locales:
      "Todas as localidades disponíveis. Os “morfos” desta espécie são formas regionais, não variedades de criação.",
    NaturalForms:
      "Todas as formas disponíveis. Os “morfos” desta espécie ocorrem na natureza (sexos, idades, estações ou colorações) e não são variedades de criação.",
  },
  props: {
    loading: "Quando é false, nada é renderizado.",
    size: "Lado do quadrado. Números são px; strings são comprimentos CSS (um número positivo com `%` ou com uma unidade de comprimento CSS que não seja `lh`, ou uma expressão `calc()`, `min()`, `max()`, `clamp()` ou `var()`). Qualquer outro valor resulta no tamanho padrão.",
    variant:
      "color (as cores naturais do corpo da espécie) ou mono (uma silhueta de uma só cor, com recortes).",
    color:
      "Em mono: a cor do desenho (por padrão, a cor do texto). Em color: substitui a cor principal do corpo.",
    secondaryColor:
      "Em mono: a cor dos recortes (por padrão, Canvas). Em color: substitui a segunda cor (manchas e outros detalhes).",
    speedMultiplier: "Multiplicador da velocidade do movimento.",
    label: "Rótulo lido por tecnologias assistivas.",
    behavior: "Comportamento (o tipo de animação). Cada espécie tem seus próprios nomes.",
    morph: "Morfo (uma variedade de cor e padrão). Cada espécie tem seus próprios nomes.",
  },
  core: [
    "Todos os spinners aceitam as mesmas props. Aqui você pode experimentá-las com um desenho de exemplo que não depende de nenhuma espécie (um ovo, que não faz parte do pacote publicado).",
    "",
    "`loading`, `color`, `size` e `speedMultiplier` têm os mesmos nomes e significados que no react-spinners, e `secondaryColor`, que no react-loader-spinner.",
    "Qualquer outro atributo (`className`, `style`, `data-*`, `aria-*`) é repassado ao `span[role=status]` externo.",
    "",
    "Cada espécie define os nomes que podem ser escolhidos em `behavior` e `morph`. Os do ovo são fictícios e servem para mostrar como o mecanismo funciona.",
  ].join("\n"),
  behaviors: "Comportamentos",
  morphs: "Morfos",
  byDefault: "padrão",
  scientificName: "Nome científico",
  importHeading: "Importação",
  spec: "Especificação (aparência, movimento, o que não deve ser desenhado, fontes; em inglês)",
  color: "em cores",
  mono: "monocromático",
  light: "claro",
  dark: "escuro",
  colon: ": ",
};
