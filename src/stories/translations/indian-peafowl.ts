import type { INDIAN_PEAFOWL_INFO } from "../../birds/indian-peafowl.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const indianPeafowl: SpeciesTranslations<typeof INDIAN_PEAFOWL_INFO> = {
  "zh-CN": {
    name: "蓝孔雀",
    behaviors: {
      display: {
        name: "开屏",
        description: "雄鸟竖起布满眼斑的长尾屏，展开成扇形并使其颤动，这是向雌鸟求偶的炫耀行为。",
      },
      turn: {
        name: "开屏转身",
        description:
          "展开尾屏，在原地慢慢转身。从背后可以看到白色的羽轴和红褐色的翅膀，翅膀还会抖动。",
      },
    },
    morphs: { normal: "原色（野生型）", white: "白色", pied: "花斑", "black-shouldered": "黑肩" },
  },
  ko: {
    name: "인도공작",
    behaviors: {
      display: {
        name: "꽁지깃 펼치기",
        description:
          "수컷이 눈알 무늬가 있는 긴 꽁지깃을 세워 부채처럼 펼치고 파르르 떤다. 암컷에게 구애하는 과시 행동이다.",
      },
      turn: {
        name: "펼친 채 돌기",
        description:
          "꽁지깃을 펼친 채 제자리에서 천천히 돈다. 뒤에서는 흰 깃대와 적갈색 날개가 보이며, 날개를 떤다.",
      },
    },
    morphs: {
      normal: "노멀(야생형)",
      white: "백색",
      pied: "파이드",
      "black-shouldered": "블랙숄더",
    },
  },
  es: {
    name: "Pavo real común",
    behaviors: {
      display: {
        name: "Desplegar la cola",
        description:
          "El macho levanta su larga cola de plumas con ocelos, la abre en abanico y la hace vibrar: es su exhibición de cortejo ante las hembras.",
      },
      turn: {
        name: "Girar con la cola abierta",
        description:
          "Gira despacio en el sitio con la cola desplegada. Por detrás se ven los raquis blancos de las plumas y las alas de color castaño rojizo, que sacude.",
      },
    },
    morphs: {
      normal: "Normal (tipo silvestre)",
      white: "Blanco",
      pied: "Pío",
      "black-shouldered": "Hombros negros",
    },
  },
  fr: {
    name: "Paon bleu",
    behaviors: {
      display: {
        name: "Faire la roue",
        description:
          "Le mâle dresse sa longue traîne de plumes ocellées, l’ouvre en éventail et la fait frémir : c’est sa parade nuptiale devant les femelles.",
      },
      turn: {
        name: "Tourner en faisant la roue",
        description:
          "Il tourne lentement sur place, la traîne déployée. De dos, on voit les rachis blancs des plumes et les ailes brun-roux, qu’il secoue.",
      },
    },
    morphs: {
      normal: "Normal (type sauvage)",
      white: "Blanc",
      pied: "Panaché",
      "black-shouldered": "À épaules noires",
    },
  },
  de: {
    name: "Blauer Pfau",
    behaviors: {
      display: {
        name: "Radschlagen",
        description:
          "Der Hahn richtet seine lange Schleppe aus Federn mit Augenflecken auf, fächert sie zum Rad und lässt sie zittern: So balzt er vor den Hennen.",
      },
      turn: {
        name: "Drehung mit Rad",
        description:
          "Er dreht sich mit aufgefächerter Schleppe langsam auf der Stelle. Von hinten sieht man die weißen Federschäfte und die rotbraunen Flügel, die er schüttelt.",
      },
    },
    morphs: {
      normal: "Normal (Wildform)",
      white: "Weiß",
      pied: "Gescheckt",
      "black-shouldered": "Schwarzschultrig",
    },
  },
  "pt-BR": {
    name: "Pavão-azul",
    behaviors: {
      display: {
        name: "Abrir a cauda",
        description:
          "O macho ergue a longa cauda de penas com ocelos, abre-a em leque e a faz vibrar: é a exibição de corte para as fêmeas.",
      },
      turn: {
        name: "Girar com a cauda aberta",
        description:
          "Gira devagar no lugar com a cauda aberta. De costas, veem-se as raques brancas das penas e as asas castanho-avermelhadas, que ele sacode.",
      },
    },
    morphs: {
      normal: "Normal (tipo selvagem)",
      white: "Branco",
      pied: "Arlequim",
      "black-shouldered": "Ombros negros",
    },
  },
};
