import type { PLATYPUS_INFO } from "../../mammals/platypus.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const platypus: SpeciesTranslations<typeof PLATYPUS_INFO> = {
  "zh-CN": {
    name: "鸭嘴兽",
    behaviors: {
      swim: {
        name: "游泳",
        description: "用带蹼的大前脚左右交替划水前进。闭上眼睛，耳孔也紧闭，左右摆动喙寻找猎物。",
      },
      chew: {
        name: "在水面进食",
        description:
          "浮在水面，左右移动下颌，咀嚼储存在颊囊里的猎物。前脚慢慢划动，水面荡开一圈圈波纹。",
      },
    },
    morphs: { normal: "原色", leucistic: "白变" },
  },
  ko: {
    name: "오리너구리",
    behaviors: {
      swim: {
        name: "헤엄치기",
        description:
          "물갈퀴가 달린 큰 앞발로 좌우 번갈아 물을 저어 나아간다. 눈을 감고 귀를 닫은 채 부리를 좌우로 흔들며 먹이를 찾는다.",
      },
      chew: {
        name: "수면에서 먹기",
        description:
          "수면에 떠서 볼주머니에 모아 둔 먹이를 아래턱을 좌우로 움직여 씹는다. 앞발을 천천히 저으면 물결이 둥글게 퍼진다.",
      },
    },
    morphs: { normal: "노멀", leucistic: "루시스틱" },
  },
  es: {
    name: "Ornitorrinco",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Rema con sus grandes patas delanteras palmeadas, primero una y luego la otra. Con los ojos y los oídos cerrados, mueve el pico de un lado a otro para encontrar presas.",
      },
      chew: {
        name: "Comer en la superficie",
        description:
          "Flota en la superficie y mastica las presas que guarda en las mejillas, moviendo la mandíbula de un lado a otro. Mueve despacio las patas delanteras y en el agua se extienden ondas circulares.",
      },
    },
    morphs: { normal: "Normal", leucistic: "Leucístico" },
  },
  fr: {
    name: "Ornithorynque",
    behaviors: {
      swim: {
        name: "Nager",
        description:
          "Rame avec ses grandes pattes avant palmées, l’une après l’autre. Yeux et oreilles fermés, il balaie l’eau du bec de gauche à droite pour trouver ses proies.",
      },
      chew: {
        name: "Manger à la surface",
        description:
          "Flotte à la surface et mâche les proies gardées dans ses joues, la mâchoire inférieure allant de gauche à droite. Ses pattes avant bougent lentement et des ronds se forment sur l’eau.",
      },
    },
    morphs: { normal: "Normal", leucistic: "Leucistique" },
  },
  de: {
    name: "Schnabeltier",
    behaviors: {
      swim: {
        name: "Schwimmen",
        description:
          "Rudert abwechselnd mit den großen Vorderfüßen, die Schwimmhäute tragen. Augen und Ohren sind geschlossen, der Schnabel schwenkt auf der Suche nach Beute hin und her.",
      },
      chew: {
        name: "Fressen an der Oberfläche",
        description:
          "Treibt an der Oberfläche und kaut die Beute aus den Backentaschen, der Unterkiefer geht dabei hin und her. Die Vorderfüße bewegen sich langsam, und Ringe breiten sich auf dem Wasser aus.",
      },
    },
    morphs: { normal: "Normal", leucistic: "Leuzistisch" },
  },
  "pt-BR": {
    name: "Ornitorrinco",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Rema com as grandes patas dianteiras, que têm membranas, uma de cada vez. De olhos e ouvidos fechados, balança o bico de um lado para o outro à procura de presas.",
      },
      chew: {
        name: "Comer na superfície",
        description:
          "Flutua na superfície e mastiga as presas guardadas nas bochechas, movendo a mandíbula de um lado para o outro. As patas dianteiras se movem devagar e círculos se espalham na água.",
      },
    },
    morphs: { normal: "Normal", leucistic: "Leucístico" },
  },
};
