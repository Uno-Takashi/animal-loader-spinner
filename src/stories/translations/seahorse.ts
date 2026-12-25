import type { SEAHORSE_INFO } from "../../fishes/seahorse.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const seahorse: SpeciesTranslations<typeof SEAHORSE_INFO> = {
  "zh-CN": {
    name: "管海马",
    behaviors: {
      hold: {
        name: "用尾巴固定身体",
        description: "不善游泳，用尾巴缠住海藻等物来固定身体。",
      },
      snick: {
        name: "甩头吸食",
        description: "静待小型甲壳动物靠近，极快地向上甩头，用管状的吻把猎物吸进去。",
      },
    },
    morphs: { yellow: "黄色", dark: "深色", spotted: "斑点" },
  },
  ko: {
    name: "복해마",
    behaviors: {
      hold: {
        name: "꼬리로 붙잡기",
        description: "헤엄이 서툴러 꼬리를 해조류 등에 감아 몸을 고정한다.",
      },
      snick: {
        name: "머리를 튕겨 빨아들이기",
        description:
          "숨어 기다리다가 작은 갑각류가 다가오면 머리를 아주 빠르게 위로 튕겨 대롱 같은 주둥이로 빨아들인다.",
      },
    },
    morphs: { yellow: "노란색", dark: "어두운색", spotted: "점무늬" },
  },
  es: {
    name: "Caballito de mar común",
    behaviors: {
      hold: {
        name: "Sujetarse con la cola",
        description: "Es mal nadador y se ancla enrollando la cola en algas y otros soportes.",
      },
      snick: {
        name: "Alzar la cabeza y succionar",
        description:
          "Acecha a pequeños crustáceos, levanta la cabeza a gran velocidad y los succiona por su hocico en forma de tubo.",
      },
    },
    morphs: { yellow: "Amarillo", dark: "Oscuro", spotted: "Moteado" },
  },
  fr: {
    name: "Hippocampe doré",
    behaviors: {
      hold: {
        name: "S’accrocher par la queue",
        description:
          "Piètre nageur, il s’ancre en enroulant sa queue autour d’algues ou d’autres supports.",
      },
      snick: {
        name: "Relever la tête et aspirer",
        description:
          "À l’affût de petits crustacés, il relève la tête à toute vitesse et les aspire par son museau en forme de tube.",
      },
    },
    morphs: { yellow: "Jaune", dark: "Sombre", spotted: "Tacheté" },
  },
  de: {
    name: "Gewöhnliches Seepferdchen",
    behaviors: {
      hold: {
        name: "Mit dem Schwanz festhalten",
        description:
          "Als schlechter Schwimmer verankert es sich, indem es den Schwanz um Algen und Ähnliches wickelt.",
      },
      snick: {
        name: "Kopf hochschnellen und einsaugen",
        description:
          "Lauert kleinen Krebstieren auf, lässt den Kopf blitzschnell hochschnellen und saugt sie durch die röhrenförmige Schnauze ein.",
      },
    },
    morphs: { yellow: "Gelb", dark: "Dunkel", spotted: "Gefleckt" },
  },
  "pt-BR": {
    name: "Cavalo-marinho-de-singapura",
    behaviors: {
      hold: {
        name: "Segurar-se com a cauda",
        description: "Mau nadador, ancora-se enrolando a cauda em algas e outros suportes.",
      },
      snick: {
        name: "Erguer a cabeça e sugar",
        description:
          "Fica à espreita de pequenos crustáceos, ergue a cabeça em altíssima velocidade e os suga pelo focinho em forma de tubo.",
      },
    },
    morphs: { yellow: "Amarelo", dark: "Escuro", spotted: "Pintado" },
  },
};
