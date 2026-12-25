import type { GOSHAWK_INFO } from "../../birds/goshawk.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const goshawk: SpeciesTranslations<typeof GOSHAWK_INFO> = {
  "zh-CN": {
    name: "苍鹰",
    behaviors: {
      "flap-glide": {
        name: "振翅与滑翔",
        description: "快速振翅几下，随后展开双翼滑翔，再继续振翅。这是它平常的飞行方式。",
      },
      soar: { name: "盘旋", description: "展开双翼和尾羽，不振翅，在空中绕圈翱翔。" },
      "sky-dance": {
        name: "炫耀飞行",
        description:
          "在收拢的尾羽两侧张开白色的尾下覆羽，缓慢而大幅地振翅，间以长长的滑翔。这是宣示领地和求偶的飞行。",
      },
    },
    morphs: { normal: "成鸟", juvenile: "幼鸟", white: "白色型" },
  },
  ko: {
    name: "참매",
    behaviors: {
      "flap-glide": {
        name: "날갯짓과 활공",
        description:
          "빠르게 몇 번 날갯짓한 뒤 날개를 편 채 활공하고, 다시 날갯짓한다. 평소에 나는 방식이다.",
      },
      soar: {
        name: "선회",
        description: "날개와 꼬리를 펴고 날갯짓 없이 하늘에서 원을 그리며 난다.",
      },
      "sky-dance": {
        name: "과시 비행",
        description:
          "접은 꼬리 양옆으로 흰 아래꼬리덮깃을 펼치고, 느리고 깊은 날갯짓과 긴 활공을 번갈아 한다. 영역을 알리고 짝을 끌어들이는 비행이다.",
      },
    },
    morphs: { normal: "성조", juvenile: "유조", white: "백색형" },
  },
  es: {
    name: "Azor común",
    behaviors: {
      "flap-glide": {
        name: "Aleteo y planeo",
        description:
          "Bate las alas unas cuantas veces, planea con ellas extendidas y vuelve a aletear. Es su forma habitual de volar.",
      },
      soar: {
        name: "Volar en círculos",
        description:
          "Describe círculos en el cielo con las alas y la cola extendidas, sin batir las alas.",
      },
      "sky-dance": {
        name: "Vuelo de exhibición",
        description:
          "Abre las plumas blancas de debajo de la cola a ambos lados de la cola cerrada y alterna aleteos lentos y profundos con largos planeos. Es un vuelo territorial y de cortejo.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil", white: "Forma blanca" },
  },
  fr: {
    name: "Autour des palombes",
    behaviors: {
      "flap-glide": {
        name: "Battre et planer",
        description:
          "Donne quelques battements d’ailes, plane les ailes étendues, puis recommence. C’est son vol habituel.",
      },
      soar: {
        name: "Planer en cercles",
        description:
          "Décrit des cercles dans le ciel, les ailes et la queue étalées, sans battre des ailes.",
      },
      "sky-dance": {
        name: "Vol de parade",
        description:
          "Étale ses sous-caudales blanches de chaque côté de la queue fermée et alterne des battements lents et profonds avec de longs planés. Un vol territorial et nuptial.",
      },
    },
    morphs: { normal: "Adulte", juvenile: "Juvénile", white: "Forme blanche" },
  },
  de: {
    name: "Habicht",
    behaviors: {
      "flap-glide": {
        name: "Schlagen und Gleiten",
        description:
          "Schlägt ein paarmal mit den Flügeln, gleitet mit ausgebreiteten Flügeln und schlägt dann wieder. So fliegt er gewöhnlich.",
      },
      soar: {
        name: "Kreisen",
        description:
          "Kreist mit ausgebreiteten Flügeln und gefächertem Schwanz am Himmel, ohne mit den Flügeln zu schlagen.",
      },
      "sky-dance": {
        name: "Schauflug",
        description:
          "Spreizt die weißen Unterschwanzdecken zu beiden Seiten des geschlossenen Schwanzes und wechselt zwischen langsamen, tiefen Flügelschlägen und langem Gleiten. Ein Revier- und Balzflug.",
      },
    },
    morphs: { normal: "Altvogel", juvenile: "Jungvogel", white: "Weiße Form" },
  },
  "pt-BR": {
    name: "Açor",
    behaviors: {
      "flap-glide": {
        name: "Bater e planar",
        description:
          "Bate as asas algumas vezes, plana com elas abertas e volta a bater. É assim que costuma voar.",
      },
      soar: {
        name: "Voar em círculos",
        description: "Descreve círculos no céu com as asas e a cauda abertas, sem bater as asas.",
      },
      "sky-dance": {
        name: "Voo de exibição",
        description:
          "Abre as penas brancas de baixo da cauda dos dois lados da cauda fechada e alterna batidas lentas e profundas com longos planeios. É um voo territorial e de corte.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil", white: "Forma branca" },
  },
};
