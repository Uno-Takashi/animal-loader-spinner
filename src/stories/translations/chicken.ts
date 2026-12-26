import type { CHICKEN_INFO } from "../../birds/chicken.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const chicken: SpeciesTranslations<typeof CHICKEN_INFO> = {
  "zh-CN": {
    name: "家鸡",
    behaviors: {
      scratch: {
        name: "刨地啄食",
        description: "左右脚交替向后刨地，然后低下头，啄食翻出来的东西。这是鸡的觅食行为。",
      },
      crow: {
        name: "打鸣",
        description:
          "公鸡伸长脖子，张大嘴鸣叫。一般认为这是在宣示领地；黎明前，群里地位最高的公鸡最先打鸣。",
      },
    },
    morphs: { white: "白色", brown: "褐色", black: "黑色" },
  },
  ko: {
    name: "닭",
    behaviors: {
      scratch: {
        name: "땅을 헤집고 쪼기",
        description:
          "한 발씩 번갈아 뒤로 차며 땅을 헤집은 다음, 고개를 숙여 드러난 것을 쪼아 먹는다. 닭이 먹이를 찾는 행동이다.",
      },
      crow: {
        name: "꼬끼오 하고 울기",
        description:
          "수탉이 목을 길게 빼고 부리를 크게 벌려 운다. 영역을 알리는 소리로 여겨지며, 동트기 전에는 무리에서 서열이 가장 높은 수탉이 먼저 운다.",
      },
    },
    morphs: { white: "흰색", brown: "갈색", black: "검은색" },
  },
  es: {
    name: "Gallo y gallina domésticos",
    behaviors: {
      scratch: {
        name: "Escarbar y picotear",
        description:
          "Escarba el suelo hacia atrás con una pata y luego con la otra; después baja la cabeza y picotea lo que ha quedado al descubierto. Así buscan alimento las gallinas y los gallos.",
      },
      crow: {
        name: "Cantar",
        description:
          "El gallo estira el cuello y canta con el pico muy abierto. Se cree que el canto anuncia su territorio; antes del amanecer canta primero el gallo de mayor rango del grupo.",
      },
    },
    morphs: { white: "Blanco", brown: "Marrón", black: "Negro" },
  },
  fr: {
    name: "Coq et poule domestiques",
    behaviors: {
      scratch: {
        name: "Gratter et picorer",
        description:
          "Il gratte le sol vers l’arrière, une patte après l’autre, puis baisse la tête et picore ce qu’il a mis au jour. C’est ainsi que les poules et les coqs cherchent leur nourriture.",
      },
      crow: {
        name: "Chanter",
        description:
          "Le coq tend le cou et chante, le bec grand ouvert. On pense que ce chant annonce son territoire ; avant l’aube, c’est le coq le plus haut placé du groupe qui chante en premier.",
      },
    },
    morphs: { white: "Blanc", brown: "Brun", black: "Noir" },
  },
  de: {
    name: "Haushuhn",
    behaviors: {
      scratch: {
        name: "Scharren und Picken",
        description:
          "Scharrt mit einem Fuß nach dem anderen den Boden nach hinten weg, senkt dann den Kopf und pickt auf, was zum Vorschein gekommen ist. So suchen Hühner ihr Futter.",
      },
      crow: {
        name: "Krähen",
        description:
          "Der Hahn streckt den Hals und kräht mit weit geöffnetem Schnabel. Damit zeigt er vermutlich sein Revier an; vor der Morgendämmerung kräht der ranghöchste Hahn der Gruppe zuerst.",
      },
    },
    morphs: { white: "Weiß", brown: "Braun", black: "Schwarz" },
  },
  "pt-BR": {
    name: "Galo e galinha domésticos",
    behaviors: {
      scratch: {
        name: "Ciscar e bicar",
        description:
          "Cisca o chão para trás com um pé e depois com o outro; em seguida, abaixa a cabeça e bica o que apareceu. É assim que galinhas e galos procuram alimento.",
      },
      crow: {
        name: "Cantar",
        description:
          "O galo estica o pescoço e canta com o bico bem aberto. Acredita-se que o canto anuncie seu território; antes do amanhecer, o galo de posição mais alta no grupo canta primeiro.",
      },
    },
    morphs: { white: "Branco", brown: "Marrom", black: "Preto" },
  },
};
