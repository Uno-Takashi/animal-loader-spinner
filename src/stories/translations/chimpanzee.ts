import type { CHIMPANZEE_INFO } from "../../mammals/chimpanzee.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const chimpanzee: SpeciesTranslations<typeof CHIMPANZEE_INFO> = {
  "zh-CN": {
    name: "黑猩猩",
    behaviors: {
      "termite-fish": {
        name: "钓白蚁",
        description: "把细茎插进白蚁丘的洞里，抽出沾有白蚁的细茎，再用嘴唇把白蚁一一抿下来吃。",
      },
      "knuckle-walk": {
        name: "指背行走",
        description: "弯起手指，用手指中节的背面撑住体重，四肢着地行走。",
      },
    },
    morphs: { adult: "成年", infant: "幼崽" },
  },
  ko: {
    name: "침팬지",
    behaviors: {
      "termite-fish": {
        name: "흰개미 낚시",
        description:
          "흰개미집의 구멍에 가는 줄기를 밀어 넣고, 흰개미가 붙은 줄기를 빼내어 입술로 흰개미를 떼어 먹는다.",
      },
      "knuckle-walk": {
        name: "너클 보행",
        description: "손가락을 구부리고 손가락 가운데 마디의 등으로 체중을 받치며 네발로 걷는다.",
      },
    },
    morphs: { adult: "성체", infant: "새끼" },
  },
  es: {
    name: "Chimpancé",
    behaviors: {
      "termite-fish": {
        name: "Pescar termitas",
        description:
          "Introduce un tallo fino en un agujero de un termitero, lo saca con termitas encima y las recoge con los labios.",
      },
      "knuckle-walk": {
        name: "Caminar sobre los nudillos",
        description:
          "Camina a cuatro patas con los dedos de las manos doblados y apoya el peso en el dorso de sus falanges medias.",
      },
    },
    morphs: { adult: "Adulto", infant: "Cría" },
  },
  fr: {
    name: "Chimpanzé",
    behaviors: {
      "termite-fish": {
        name: "Pêche aux termites",
        description:
          "Glisse une tige fine dans un trou d’une termitière, la ressort avec des termites dessus et les détache avec les lèvres.",
      },
      "knuckle-walk": {
        name: "Marcher sur les phalanges",
        description:
          "Marche à quatre pattes, les doigts repliés, en portant son poids sur le dos des phalanges du milieu.",
      },
    },
    morphs: { adult: "Adulte", infant: "Petit" },
  },
  de: {
    name: "Schimpanse",
    behaviors: {
      "termite-fish": {
        name: "Termitenangeln",
        description:
          "Schiebt einen dünnen Stängel in ein Loch eines Termitenhügels, zieht ihn mit Termiten daran heraus und liest sie mit den Lippen ab.",
      },
      "knuckle-walk": {
        name: "Knöchelgang",
        description:
          "Läuft auf allen vieren mit eingerollten Fingern und stützt sein Gewicht auf den Rücken der mittleren Fingerglieder.",
      },
    },
    morphs: { adult: "Erwachsen", infant: "Jungtier" },
  },
  "pt-BR": {
    name: "Chimpanzé",
    behaviors: {
      "termite-fish": {
        name: "Pescar cupins",
        description:
          "Enfia um talo fino em um buraco do cupinzeiro, puxa-o com cupins em cima e os retira com os lábios.",
      },
      "knuckle-walk": {
        name: "Andar sobre os nós dos dedos",
        description:
          "Anda de quatro com os dedos das mãos dobrados, apoiando o peso no dorso das falanges médias.",
      },
    },
    morphs: { adult: "Adulto", infant: "Filhote" },
  },
};
