import type { GIANT_PANDA_INFO } from "../../mammals/giant-panda.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const giantPanda: SpeciesTranslations<typeof GIANT_PANDA_INFO> = {
  "zh-CN": {
    name: "大熊猫",
    behaviors: {
      "eat-bamboo": {
        name: "吃竹子",
        description: "坐着用前掌把竹子送到嘴边，一边咬，一边用前掌拉动竹茎把它折断。",
      },
      somersault: {
        name: "翻跟头",
        description: "从头开始向前翻滚一圈。这是一种玩耍，也用来邀请别的大熊猫一起玩。",
      },
    },
    morphs: {
      normal: "黑白色",
      brown: "棕色（秦岭）",
      white: "白色（卧龙）",
    },
  },
  ko: {
    name: "대왕판다",
    behaviors: {
      "eat-bamboo": {
        name: "대나무 먹기",
        description:
          "앉아서 앞발로 대나무를 입으로 가져간다. 깨물면서 앞발로 줄기를 잡아당겨 꺾는다.",
      },
      somersault: {
        name: "앞구르기",
        description:
          "머리부터 굴러 한 바퀴 돈다. 놀이의 하나이며, 다른 판다에게 놀자고 할 때도 한다.",
      },
    },
    morphs: {
      normal: "흑백",
      brown: "갈색(친링)",
      white: "흰색(워룽)",
    },
  },
  es: {
    name: "Panda gigante",
    behaviors: {
      "eat-bamboo": {
        name: "Comer bambú",
        description:
          "Se sienta y se lleva el bambú a la boca con las patas delanteras. Mientras muerde, da tirones al tallo con ellas para partirlo.",
      },
      somersault: {
        name: "Voltereta",
        description:
          "Rueda dando una vuelta completa por encima de la cabeza. Es una forma de juego y también de invitar a otro panda a jugar.",
      },
    },
    morphs: {
      normal: "Blanco y negro",
      brown: "Marrón (Qinling)",
      white: "Blanco (Wolong)",
    },
  },
  fr: {
    name: "Panda géant",
    behaviors: {
      "eat-bamboo": {
        name: "Manger du bambou",
        description:
          "Assis, il porte le bambou à sa bouche avec ses pattes avant. Tout en mordant, il tire la tige par à-coups avec ses pattes pour la casser.",
      },
      somersault: {
        name: "Roulade",
        description:
          "Fait une roulade complète par-dessus la tête. C’est un jeu, et aussi une façon d’inviter un autre panda à jouer.",
      },
    },
    morphs: {
      normal: "Noir et blanc",
      brown: "Brun (Qinling)",
      white: "Blanc (Wolong)",
    },
  },
  de: {
    name: "Großer Panda",
    behaviors: {
      "eat-bamboo": {
        name: "Bambus fressen",
        description:
          "Sitzt und führt den Bambus mit den Vorderpfoten zum Maul. Beim Zubeißen ruckt er mit den Pfoten am Halm, um ihn abzubrechen.",
      },
      somersault: {
        name: "Purzelbaum",
        description:
          "Rollt einmal kopfüber herum. Das ist Spiel und auch eine Aufforderung an einen anderen Panda, mitzuspielen.",
      },
    },
    morphs: {
      normal: "Schwarz-weiß",
      brown: "Braun (Qinling)",
      white: "Weiß (Wolong)",
    },
  },
  "pt-BR": {
    name: "Panda-gigante",
    behaviors: {
      "eat-bamboo": {
        name: "Comer bambu",
        description:
          "Senta-se e leva o bambu à boca com as patas dianteiras. Enquanto morde, dá puxões no colmo com elas para quebrá-lo.",
      },
      somersault: {
        name: "Cambalhota",
        description:
          "Rola dando uma volta completa por cima da cabeça. É uma brincadeira e também um convite para outro panda brincar.",
      },
    },
    morphs: {
      normal: "Preto e branco",
      brown: "Marrom (Qinling)",
      white: "Branco (Wolong)",
    },
  },
};
