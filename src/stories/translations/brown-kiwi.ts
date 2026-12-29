import type { BROWN_KIWI_INFO } from "../../birds/brown-kiwi.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const brownKiwi: SpeciesTranslations<typeof BROWN_KIWI_INFO> = {
  "zh-CN": {
    name: "北岛褐几维",
    behaviors: {
      probe: {
        name: "用喙探土",
        description:
          "边走边用喙尖轻敲地面，然后把喙插进土里（有时深到脸贴着地面），再用头和颈前后撬动，以便够到猎物。",
      },
      sniff: {
        name: "嗅气味",
        description:
          "挺起身体，一次又一次把头和喙向后上方抬起，嗅的时候发出响声。例如会朝着人或其他几维鸟这样做。",
      },
    },
    morphs: { normal: "原色", white: "白色" },
  },
  ko: {
    name: "북섬갈색키위",
    behaviors: {
      probe: {
        name: "부리로 흙 속 뒤지기",
        description:
          "부리 끝으로 땅을 가볍게 두드리며 걷는다. 그다음 부리를 흙에 찔러 넣고(때로는 얼굴이 땅에 닿을 만큼 깊이) 머리와 목을 앞뒤로 움직여 비집으며 먹이를 찾는다.",
      },
      sniff: {
        name: "냄새 맡기",
        description:
          "몸을 세우고 머리와 부리를 거듭 뒤쪽 위로 당기며 소리 내어 냄새를 맡는다. 이를테면 사람이나 다른 키위 쪽을 향해 이렇게 한다.",
      },
    },
    morphs: { normal: "노멀", white: "흰색" },
  },
  es: {
    name: "Kiwi marrón de la Isla Norte",
    behaviors: {
      probe: {
        name: "Sondear el suelo",
        description:
          "Camina dando golpecitos en el suelo con la punta del pico. Después hunde el pico en la tierra, a veces hasta la cara, y hace palanca adelante y atrás con la cabeza y el cuello para alcanzar a su presa.",
      },
      sniff: {
        name: "Olfatear",
        description:
          "Se yergue y lleva la cabeza y el pico hacia arriba y hacia atrás una y otra vez, olfateando de forma audible. Lo hace, por ejemplo, hacia las personas y hacia otros kiwis.",
      },
    },
    morphs: { normal: "Normal", white: "Blanco" },
  },
  fr: {
    name: "Kiwi de Mantell",
    behaviors: {
      probe: {
        name: "Sonder le sol",
        description:
          "Marche en tapotant le sol du bout du bec. Puis il enfonce le bec dans la terre, parfois jusqu’à la face, et fait levier d’avant en arrière avec la tête et le cou pour atteindre sa proie.",
      },
      sniff: {
        name: "Flairer",
        description:
          "Se redresse et ramène sans cesse la tête et le bec vers le haut et vers l’arrière, en reniflant bruyamment. Il le fait par exemple en direction des humains et d’autres kiwis.",
      },
    },
    morphs: { normal: "Normal", white: "Blanc" },
  },
  de: {
    name: "Nordstreifenkiwi",
    behaviors: {
      probe: {
        name: "Im Boden stochern",
        description:
          "Geht umher und tippt dabei mit der Schnabelspitze auf den Boden. Dann schiebt er den Schnabel in die Erde, manchmal bis zum Gesicht, und hebelt ihn mit Kopf und Hals vor und zurück, um an seine Beute zu kommen.",
      },
      sniff: {
        name: "Schnuppern",
        description:
          "Richtet sich auf und zieht Kopf und Schnabel immer wieder nach oben und hinten, wobei er hörbar schnuppert. Das tut er zum Beispiel in Richtung von Menschen und anderen Kiwis.",
      },
    },
    morphs: { normal: "Normal", white: "Weiß" },
  },
  "pt-BR": {
    name: "Quiuí-marrom-do-norte",
    behaviors: {
      probe: {
        name: "Sondar o solo",
        description:
          "Anda batendo de leve no chão com a ponta do bico. Depois enfia o bico na terra, às vezes até a face, e faz alavanca para a frente e para trás com a cabeça e o pescoço para alcançar a presa.",
      },
      sniff: {
        name: "Farejar",
        description:
          "Fica ereto e puxa a cabeça e o bico para cima e para trás várias vezes, farejando de forma audível. Faz isso, por exemplo, na direção de pessoas e de outros quiuís.",
      },
    },
    morphs: { normal: "Normal", white: "Branco" },
  },
};
