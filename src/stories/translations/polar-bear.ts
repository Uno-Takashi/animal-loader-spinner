import type { POLAR_BEAR_INFO } from "../../mammals/polar-bear.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const polarBear: SpeciesTranslations<typeof POLAR_BEAR_INFO> = {
  "zh-CN": {
    name: "北极熊",
    behaviors: {
      swim: {
        name: "游泳",
        description: "宽大的前掌像桨一样划水，以狗刨式前进。后腿拖在身后，起到舵的作用。",
      },
      wait: {
        name: "守候呼吸孔",
        description: "在冰面上海豹的呼吸孔旁一动不动地等待。这是北极熊最常用的捕猎方法。",
      },
    },
    morphs: { white: "白色", yellowish: "偏黄（夏季）" },
  },
  ko: {
    name: "북극곰",
    behaviors: {
      swim: {
        name: "헤엄치기",
        description:
          "커다란 앞발을 노처럼 저으며 개헤엄으로 나아간다. 뒷다리는 뒤로 뻗어 키 역할을 한다.",
      },
      wait: {
        name: "숨구멍에서 기다리기",
        description:
          "얼음에 난 물범의 숨구멍 옆에서 꼼짝하지 않고 기다린다. 북극곰이 가장 자주 쓰는 사냥법이다.",
      },
    },
    morphs: { white: "흰색", yellowish: "누르스름한 색(여름)" },
  },
  es: {
    name: "Oso polar",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada estilo perrito con sus grandes patas delanteras, que funcionan como remos. Las patas traseras van estiradas hacia atrás y sirven de timón.",
      },
      wait: {
        name: "Espera junto a un respiradero",
        description:
          "Espera sin moverse junto a un respiradero de las focas en el hielo. Es su forma de cazar más frecuente.",
      },
    },
    morphs: { white: "Blanco", yellowish: "Amarillento (verano)" },
  },
  fr: {
    name: "Ours blanc",
    behaviors: {
      swim: {
        name: "Nager",
        description:
          "Nage à la manière d’un chien avec ses grandes pattes avant, qui servent de rames. Les pattes arrière traînent derrière et servent de gouvernail.",
      },
      wait: {
        name: "Attente près d’un trou de respiration",
        description:
          "Attend sans bouger près d’un trou de respiration des phoques dans la glace. C’est sa façon de chasser la plus fréquente.",
      },
    },
    morphs: { white: "Blanc", yellowish: "Jaunâtre (été)" },
  },
  de: {
    name: "Eisbär",
    behaviors: {
      swim: {
        name: "Schwimmen",
        description:
          "Paddelt wie ein Hund mit den großen Vorderpfoten, die wie Ruder wirken. Die Hinterbeine sind nach hinten gestreckt und dienen als Steuer.",
      },
      wait: {
        name: "Warten am Atemloch",
        description:
          "Wartet regungslos neben einem Atemloch der Robben im Eis. So jagt er am häufigsten.",
      },
    },
    morphs: { white: "Weiß", yellowish: "Gelblich (Sommer)" },
  },
  "pt-BR": {
    name: "Urso-polar",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada no estilo cachorrinho com as grandes patas dianteiras, que funcionam como remos. As patas traseiras ficam esticadas para trás e servem de leme.",
      },
      wait: {
        name: "Espera junto a um respiradouro",
        description:
          "Espera sem se mexer ao lado de um respiradouro das focas no gelo. É a forma de caçar que mais usa.",
      },
    },
    morphs: { white: "Branco", yellowish: "Amarelado (verão)" },
  },
};
