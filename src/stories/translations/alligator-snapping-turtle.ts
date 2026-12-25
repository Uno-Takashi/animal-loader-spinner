import type { ALLIGATOR_SNAPPING_TURTLE_INFO } from "../../reptiles/alligator-snapping-turtle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const alligatorSnappingTurtle: SpeciesTranslations<typeof ALLIGATOR_SNAPPING_TURTLE_INFO> = {
  "zh-CN": {
    name: "大鳄龟",
    behaviors: {
      lure: {
        name: "用舌头诱鱼",
        description: "白天一动不动地趴在水底，张开大嘴，扭动舌头上形似蠕虫的突起，引诱鱼儿靠近。",
      },
      snap: { name: "猛然咬合", description: "猎物靠近诱饵时，张开的大嘴便迅猛有力地合上。" },
      walk: {
        name: "水底行走",
        description: "很少游泳，靠在水底缓慢行走来移动。白天躲藏，夜间活动。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "악어거북",
    behaviors: {
      lure: {
        name: "혀로 먹이 꾀기",
        description:
          "낮에는 물속 바닥에서 입을 크게 벌린 채 꼼짝하지 않고, 혀에 달린 지렁이 모양의 돌기를 꿈틀거려 물고기를 꾀어 들인다.",
      },
      snap: {
        name: "입을 덥석 다물기",
        description: "먹이가 혀의 돌기에 다가오면 벌리고 있던 입을 매우 빠르고 힘차게 다문다.",
      },
      walk: {
        name: "물속 바닥 걷기",
        description:
          "헤엄치는 일은 드물고, 물속 바닥을 천천히 걸어서 이동한다. 낮에는 숨어 지내고 밤에 활동한다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tortuga aligátor",
    behaviors: {
      lure: {
        name: "Atraer con el señuelo",
        description:
          "De día permanece inmóvil en el fondo, con las mandíbulas abiertas, y agita el apéndice con forma de gusano que tiene en la lengua para atraer a los peces.",
      },
      snap: {
        name: "Cerrar las mandíbulas",
        description:
          "Cuando una presa se acerca al señuelo, cierra la boca de golpe, con gran rapidez y fuerza.",
      },
      walk: {
        name: "Caminar por el fondo",
        description:
          "Rara vez nada: se desplaza caminando despacio por el fondo. Se esconde de día y está activa de noche.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Tortue alligator",
    behaviors: {
      lure: {
        name: "Appâter avec la langue",
        description:
          "Le jour, elle reste immobile au fond de l’eau, la gueule grande ouverte, et agite l’appendice en forme de ver de sa langue pour attirer les poissons.",
      },
      snap: {
        name: "Refermer la gueule",
        description:
          "Quand une proie s’approche du leurre, elle referme sa gueule béante avec beaucoup de rapidité et de force.",
      },
      walk: {
        name: "Marcher au fond de l’eau",
        description:
          "Elle nage rarement et se déplace en marchant lentement au fond de l’eau. Elle se cache le jour et est active la nuit.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Geierschildkröte",
    behaviors: {
      lure: {
        name: "Beute anlocken",
        description:
          "Liegt tagsüber mit weit geöffnetem Maul reglos am Grund und bewegt den wurmartigen Fortsatz auf der Zunge, um Fische anzulocken.",
      },
      snap: {
        name: "Zuschnappen",
        description:
          "Kommt Beute dem Köder nahe, schließt sich das aufgerissene Maul blitzschnell und mit großer Kraft.",
      },
      walk: {
        name: "Über den Grund laufen",
        description:
          "Schwimmt nur selten und bewegt sich meist langsam laufend über den Grund. Tagsüber versteckt sie sich, nachts ist sie aktiv.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tartaruga-aligátor",
    behaviors: {
      lure: {
        name: "Atrair presas com a língua",
        description:
          "De dia, fica imóvel no fundo com a boca bem aberta e agita o apêndice em forma de verme que tem na língua para atrair peixes.",
      },
      snap: {
        name: "Fechar a boca de repente",
        description:
          "Quando a presa se aproxima da isca, fecha a boca escancarada com grande velocidade e força.",
      },
      walk: {
        name: "Andar no fundo",
        description:
          "Raramente nada; desloca-se andando devagar no fundo. Fica escondida de dia e é ativa à noite.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
