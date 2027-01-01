import type { FRESHWATER_ANGELFISH_INFO } from "../../fishes/freshwater-angelfish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const freshwaterAngelfish: SpeciesTranslations<typeof FRESHWATER_ANGELFISH_INFO> = {
  "zh-CN": {
    name: "神仙鱼",
    behaviors: {
      turn: {
        name: "转身",
        description:
          "在原地转向另一侧。它的身体左右很扁，从正面看就像一条窄窄的带子。头先转过去，尾鳍最后展开。",
      },
      "tend-eggs": {
        name: "照料鱼卵",
        description:
          "用胸鳍向直立叶片上的鱼卵扇水，送去氧气，并用嘴轻轻触碰，清除污物和死卵。亲鱼轮流照料。",
      },
    },
    morphs: {
      silver: "银色",
      gold: "金色",
      black: "黑色",
      marble: "云石",
      koi: "三色神仙",
    },
  },
  ko: {
    name: "엔젤피쉬",
    behaviors: {
      turn: {
        name: "방향 바꾸기",
        description:
          "제자리에서 반대쪽으로 방향을 바꾼다. 몸이 아주 납작해서 정면에서 보면 좁은 띠처럼 보인다. 머리가 먼저 돌고 꼬리지느러미가 마지막에 펴진다.",
      },
      "tend-eggs": {
        name: "알 돌보기",
        description:
          "곧게 선 잎에 붙은 알을 가슴지느러미로 부채질해 산소를 보내고, 입으로 살며시 건드려 더러운 것과 죽은 알을 없앤다. 어미와 아비가 교대로 돌본다.",
      },
    },
    morphs: {
      silver: "실버",
      gold: "골든",
      black: "블랙",
      marble: "마블",
      koi: "코이",
    },
  },
  es: {
    name: "Escalar",
    behaviors: {
      turn: {
        name: "Darse la vuelta",
        description:
          "Gira sobre sí mismo para mirar hacia el otro lado. Su cuerpo es tan plano que de frente parece una tira estrecha. La cabeza va primero y la aleta caudal se abre al final.",
      },
      "tend-eggs": {
        name: "Cuidar los huevos",
        description:
          "Abanica con las aletas pectorales los huevos puestos en una hoja vertical, lo que les lleva oxígeno, y los toca suavemente con la boca para quitar la suciedad y los huevos muertos. Los padres se turnan.",
      },
    },
    morphs: {
      silver: "Plateado",
      gold: "Dorado",
      black: "Negro",
      marble: "Mármol",
      koi: "Koi",
    },
  },
  fr: {
    name: "Scalaire",
    behaviors: {
      turn: {
        name: "Faire demi-tour",
        description:
          "Il tourne sur place pour faire face à l’autre côté. Son corps est si plat que, vu de face, il ressemble à une bande étroite. La tête part la première et la nageoire caudale s’ouvre en dernier.",
      },
      "tend-eggs": {
        name: "Soigner les œufs",
        description:
          "Il évente avec ses nageoires pectorales les œufs pondus sur une feuille dressée, ce qui leur apporte de l’oxygène, et les touche doucement de la bouche pour enlever les saletés et les œufs morts. Les parents se relaient.",
      },
    },
    morphs: {
      silver: "Argenté",
      gold: "Doré",
      black: "Noir",
      marble: "Marbré",
      koi: "Koi",
    },
  },
  de: {
    name: "Skalar",
    behaviors: {
      turn: {
        name: "Sich umdrehen",
        description:
          "Er dreht sich auf der Stelle zur anderen Seite. Sein Körper ist so flach, dass er von vorn wie ein schmaler Streifen aussieht. Der Kopf geht voran, und die Schwanzflosse öffnet sich zuletzt.",
      },
      "tend-eggs": {
        name: "Die Eier pflegen",
        description:
          "Er fächelt den Eiern auf einem aufrechten Blatt mit den Brustflossen Wasser zu, was ihnen Sauerstoff bringt, und berührt sie sanft mit dem Maul, um Schmutz und tote Eier zu entfernen. Die Eltern wechseln sich ab.",
      },
    },
    morphs: {
      silver: "Silber",
      gold: "Gold",
      black: "Schwarz",
      marble: "Marmor",
      koi: "Koi",
    },
  },
  "pt-BR": {
    name: "Acará-bandeira",
    behaviors: {
      turn: {
        name: "Dar meia-volta",
        description:
          "Gira no lugar para olhar para o outro lado. Seu corpo é tão achatado que, de frente, parece uma tira estreita. A cabeça vai primeiro e a nadadeira caudal se abre por último.",
      },
      "tend-eggs": {
        name: "Cuidar dos ovos",
        description:
          "Abana com as nadadeiras peitorais os ovos postos numa folha na vertical, o que lhes leva oxigênio, e toca-os de leve com a boca para tirar a sujeira e os ovos mortos. Os pais se revezam.",
      },
    },
    morphs: {
      silver: "Prateado",
      gold: "Ouro",
      black: "Negro",
      marble: "Marmorato",
      koi: "Acará koi",
    },
  },
};
