import type { TIGER_INFO } from "../../mammals/tiger.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const tiger: SpeciesTranslations<typeof TIGER_INFO> = {
  "zh-CN": {
    name: "虎",
    behaviors: {
      stalk: {
        name: "潜行",
        description:
          "压低身体，低着头，一步一步小心前进。这是它不被猎物看见或听见而悄悄靠近时的走法。",
      },
      swim: {
        name: "游泳",
        description: "头和背露出水面游泳。虎善于游泳，能渡过宽阔的河流。",
      },
    },
    morphs: { normal: "原色", white: "白虎", golden: "金虎" },
  },
  ko: {
    name: "호랑이",
    behaviors: {
      stalk: {
        name: "살금살금 다가가기",
        description:
          "몸과 머리를 낮추고 한 걸음씩 조심스럽게 내딛는다. 먹이에게 들키지 않고 다가갈 때의 걸음이다.",
      },
      swim: {
        name: "헤엄치기",
        description: "머리와 등을 물 위로 내놓고 헤엄친다. 헤엄을 잘 치며 넓은 강도 건넌다.",
      },
    },
    morphs: { normal: "노멀", white: "백호", golden: "금호" },
  },
  es: {
    name: "Tigre",
    behaviors: {
      stalk: {
        name: "Acechar",
        description:
          "Avanza agazapado, con la cabeza baja, dando un paso cauteloso tras otro. Así se acerca a la presa sin que lo vea ni lo oiga.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada con la cabeza y el lomo fuera del agua. Los tigres son nadadores potentes y cruzan ríos anchos.",
      },
    },
    morphs: { normal: "Normal", white: "Tigre blanco", golden: "Tigre dorado" },
  },
  fr: {
    name: "Tigre",
    behaviors: {
      stalk: {
        name: "S’approcher furtivement",
        description:
          "Avance au ras du sol, la tête basse, un pas prudent après l’autre. C’est ainsi qu’il s’approche d’une proie sans être vu ni entendu.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage la tête et le dos hors de l’eau. Les tigres sont de puissants nageurs et traversent de larges rivières.",
      },
    },
    morphs: { normal: "Normal", white: "Tigre blanc", golden: "Tigre doré" },
  },
  de: {
    name: "Tiger",
    behaviors: {
      stalk: {
        name: "Anschleichen",
        description:
          "Setzt tief geduckt und mit gesenktem Kopf einen vorsichtigen Schritt nach dem anderen. So nähert er sich der Beute, ohne gesehen oder gehört zu werden.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Schwimmt mit Kopf und Rücken über dem Wasser. Tiger sind kräftige Schwimmer und durchqueren breite Flüsse.",
      },
    },
    morphs: { normal: "Normal", white: "Weißer Tiger", golden: "Goldener Tiger" },
  },
  "pt-BR": {
    name: "Tigre",
    behaviors: {
      stalk: {
        name: "Espreitar",
        description:
          "Avança rente ao chão, com a cabeça baixa, um passo cauteloso após o outro. É assim que se aproxima da presa sem ser visto nem ouvido.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada com a cabeça e o dorso fora da água. Os tigres são nadadores fortes e atravessam rios largos.",
      },
    },
    morphs: { normal: "Normal", white: "Tigre-branco", golden: "Tigre-dourado" },
  },
};
