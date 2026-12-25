import type { JAPANESE_RAT_SNAKE_INFO } from "../../reptiles/japanese-rat-snake.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japaneseRatSnake: SpeciesTranslations<typeof JAPANESE_RAT_SNAKE_INFO> = {
  "zh-CN": {
    name: "日本锦蛇",
    behaviors: {
      climb: {
        name: "爬树",
        description:
          "不缠绕树干，而是用腹鳞两侧的棱钩住树皮，沿垂直的树干笔直向上爬。它擅长攀爬，会袭击树上的鸟巢。",
      },
      slither: {
        name: "蜿蜒爬行",
        description:
          "在地面上靠身体左右摆动的侧向波动前进，身体的每一处都沿着头部经过的路线移动。同时吞吐分叉的舌头探查气味。",
      },
    },
    morphs: { normal: "原色（成体）", albino: "白化（岩国白蛇）", juvenile: "幼体" },
  },
  ko: {
    name: "청대장",
    behaviors: {
      climb: {
        name: "나무줄기 오르기",
        description:
          "줄기에 몸을 감지 않고, 배비늘 양 끝의 모서리(용골)를 나무껍질에 걸어 수직으로 선 줄기를 곧장 올라간다. 나무 위의 새 둥지를 습격하기도 하는 나무 타기의 명수다.",
      },
      slither: {
        name: "구불구불 기어가기",
        description:
          "땅에서는 몸을 좌우로 구부리며 나아가는 사행 운동으로 움직인다. 몸의 모든 부분이 머리가 지나간 길을 그대로 따라간다. 두 갈래로 갈라진 혀를 날름거려 냄새를 맡는다.",
      },
    },
    morphs: { normal: "노멀(성체)", albino: "알비노(이와쿠니의 흰 뱀)", juvenile: "유체" },
  },
  es: {
    name: "Serpiente ratonera japonesa",
    behaviors: {
      climb: {
        name: "Trepar por un tronco",
        description:
          "Sube en línea recta por un tronco vertical sin enroscarse en él, enganchando en la corteza los bordes aquillados de las escamas del vientre. Es una hábil trepadora que saquea nidos de aves en los árboles.",
      },
      slither: {
        name: "Reptar",
        description:
          "En el suelo avanza por ondulación lateral: cada punto del cuerpo sigue el camino que trazó la cabeza. Saca y mete la lengua bífida para captar olores.",
      },
    },
    morphs: {
      normal: "Normal (adulto)",
      albino: "Albino (serpiente blanca de Iwakuni)",
      juvenile: "Juvenil",
    },
  },
  fr: {
    name: "Serpent ratier du Japon",
    behaviors: {
      climb: {
        name: "Grimper à un tronc",
        description:
          "Monte tout droit le long d’un tronc vertical sans s’enrouler autour, en accrochant à l’écorce les bords carénés de ses écailles ventrales. C’est un grimpeur habile, qui pille les nids d’oiseaux dans les arbres.",
      },
      slither: {
        name: "Onduler",
        description:
          "Au sol, il se déplace par ondulation latérale : chaque point du corps suit le chemin tracé par la tête. Il darde sa langue fourchue pour capter les odeurs.",
      },
    },
    morphs: {
      normal: "Normal (adulte)",
      albino: "Albinos (serpent blanc d’Iwakuni)",
      juvenile: "Juvénile",
    },
  },
  de: {
    name: "Insel-Kletternatter",
    behaviors: {
      climb: {
        name: "Am Baumstamm hochklettern",
        description:
          "Klettert an einem senkrechten Stamm gerade nach oben, ohne sich um ihn zu winden; dabei hakt sie die gekielten Kanten der Bauchschuppen in die Rinde. Die geschickte Kletterin plündert auch Vogelnester in Bäumen.",
      },
      slither: {
        name: "Schlängeln",
        description:
          "Bewegt sich am Boden durch seitliches Schlängeln: Jeder Punkt des Körpers folgt der Bahn, die der Kopf genommen hat. Mit der gespaltenen Zunge prüft sie züngelnd Gerüche.",
      },
    },
    morphs: {
      normal: "Normal (ausgewachsen)",
      albino: "Albino (Weiße Schlange von Iwakuni)",
      juvenile: "Jungtier",
    },
  },
  "pt-BR": {
    name: "Cobra-rateira-japonesa",
    behaviors: {
      climb: {
        name: "Subir pelo tronco",
        description:
          "Sobe em linha reta por um tronco vertical, sem se enrolar nele, prendendo na casca as bordas em quilha das escamas ventrais. É uma escaladora habilidosa, que ataca ninhos de aves nas árvores.",
      },
      slither: {
        name: "Serpentear",
        description:
          "No chão, desloca-se por ondulação lateral: cada ponto do corpo segue o caminho que a cabeça percorreu. Projeta e recolhe a língua bifurcada para sondar os cheiros.",
      },
    },
    morphs: {
      normal: "Normal (adulto)",
      albino: "Albino (cobra-branca de Iwakuni)",
      juvenile: "Juvenil",
    },
  },
};
