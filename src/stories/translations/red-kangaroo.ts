import type { RED_KANGAROO_INFO } from "../../mammals/red-kangaroo.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redKangaroo: SpeciesTranslations<typeof RED_KANGAROO_INFO> = {
  "zh-CN": {
    name: "红大袋鼠",
    behaviors: {
      hop: {
        name: "跳跃",
        description: "两条后腿同时蹬地，跳跃前进。长尾巴向后伸直，保持身体平衡。",
      },
      "tail-walk": {
        name: "撑尾行走",
        description:
          "缓慢移动时的走法：用前肢和尾巴撑住身体，两条后腿一起向前摆。尾巴像第五条腿一样推动身体。",
      },
      "forearm-lick": {
        name: "舔前臂",
        description: "天热时舔自己的前臂。唾液蒸发，带走身体的热量。",
      },
    },
    morphs: { red: "红色", "blue-grey": "蓝灰色" },
  },
  ko: {
    name: "붉은캥거루",
    behaviors: {
      hop: {
        name: "뛰기",
        description:
          "두 뒷발로 동시에 땅을 차며 껑충껑충 나아간다. 긴 꼬리는 뒤로 뻗어 몸의 균형을 잡는다.",
      },
      "tail-walk": {
        name: "꼬리 짚고 걷기",
        description:
          "천천히 움직일 때의 걸음. 앞다리와 꼬리로 몸을 받치고 두 뒷다리를 함께 앞으로 옮긴다. 꼬리는 다섯 번째 다리처럼 몸을 밀어 준다.",
      },
      "forearm-lick": {
        name: "앞다리 핥기",
        description: "더울 때 앞다리(팔뚝)를 핥는다. 침이 증발하면서 몸의 열을 식힌다.",
      },
    },
    morphs: { red: "붉은색", "blue-grey": "청회색" },
  },
  es: {
    name: "Canguro rojo",
    behaviors: {
      hop: {
        name: "Salto",
        description:
          "Avanza a saltos, impulsándose con las dos patas traseras a la vez. La larga cola va estirada hacia atrás y equilibra el cuerpo.",
      },
      "tail-walk": {
        name: "Marcha con la cola",
        description:
          "Así se mueve despacio: apoyado en las patas delanteras y la cola, lleva hacia delante las dos patas traseras juntas. La cola empuja el cuerpo como una quinta pata.",
      },
      "forearm-lick": {
        name: "Lamerse los antebrazos",
        description:
          "Se lame los antebrazos cuando hace calor. La saliva se evapora y se lleva el calor del cuerpo.",
      },
    },
    morphs: { red: "Rojo", "blue-grey": "Gris azulado" },
  },
  fr: {
    name: "Kangourou roux",
    behaviors: {
      hop: {
        name: "Bond",
        description:
          "Avance par bonds, en poussant des deux pattes arrière en même temps. La longue queue, tendue vers l’arrière, équilibre le corps.",
      },
      "tail-walk": {
        name: "Marche avec la queue",
        description:
          "Son allure lente : en appui sur les pattes avant et la queue, il ramène ensemble les deux pattes arrière vers l’avant. La queue pousse le corps comme une cinquième patte.",
      },
      "forearm-lick": {
        name: "Léchage des avant-bras",
        description:
          "Se lèche les avant-bras quand il fait chaud. La salive s’évapore et emporte la chaleur du corps.",
      },
    },
    morphs: { red: "Roux", "blue-grey": "Gris-bleu" },
  },
  de: {
    name: "Rotes Riesenkänguru",
    behaviors: {
      hop: {
        name: "Hüpfen",
        description:
          "Bewegt sich in Sprüngen und stößt sich mit beiden Hinterfüßen gleichzeitig ab. Der lange Schwanz ist nach hinten gestreckt und hält den Körper im Gleichgewicht.",
      },
      "tail-walk": {
        name: "Gehen mit dem Schwanz",
        description:
          "So bewegt es sich langsam: Auf Vorderbeine und Schwanz gestützt, schwingt es beide Hinterbeine gemeinsam nach vorn. Der Schwanz schiebt den Körper wie ein fünftes Bein voran.",
      },
      "forearm-lick": {
        name: "Unterarme lecken",
        description:
          "Leckt sich bei Hitze die Unterarme. Der Speichel verdunstet und führt Wärme vom Körper ab.",
      },
    },
    morphs: { red: "Rot", "blue-grey": "Blaugrau" },
  },
  "pt-BR": {
    name: "Canguru-vermelho",
    behaviors: {
      hop: {
        name: "Salto",
        description:
          "Avança aos saltos, impulsionando-se com as duas patas traseiras ao mesmo tempo. A cauda longa fica esticada para trás e equilibra o corpo.",
      },
      "tail-walk": {
        name: "Andar com a cauda",
        description:
          "É assim que se move devagar: apoiado nas patas dianteiras e na cauda, leva as duas patas traseiras juntas para a frente. A cauda empurra o corpo como uma quinta pata.",
      },
      "forearm-lick": {
        name: "Lamber os antebraços",
        description:
          "Lambe os antebraços quando está quente. A saliva evapora e leva embora o calor do corpo.",
      },
    },
    morphs: { red: "Vermelho", "blue-grey": "Cinza-azulado" },
  },
};
