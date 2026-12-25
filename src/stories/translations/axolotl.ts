import type { AXOLOTL_INFO } from "../../amphibians/axolotl.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const axolotl: SpeciesTranslations<typeof AXOLOTL_INFO> = {
  "zh-CN": {
    name: "六角恐龙",
    behaviors: {
      "gill-flick": {
        name: "甩动外鳃",
        description:
          "头部两侧各有三根羽毛状的外鳃，它会不时甩动外鳃来呼吸。成年后仍保持幼体的模样，外鳃也一直保留。",
      },
      "suction-feed": {
        name: "吸食",
        description: "张嘴的同时扩大口腔，让水涌入，把食物一起吸进嘴里。",
      },
    },
    morphs: {
      leucistic: "白变（黑眼）",
      wild: "原色（野生型）",
      "golden-albino": "黄金白化",
      melanoid: "黑化",
      copper: "古铜",
    },
  },
  ko: {
    name: "아홀로틀(우파루파)",
    behaviors: {
      "gill-flick": {
        name: "아가미 털기",
        description:
          "머리 양쪽에 세 개씩 난 깃털 같은 겉아가미를 이따금 털듯이 움직여 호흡한다. 다 자라도 유생의 모습 그대로이며 겉아가미도 남아 있다.",
      },
      "suction-feed": {
        name: "빨아들여 먹기",
        description: "입을 벌리면서 입안을 넓혀, 밀려드는 물과 함께 먹이를 빨아들인다.",
      },
    },
    morphs: {
      leucistic: "루시스틱",
      wild: "야생형",
      "golden-albino": "골든 알비노",
      melanoid: "멜라노이드",
      copper: "코퍼",
    },
  },
  es: {
    name: "Ajolote",
    behaviors: {
      "gill-flick": {
        name: "Sacudir las branquias",
        description:
          "Respira sacudiendo de vez en cuando sus branquias externas, parecidas a plumas, tres a cada lado de la cabeza. De adulto conserva el aspecto de larva y también las branquias.",
      },
      "suction-feed": {
        name: "Comer por succión",
        description:
          "Abre la boca y ensancha su interior, de modo que el agua entra de golpe y arrastra consigo el alimento.",
      },
    },
    morphs: {
      leucistic: "Leucístico",
      wild: "Tipo silvestre",
      "golden-albino": "Golden Albino",
      melanoid: "Melanoide",
      copper: "Copper",
    },
  },
  fr: {
    name: "Axolotl",
    behaviors: {
      "gill-flick": {
        name: "Battre des branchies",
        description:
          "Respire en agitant de temps en temps ses branchies externes plumeuses, trois de chaque côté de la tête. Adulte, il garde l’aspect d’une larve, branchies comprises.",
      },
      "suction-feed": {
        name: "Aspirer sa nourriture",
        description:
          "Ouvre la bouche et en agrandit l’intérieur : l’eau s’y engouffre et entraîne la nourriture.",
      },
    },
    morphs: {
      leucistic: "Leucistique",
      wild: "Type sauvage",
      "golden-albino": "Golden Albino",
      melanoid: "Mélanoïde",
      copper: "Copper",
    },
  },
  de: {
    name: "Axolotl",
    behaviors: {
      "gill-flick": {
        name: "Kiemenschlag",
        description:
          "Atmet, indem er von Zeit zu Zeit mit seinen gefiederten Außenkiemen schlägt, drei auf jeder Seite des Kopfes. Auch ausgewachsen behält er das Aussehen einer Larve und seine Kiemen.",
      },
      "suction-feed": {
        name: "Saugschnappen",
        description:
          "Öffnet das Maul und weitet den Mundraum, sodass Wasser einströmt und die Nahrung mitreißt.",
      },
    },
    morphs: {
      leucistic: "Leuzistisch",
      wild: "Wildtyp",
      "golden-albino": "Golden Albino",
      melanoid: "Melanoid",
      copper: "Copper",
    },
  },
  "pt-BR": {
    name: "Axolote",
    behaviors: {
      "gill-flick": {
        name: "Sacudir as brânquias",
        description:
          "Respira sacudindo de vez em quando as brânquias externas, parecidas com penas, três de cada lado da cabeça. Mesmo adulto, mantém a aparência de larva e as brânquias.",
      },
      "suction-feed": {
        name: "Comer por sucção",
        description:
          "Abre a boca e amplia o espaço interno, de modo que a água entra de repente e arrasta o alimento.",
      },
    },
    morphs: {
      leucistic: "Leucístico",
      wild: "Tipo selvagem",
      "golden-albino": "Golden Albino",
      melanoid: "Melanoide",
      copper: "Copper",
    },
  },
};
