import type { GARDEN_SNAIL_INFO } from "../../mollusks/garden-snail.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const gardenSnail: SpeciesTranslations<typeof GARDEN_SNAIL_INFO> = {
  "zh-CN": {
    name: "散大蜗牛",
    behaviors: {
      glide: {
        name: "用足爬行",
        description:
          "肌肉的波动沿着足从尾部传向头部，让它在自己分泌的黏液上缓慢前进。长有眼睛的长触角可以缩进头部，再重新伸出。",
      },
      hide: {
        name: "躲进壳里",
        description: "受到威胁时，它收回触角，把整个身体缩进壳里，过后再出来。",
      },
    },
    morphs: {
      normal: "原色",
      yellow: "黄色（无色带）",
      uniform: "均匀的红褐色",
      albino: "白化（壳）",
      "white-body": "白色身体",
    },
  },
  ko: {
    name: "정원달팽이",
    behaviors: {
      glide: {
        name: "발로 기어가기",
        description:
          "발의 근육 물결을 꼬리에서 머리 쪽으로 보내며 자신의 점액 위를 천천히 나아간다. 눈이 달린 긴 더듬이는 머리 안으로 집어넣었다가 다시 뻗을 수 있다.",
      },
      hide: {
        name: "껍데기 속으로 숨기",
        description:
          "위협을 받으면 더듬이를 집어넣고 온몸을 껍데기 속으로 끌어들인다. 나중에 다시 나온다.",
      },
    },
    morphs: {
      normal: "노멀",
      yellow: "노란색(띠 없음)",
      uniform: "균일한 적갈색",
      albino: "알비노(껍데기)",
      "white-body": "흰색 몸",
    },
  },
  es: {
    name: "Caracol común de jardín",
    behaviors: {
      glide: {
        name: "Deslizarse sobre el pie",
        description:
          "Avanza despacio sobre su propia baba, con ondas musculares que recorren el pie de la cola a la cabeza. Puede meter en la cabeza los largos tentáculos con ojos y volver a estirarlos.",
      },
      hide: {
        name: "Esconderse en la concha",
        description:
          "Ante una amenaza recoge los tentáculos y mete todo el cuerpo en la concha. Más tarde vuelve a salir.",
      },
    },
    morphs: {
      normal: "Normal",
      yellow: "Amarillo (sin bandas)",
      uniform: "Pardo rojizo uniforme",
      albino: "Albino (concha)",
      "white-body": "Cuerpo blanco",
    },
  },
  fr: {
    name: "Escargot petit-gris",
    behaviors: {
      glide: {
        name: "Glisser sur son pied",
        description:
          "Avance lentement sur son propre mucus, grâce à des ondes musculaires qui parcourent le pied de la queue à la tête. Il peut rentrer dans la tête ses longs tentacules porteurs d’yeux et les étirer de nouveau.",
      },
      hide: {
        name: "Se cacher dans sa coquille",
        description:
          "Menacé, il rentre ses tentacules et retire tout son corps dans la coquille. Plus tard, il ressort.",
      },
    },
    morphs: {
      normal: "Normal",
      yellow: "Jaune (sans bandes)",
      uniform: "Brun-rouge uni",
      albino: "Albinos (coquille)",
      "white-body": "Corps blanc",
    },
  },
  de: {
    name: "Gefleckte Weinbergschnecke",
    behaviors: {
      glide: {
        name: "Auf dem Fuß kriechen",
        description:
          "Bewegt sich langsam auf dem eigenen Schleim vorwärts; dabei laufen Muskelwellen vom Schwanz zum Kopf über den Fuß. Die langen Fühler mit den Augen kann sie in den Kopf einziehen und wieder ausstrecken.",
      },
      hide: {
        name: "Sich ins Schneckenhaus zurückziehen",
        description:
          "Bei Gefahr zieht sie die Fühler ein und den ganzen Körper ins Haus zurück. Später kommt sie wieder heraus.",
      },
    },
    morphs: {
      normal: "Normal",
      yellow: "Gelb (ohne Bänder)",
      uniform: "Einfarbig rotbraun",
      albino: "Albino (Haus)",
      "white-body": "Weißer Körper",
    },
  },
  "pt-BR": {
    name: "Caracoleta",
    behaviors: {
      glide: {
        name: "Deslizar sobre o pé",
        description:
          "Avança devagar sobre o próprio muco, com ondas musculares que percorrem o pé da cauda à cabeça. Pode recolher para dentro da cabeça os longos tentáculos com olhos e esticá-los de novo.",
      },
      hide: {
        name: "Esconder-se na concha",
        description:
          "Quando ameaçada, recolhe os tentáculos e puxa o corpo inteiro para dentro da concha. Mais tarde sai de novo.",
      },
    },
    morphs: {
      normal: "Normal",
      yellow: "Amarelo (sem faixas)",
      uniform: "Marrom-avermelhado uniforme",
      albino: "Albino (concha)",
      "white-body": "Corpo branco",
    },
  },
};
