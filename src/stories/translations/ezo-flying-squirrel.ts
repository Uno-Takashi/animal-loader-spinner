import type { EZO_FLYING_SQUIRREL_INFO } from "../../mammals/ezo-flying-squirrel.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

// Only Japanese (and "Ezo" in English) names the animal of Hokkaido: the other names are those of its species.
export const ezoFlyingSquirrel: SpeciesTranslations<typeof EZO_FLYING_SQUIRREL_INFO> = {
  "zh-CN": {
    name: "小飞鼠（北海道亚种）",
    behaviors: {
      glide: {
        name: "滑翔",
        description:
          "把前肢与后肢之间的飞膜完全张开，从一棵树的高处滑翔到另一棵树。扁平的尾巴起到舵的作用。",
      },
      nibble: {
        name: "捧着吃",
        description: "在树枝上用两只前爪捧着树木的花序等食物吃。",
      },
      peek: {
        name: "从树洞探头",
        description: "离开树洞里的巢之前，先探出脸来察看四周。",
      },
    },
    morphs: { winter: "冬毛", summer: "夏毛" },
  },
  ko: {
    name: "하늘다람쥐(홋카이도 아종)",
    behaviors: {
      glide: {
        name: "활공하기",
        description:
          "앞다리와 뒷다리 사이의 비막을 활짝 펴고 나무 높은 곳에서 다른 나무로 활공한다. 납작한 꼬리가 방향타 역할을 한다.",
      },
      nibble: {
        name: "손에 들고 먹기",
        description: "나뭇가지 위에서 나무의 꽃이삭 같은 먹이를 두 손으로 들고 먹는다.",
      },
      peek: {
        name: "둥지 구멍에서 얼굴 내밀기",
        description: "나무 구멍의 둥지에서 나오기 전에 얼굴을 내밀고 주위를 살핀다.",
      },
    },
    morphs: { winter: "겨울털", summer: "여름털" },
  },
  es: {
    name: "Ardilla voladora de Siberia (Hokkaido)",
    behaviors: {
      glide: {
        name: "Planear",
        description:
          "Extiende la membrana entre las patas delanteras y las traseras y planea desde lo alto de un árbol hasta otro. La cola plana le sirve de timón.",
      },
      nibble: {
        name: "Comer con las manos",
        description:
          "Sobre una rama, sujeta con las dos manos alimento, como el amento de un árbol, y se lo come.",
      },
      peek: {
        name: "Asomarse",
        description:
          "Antes de salir de su agujero en un árbol, asoma la cara y mira a su alrededor.",
      },
    },
    morphs: { winter: "Pelaje de invierno", summer: "Pelaje de verano" },
  },
  fr: {
    name: "Polatouche de Sibérie (Hokkaido)",
    behaviors: {
      glide: {
        name: "Planer",
        description:
          "Déploie la membrane tendue entre ses pattes avant et arrière et plane du haut d’un arbre jusqu’à un autre. Sa queue plate lui sert de gouvernail.",
      },
      nibble: {
        name: "Grignoter",
        description:
          "Sur une branche, tient sa nourriture à deux mains, par exemple le chaton d’un arbre, et la mange.",
      },
      peek: {
        name: "Passer la tête dehors",
        description:
          "Avant de quitter son trou dans un arbre, sort la tête et regarde autour de lui.",
      },
    },
    morphs: { winter: "Pelage d’hiver", summer: "Pelage d’été" },
  },
  de: {
    name: "Europäisches Gleithörnchen (Hokkaido)",
    behaviors: {
      glide: {
        name: "Gleiten",
        description:
          "Spannt die Flughaut zwischen Vorder- und Hinterbeinen auf und gleitet von weit oben in einem Baum zu einem anderen. Der flache Schwanz dient als Steuerruder.",
      },
      nibble: {
        name: "Knabbern",
        description:
          "Hält auf einem Ast Nahrung, etwa das Kätzchen eines Baumes, in beiden Händen und frisst sie.",
      },
      peek: {
        name: "Herausschauen",
        description:
          "Streckt das Gesicht aus seiner Baumhöhle und schaut sich um, bevor es sie verlässt.",
      },
    },
    morphs: { winter: "Winterfell", summer: "Sommerfell" },
  },
  "pt-BR": {
    name: "Esquilo-voador-siberiano (Hokkaido)",
    behaviors: {
      glide: {
        name: "Planar",
        description:
          "Abre a membrana entre as patas dianteiras e traseiras e plana do alto de uma árvore até outra. A cauda achatada serve de leme.",
      },
      nibble: {
        name: "Comer com as mãos",
        description:
          "Em um galho, segura com as duas mãos o alimento, como o amento de uma árvore, e o come.",
      },
      peek: {
        name: "Espiar da toca",
        description: "Antes de sair do buraco na árvore, põe o rosto para fora e olha em volta.",
      },
    },
    morphs: { winter: "Pelagem de inverno", summer: "Pelagem de verão" },
  },
};
