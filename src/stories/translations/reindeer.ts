import type { REINDEER_INFO } from "../../mammals/reindeer.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const reindeer: SpeciesTranslations<typeof REINDEER_INFO> = {
  "zh-CN": {
    name: "驯鹿",
    behaviors: {
      crater: {
        name: "刨雪觅食",
        description:
          "用一只前蹄刨开积雪，把嘴伸进雪坑里吃东西，再抬起头咀嚼。冬天，驯鹿就是这样吃到雪下的地衣等食物的。",
      },
      trot: {
        name: "小跑",
        description: "脖子向前伸着小跑。每只前蹄都与另一侧的后蹄一起移动，有时四蹄会同时离地。",
      },
    },
    morphs: { normal: "原色", white: "白色", dark: "深色个体" },
  },
  ko: {
    name: "순록",
    behaviors: {
      crater: {
        name: "눈을 파고 먹이 먹기",
        description:
          "앞발로 눈을 긁어내고, 파인 곳에 주둥이를 넣어 먹은 다음, 머리를 들어 씹는다. 겨울에 순록은 이렇게 지의류를 비롯해 눈에 묻힌 먹이를 찾아 먹는다.",
      },
      trot: {
        name: "속보(트로트)",
        description:
          "목을 앞으로 뻗고 속보로 나아간다. 앞발은 저마다 반대쪽 뒷발과 함께 움직이고, 네 발이 모두 땅에서 떨어지는 순간도 있다.",
      },
    },
    morphs: { normal: "노멀", white: "흰색", dark: "어두운색 개체" },
  },
  es: {
    name: "Reno",
    behaviors: {
      crater: {
        name: "Escarbar en la nieve para comer",
        description:
          "Aparta la nieve con una pata delantera, mete el hocico en el hoyo y come; luego levanta la cabeza y mastica. Así llegan los renos en invierno a los líquenes y a otros alimentos que hay bajo la nieve.",
      },
      trot: {
        name: "Trote",
        description:
          "Trota con el cuello estirado hacia delante. Cada pata delantera se mueve a la vez que la trasera del lado contrario, y hay momentos en que las cuatro están en el aire.",
      },
    },
    morphs: { normal: "Normal", white: "Blanco", dark: "Oscuro" },
  },
  fr: {
    name: "Renne",
    behaviors: {
      crater: {
        name: "Creuser la neige pour se nourrir",
        description:
          "Écarte la neige d’une patte avant, plonge le museau dans le creux et mange, puis relève la tête et mâche. C’est ainsi qu’en hiver les rennes atteignent les lichens et d’autres aliments sous la neige.",
      },
      trot: {
        name: "Trot",
        description:
          "Trotte, le cou tendu vers l’avant. Chaque patte avant bouge en même temps que la patte arrière du côté opposé, et par moments les quatre pattes sont en l’air.",
      },
    },
    morphs: { normal: "Normal", white: "Blanc", dark: "Sombre" },
  },
  de: {
    name: "Rentier",
    behaviors: {
      crater: {
        name: "Im Schnee nach Futter graben",
        description:
          "Scharrt mit einem Vorderhuf den Schnee weg, steckt das Maul in die Mulde und frisst, hebt dann den Kopf und kaut. So kommen Rentiere im Winter an Flechten und anderes Futter unter dem Schnee.",
      },
      trot: {
        name: "Trab",
        description:
          "Trabt mit vorgestrecktem Hals. Jeder Vorderhuf bewegt sich zusammen mit dem Hinterhuf der anderen Seite, und in manchen Momenten sind alle vier Hufe in der Luft.",
      },
    },
    morphs: { normal: "Normal", white: "Weiß", dark: "Dunkel" },
  },
  "pt-BR": {
    name: "Rena",
    behaviors: {
      crater: {
        name: "Cavar a neve para comer",
        description:
          "Afasta a neve com uma pata dianteira, põe o focinho no buraco e come; depois levanta a cabeça e mastiga. É assim que, no inverno, as renas chegam aos liquens e a outros alimentos sob a neve.",
      },
      trot: {
        name: "Trote",
        description:
          "Trota com o pescoço esticado para a frente. Cada pata dianteira se move junto com a traseira do lado oposto, e há momentos em que as quatro estão no ar.",
      },
    },
    morphs: { normal: "Normal", white: "Branca", dark: "Escura" },
  },
};
