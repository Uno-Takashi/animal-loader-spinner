import type { CORN_SNAKE_INFO } from "../../reptiles/corn-snake.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const cornSnake: SpeciesTranslations<typeof CORN_SNAKE_INFO> = {
  "zh-CN": {
    name: "玉米蛇",
    behaviors: {
      slither: {
        name: "蜿蜒爬行",
        description:
          "靠身体左右摆动的侧向波动前进，身体的每一处都沿着头部经过的路线移动。同时吞吐分叉的舌头探查气味。",
      },
      "tail-rattle": {
        name: "抖尾威吓",
        description:
          "被逼到绝路时，身体摆成 S 形，快速抖动尾尖并向前扑击。它没有响环，尾巴碰到落叶时才会发出声响。",
      },
    },
    morphs: {
      normal: "原色",
      amelanistic: "缺黑（白化）",
      anerythristic: "缺红",
      caramel: "焦糖",
      lavender: "薰衣草",
    },
  },
  ko: {
    name: "콘스네이크",
    behaviors: {
      slither: {
        name: "구불구불 기어가기",
        description:
          "몸을 좌우로 구부리며 나아가는 사행 운동으로 움직인다. 몸의 모든 부분이 머리가 지나간 길을 그대로 따라간다. 두 갈래로 갈라진 혀를 날름거려 냄새를 맡는다.",
      },
      "tail-rattle": {
        name: "꼬리 떨기",
        description:
          "궁지에 몰리면 몸을 S자로 구부린 채 꼬리 끝을 빠르게 떨며 상대를 향해 머리를 내뻗는다. 방울뱀 같은 방울은 없으며, 꼬리가 낙엽에 부딪혀 소리가 날 뿐이다.",
      },
    },
    morphs: {
      normal: "노멀",
      amelanistic: "아멜라니스틱",
      anerythristic: "아네리스리스틱",
      caramel: "캐러멜",
      lavender: "라벤더",
    },
  },
  es: {
    name: "Serpiente del maíz",
    behaviors: {
      slither: {
        name: "Reptar",
        description:
          "Avanza por ondulación lateral: cada punto del cuerpo sigue el camino que trazó la cabeza. Saca y mete la lengua bífida para captar olores.",
      },
      "tail-rattle": {
        name: "Hacer vibrar la cola",
        description:
          "Cuando se ve acorralada, adopta una postura en S, hace vibrar con rapidez la punta de la cola y lanza ataques. No tiene cascabel: la cola solo suena al golpear la hojarasca.",
      },
    },
    morphs: {
      normal: "Normal",
      amelanistic: "Amelanistic",
      anerythristic: "Anerythristic",
      caramel: "Caramel",
      lavender: "Lavender",
    },
  },
  fr: {
    name: "Serpent des blés",
    behaviors: {
      slither: {
        name: "Onduler",
        description:
          "Avance par ondulation latérale : chaque point du corps suit le chemin tracé par la tête. Il darde sa langue fourchue pour capter les odeurs.",
      },
      "tail-rattle": {
        name: "Faire vibrer la queue",
        description:
          "Acculé, il prend une posture en S, fait vibrer rapidement le bout de sa queue et projette la tête en avant. Il n’a pas de sonnette : sa queue ne fait du bruit qu’au contact des feuilles mortes.",
      },
    },
    morphs: {
      normal: "Normal",
      amelanistic: "Amélanistique",
      anerythristic: "Anérythristique",
      caramel: "Caramel",
      lavender: "Lavande",
    },
  },
  de: {
    name: "Kornnatter",
    behaviors: {
      slither: {
        name: "Schlängeln",
        description:
          "Bewegt sich durch seitliches Schlängeln: Jeder Punkt des Körpers folgt der Bahn, die der Kopf genommen hat. Mit der gespaltenen Zunge prüft sie züngelnd Gerüche.",
      },
      "tail-rattle": {
        name: "Mit dem Schwanz rasseln",
        description:
          "Nimmt in die Enge getrieben eine S-förmige Haltung ein, lässt die Schwanzspitze schnell vibrieren und stößt zu. Eine Rassel hat sie nicht: Das Geräusch entsteht nur, wenn der Schwanz gegen Laub schlägt.",
      },
    },
    morphs: {
      normal: "Normal",
      amelanistic: "Amelanistisch",
      anerythristic: "Anerythristisch",
      caramel: "Caramel",
      lavender: "Lavender",
    },
  },
  "pt-BR": {
    name: "Cobra-do-milho",
    behaviors: {
      slither: {
        name: "Serpentear",
        description:
          "Desloca-se por ondulação lateral: cada ponto do corpo segue o caminho que a cabeça percorreu. Projeta e recolhe a língua bifurcada para sondar os cheiros.",
      },
      "tail-rattle": {
        name: "Vibrar a cauda",
        description:
          "Quando encurralada, mantém o corpo em forma de S, vibra rapidamente a ponta da cauda e dá botes. Não tem chocalho: o som só surge quando a cauda bate nas folhas secas.",
      },
    },
    morphs: {
      normal: "Normal",
      amelanistic: "Amelanístico",
      anerythristic: "Aneritrístico",
      caramel: "Caramel",
      lavender: "Lavender",
    },
  },
};
