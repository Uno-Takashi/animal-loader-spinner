import type { WHITE_RHINOCEROS_INFO } from "../../mammals/white-rhinoceros.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const whiteRhinoceros: SpeciesTranslations<typeof WHITE_RHINOCEROS_INFO> = {
  "zh-CN": {
    name: "白犀",
    behaviors: {
      rub: {
        name: "在树桩上蹭脸",
        description:
          "泡过泥浴之后，把脸贴在树桩上蹭，干泥碎屑纷纷落下。犀牛会连续多年使用同一个树桩，木头被磨得光滑。",
      },
      oxpecker: {
        name: "背上的牛椋鸟",
        description:
          "低着头吃草，一只红嘴牛椋鸟沿着它的背往前跳，啄它的耳朵。这种鸟在犀牛身上爬来爬去，甚至钻进耳朵里，啄食蜱虫和昆虫。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "흰코뿔소",
    behaviors: {
      rub: {
        name: "그루터기에 얼굴 비비기",
        description:
          "진흙 목욕을 한 뒤 그루터기에 얼굴을 비빈다. 마른 진흙 부스러기가 떨어진다. 코뿔소들은 같은 그루터기를 여러 해 동안 쓰며, 나무는 매끈해진다.",
      },
      oxpecker: {
        name: "등 위의 소등쪼기새",
        description:
          "머리를 낮추고 풀을 뜯는 동안 붉은부리소등쪼기새가 등을 따라 깡충깡충 뛰어가 귀를 쫀다. 이 새는 코뿔소의 몸 위를, 귓속까지 돌아다니며 진드기와 벌레를 잡아먹는다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Rinoceronte blanco",
    behaviors: {
      rub: {
        name: "Frotarse la cara contra un tocón",
        description:
          "Tras un baño de barro se frota la cara contra un tocón y caen trocitos de barro seco. Los rinocerontes usan los mismos tocones durante años, hasta que la madera queda lisa.",
      },
      oxpecker: {
        name: "Un picabueyes en el lomo",
        description:
          "Pasta con la cabeza baja mientras un picabueyes piquirrojo salta por su lomo y le picotea la oreja. El ave trepa por los rinocerontes, incluso dentro de sus orejas, y les quita garrapatas e insectos.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Rhinocéros blanc",
    behaviors: {
      rub: {
        name: "Se frotter la face contre une souche",
        description:
          "Après un bain de boue, il se frotte la face contre une souche, et des petits morceaux de boue séchée tombent. Les rhinocéros se servent des mêmes souches pendant des années, jusqu’à ce que le bois soit lisse.",
      },
      oxpecker: {
        name: "Un piquebœuf sur le dos",
        description:
          "Broute la tête basse pendant qu’un piquebœuf à bec rouge sautille sur son dos et lui picore l’oreille. L’oiseau grimpe sur les rhinocéros, jusque dans leurs oreilles, et en retire tiques et insectes.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Breitmaulnashorn",
    behaviors: {
      rub: {
        name: "Gesicht am Baumstumpf reiben",
        description:
          "Nach einem Schlammbad reibt es das Gesicht an einem Baumstumpf, und Krümel aus trockenem Schlamm fallen herab. Nashörner nutzen dieselben Stümpfe jahrelang, bis das Holz glatt ist.",
      },
      oxpecker: {
        name: "Madenhacker auf dem Rücken",
        description:
          "Grast mit gesenktem Kopf, während ein Rotschnabel-Madenhacker über seinen Rücken hüpft und an seinem Ohr pickt. Der Vogel klettert auf Nashörnern herum, sogar bis in ihre Ohren, und pickt Zecken und Insekten ab.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Rinoceronte-branco",
    behaviors: {
      rub: {
        name: "Esfregar a cara num toco",
        description:
          "Depois de um banho de lama, esfrega a cara num toco, e caem pedacinhos de lama seca. Os rinocerontes usam os mesmos tocos durante anos, até a madeira ficar lisa.",
      },
      oxpecker: {
        name: "Um pica-bois nas costas",
        description:
          "Pasta com a cabeça baixa enquanto um pica-bois-de-bico-vermelho salta por suas costas e bica sua orelha. A ave anda pelo corpo dos rinocerontes, até dentro das orelhas, e tira carrapatos e insetos.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
