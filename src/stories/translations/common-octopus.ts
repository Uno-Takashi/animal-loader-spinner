import type { COMMON_OCTOPUS_INFO } from "../../mollusks/common-octopus.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const commonOctopus: SpeciesTranslations<typeof COMMON_OCTOPUS_INFO> = {
  "zh-CN": {
    name: "普通章鱼",
    behaviors: {
      jet: {
        name: "喷射游泳",
        description: "把外套膜中的水从漏斗用力喷出，以外套膜一端朝前游泳，八条腕拖在身后。",
      },
      camouflage: {
        name: "伪装",
        description: "在海底静止不动，呈现与附近物体相似的颜色和花纹，还会竖起皮肤上的小突起。",
      },
    },
    morphs: { normal: "原色", pale: "浅色", dark: "深色" },
  },
  ko: {
    name: "참문어",
    behaviors: {
      jet: {
        name: "제트 추진",
        description:
          "외투막 안의 물을 깔때기로 세게 내뿜어 외투막 쪽을 앞으로 하여 헤엄친다. 여덟 개의 팔은 뒤로 늘어진다.",
      },
      camouflage: {
        name: "위장",
        description:
          "바닥에서 가만히 있으면서 가까이 있는 것과 비슷한 색과 무늬를 띤다. 피부의 작은 돌기도 세운다.",
      },
    },
    morphs: { normal: "노멀", pale: "옅은색", dark: "짙은색" },
  },
  es: {
    name: "Pulpo común",
    behaviors: {
      jet: {
        name: "Propulsión a chorro",
        description:
          "Expulsa con fuerza el agua del manto por el sifón y nada con el manto por delante, con los ocho brazos extendidos hacia atrás.",
      },
      camouflage: {
        name: "Camuflaje",
        description:
          "Se queda inmóvil en el fondo y adopta colores y dibujos de lo que tiene cerca. También eriza pequeñas papilas de la piel.",
      },
    },
    morphs: { normal: "Normal", pale: "Pálido", dark: "Oscuro" },
  },
  fr: {
    name: "Pieuvre commune",
    behaviors: {
      jet: {
        name: "Propulsion par jet",
        description:
          "Expulse avec force l’eau de son manteau par le siphon et nage le manteau en avant, les huit bras traînant derrière.",
      },
      camouflage: {
        name: "Camouflage",
        description:
          "Reste immobile sur le fond et prend des couleurs et des motifs de ce qui l’entoure de près. Elle dresse aussi de petites papilles sur sa peau.",
      },
    },
    morphs: { normal: "Normal", pale: "Pâle", dark: "Sombre" },
  },
  de: {
    name: "Gewöhnlicher Krake",
    behaviors: {
      jet: {
        name: "Rückstoßschwimmen",
        description:
          "Presst das Wasser aus dem Mantel durch den Trichter und schwimmt mit dem Mantel voran; die acht Arme zieht er hinter sich her.",
      },
      camouflage: {
        name: "Tarnung",
        description:
          "Bleibt still am Grund und nimmt Farben und Muster von Dingen in seiner Nähe an. Dabei richtet er auch kleine Hautpapillen auf.",
      },
    },
    morphs: { normal: "Normal", pale: "Hell", dark: "Dunkel" },
  },
  "pt-BR": {
    name: "Polvo-comum",
    behaviors: {
      jet: {
        name: "Propulsão a jato",
        description:
          "Expulsa com força a água do manto pelo sifão e nada com o manto à frente, com os oito braços estendidos para trás.",
      },
      camouflage: {
        name: "Camuflagem",
        description:
          "Fica imóvel no fundo e assume cores e padrões do que está por perto. Também ergue pequenas papilas na pele.",
      },
    },
    morphs: { normal: "Normal", pale: "Pálido", dark: "Escuro" },
  },
};
