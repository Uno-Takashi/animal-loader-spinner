import type { SACRED_SCARAB_INFO } from "../../insects/sacred-scarab.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const sacredScarab: SpeciesTranslations<typeof SACRED_SCARAB_INFO> = {
  "zh-CN": {
    name: "神圣粪金龟（圣甲虫）",
    behaviors: {
      roll: {
        name: "滚粪球",
        description: "低着头，用前足蹬地，用中足和后足推动粪球，倒退着向后滚。",
      },
      turn: {
        name: "在粪球上转身",
        description:
          "有些滚粪球的蜣螂会爬到粪球顶上转动身体。人们认为，南部非洲的一种近亲就是这样辨认方向的。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "진왕소똥구리",
    behaviors: {
      roll: {
        name: "경단 굴리기",
        description:
          "머리를 아래로 숙이고 앞다리로 땅을 밀면서 가운뎃다리와 뒷다리로 똥 경단을 뒤쪽으로 굴려 간다.",
      },
      turn: {
        name: "경단 위에서 돌기",
        description:
          "똥 경단을 굴리는 소똥구리 가운데에는 경단 위에 올라가 몸의 방향을 바꾸는 종류가 있다. 아프리카 남부에 사는 한 근연종은 이렇게 해서 나아갈 방향을 확인하는 것으로 여겨진다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Escarabajo sagrado",
    behaviors: {
      roll: {
        name: "Rodar la bola",
        description:
          "Cabeza abajo, empuja contra el suelo con las patas delanteras y hace rodar hacia atrás su bola de estiércol con las patas medias y traseras.",
      },
      turn: {
        name: "Girar sobre la bola",
        description:
          "Algunos escarabajos peloteros se suben a su bola de estiércol y giran sobre ella. Se cree que una especie emparentada del sur de África se orienta de esta manera.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Scarabée sacré",
    behaviors: {
      roll: {
        name: "Rouler la boule",
        description:
          "La tête en bas, il pousse sur le sol avec ses pattes avant et roule sa boule de bouse à reculons avec ses pattes médianes et arrière.",
      },
      turn: {
        name: "Tourner sur la boule",
        description:
          "Certains bousiers rouleurs grimpent sur leur boule de bouse et tournent sur eux-mêmes à son sommet. On pense qu’une espèce apparentée d’Afrique australe s’oriente ainsi.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Heiliger Pillendreher",
    behaviors: {
      roll: {
        name: "Kugel rollen",
        description:
          "Mit dem Kopf nach unten stemmt er die Vorderbeine gegen den Boden und rollt seine Dungkugel mit den Mittel- und Hinterbeinen rückwärts.",
      },
      turn: {
        name: "Auf der Kugel drehen",
        description:
          "Manche Pillendreher klettern auf ihre Dungkugel und drehen sich darauf um. Eine verwandte Art aus dem südlichen Afrika orientiert sich vermutlich auf diese Weise.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Escaravelho-sagrado",
    behaviors: {
      roll: {
        name: "Rolar a bola",
        description:
          "De cabeça para baixo, empurra o chão com as patas dianteiras e rola para trás a sua bola de esterco com as patas médias e traseiras.",
      },
      turn: {
        name: "Girar sobre a bola",
        description:
          "Alguns besouros que rolam bolas de esterco sobem nelas e giram lá em cima. Acredita-se que uma espécie aparentada do sul da África se oriente assim.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
