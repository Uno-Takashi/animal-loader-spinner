import type { ASIAN_SWALLOWTAIL_INFO } from "../../insects/asian-swallowtail.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const asianSwallowtail: SpeciesTranslations<typeof ASIAN_SWALLOWTAIL_INFO> = {
  "zh-CN": {
    name: "柑橘凤蝶",
    behaviors: {
      "egg-laying": {
        name: "产卵",
        description:
          "雌蝶用前足拍打柑橘叶，尝出幼虫能不能吃；能吃的话，就把腹部弯向叶片，粘上一粒卵。",
      },
      sip: {
        name: "吸食花蜜",
        description: "停在花上，用长长的喙吸食花蜜，糖的味道在喙的内侧感知。",
      },
      flutter: {
        name: "翩翩飞舞",
        description:
          "把宽大的翅膀向下扇，再在背上合拢，如此飞行。雄蝶寻找雌蝶时，常沿着树丛的枝叶按固定路线飞行。",
      },
    },
    morphs: { summer: "夏型", spring: "春型" },
  },
  ko: {
    name: "호랑나비",
    behaviors: {
      "egg-laying": {
        name: "알 낳기",
        description:
          "암컷은 앞다리로 귤나무 잎을 두드려 애벌레가 먹을 수 있는 잎인지 맛본 뒤, 배를 잎 쪽으로 구부려 알을 하나 붙인다.",
      },
      sip: {
        name: "꿀 빨기",
        description: "꽃에 앉아 긴 대롱 모양의 입으로 꿀을 빤다. 단맛은 입 안쪽에서 느낀다.",
      },
      flutter: {
        name: "팔랑팔랑 날기",
        description:
          "커다란 날개를 아래로 쳤다가 등 위에서 다시 모으며 난다. 암컷을 찾는 수컷은 나뭇잎을 따라 정해진 길로 나는 일이 많다.",
      },
    },
    morphs: { summer: "여름형", spring: "봄형" },
  },
  es: {
    name: "Mariposa de cola de golondrina asiática",
    behaviors: {
      "egg-laying": {
        name: "Puesta de un huevo",
        description:
          "La hembra tamborilea con las patas delanteras sobre una hoja de cítrico para saber por el gusto si las orugas pueden comerla; luego curva el abdomen hacia la hoja y pega un huevo.",
      },
      sip: {
        name: "Beber néctar",
        description:
          "Posada en una flor, bebe néctar con su larga espiritrompa, que percibe el azúcar por dentro.",
      },
      flutter: {
        name: "Vuelo aleteante",
        description:
          "Vuela bajando sus grandes alas y cerrándolas de nuevo sobre el dorso. Los machos que buscan hembra suelen seguir una ruta fija junto al follaje de los árboles.",
      },
    },
    morphs: { summer: "Forma de verano", spring: "Forma de primavera" },
  },
  fr: {
    name: "Machaon asiatique",
    behaviors: {
      "egg-laying": {
        name: "Ponte d’un œuf",
        description:
          "La femelle tambourine sur une feuille d’agrume avec ses pattes avant pour goûter si les chenilles peuvent la manger, puis recourbe l’abdomen vers la feuille et y colle un œuf.",
      },
      sip: {
        name: "Boire du nectar",
        description:
          "Posé sur une fleur, il boit le nectar avec sa longue trompe, qui perçoit le sucre à l’intérieur.",
      },
      flutter: {
        name: "Vol papillonnant",
        description:
          "Vole en abaissant ses grandes ailes, puis en les refermant au-dessus du dos. Les mâles en quête d’une femelle suivent souvent un trajet fixe le long du feuillage des arbres.",
      },
    },
    morphs: { summer: "Forme d’été", spring: "Forme de printemps" },
  },
  de: {
    name: "Japanischer Schwalbenschwanz",
    behaviors: {
      "egg-laying": {
        name: "Eiablage",
        description:
          "Das Weibchen trommelt mit den Vorderbeinen auf ein Zitrusblatt und schmeckt so, ob die Raupen es fressen können. Dann krümmt es den Hinterleib zum Blatt und heftet ein Ei an.",
      },
      sip: {
        name: "Nektar saugen",
        description:
          "Sitzt auf einer Blüte und saugt mit dem langen Rüssel Nektar. Den Zucker schmeckt er im Inneren des Rüssels.",
      },
      flutter: {
        name: "Flatterflug",
        description:
          "Fliegt, indem er die großen Flügel nach unten schlägt und über dem Rücken wieder schließt. Männchen auf der Suche nach Weibchen fliegen oft eine feste Route am Laub der Bäume entlang.",
      },
    },
    morphs: { summer: "Sommerform", spring: "Frühjahrsform" },
  },
  "pt-BR": {
    name: "Borboleta-cauda-de-andorinha-asiática",
    behaviors: {
      "egg-laying": {
        name: "Postura de um ovo",
        description:
          "A fêmea tamborila com as patas dianteiras numa folha de citros para sentir pelo gosto se as lagartas podem comê-la; depois curva o abdômen até a folha e cola um ovo.",
      },
      sip: {
        name: "Beber néctar",
        description:
          "Pousada numa flor, bebe néctar com a longa espirotromba, que sente o açúcar por dentro.",
      },
      flutter: {
        name: "Voo esvoaçante",
        description:
          "Voa baixando as grandes asas e fechando-as de novo sobre o dorso. Os machos à procura de fêmeas costumam seguir uma rota fixa junto à folhagem das árvores.",
      },
    },
    morphs: { summer: "Forma de verão", spring: "Forma de primavera" },
  },
};
