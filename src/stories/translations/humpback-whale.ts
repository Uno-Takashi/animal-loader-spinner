import type { HUMPBACK_WHALE_INFO } from "../../mammals/humpback-whale.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const humpbackWhale: SpeciesTranslations<typeof HUMPBACK_WHALE_INFO> = {
  "zh-CN": {
    name: "座头鲸",
    behaviors: {
      "fluke-dive": {
        name: "举尾下潜",
        description:
          "深潜时，先弓起背部，再把尾鳍竖直举出水面。每头座头鲸尾鳍底面的花纹都不同，可以用来辨认个体。",
      },
      breach: {
        name: "跃身击浪",
        description:
          "头朝上跃出水面，再以背部或体侧落下，激起水花。胸鳍长度约为体长的三分之一。它为什么跃起，目前还不太清楚。",
      },
    },
    morphs: {
      "black-and-white": "尾鳍底面黑白相间",
      "white-fluke": "尾鳍底面白色",
      "black-fluke": "尾鳍底面黑色",
      white: "白色",
    },
  },
  ko: {
    name: "혹등고래",
    behaviors: {
      "fluke-dive": {
        name: "꼬리를 들고 잠수하기",
        description:
          "깊이 잠수할 때 등을 둥글게 구부린 뒤 꼬리지느러미를 물 위로 곧게 세운다. 꼬리지느러미 아랫면의 무늬는 고래마다 달라서 개체를 구별할 수 있다.",
      },
      breach: {
        name: "브리칭",
        description:
          "머리부터 물 위로 뛰어올라 등이나 옆구리로 떨어지며 물보라를 일으킨다. 가슴지느러미는 몸길이의 약 3분의 1에 이른다. 뛰어오르는 이유는 잘 알려져 있지 않다.",
      },
    },
    morphs: {
      "black-and-white": "꼬리 아랫면이 흑백",
      "white-fluke": "꼬리 아랫면이 흰색",
      "black-fluke": "꼬리 아랫면이 검은색",
      white: "흰색",
    },
  },
  es: {
    name: "Ballena jorobada",
    behaviors: {
      "fluke-dive": {
        name: "Inmersión con la cola en alto",
        description:
          "Para una inmersión profunda arquea el lomo y levanta la cola en vertical fuera del agua. El dibujo de la cara inferior de la cola es distinto en cada ballena y permite reconocerlas.",
      },
      breach: {
        name: "Salto fuera del agua",
        description:
          "Sale del agua de cabeza y cae de espaldas o de costado levantando una salpicadura. Sus aletas pectorales miden cerca de un tercio de la longitud del cuerpo. No se sabe bien por qué salta.",
      },
    },
    morphs: {
      "black-and-white": "Cola blanca y negra por debajo",
      "white-fluke": "Cola blanca por debajo",
      "black-fluke": "Cola negra por debajo",
      white: "Blanco",
    },
  },
  fr: {
    name: "Baleine à bosse",
    behaviors: {
      "fluke-dive": {
        name: "Plongée queue levée",
        description:
          "Pour plonger en profondeur, elle arque le dos puis dresse la queue à la verticale hors de l’eau. Le motif du dessous de la queue diffère d’une baleine à l’autre et permet de les reconnaître.",
      },
      breach: {
        name: "Saut hors de l’eau",
        description:
          "Jaillit de l’eau la tête la première et retombe sur le dos ou sur le flanc dans une gerbe d’eau. Ses nageoires pectorales mesurent environ un tiers de la longueur du corps. On ne sait pas bien pourquoi elle saute.",
      },
    },
    morphs: {
      "black-and-white": "Dessous de la queue noir et blanc",
      "white-fluke": "Dessous de la queue blanc",
      "black-fluke": "Dessous de la queue noir",
      white: "Blanc",
    },
  },
  de: {
    name: "Buckelwal",
    behaviors: {
      "fluke-dive": {
        name: "Abtauchen mit erhobener Fluke",
        description:
          "Vor einem tiefen Tauchgang krümmt er den Rücken und hebt die Fluke senkrecht aus dem Wasser. Das Muster auf ihrer Unterseite ist bei jedem Wal anders, daran lassen sie sich unterscheiden.",
      },
      breach: {
        name: "Sprung aus dem Wasser",
        description:
          "Springt mit dem Kopf voran aus dem Wasser und fällt mit einem Platschen auf den Rücken oder die Seite. Die Brustflossen sind etwa ein Drittel so lang wie der Körper. Warum er springt, ist nicht genau bekannt.",
      },
    },
    morphs: {
      "black-and-white": "Fluke unten schwarz-weiß",
      "white-fluke": "Fluke unten weiß",
      "black-fluke": "Fluke unten schwarz",
      white: "Weiß",
    },
  },
  "pt-BR": {
    name: "Baleia-jubarte",
    behaviors: {
      "fluke-dive": {
        name: "Mergulho com a cauda erguida",
        description:
          "Para um mergulho profundo, arqueia o dorso e ergue a cauda na vertical para fora da água. O desenho da parte de baixo da cauda é diferente em cada baleia e permite reconhecê-las.",
      },
      breach: {
        name: "Salto fora da água",
        description:
          "Salta da água com a cabeça à frente e cai de costas ou de lado, espalhando água. As nadadeiras peitorais têm cerca de um terço do comprimento do corpo. Não se sabe bem por que ela salta.",
      },
    },
    morphs: {
      "black-and-white": "Cauda preta e branca por baixo",
      "white-fluke": "Cauda branca por baixo",
      "black-fluke": "Cauda preta por baixo",
      white: "Branco",
    },
  },
};
