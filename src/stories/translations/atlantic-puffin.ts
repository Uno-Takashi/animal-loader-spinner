import type { ATLANTIC_PUFFIN_INFO } from "../../birds/atlantic-puffin.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const atlanticPuffin: SpeciesTranslations<typeof ATLANTIC_PUFFIN_INFO> = {
  "zh-CN": {
    name: "北极海鹦",
    behaviors: {
      billing: {
        name: "碰喙",
        description:
          "两只鸟面对面站立，迅速左右摆头，一次又一次地用喙相碰。这通常是配偶之间增进关系的行为，但有时也会和邻近的鸟碰喙。",
      },
      flight: {
        name: "快速振翅飞行",
        description:
          "翅膀短小，面积仅够勉强让身体留在空中，因此每分钟振翅最多可达400次，几乎沿直线飞行。",
      },
    },
    morphs: { normal: "原色", white: "白色" },
  },
  ko: {
    name: "코뿔바다오리",
    behaviors: {
      billing: {
        name: "부리 부딪치기",
        description:
          "두 마리가 마주 보고 머리를 빠르게 좌우로 흔들며 부리를 몇 번이고 맞부딪친다. 보통은 짝의 유대를 다지는 행동이지만 이웃한 새와 하기도 한다.",
      },
      flight: {
        name: "빠르게 날갯짓하며 날기",
        description:
          "날개가 짧아 면적이 몸을 겨우 띄울 정도밖에 되지 않으므로 1분에 최대 400번 날갯짓하며 거의 일직선으로 난다.",
      },
    },
    morphs: { normal: "노멀", white: "흰색" },
  },
  es: {
    name: "Frailecillo atlántico",
    behaviors: {
      billing: {
        name: "Entrechocar los picos",
        description:
          "Dos aves se ponen frente a frente, balancean rápidamente la cabeza de lado a lado y entrechocan los picos una y otra vez. Suele reforzar el vínculo de la pareja, aunque a veces también lo hacen los vecinos.",
      },
      flight: {
        name: "Vuelo de aleteo rápido",
        description:
          "Sus alas cortas apenas tienen superficie suficiente para mantenerlo en el aire, así que las bate hasta 400 veces por minuto y vuela casi en línea recta.",
      },
    },
    morphs: { normal: "Normal", white: "Blanco" },
  },
  fr: {
    name: "Macareux moine",
    behaviors: {
      billing: {
        name: "Entrechoquer les becs",
        description:
          "Deux oiseaux se font face, balancent rapidement la tête d’un côté à l’autre et entrechoquent leurs becs encore et encore. Ce comportement renforce en général le lien du couple, mais des voisins le font parfois aussi.",
      },
      flight: {
        name: "Vol à battements rapides",
        description:
          "Ses ailes courtes ont à peine assez de surface pour le maintenir en l’air : il les bat jusqu’à 400 fois par minute et vole presque en ligne droite.",
      },
    },
    morphs: { normal: "Normal", white: "Blanc" },
  },
  de: {
    name: "Papageitaucher",
    behaviors: {
      billing: {
        name: "Schnäbeln",
        description:
          "Zwei Vögel stehen sich gegenüber, schwingen den Kopf rasch von einer Seite zur anderen und stoßen die Schnäbel immer wieder aneinander. Meist festigt das die Bindung eines Paares, doch manchmal schnäbeln auch Nachbarn.",
      },
      flight: {
        name: "Flug mit schnellem Flügelschlag",
        description:
          "Die Fläche seiner kurzen Flügel reicht kaum, um ihn in der Luft zu halten; deshalb schlägt er bis zu 400-mal pro Minute mit ihnen und fliegt fast geradeaus.",
      },
    },
    morphs: { normal: "Normal", white: "Weiß" },
  },
  "pt-BR": {
    name: "Papagaio-do-mar",
    behaviors: {
      billing: {
        name: "Bater os bicos",
        description:
          "Duas aves ficam frente a frente, balançam a cabeça rapidamente de um lado para o outro e batem os bicos várias e várias vezes. Em geral isso fortalece o vínculo do casal, mas às vezes vizinhos também o fazem.",
      },
      flight: {
        name: "Voo de batidas rápidas",
        description:
          "Suas asas curtas mal têm área suficiente para mantê-lo no ar; por isso ele as bate até 400 vezes por minuto e voa quase em linha reta.",
      },
    },
    morphs: { normal: "Normal", white: "Branco" },
  },
};
