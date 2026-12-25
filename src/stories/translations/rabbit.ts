import type { RABBIT_INFO } from "../../mammals/rabbit.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const rabbit: SpeciesTranslations<typeof RABBIT_INFO> = {
  "zh-CN": {
    name: "家兔",
    behaviors: {
      binky: {
        name: "兔子舞（Binky）",
        description: "跳到空中，头和身体朝相反方向扭转，然后落地。是心情愉快的兔子的玩耍动作。",
      },
      "stand-up": {
        name: "站立",
        description: "竖起耳朵，用后腿站起来，前爪离开地面，探查周围的情况。",
      },
    },
    morphs: {
      chestnut: "栗色（野生色）",
      orange: "橙色",
      black: "黑色",
      blue: "蓝色",
      himalayan: "喜马拉雅色",
      "ruby-eyed-white": "红眼白",
    },
  },
  ko: {
    name: "집토끼",
    behaviors: {
      binky: {
        name: "빙키",
        description:
          "공중으로 뛰어올라 머리와 몸을 서로 반대 방향으로 비튼 뒤 착지한다. 기분이 좋은 토끼가 하는 놀이 동작이다.",
      },
      "stand-up": {
        name: "일어서기",
        description: "귀를 세우고 뒷발로 일어서서 앞발을 땅에서 떼고 주변을 살핀다.",
      },
    },
    morphs: {
      chestnut: "체스넛(야생색)",
      orange: "오렌지",
      black: "블랙",
      blue: "블루",
      himalayan: "히말라얀",
      "ruby-eyed-white": "루비아이드 화이트",
    },
  },
  es: {
    name: "Conejo doméstico",
    behaviors: {
      binky: {
        name: "Binky",
        description:
          "Salta y en el aire gira la cabeza y el cuerpo en direcciones opuestas antes de caer. Es un movimiento de juego de un conejo contento.",
      },
      "stand-up": {
        name: "Ponerse de pie",
        description:
          "Se levanta sobre las patas traseras con las orejas erguidas y las patas delanteras separadas del suelo, para explorar su entorno.",
      },
    },
    morphs: {
      chestnut: "Castaño (agutí)",
      orange: "Naranja",
      black: "Negro",
      blue: "Azul",
      himalayan: "Himalayo",
      "ruby-eyed-white": "Blanco de ojos rubí",
    },
  },
  fr: {
    name: "Lapin domestique",
    behaviors: {
      binky: {
        name: "Binky",
        description:
          "Bondit et tourne en l’air la tête et le corps dans des directions opposées avant de retomber. C’est un mouvement de jeu d’un lapin content.",
      },
      "stand-up": {
        name: "Se dresser",
        description:
          "Se dresse sur les pattes arrière, les oreilles droites et les pattes avant décollées du sol, pour explorer les alentours.",
      },
    },
    morphs: {
      chestnut: "Garenne (agouti)",
      orange: "Orange",
      black: "Noir",
      blue: "Bleu",
      himalayan: "Russe (himalayen)",
      "ruby-eyed-white": "Blanc aux yeux rubis",
    },
  },
  de: {
    name: "Hauskaninchen",
    behaviors: {
      binky: {
        name: "Binky",
        description:
          "Springt in die Luft und dreht Kopf und Körper in entgegengesetzte Richtungen, bevor es landet. Eine Spielbewegung eines fröhlichen Kaninchens.",
      },
      "stand-up": {
        name: "Männchen machen",
        description:
          "Stellt sich mit aufgerichteten Ohren auf die Hinterbeine und hebt die Vorderpfoten vom Boden, um die Umgebung zu erkunden.",
      },
    },
    morphs: {
      chestnut: "Wildfarben (Agouti)",
      orange: "Orange",
      black: "Schwarz",
      blue: "Blau",
      himalayan: "Russenfarbig (Himalaya)",
      "ruby-eyed-white": "Weiß mit roten Augen",
    },
  },
  "pt-BR": {
    name: "Coelho-doméstico",
    behaviors: {
      binky: {
        name: "Binky",
        description:
          "Salta e, no ar, torce a cabeça e o corpo em direções opostas antes de cair no chão. É um movimento de brincadeira de um coelho feliz.",
      },
      "stand-up": {
        name: "Ficar de pé",
        description:
          "Fica de pé sobre as patas traseiras, com as orelhas erguidas e as patas dianteiras fora do chão, para explorar o ambiente.",
      },
    },
    morphs: {
      chestnut: "Castanho (aguti)",
      orange: "Laranja",
      black: "Preto",
      blue: "Azul",
      himalayan: "Himalaio",
      "ruby-eyed-white": "Branco de olhos rubi",
    },
  },
};
