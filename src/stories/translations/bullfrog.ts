import type { BULLFROG_INFO } from "../../amphibians/bullfrog.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const bullfrog: SpeciesTranslations<typeof BULLFROG_INFO> = {
  "zh-CN": {
    name: "美洲牛蛙",
    behaviors: {
      call: {
        name: "鸣叫",
        description:
          "雄蛙浮在水面上，发出像公牛一样低沉的叫声。它始终闭着嘴，每叫一声，黄色的喉部就鼓起来，在水面上激起细小的波纹。",
      },
      leap: {
        name: "跳跃",
        description:
          "它抬起身体前部，用长长的后腿蹬地起跳。在空中，后腿笔直地伸向身后，落地时前腿先着地。",
      },
    },
    morphs: { normal: "原色", brown: "棕色", blue: "蓝色（缺黄）", albino: "白化" },
  },
  ko: {
    name: "황소개구리",
    behaviors: {
      call: {
        name: "울기",
        description:
          "수컷이 물 위에 떠서 황소처럼 낮은 소리로 운다. 입은 다문 채이고, 소리를 낼 때마다 노란 목이 부풀어 오르며 물 위로 잔물결이 퍼진다.",
      },
      leap: {
        name: "점프",
        description:
          "몸 앞쪽을 들어 올리고 긴 뒷다리로 땅을 박차며 뛴다. 공중에서는 뒷다리를 뒤로 곧게 뻗고, 앞다리부터 착지한다.",
      },
    },
    morphs: { normal: "노멀", brown: "갈색", blue: "블루(아잔틱)", albino: "알비노" },
  },
  es: {
    name: "Rana toro americana",
    behaviors: {
      call: {
        name: "Cantar",
        description:
          "El macho flota en el agua y canta con una voz grave, como la de un toro. Mantiene la boca cerrada: la garganta amarilla se hincha con cada nota y levanta pequeñas ondas en el agua.",
      },
      leap: {
        name: "Salto",
        description:
          "Levanta la parte delantera del cuerpo y se impulsa con sus largas patas traseras. En el aire las lleva estiradas hacia atrás, y aterriza sobre las delanteras.",
      },
    },
    morphs: { normal: "Normal", brown: "Marrón", blue: "Azul (Axanthic)", albino: "Albino" },
  },
  fr: {
    name: "Grenouille-taureau",
    behaviors: {
      call: {
        name: "Chanter",
        description:
          "Le mâle flotte sur l’eau et chante d’une voix grave, comme celle d’un taureau. Sa bouche reste fermée : la gorge jaune se gonfle à chaque note et fait courir de petites ondes sur l’eau.",
      },
      leap: {
        name: "Saut",
        description:
          "Elle redresse l’avant du corps et se propulse avec ses longues pattes arrière. En l’air, elle les tend derrière elle, puis elle atterrit sur les pattes avant.",
      },
    },
    morphs: { normal: "Normal", brown: "Brun", blue: "Bleu (axanthique)", albino: "Albinos" },
  },
  de: {
    name: "Nordamerikanischer Ochsenfrosch",
    behaviors: {
      call: {
        name: "Rufen",
        description:
          "Das Männchen treibt auf dem Wasser und ruft mit tiefer Stimme wie ein Stier. Das Maul bleibt geschlossen: Bei jedem Ton schwillt die gelbe Kehle an, und kleine Wellen laufen über das Wasser.",
      },
      leap: {
        name: "Sprung",
        description:
          "Er richtet den Vorderkörper auf und stößt sich mit den langen Hinterbeinen ab. In der Luft sind sie nach hinten gestreckt, und er landet auf den Vorderbeinen.",
      },
    },
    morphs: { normal: "Normal", brown: "Braun", blue: "Blau (axanthisch)", albino: "Albino" },
  },
  "pt-BR": {
    name: "Rã-touro-americana",
    behaviors: {
      call: {
        name: "Vocalizar",
        description:
          "O macho flutua na água e vocaliza com uma voz grave, como a de um touro. A boca fica fechada: a garganta amarela incha a cada nota e espalha pequenas ondas pela água.",
      },
      leap: {
        name: "Salto",
        description:
          "Ela ergue a parte da frente do corpo e toma impulso com as longas patas traseiras. No ar, elas ficam esticadas para trás, e o pouso é sobre as patas dianteiras.",
      },
    },
    morphs: { normal: "Normal", brown: "Marrom", blue: "Azul (axântico)", albino: "Albino" },
  },
};
