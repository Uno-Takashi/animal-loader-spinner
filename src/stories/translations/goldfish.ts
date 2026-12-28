import type { GOLDFISH_INFO } from "../../fishes/goldfish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const goldfish: SpeciesTranslations<typeof GOLDFISH_INFO> = {
  "zh-CN": {
    name: "金鱼",
    behaviors: {
      sift: {
        name: "筛砾石",
        description:
          "头朝下，吸进一口混有食物的砾石，在嘴里翻动。它留下食物，再把砾石吐出来，砾石像一小团云一样沉下去。",
      },
      "surface-feed": {
        name: "吃水面的食物",
        description: "头朝上，向浮在水上的食物游去，用嘴叼住一片薄片饲料，然后沉回去，恢复水平。",
      },
    },
    morphs: {
      orange: "橙色",
      "red-and-white": "红白",
      calico: "五花",
      wild: "原色（野生型）",
    },
  },
  ko: {
    name: "금붕어",
    behaviors: {
      sift: {
        name: "자갈 골라내기",
        description:
          "머리를 아래로 하고 먹이가 섞인 자갈을 한입 빨아들이고 입안에서 굴린다. 먹이만 남기고 자갈을 뱉어 내면, 자갈은 작은 구름처럼 퍼져 가라앉는다.",
      },
      "surface-feed": {
        name: "수면의 먹이 먹기",
        description:
          "머리를 위로 하고 물에 뜬 먹이를 향해 올라가 플레이크 한 조각을 입으로 문다. 그런 다음 다시 내려와 몸을 수평으로 되돌린다.",
      },
    },
    morphs: {
      orange: "주황색",
      "red-and-white": "홍백",
      calico: "캘리코",
      wild: "야생형",
    },
  },
  es: {
    name: "Pez dorado",
    behaviors: {
      sift: {
        name: "Cribar la grava",
        description:
          "Con la cabeza hacia abajo, aspira un bocado de grava con comida y lo remueve en la boca. Se queda con la comida y escupe la grava, que se hunde en una pequeña nube.",
      },
      "surface-feed": {
        name: "Comer en la superficie",
        description:
          "Con la cabeza hacia arriba, sube hasta las escamas de comida que flotan en el agua y toma una sola con la boca. Luego vuelve a bajar y se pone horizontal.",
      },
    },
    morphs: {
      orange: "Naranja",
      "red-and-white": "Rojo y blanco",
      calico: "Cálico",
      wild: "Tipo silvestre",
    },
  },
  fr: {
    name: "Poisson rouge",
    behaviors: {
      sift: {
        name: "Trier le gravier",
        description:
          "Tête en bas, il aspire une bouchée de gravier mêlé de nourriture et la travaille dans sa bouche. Il garde la nourriture et recrache le gravier, qui retombe en un petit nuage.",
      },
      "surface-feed": {
        name: "Manger à la surface",
        description:
          "Tête en haut, il monte vers la nourriture qui flotte sur l’eau et prend un seul flocon avec la bouche. Puis il redescend et se remet à l’horizontale.",
      },
    },
    morphs: {
      orange: "Orange",
      "red-and-white": "Rouge et blanc",
      calico: "Calico",
      wild: "Type sauvage",
    },
  },
  de: {
    name: "Goldfisch",
    behaviors: {
      sift: {
        name: "Kies durchsieben",
        description:
          "Kopfüber saugt er ein Maul voll Kies mit Futter darin auf und bewegt ihn im Maul. Er behält das Futter und spuckt den Kies aus, der in einer kleinen Wolke zu Boden sinkt.",
      },
      "surface-feed": {
        name: "An der Oberfläche fressen",
        description:
          "Mit dem Kopf nach oben steigt er zu Futter auf, das auf dem Wasser schwimmt, und nimmt eine einzelne Flocke mit dem Maul. Dann sinkt er zurück und richtet sich waagerecht aus.",
      },
    },
    morphs: {
      orange: "Orange",
      "red-and-white": "Rot-Weiß",
      calico: "Calico",
      wild: "Wildtyp",
    },
  },
  "pt-BR": {
    name: "Peixinho-dourado (kinguio)",
    behaviors: {
      sift: {
        name: "Peneirar o cascalho",
        description:
          "Com a cabeça voltada para baixo, suga um bocado de cascalho com comida e o revolve na boca. Fica com a comida e cospe o cascalho, que afunda numa pequena nuvem.",
      },
      "surface-feed": {
        name: "Comer na superfície",
        description:
          "Com a cabeça voltada para cima, sobe até a comida que flutua na água e pega um único floco com a boca. Depois volta a descer e fica na horizontal.",
      },
    },
    morphs: {
      orange: "Laranja",
      "red-and-white": "Vermelho e branco",
      calico: "Cálico",
      wild: "Tipo selvagem",
    },
  },
};
