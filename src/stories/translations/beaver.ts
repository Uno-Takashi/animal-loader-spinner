import type { BEAVER_INFO } from "../../mammals/beaver.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const beaver: SpeciesTranslations<typeof BEAVER_INFO> = {
  "zh-CN": {
    name: "美洲河狸",
    behaviors: {
      gnaw: {
        name: "啃树",
        description:
          "用扁平的尾巴撑住身体，直起上身，前爪搭在树干上。它把头侧过来深深啃咬，再撕下一块木片。",
      },
      carry: {
        name: "搬运筑坝筑巢的材料",
        description:
          "用后腿直立行走，前爪把泥土和树枝抵在下巴下面搬运。扁平的尾巴拖在身后，既保持平衡又支撑身体。",
      },
    },
    morphs: { brown: "棕色", blond: "浅金色", black: "黑色" },
  },
  ko: {
    name: "아메리카비버",
    behaviors: {
      gnaw: {
        name: "나무 갉기",
        description:
          "납작한 꼬리로 몸을 받치고 일어나 앉아 앞발을 나무줄기에 댄다. 머리를 옆으로 기울여 깊이 갉고, 나무 조각을 뜯어낸다.",
      },
      carry: {
        name: "댐과 집의 재료 나르기",
        description:
          "뒷발로 서서 걸으며, 흙과 나뭇가지를 앞발로 턱에 받쳐 나른다. 뒤로 끌리는 납작한 꼬리가 균형을 잡고 몸을 받쳐 준다.",
      },
    },
    morphs: { brown: "갈색", blond: "금빛", black: "검은색" },
  },
  es: {
    name: "Castor americano",
    behaviors: {
      gnaw: {
        name: "Roer un árbol",
        description:
          "Se yergue apoyado en la cola plana, con las patas delanteras contra el tronco. Ladea la cabeza, muerde hondo y arranca una astilla.",
      },
      carry: {
        name: "Llevar material para la presa y la madriguera",
        description:
          "Camina erguido sobre las patas traseras, con tierra y ramas que sujeta contra la barbilla con las delanteras. La cola plana, que arrastra detrás, le sirve de contrapeso y de apoyo.",
      },
    },
    morphs: { brown: "Marrón", blond: "Rubio", black: "Negro" },
  },
  fr: {
    name: "Castor du Canada",
    behaviors: {
      gnaw: {
        name: "Ronger un arbre",
        description:
          "Il se redresse, calé sur sa queue plate, les pattes avant contre le tronc. Il penche la tête sur le côté, mord profondément et arrache un copeau.",
      },
      carry: {
        name: "Porter des matériaux pour le barrage et la hutte",
        description:
          "Il marche debout sur les pattes arrière, en serrant de la terre et des branches contre son menton avec les pattes avant. Sa queue plate, qui traîne derrière lui, sert de contrepoids et d’appui.",
      },
    },
    morphs: { brown: "Brun", blond: "Blond", black: "Noir" },
  },
  de: {
    name: "Kanadischer Biber",
    behaviors: {
      gnaw: {
        name: "Einen Baum benagen",
        description:
          "Richtet sich am Stamm auf, gestützt auf den platten Schwanz, die Vorderpfoten an der Rinde. Er legt den Kopf schräg, beißt tief hinein und reißt einen Span heraus.",
      },
      carry: {
        name: "Baumaterial für Damm und Burg tragen",
        description:
          "Geht aufrecht auf den Hinterbeinen und drückt mit den Vorderpfoten Erde und Äste ans Kinn. Der platte Schwanz schleift hinterher und dient als Gegengewicht und Stütze.",
      },
    },
    morphs: { brown: "Braun", blond: "Blond", black: "Schwarz" },
  },
  "pt-BR": {
    name: "Castor-americano",
    behaviors: {
      gnaw: {
        name: "Roer uma árvore",
        description:
          "Ergue-se apoiado na cauda achatada, com as patas dianteiras no tronco. Inclina a cabeça para o lado, morde fundo e arranca uma lasca.",
      },
      carry: {
        name: "Levar material para a represa e a toca",
        description:
          "Anda ereto sobre as patas traseiras, segurando terra e galhos contra o queixo com as dianteiras. A cauda achatada se arrasta atrás e serve de contrapeso e de apoio.",
      },
    },
    morphs: { brown: "Marrom", blond: "Loiro", black: "Preto" },
  },
};
