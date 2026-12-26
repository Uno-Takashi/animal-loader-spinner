import type { WHALE_SHARK_INFO } from "../../fishes/whale-shark.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const whaleShark: SpeciesTranslations<typeof WHALE_SHARK_INFO> = {
  "zh-CN": {
    name: "鲸鲨",
    behaviors: {
      "vertical-feeding": {
        name: "直立进食",
        description: "头朝上直立悬停在原处，张开大嘴把水和浮游生物一起吸入，再让水从鳃裂流出。",
      },
      swim: {
        name: "游泳",
        description: "身体缓缓摆动，尾鳍左右摇摆，悠然前进。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "고래상어",
    behaviors: {
      "vertical-feeding": {
        name: "수직으로 서서 먹기",
        description:
          "머리를 위로 하고 제자리에 선 채 커다란 입을 벌려 물과 플랑크톤을 함께 빨아들이고, 물은 아가미구멍으로 내보낸다.",
      },
      swim: {
        name: "헤엄치기",
        description: "몸을 천천히 물결치듯 움직이고 꼬리지느러미를 좌우로 저으며 나아간다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Tiburón ballena",
    behaviors: {
      "vertical-feeding": {
        name: "Alimentación vertical",
        description:
          "Suspendido en vertical sin moverse del sitio, abre su enorme boca para succionar agua con plancton y deja salir el agua por las hendiduras branquiales.",
      },
      swim: {
        name: "Nadar",
        description: "Avanza ondulando despacio el cuerpo y batiendo la cola de lado a lado.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Requin-baleine",
    behaviors: {
      "vertical-feeding": {
        name: "Alimentation verticale",
        description:
          "Suspendu à la verticale sans changer de place, il ouvre son immense bouche pour aspirer l’eau et le plancton, puis rejette l’eau par les fentes branchiales.",
      },
      swim: {
        name: "Nager",
        description:
          "Avance en ondulant lentement le corps et en battant de la queue d’un côté à l’autre.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Walhai",
    behaviors: {
      "vertical-feeding": {
        name: "Senkrechtes Fressen",
        description:
          "Steht aufrecht auf der Stelle, öffnet das riesige Maul, saugt Wasser mit Plankton ein und lässt das Wasser durch die Kiemenspalten wieder ab.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Zieht mit langsamen Wellenbewegungen des Körpers dahin und schlägt dabei mit der Schwanzflosse hin und her.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Tubarão-baleia",
    behaviors: {
      "vertical-feeding": {
        name: "Alimentação vertical",
        description:
          "Suspenso na vertical, sem sair do lugar, abre a boca enorme para sugar água com plâncton e solta a água pelas fendas branquiais.",
      },
      swim: {
        name: "Nadar",
        description:
          "Avança com ondulações lentas do corpo, batendo a cauda de um lado para o outro.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
