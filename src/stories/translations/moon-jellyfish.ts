import type { MOON_JELLYFISH_INFO } from "../../jellyfishes/moon-jellyfish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const moonJellyfish: SpeciesTranslations<typeof MOON_JELLYFISH_INFO> = {
  "zh-CN": {
    name: "海月水母",
    behaviors: {
      pulse: {
        name: "伞体搏动",
        description:
          "迅速收缩伞体来游动。伞体靠自身的弹性较慢地恢复原状，停顿片刻后再进行下一次搏动。",
      },
      turn: {
        name: "转向",
        description: "先收缩转弯内侧的伞缘，对侧伞缘随后跟上，伞体因此转向新的方向。",
      },
    },
    morphs: { normal: "原色", colorless: "无色", red: "红色", blue: "蓝色" },
  },
  ko: {
    name: "보름달물해파리",
    behaviors: {
      pulse: {
        name: "박동",
        description:
          "갓을 빠르게 오므려 헤엄친다. 갓은 자체의 탄력으로 더 천천히 원래 모양으로 돌아가고, 다음 박동 전에 잠시 멈춘다.",
      },
      turn: {
        name: "방향 전환",
        description:
          "도는 쪽의 갓 가장자리를 먼저 오므린다. 반대쪽 가장자리가 뒤따르면서 갓이 돌아 방향이 바뀐다.",
      },
    },
    morphs: { normal: "노멀", colorless: "무색", red: "빨간색", blue: "파란색" },
  },
  es: {
    name: "Medusa común",
    behaviors: {
      pulse: {
        name: "Pulsación",
        description:
          "Nada contrayendo con rapidez la umbrela, que recupera su forma más despacio por su propia elasticidad y hace una pausa antes de la siguiente pulsación.",
      },
      turn: {
        name: "Giro",
        description:
          "Contrae primero el borde de la umbrela del lado interior del giro. El borde opuesto lo sigue y la umbrela rota hacia un nuevo rumbo.",
      },
    },
    morphs: { normal: "Normal", colorless: "Incoloro", red: "Rojo", blue: "Azul" },
  },
  fr: {
    name: "Méduse commune",
    behaviors: {
      pulse: {
        name: "Pulsation",
        description:
          "Nage en contractant rapidement son ombrelle, qui reprend sa forme plus lentement par sa propre élasticité et marque une pause avant la pulsation suivante.",
      },
      turn: {
        name: "Virage",
        description:
          "Contracte d’abord le bord de l’ombrelle situé à l’intérieur du virage. Le bord opposé suit, et l’ombrelle pivote vers un nouveau cap.",
      },
    },
    morphs: { normal: "Normal", colorless: "Incolore", red: "Rouge", blue: "Bleu" },
  },
  de: {
    name: "Ohrenqualle",
    behaviors: {
      pulse: {
        name: "Pulsieren",
        description:
          "Schwimmt, indem sie ihren Schirm schnell zusammenzieht. Der Schirm federt durch seine eigene Elastizität langsamer zurück und macht vor dem nächsten Schlag eine kurze Pause.",
      },
      turn: {
        name: "Richtungswechsel",
        description:
          "Zieht zuerst den Schirmrand auf der Innenseite der Kurve zusammen. Der gegenüberliegende Rand folgt, und der Schirm dreht sich in eine neue Richtung.",
      },
    },
    morphs: { normal: "Normal", colorless: "Farblos", red: "Rot", blue: "Blau" },
  },
  "pt-BR": {
    name: "Medusa-da-lua",
    behaviors: {
      pulse: {
        name: "Pulsação",
        description:
          "Nada contraindo rapidamente a umbrela, que volta à forma mais devagar por sua própria elasticidade e faz uma pausa antes da próxima pulsação.",
      },
      turn: {
        name: "Mudança de direção",
        description:
          "Contrai primeiro a borda da umbrela do lado interno da curva. A borda oposta acompanha, e a umbrela gira para uma nova direção.",
      },
    },
    morphs: { normal: "Normal", colorless: "Incolor", red: "Vermelho", blue: "Azul" },
  },
};
