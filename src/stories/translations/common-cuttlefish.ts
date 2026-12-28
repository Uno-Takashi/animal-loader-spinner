import type { COMMON_CUTTLEFISH_INFO } from "../../mollusks/common-cuttlefish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const commonCuttlefish: SpeciesTranslations<typeof COMMON_CUTTLEFISH_INFO> = {
  "zh-CN": {
    name: "普通乌贼",
    behaviors: {
      hover: {
        name: "悬停",
        description: "鳍沿着身体边缘如波浪般起伏，整个身体悬浮在水中。",
      },
      "passing-cloud": {
        name: "流动的暗带（passing cloud）",
        description: "主要见于捕猎中的年幼个体：深色的横带从身体后端流向腕的末端。",
      },
    },
    morphs: { zebra: "斑马纹", mottled: "斑驳", disruptive: "分裂色" },
  },
  ko: {
    name: "갑오징어",
    behaviors: {
      hover: {
        name: "호버링",
        description: "몸 가장자리의 지느러미를 물결치듯 움직이며 물속에 떠 있다.",
      },
      "passing-cloud": {
        name: "흐르는 어두운 띠(passing cloud)",
        description:
          "주로 어린 개체가 사냥할 때 보인다. 어두운 띠가 몸 뒤쪽에서 팔 끝까지 흘러간다.",
      },
    },
    morphs: { zebra: "줄무늬", mottled: "얼룩덜룩한 무늬", disruptive: "분단색" },
  },
  es: {
    name: "Sepia común",
    behaviors: {
      hover: {
        name: "Suspensión en el agua",
        description:
          "Se mantiene suspendida en el agua mientras una onda recorre las aletas del borde de su cuerpo.",
      },
      "passing-cloud": {
        name: "Bandas en movimiento (passing cloud)",
        description:
          "Se ve sobre todo en ejemplares jóvenes que cazan: bandas oscuras recorren el cuerpo desde la parte trasera hasta la punta de los brazos.",
      },
    },
    morphs: { zebra: "Cebra", mottled: "Moteado", disruptive: "Disruptivo" },
  },
  fr: {
    name: "Seiche commune",
    behaviors: {
      hover: {
        name: "Nage sur place",
        description:
          "Reste suspendue dans l’eau tandis qu’une onde parcourt les nageoires qui bordent son corps.",
      },
      "passing-cloud": {
        name: "Bandes en mouvement (passing cloud)",
        description:
          "Surtout chez les jeunes en chasse : des bandes sombres parcourent le corps, de l’arrière jusqu’à la pointe des bras.",
      },
    },
    morphs: { zebra: "Zébré", mottled: "Marbré", disruptive: "Disruptif" },
  },
  de: {
    name: "Gewöhnlicher Tintenfisch",
    behaviors: {
      hover: {
        name: "Schweben",
        description:
          "Schwebt im Wasser, während eine Welle über die Flossen am Rand seines Körpers läuft.",
      },
      "passing-cloud": {
        name: "Wandernde Bänder (Passing Cloud)",
        description:
          "Vor allem bei jungen Tieren auf der Jagd: Dunkle Bänder laufen über den Körper, vom hinteren Ende bis zu den Spitzen der Arme.",
      },
    },
    morphs: { zebra: "Zebra", mottled: "Gesprenkelt", disruptive: "Disruptiv" },
  },
  "pt-BR": {
    name: "Choco-comum",
    behaviors: {
      hover: {
        name: "Pairar na água",
        description:
          "Fica suspenso na água enquanto uma onda percorre as nadadeiras na borda do corpo.",
      },
      "passing-cloud": {
        name: "Faixas em movimento (passing cloud)",
        description:
          "Visto principalmente em animais jovens que caçam: faixas escuras percorrem o corpo, da parte de trás até a ponta dos braços.",
      },
    },
    morphs: { zebra: "Zebra", mottled: "Mosqueado", disruptive: "Disruptivo" },
  },
};
