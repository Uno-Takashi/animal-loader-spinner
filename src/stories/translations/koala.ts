import type { KOALA_INFO } from "../../mammals/koala.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const koala: SpeciesTranslations<typeof KOALA_INFO> = {
  "zh-CN": {
    name: "树袋熊（考拉）",
    behaviors: {
      sleep: {
        name: "睡觉",
        description: "把臀部卡在树杈里，抱着树干睡觉。一天有19至20小时坐着或睡着。",
      },
      eat: {
        name: "吃桉树叶",
        description: "用门牙咬下桉树叶，再用臼齿磨碎。",
      },
    },
    morphs: { northern: "北部型（灰色）", southern: "南部型（褐色）", albino: "白化" },
  },
  ko: {
    name: "코알라",
    behaviors: {
      sleep: {
        name: "잠자기",
        description:
          "나무 갈래에 엉덩이를 끼우고 줄기를 끌어안은 채 잔다. 하루 19~20시간을 앉아 있거나 자면서 보낸다.",
      },
      eat: {
        name: "유칼립투스 먹기",
        description: "앞니로 유칼립투스 잎을 물어뜯고 어금니로 갈아 먹는다.",
      },
    },
    morphs: { northern: "북부형(회색)", southern: "남부형(갈색)", albino: "알비노" },
  },
  es: {
    name: "Koala",
    behaviors: {
      sleep: {
        name: "Dormir",
        description:
          "Duerme encajado en la horquilla de un árbol, abrazado al tronco. Pasa entre 19 y 20 horas al día sentado o durmiendo.",
      },
      eat: {
        name: "Comer eucalipto",
        description: "Arranca una hoja de eucalipto con los incisivos y la tritura con las muelas.",
      },
    },
    morphs: { northern: "Del norte (gris)", southern: "Del sur (pardo)", albino: "Albino" },
  },
  fr: {
    name: "Koala",
    behaviors: {
      sleep: {
        name: "Dormir",
        description:
          "Dort calé dans la fourche d’un arbre, les bras autour du tronc. Il passe 19 à 20 heures par jour assis ou endormi.",
      },
      eat: {
        name: "Manger de l’eucalyptus",
        description:
          "Coupe une feuille d’eucalyptus avec ses incisives et la broie avec ses molaires.",
      },
    },
    morphs: { northern: "Du nord (gris)", southern: "Du sud (brun)", albino: "Albinos" },
  },
  de: {
    name: "Koala",
    behaviors: {
      sleep: {
        name: "Schlafen",
        description:
          "Schläft in eine Astgabel geklemmt und umarmt dabei den Stamm. 19 bis 20 Stunden am Tag verbringt er sitzend oder schlafend.",
      },
      eat: {
        name: "Eukalyptus fressen",
        description:
          "Beißt mit den Schneidezähnen ein Eukalyptusblatt ab und zermahlt es mit den Backenzähnen.",
      },
    },
    morphs: { northern: "Nördlich (grau)", southern: "Südlich (braun)", albino: "Albino" },
  },
  "pt-BR": {
    name: "Coala",
    behaviors: {
      sleep: {
        name: "Dormir",
        description:
          "Dorme encaixado na forquilha de uma árvore, abraçado ao tronco. Passa entre 19 e 20 horas por dia sentado ou dormindo.",
      },
      eat: {
        name: "Comer eucalipto",
        description: "Corta uma folha de eucalipto com os incisivos e a tritura com os molares.",
      },
    },
    morphs: { northern: "Do norte (cinza)", southern: "Do sul (marrom)", albino: "Albino" },
  },
};
