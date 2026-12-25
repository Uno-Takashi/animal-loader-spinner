import type { JAPANESE_POND_TURTLE_INFO } from "../../reptiles/japanese-pond-turtle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japanesePondTurtle: SpeciesTranslations<typeof JAPANESE_POND_TURTLE_INFO> = {
  "zh-CN": {
    name: "日本石龟",
    behaviors: {
      bask: {
        name: "晒背",
        description:
          "天气晴朗时，会爬到水边的石头和浮木上晒太阳。晒背的龟会把脖子和四肢完全伸展开。",
      },
      swim: {
        name: "游泳",
        description:
          "用四肢划水游动，蹼一直延伸到趾尖。淡水龟以对角的前肢和后肢为一组，两组交替划水。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "일본돌거북",
    behaviors: {
      bask: {
        name: "일광욕하기",
        description:
          "맑은 날이면 물가의 돌이나 떠내려온 나무 위에 올라 햇볕을 쬔다. 일광욕하는 거북은 목과 네 다리를 한껏 뻗은 자세를 취한다.",
      },
      swim: {
        name: "헤엄치기",
        description:
          "발가락 끝까지 물갈퀴가 있는 네 다리로 물을 저어 헤엄친다. 민물거북은 대각선에 있는 앞다리와 뒷다리를 한 쌍으로 묶어, 두 쌍을 번갈아 젓는다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tortuga de estanque japonesa",
    behaviors: {
      bask: {
        name: "Tomar el sol",
        description:
          "Los días soleados toma el sol sobre las piedras de la orilla y los troncos varados. Al tomar el sol, las tortugas mantienen el cuello y las patas completamente estirados.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando con las cuatro patas, palmeadas hasta la punta de los dedos. Las tortugas de agua dulce mueven cada pata delantera junto con la trasera opuesta y alternan los dos pares.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Émyde du Japon",
    behaviors: {
      bask: {
        name: "Se chauffer au soleil",
        description:
          "Les jours de beau temps, elle prend le soleil sur les pierres et le bois flotté au bord de l’eau. Les tortues qui se chauffent gardent le cou et les membres complètement étirés.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage en pagayant avec ses quatre membres, palmés jusqu’au bout des doigts. Les tortues d’eau douce associent chaque membre avant au membre arrière opposé et actionnent les deux paires en alternance.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Japanische Sumpfschildkröte",
    behaviors: {
      bask: {
        name: "Sich sonnen",
        description:
          "Sonnt sich an sonnigen Tagen auf Steinen und Treibholz am Wasser. Schildkröten halten beim Sonnen Hals und Beine ganz ausgestreckt.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Paddelt mit allen vier Beinen, deren Schwimmhäute bis zu den Zehenspitzen reichen. Bei Süßwasserschildkröten bildet jedes Vorderbein ein Paar mit dem gegenüberliegenden Hinterbein; die beiden Paare schlagen abwechselnd.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tartaruga-de-lagoa-japonesa",
    behaviors: {
      bask: {
        name: "Tomar sol",
        description:
          "Em dias ensolarados, toma sol sobre as pedras da margem e troncos encalhados. Ao tomar sol, as tartarugas mantêm o pescoço e as patas totalmente esticados.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando com as quatro patas, que têm membranas até a ponta dos dedos. As tartarugas de água doce movem cada pata dianteira junto com a traseira do lado oposto e alternam as remadas dos dois pares.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
