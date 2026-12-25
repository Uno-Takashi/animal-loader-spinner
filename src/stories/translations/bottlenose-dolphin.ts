import type { BOTTLENOSE_DOLPHIN_INFO } from "../../mammals/bottlenose-dolphin.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const bottlenoseDolphin: SpeciesTranslations<typeof BOTTLENOSE_DOLPHIN_INFO> = {
  "zh-CN": {
    name: "宽吻海豚",
    behaviors: {
      leap: {
        name: "跃出水面",
        description: "整个身体跃出水面，在空中划出弧线，再头朝下入水。常常连续跳跃好几次。",
      },
      swim: {
        name: "游泳",
        description: "上下摆动尾鳍向前游。胸鳍主要用来控制方向。",
      },
      "spy-hop": {
        name: "浮窥",
        description: "竖直身体，把头探出水面，然后再回到水中。",
      },
    },
    morphs: { normal: "原色", albino: "白化" },
  },
  ko: {
    name: "큰돌고래",
    behaviors: {
      leap: {
        name: "점프",
        description:
          "온몸이 물 위로 솟구쳐 호를 그리며 날고, 머리부터 다시 물에 들어간다. 여러 번 잇따라 뛰는 일이 많다.",
      },
      swim: {
        name: "헤엄치기",
        description:
          "꼬리지느러미를 위아래로 움직여 나아간다. 가슴지느러미는 주로 방향을 잡는 데 쓴다.",
      },
      "spy-hop": {
        name: "스파이호핑",
        description: "몸을 세워 머리를 물 밖으로 내밀었다가 다시 물속으로 돌아간다.",
      },
    },
    morphs: { normal: "노멀", albino: "알비노" },
  },
  es: {
    name: "Delfín mular",
    behaviors: {
      leap: {
        name: "Salto",
        description:
          "Sale del agua con todo el cuerpo, vuela en arco y vuelve a entrar de cabeza. A menudo salta varias veces seguidas.",
      },
      swim: {
        name: "Nadar",
        description:
          "Avanza moviendo la aleta caudal arriba y abajo. Las aletas pectorales le sirven sobre todo para dirigirse.",
      },
      "spy-hop": {
        name: "Espionaje",
        description: "Pone el cuerpo vertical, saca la cabeza del agua y vuelve a hundirse.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino" },
  },
  fr: {
    name: "Grand dauphin",
    behaviors: {
      leap: {
        name: "Saut",
        description:
          "Jaillit entièrement hors de l’eau, décrit un arc et y replonge la tête la première. Il saute souvent plusieurs fois de suite.",
      },
      swim: {
        name: "Nager",
        description:
          "Avance en battant de la nageoire caudale de haut en bas. Les nageoires pectorales servent surtout à se diriger.",
      },
      "spy-hop": {
        name: "Espionnage",
        description: "Se tient à la verticale, sort la tête de l’eau, puis redescend.",
      },
    },
    morphs: { normal: "Normal", albino: "Albinos" },
  },
  de: {
    name: "Großer Tümmler",
    behaviors: {
      leap: {
        name: "Sprung",
        description:
          "Schießt mit dem ganzen Körper aus dem Wasser, fliegt in einem Bogen und taucht mit dem Kopf voran wieder ein. Oft springt er mehrmals hintereinander.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Treibt sich mit Auf- und Abschlägen der Fluke voran. Die Brustflossen dienen vor allem zum Steuern.",
      },
      "spy-hop": {
        name: "Spyhopping",
        description:
          "Stellt den Körper senkrecht, hebt den Kopf aus dem Wasser und sinkt wieder zurück.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino" },
  },
  "pt-BR": {
    name: "Golfinho-nariz-de-garrafa",
    behaviors: {
      leap: {
        name: "Salto",
        description:
          "Sai da água com o corpo inteiro, voa em arco e volta a entrar de cabeça. Muitas vezes salta várias vezes seguidas.",
      },
      swim: {
        name: "Nadar",
        description:
          "Avança movendo a nadadeira caudal para cima e para baixo. As nadadeiras peitorais servem principalmente para dar a direção.",
      },
      "spy-hop": {
        name: "Espiar",
        description:
          "Fica com o corpo na vertical, põe a cabeça para fora da água e volta a afundar.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino" },
  },
};
