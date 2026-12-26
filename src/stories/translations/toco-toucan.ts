import type { TOCO_TOUCAN_INFO } from "../../birds/toco-toucan.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const tocoToucan: SpeciesTranslations<typeof TOCO_TOUCAN_INFO> = {
  "zh-CN": {
    name: "大巨嘴鸟",
    behaviors: {
      "berry-toss": {
        name: "抛食浆果",
        description: "用巨大喙部的尖端夹住浆果，向上一甩头，把它抛进喉咙。运送浆果时不用舌头。",
      },
      sleep: {
        name: "把喙搁在背上睡觉",
        description: "把头转向后方，让长长的喙搁在背上，再把尾羽向上折起，盖在喙上睡觉。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "토코투칸",
    behaviors: {
      "berry-toss": {
        name: "열매 던져 삼키기",
        description:
          "커다란 부리 끝으로 열매를 집은 뒤, 머리를 위로 젖혀 목구멍 안으로 던져 넣는다. 열매를 옮길 때 혀는 쓰지 않는다.",
      },
      sleep: {
        name: "부리를 등에 얹고 자기",
        description: "머리를 뒤로 돌려 긴 부리를 등에 얹고, 꼬리를 위로 접어 부리를 덮은 채 잔다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tucán toco",
    behaviors: {
      "berry-toss": {
        name: "Lanzarse una baya",
        description:
          "Toma una baya con la punta de su enorme pico y la lanza hacia la garganta con un movimiento de la cabeza hacia arriba. La lengua no la transporta.",
      },
      sleep: {
        name: "Dormir con el pico sobre el lomo",
        description:
          "Gira la cabeza hasta apoyar el largo pico en el lomo y pliega la cola hacia arriba sobre el pico para dormir.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Toucan toco",
    behaviors: {
      "berry-toss": {
        name: "Lancer une baie",
        description:
          "Saisit une baie du bout de son énorme bec et la projette dans sa gorge d’un mouvement de tête vers le haut. La langue ne la transporte pas.",
      },
      sleep: {
        name: "Dormir le bec sur le dos",
        description:
          "Tourne la tête jusqu’à poser son long bec sur son dos, puis replie la queue vers le haut par-dessus le bec pour dormir.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Riesentukan",
    behaviors: {
      "berry-toss": {
        name: "Beere werfen",
        description:
          "Fasst eine Beere mit der Spitze des riesigen Schnabels und wirft sie mit einem Ruck des Kopfes nach oben in den Schlund. Die Zunge befördert sie nicht.",
      },
      sleep: {
        name: "Mit dem Schnabel auf dem Rücken schlafen",
        description:
          "Dreht den Kopf nach hinten, bis der lange Schnabel auf dem Rücken liegt, und klappt zum Schlafen den Schwanz nach oben über den Schnabel.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tucano-toco",
    behaviors: {
      "berry-toss": {
        name: "Arremessar uma frutinha",
        description:
          "Pega uma frutinha com a ponta do bico enorme e a arremessa para dentro da garganta com um movimento da cabeça para cima. A língua não a transporta.",
      },
      sleep: {
        name: "Dormir com o bico nas costas",
        description:
          "Vira a cabeça até apoiar o longo bico nas costas e dobra a cauda para cima, sobre o bico, para dormir.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
