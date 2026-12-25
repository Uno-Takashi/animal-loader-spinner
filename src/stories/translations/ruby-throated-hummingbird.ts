import type { RUBY_THROATED_HUMMINGBIRD_INFO } from "../../birds/ruby-throated-hummingbird.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const rubyThroatedHummingbird: SpeciesTranslations<typeof RUBY_THROATED_HUMMINGBIRD_INFO> = {
  "zh-CN": {
    name: "红喉北蜂鸟",
    behaviors: {
      hover: {
        name: "悬停吸蜜",
        description:
          "翅膀每秒扇动40次以上，在空中停在一点，把长长的喙和舌头伸到花的深处吸食花蜜。它也能倒着飞。",
      },
      perch: {
        name: "枝头守望",
        description: "停在细枝上环顾四周。它守护自己的蜜源，把其他蜂鸟赶走。",
      },
    },
    morphs: { male: "雄鸟", female: "雌鸟" },
  },
  ko: {
    name: "붉은목벌새",
    behaviors: {
      hover: {
        name: "정지 비행하며 꿀 빨기",
        description:
          "날개를 1초에 40번 넘게 움직여 공중의 한곳에 머물며, 긴 부리와 혀를 꽃 깊숙이 뻗어 꿀을 빤다. 뒤로도 날 수 있다.",
      },
      perch: {
        name: "가지에서 망보기",
        description: "가는 가지에 앉아 주위를 살핀다. 꿀이 있는 곳을 지키며 다른 벌새를 쫓아낸다.",
      },
    },
    morphs: { male: "수컷", female: "암컷" },
  },
  es: {
    name: "Colibrí gorjirrubí",
    behaviors: {
      hover: {
        name: "Libar en vuelo",
        description:
          "Se mantiene quieto en el aire con alas que baten más de 40 veces por segundo y llega con el pico y la lengua, muy largos, hasta el fondo de la flor para beber néctar. También puede volar hacia atrás.",
      },
      perch: {
        name: "Vigilar desde una rama",
        description:
          "Se posa en una ramita y mira a su alrededor. Defiende su fuente de néctar y ahuyenta a otros colibríes.",
      },
    },
    morphs: { male: "Macho", female: "Hembra" },
  },
  fr: {
    name: "Colibri à gorge rubis",
    behaviors: {
      hover: {
        name: "Butiner en vol stationnaire",
        description:
          "Reste sur place dans l’air grâce à des ailes qui battent plus de 40 fois par seconde, et plonge son long bec et sa langue au fond de la fleur pour boire le nectar. Il peut aussi voler en arrière.",
      },
      perch: {
        name: "Faire le guet",
        description:
          "Se pose sur une brindille et regarde autour de lui. Il défend sa source de nectar et met en fuite les autres colibris.",
      },
    },
    morphs: { male: "Mâle", female: "Femelle" },
  },
  de: {
    name: "Rubinkehlkolibri",
    behaviors: {
      hover: {
        name: "Schwirrflug an der Blüte",
        description:
          "Steht mit mehr als 40 Flügelschlägen pro Sekunde in der Luft still und reicht mit dem langen Schnabel und der Zunge tief in die Blüte, um Nektar zu trinken. Er kann auch rückwärts fliegen.",
      },
      perch: {
        name: "Ausschau halten",
        description:
          "Sitzt auf einem Zweig und sieht sich um. Er verteidigt seine Nektarquelle und vertreibt andere Kolibris.",
      },
    },
    morphs: { male: "Männchen", female: "Weibchen" },
  },
  "pt-BR": {
    name: "Beija-flor-de-pescoço-vermelho",
    behaviors: {
      hover: {
        name: "Pairar diante da flor",
        description:
          "Fica parado no ar com asas que batem mais de 40 vezes por segundo e alcança o fundo da flor com o bico longo e a língua para beber néctar. Também consegue voar para trás.",
      },
      perch: {
        name: "Vigiar do galho",
        description:
          "Pousa em um galhinho e olha em volta. Defende sua fonte de néctar e expulsa outros beija-flores.",
      },
    },
    morphs: { male: "Macho", female: "Fêmea" },
  },
};
