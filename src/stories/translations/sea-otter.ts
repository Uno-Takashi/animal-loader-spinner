import type { SEA_OTTER_INFO } from "../../mammals/sea-otter.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const seaOtter: SpeciesTranslations<typeof SEA_OTTER_INFO> = {
  "zh-CN": {
    name: "海獭",
    behaviors: {
      "crack-shell": {
        name: "敲贝壳",
        description:
          "仰面浮在水上，两只前爪抱着贝壳，一次次砸向放在胸口的石头。并不是每只海獭都会用石头。",
      },
      roll: {
        name: "翻身一圈",
        description: "进食的间隙，以身体为轴在水面转一整圈，洗掉胸口的食物残渣。",
      },
      "back-paddle": {
        name: "仰泳",
        description: "仰着身子，左右交替划动鳍状的后脚前进。游泳时不用前爪。",
      },
    },
    morphs: { normal: "原色", "white-headed": "白头个体", dark: "深色个体" },
  },
  ko: {
    name: "해달",
    behaviors: {
      "crack-shell": {
        name: "조개 깨기",
        description:
          "물 위에 누운 채 두 앞발로 쥔 조개를 가슴에 올려놓은 돌에 여러 번 내리친다. 모든 해달이 돌을 쓰는 것은 아니다.",
      },
      roll: {
        name: "한 바퀴 구르기",
        description:
          "먹는 사이사이에 몸을 축으로 물 위에서 한 바퀴 빙 돌아 가슴에 묻은 음식 찌꺼기를 씻어 낸다.",
      },
      "back-paddle": {
        name: "누워서 헤엄치기",
        description:
          "누운 채로 지느러미 같은 뒷발을 좌우 번갈아 저어 나아간다. 앞발은 헤엄치는 데 쓰지 않는다.",
      },
    },
    morphs: { normal: "노멀", "white-headed": "머리가 흰 개체", dark: "어두운색 개체" },
  },
  es: {
    name: "Nutria marina",
    behaviors: {
      "crack-shell": {
        name: "Abrir una concha",
        description:
          "Flotando boca arriba, golpea una y otra vez la concha que sujeta con las dos patas delanteras contra una piedra apoyada en el pecho. No todas las nutrias marinas usan piedras.",
      },
      roll: {
        name: "Darse la vuelta",
        description:
          "Entre bocado y bocado da una vuelta completa sobre el eje de su cuerpo, y así se lava los restos de comida del pecho.",
      },
      "back-paddle": {
        name: "Nadar de espaldas",
        description:
          "Avanza boca arriba moviendo de forma alterna las aletas de las patas traseras. No usa las delanteras para nadar.",
      },
    },
    morphs: { normal: "Normal", "white-headed": "De cabeza blanca", dark: "Oscura" },
  },
  fr: {
    name: "Loutre de mer",
    behaviors: {
      "crack-shell": {
        name: "Casser un coquillage",
        description:
          "Flottant sur le dos, elle frappe à plusieurs reprises le coquillage tenu entre ses deux pattes avant contre une pierre posée sur sa poitrine. Toutes les loutres de mer n’utilisent pas de pierre.",
      },
      roll: {
        name: "Rouler sur elle-même",
        description:
          "Entre deux bouchées, elle fait un tour complet sur l’axe de son corps, ce qui rince les restes de nourriture de sa poitrine.",
      },
      "back-paddle": {
        name: "Nager sur le dos",
        description:
          "Elle avance sur le dos en battant tour à tour de ses pattes arrière palmées. Les pattes avant ne servent pas à nager.",
      },
    },
    morphs: { normal: "Normal", "white-headed": "À tête blanche", dark: "Sombre" },
  },
  de: {
    name: "Seeotter",
    behaviors: {
      "crack-shell": {
        name: "Muschel knacken",
        description:
          "Auf dem Rücken treibend schlägt er eine Muschel, die er mit beiden Vorderpfoten hält, immer wieder auf einen Stein auf seiner Brust. Nicht jeder Seeotter benutzt Steine.",
      },
      roll: {
        name: "Rolle",
        description:
          "Zwischen den Bissen dreht er sich einmal ganz um seine Längsachse und spült so die Essensreste von der Brust.",
      },
      "back-paddle": {
        name: "Rückenschwimmen",
        description:
          "Schwimmt auf dem Rücken mit abwechselnden Schlägen der Hinterflossen. Die Vorderpfoten benutzt er dabei nicht.",
      },
    },
    morphs: { normal: "Normal", "white-headed": "Weißköpfig", dark: "Dunkel" },
  },
  "pt-BR": {
    name: "Lontra-marinha",
    behaviors: {
      "crack-shell": {
        name: "Quebrar uma concha",
        description:
          "Boiando de costas, bate várias vezes a concha, segura entre as duas patas dianteiras, em uma pedra apoiada no peito. Nem toda lontra-marinha usa pedras.",
      },
      roll: {
        name: "Girar na água",
        description:
          "Entre uma mordida e outra, dá uma volta completa em torno do eixo do corpo, o que lava os restos de comida do peito.",
      },
      "back-paddle": {
        name: "Nadar de costas",
        description:
          "Avança de barriga para cima, batendo alternadamente as nadadeiras das patas traseiras. Não usa as patas dianteiras para nadar.",
      },
    },
    morphs: { normal: "Normal", "white-headed": "De cabeça branca", dark: "Escura" },
  },
};
