import type { LEOPARD_GECKO_INFO } from "../../reptiles/leopard-gecko.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const leopardGecko: SpeciesTranslations<typeof LEOPARD_GECKO_INFO> = {
  "zh-CN": {
    name: "豹纹守宫",
    behaviors: {
      "tail-wave": {
        name: "摆尾",
        description:
          "像潜近猎物时那样，缓慢摆动抬起的尾巴，随后快速抖动尾尖。与大多数守宫不同，它有可活动的眼睑，因此会眨眼。",
      },
      "tongue-flick": {
        name: "吐舌探味",
        description: "吞吐舌头探查周围的气味，并把气味送到犁鼻器，同时尾巴轻轻摇摆。",
      },
    },
    morphs: {
      normal: "原色（高黄）",
      albino: "白化",
      "mack-snow": "马克雪花",
      blizzard: "暴风雪",
      tangerine: "橘化",
      "black-night": "黑夜",
    },
  },
  ko: {
    name: "레오파드 게코",
    behaviors: {
      "tail-wave": {
        name: "꼬리 흔들기",
        description:
          "먹이를 노릴 때처럼 치켜든 꼬리를 천천히 물결치듯 흔들다가 끝을 잘게 떤다. 대부분의 도마뱀붙이와 달리 움직이는 눈꺼풀이 있어 눈을 깜박인다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "혀를 날름거려 주변의 냄새를 모아 서골비 기관(입 안의 후각 기관)으로 보낸다. 그동안 꼬리는 느긋하게 흔들린다.",
      },
    },
    morphs: {
      normal: "노멀(하이옐로)",
      albino: "알비노",
      "mack-snow": "맥스노우",
      blizzard: "블리자드",
      tangerine: "텐저린",
      "black-night": "블랙나이트",
    },
  },
  es: {
    name: "Gecko leopardo",
    behaviors: {
      "tail-wave": {
        name: "Ondear la cola",
        description:
          "Ondea despacio la cola levantada, como cuando acecha a una presa, y luego agita la punta con rapidez. A diferencia de la mayoría de los geckos, tiene párpados móviles, así que parpadea.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Saca y mete la lengua para captar los olores de su alrededor y llevarlos al órgano vomeronasal, mientras la cola se balancea con suavidad.",
      },
    },
    morphs: {
      normal: "Normal (High Yellow)",
      albino: "Albino",
      "mack-snow": "Mack Snow",
      blizzard: "Blizzard",
      tangerine: "Tangerine",
      "black-night": "Black Night",
    },
  },
  fr: {
    name: "Gecko léopard",
    behaviors: {
      "tail-wave": {
        name: "Agiter la queue",
        description:
          "Agite lentement sa queue dressée, comme lorsqu’il traque une proie, puis en fait vibrer le bout. Contrairement à la plupart des geckos, il a des paupières mobiles et cligne donc des yeux.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "Darde la langue pour capter les odeurs alentour et les porter jusqu’à l’organe voméronasal, tandis que sa queue se balance doucement.",
      },
    },
    morphs: {
      normal: "Normal (High Yellow)",
      albino: "Albinos",
      "mack-snow": "Mack Snow",
      blizzard: "Blizzard",
      tangerine: "Tangerine",
      "black-night": "Black Night",
    },
  },
  de: {
    name: "Leopardgecko",
    behaviors: {
      "tail-wave": {
        name: "Mit dem Schwanz wedeln",
        description:
          "Bewegt den erhobenen Schwanz langsam in Wellen, wie beim Anschleichen an Beute, und lässt dann die Spitze zittern. Anders als die meisten Geckos hat er bewegliche Augenlider und blinzelt daher.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Nimmt züngelnd Gerüche aus der Umgebung auf und führt sie dem Vomeronasalorgan zu, während der Schwanz sanft hin und her schwingt.",
      },
    },
    morphs: {
      normal: "Normal (High Yellow)",
      albino: "Albino",
      "mack-snow": "Mack Snow",
      blizzard: "Blizzard",
      tangerine: "Tangerine",
      "black-night": "Black Night",
    },
  },
  "pt-BR": {
    name: "Gecko-leopardo",
    behaviors: {
      "tail-wave": {
        name: "Ondular a cauda",
        description:
          "Ondula devagar a cauda erguida, como faz ao espreitar uma presa, e depois faz a ponta tremer. Ao contrário da maioria dos geckos, tem pálpebras móveis e, por isso, pisca.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Projeta e recolhe a língua para sondar os cheiros ao redor e levá-los ao órgão vomeronasal, enquanto a cauda balança suavemente.",
      },
    },
    morphs: {
      normal: "Normal (High Yellow)",
      albino: "Albino",
      "mack-snow": "Mack Snow",
      blizzard: "Blizzard",
      tangerine: "Tangerine",
      "black-night": "Black Night",
    },
  },
};
