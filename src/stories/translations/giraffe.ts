import type { GIRAFFE_INFO } from "../../mammals/giraffe.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const giraffe: SpeciesTranslations<typeof GIRAFFE_INFO> = {
  "zh-CN": {
    name: "长颈鹿",
    behaviors: {
      browse: {
        name: "用舌头吃树叶",
        description: "吃高处树枝上的叶子。深色的长舌头能够抓握，会卷住细枝，把叶子捋下来。",
      },
      drink: {
        name: "叉开前腿喝水",
        description:
          "站直时头够不到水面，所以把前腿大大地叉开来喝水。保持这个姿势，也能抬起头环顾四周。",
      },
    },
    morphs: {
      nubian: "努比亚长颈鹿（罗氏长颈鹿）",
      reticulated: "网纹长颈鹿",
      masai: "马赛长颈鹿",
    },
  },
  ko: {
    name: "기린",
    behaviors: {
      browse: {
        name: "혀로 잎 먹기",
        description:
          "높은 가지의 잎을 먹는다. 길고 짙은 색의 혀는 물건을 감아쥘 수 있어, 잔가지를 휘감아 잎을 훑어 낸다.",
      },
      drink: {
        name: "앞다리를 벌려 물 마시기",
        description:
          "똑바로 서서는 머리가 물에 닿지 않아 앞다리를 크게 벌리고 물을 마신다. 그 자세 그대로 머리를 들어 주위를 살필 수도 있다.",
      },
    },
    morphs: {
      nubian: "누비아기린(로스차일드기린)",
      reticulated: "그물무늬기린",
      masai: "마사이기린",
    },
  },
  es: {
    name: "Jirafa",
    behaviors: {
      browse: {
        name: "Ramonear",
        description:
          "Come hojas de una rama alta. La lengua, larga y oscura, es prensil: rodea la ramita y arranca las hojas.",
      },
      drink: {
        name: "Beber",
        description:
          "De pie no llega al agua con la cabeza, así que abre mucho las patas delanteras y bebe. Desde esa postura puede levantar la cabeza para mirar a su alrededor.",
      },
    },
    morphs: { nubian: "De Nubia (de Rothschild)", reticulated: "Reticulada", masai: "Masái" },
  },
  fr: {
    name: "Girafe",
    behaviors: {
      browse: {
        name: "Brouter les feuilles",
        description:
          "Mange les feuilles d’une branche haute. La langue, longue et sombre, est préhensile : elle s’enroule autour d’un rameau et en arrache les feuilles.",
      },
      drink: {
        name: "Boire",
        description:
          "Debout, elle n’atteint pas l’eau avec la tête : elle écarte donc largement les pattes avant pour boire. Dans cette posture, elle peut relever la tête pour regarder autour d’elle.",
      },
    },
    morphs: { nubian: "De Nubie (de Rothschild)", reticulated: "Réticulée", masai: "Masaï" },
  },
  de: {
    name: "Giraffe",
    behaviors: {
      browse: {
        name: "Laub fressen",
        description:
          "Frisst Blätter von einem hohen Ast. Die lange, dunkle Zunge kann greifen: Sie legt sich um einen Zweig und streift die Blätter ab.",
      },
      drink: {
        name: "Trinken",
        description:
          "Im Stehen kommt sie mit dem Kopf nicht bis ans Wasser, deshalb spreizt sie zum Trinken die Vorderbeine weit. Aus dieser Haltung kann sie den Kopf heben und sich umsehen.",
      },
    },
    morphs: {
      nubian: "Nubische Giraffe (Rothschild-Giraffe)",
      reticulated: "Netzgiraffe",
      masai: "Massai-Giraffe",
    },
  },
  "pt-BR": {
    name: "Girafa",
    behaviors: {
      browse: {
        name: "Comer folhas",
        description:
          "Come folhas de um galho alto. A língua, longa e escura, é preênsil: enrola-se no raminho e arranca as folhas.",
      },
      drink: {
        name: "Beber",
        description:
          "De pé, ela não alcança a água com a cabeça; por isso abre bem as patas dianteiras e bebe. Nessa postura, pode levantar a cabeça para olhar ao redor.",
      },
    },
    morphs: { nubian: "Núbia (de Rothschild)", reticulated: "Reticulada", masai: "Masai" },
  },
};
