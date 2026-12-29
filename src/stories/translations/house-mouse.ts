import type { HOUSE_MOUSE_INFO } from "../../mammals/house-mouse.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const houseMouse: SpeciesTranslations<typeof HOUSE_MOUSE_INFO> = {
  "zh-CN": {
    name: "小家鼠",
    behaviors: {
      wash: {
        name: "洗脸",
        description:
          "按固定的顺序洗脸：先用两只前爪绕着鼻子打圈，再用一只前爪向上抹到眼睛，最后两只前爪一起沿脸颊两侧举起，向前抹过耳朵。常常以舔前爪收尾。",
      },
      sniff: {
        name: "站起来嗅闻",
        description:
          "重心落在后腿上，前腿离地，头向上伸。它的视力很差，站立时通常会嗅闻四周的气味。",
      },
    },
    morphs: { normal: "原色", albino: "白化", black: "黑色", panda: "熊猫鼠" },
  },
  ko: {
    name: "생쥐",
    behaviors: {
      wash: {
        name: "세수하기",
        description:
          "정해진 순서로 세수를 한다. 두 앞발로 코 둘레를 둥글게 문지르고, 한쪽 앞발로 눈까지 쓸어 올린 다음, 두 앞발을 얼굴 양옆으로 함께 올려 귀 위로 넘겨 앞으로 쓸어내린다. 앞발을 핥으며 끝낼 때가 많다.",
      },
      sniff: {
        name: "일어서서 냄새 맡기",
        description:
          "뒷다리에 체중을 싣고 앞다리를 땅에서 떼어 머리를 위로 뻗는다. 시력이 나빠서, 서 있는 동안 대개 주변의 냄새를 맡는다.",
      },
    },
    morphs: { normal: "노멀", albino: "알비노", black: "검은색", panda: "팬더마우스" },
  },
  es: {
    name: "Ratón doméstico",
    behaviors: {
      wash: {
        name: "Lavarse la cara",
        description:
          "Se lava la cara en un orden fijo: las dos patas delanteras giran alrededor de la nariz, una sube hasta el ojo y luego las dos suben por los lados de la cara y pasan hacia delante sobre las orejas. A menudo termina lamiéndose las patas.",
      },
      sniff: {
        name: "Erguirse y olfatear",
        description:
          "Apoya el peso en las patas traseras, levanta las delanteras del suelo y estira la cabeza hacia arriba. Ve mal, y mientras está erguido suele olfatear a su alrededor.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", black: "Negro", panda: "Panda" },
  },
  fr: {
    name: "Souris domestique",
    behaviors: {
      wash: {
        name: "Se débarbouiller",
        description:
          "Se débarbouille dans un ordre fixe : les deux pattes avant tournent autour du nez, l’une remonte jusqu’à l’œil, puis les deux remontent de chaque côté de la tête et passent vers l’avant par-dessus les oreilles. Elle finit souvent en se léchant les pattes.",
      },
      sniff: {
        name: "Se dresser et flairer",
        description:
          "Porte son poids sur les pattes arrière, décolle les pattes avant du sol et tend la tête vers le haut. Elle voit mal et, une fois dressée, flaire en général autour d’elle.",
      },
    },
    morphs: { normal: "Normal", albino: "Albinos", black: "Noir", panda: "Panda" },
  },
  de: {
    name: "Hausmaus",
    behaviors: {
      wash: {
        name: "Gesicht putzen",
        description:
          "Putzt sich das Gesicht in fester Reihenfolge: Beide Vorderpfoten kreisen um die Nase, eine streicht bis zum Auge hoch, dann fahren beide seitlich am Gesicht hinauf und nach vorn über die Ohren. Oft leckt sie sich zum Schluss die Pfoten.",
      },
      sniff: {
        name: "Aufrichten und schnuppern",
        description:
          "Verlagert das Gewicht auf die Hinterbeine, hebt die Vorderbeine vom Boden und streckt den Kopf nach oben. Sie sieht schlecht und schnuppert meist umher, während sie aufrecht steht.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", black: "Schwarz", panda: "Panda" },
  },
  "pt-BR": {
    name: "Camundongo",
    behaviors: {
      wash: {
        name: "Lavar o rosto",
        description:
          "Lava o rosto em uma ordem fixa: as duas patas dianteiras giram em volta do nariz, uma sobe até o olho e depois as duas sobem pelos lados do rosto e passam para a frente por cima das orelhas. Muitas vezes termina lambendo as patas.",
      },
      sniff: {
        name: "Erguer-se e farejar",
        description:
          "Apoia o peso nas patas traseiras, tira as dianteiras do chão e estica a cabeça para cima. Enxerga mal e, enquanto está de pé, costuma farejar ao redor.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", black: "Preto", panda: "Panda" },
  },
};
