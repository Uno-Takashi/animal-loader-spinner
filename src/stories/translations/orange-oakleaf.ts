import type { ORANGE_OAKLEAF_INFO } from "../../insects/orange-oakleaf.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const orangeOakleaf: SpeciesTranslations<typeof ORANGE_OAKLEAF_INFO> = {
  "zh-CN": {
    name: "枯叶蛱蝶",
    behaviors: {
      "wing-open": {
        name: "展翅",
        description:
          "合上翅膀时看上去就是一片枯叶，张开后露出蓝底和橙色的宽带。清晨头朝下停在枝干上，阳光弱时常把翅膀完全展开晒太阳。",
      },
      "sap-feed": {
        name: "吸食树液",
        description:
          "用细长的喙吸食树上渗出的汁液。一动不动地吸食时，翅膀合拢，像一片枯叶；有时则有节奏地一开一合。",
      },
    },
    morphs: { scrambled: "斑驳型", plain: "素色型" },
  },
  ko: {
    name: "가랑잎나비",
    behaviors: {
      "wing-open": {
        name: "날개 펴기",
        description:
          "날개를 접으면 영락없는 마른 잎이지만, 펴면 파란 바탕에 주황색 띠가 드러난다. 아침에는 머리를 아래로 하고 줄기에 앉으며, 햇빛이 약하면 날개를 활짝 펴고 볕을 쬐는 일이 많다.",
      },
      "sap-feed": {
        name: "나무즙 빨기",
        description:
          "나무에서 배어 나오는 즙을 긴 대롱 모양의 입으로 빤다. 가만히 빠는 동안에는 날개를 접어 마른 잎처럼 보이고, 때로는 날개를 규칙적으로 폈다 접었다 한다.",
      },
    },
    morphs: { scrambled: "얼룩무늬형", plain: "민무늬형" },
  },
  es: {
    name: "Mariposa hoja seca",
    behaviors: {
      "wing-open": {
        name: "Abrir las alas",
        description:
          "Con las alas cerradas parece una hoja seca; abiertas, son azules con una banda naranja. Por la mañana se posa cabeza abajo en un tallo y, si el sol es débil, suele calentarse con las alas extendidas del todo.",
      },
      "sap-feed": {
        name: "Beber savia",
        description:
          "Bebe con su larga espiritrompa la savia que rezuma un árbol. Mientras bebe sin moverse, tiene las alas cerradas como una hoja seca; otras veces las abre y las cierra con ritmo.",
      },
    },
    morphs: { scrambled: "Jaspeada", plain: "Lisa" },
  },
  fr: {
    name: "Papillon feuille orangé",
    behaviors: {
      "wing-open": {
        name: "Ouvrir les ailes",
        description:
          "Ailes fermées, on dirait une feuille morte ; ouvertes, elles sont bleues avec une bande orange. Le matin, il se pose la tête en bas sur une tige et, si le soleil est faible, il se chauffe souvent les ailes grandes ouvertes.",
      },
      "sap-feed": {
        name: "Boire la sève",
        description:
          "Boit avec sa longue trompe la sève qui suinte d’un arbre. Tant qu’il boit sans bouger, ses ailes sont fermées comme une feuille morte ; à d’autres moments, il les ouvre et les ferme en rythme.",
      },
    },
    morphs: { scrambled: "Marbré", plain: "Uni" },
  },
  de: {
    name: "Indischer Blattschmetterling",
    behaviors: {
      "wing-open": {
        name: "Flügel öffnen",
        description:
          "Mit geschlossenen Flügeln sieht er aus wie ein welkes Blatt; offen sind sie blau mit einem orangefarbenen Band. Morgens setzt er sich kopfüber an einen Stängel, und bei schwacher Sonne wärmt er sich oft mit ganz ausgebreiteten Flügeln.",
      },
      "sap-feed": {
        name: "Baumsaft saugen",
        description:
          "Saugt mit seinem langen Rüssel den Saft, der aus einem Baum quillt. Solange er reglos trinkt, sind die Flügel geschlossen wie ein welkes Blatt; zu anderen Zeiten öffnet und schließt er sie im Takt.",
      },
    },
    morphs: { scrambled: "Gescheckt", plain: "Einfarbig" },
  },
  "pt-BR": {
    name: "Borboleta-folha",
    behaviors: {
      "wing-open": {
        name: "Abrir as asas",
        description:
          "Com as asas fechadas, parece uma folha seca; abertas, elas são azuis com uma faixa laranja. De manhã, pousa de cabeça para baixo num caule e, com sol fraco, costuma se aquecer com as asas totalmente abertas.",
      },
      "sap-feed": {
        name: "Beber seiva",
        description:
          "Bebe com a longa espirotromba a seiva que escorre de uma árvore. Enquanto bebe sem se mexer, fica com as asas fechadas como uma folha seca; em outros momentos, abre e fecha as asas em ritmo.",
      },
    },
    morphs: { scrambled: "Mesclada", plain: "Lisa" },
  },
};
