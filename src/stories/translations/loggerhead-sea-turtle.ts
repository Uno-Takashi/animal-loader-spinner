import type { LOGGERHEAD_SEA_TURTLE_INFO } from "../../reptiles/loggerhead-sea-turtle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const loggerheadSeaTurtle: SpeciesTranslations<typeof LOGGERHEAD_SEA_TURTLE_INFO> = {
  "zh-CN": {
    name: "红海龟",
    behaviors: {
      swim: {
        name: "游泳",
        description: "左右两只翼状前肢同时上下拍动来游泳，与四肢交替划水的淡水龟不同。",
      },
      breathe: {
        name: "浮出水面换气",
        description: "它用肺呼吸，因此必须浮到水面换气。一次潜水通常持续 15 至 30 分钟。",
      },
      crawl: {
        name: "爬上沙滩",
        description:
          "产卵季节，雌龟在夜间上岸，左右前肢交替向前，爬上沙滩。日本是北太平洋唯一的产卵地。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "붉은바다거북",
    behaviors: {
      swim: {
        name: "헤엄치기",
        description:
          "날개처럼 생긴 앞지느러미발을 양쪽 동시에 위아래로 저어 헤엄친다. 좌우 다리를 번갈아 젓는 민물거북과는 헤엄치는 방식이 다르다.",
      },
      breathe: {
        name: "수면에서 숨쉬기",
        description:
          "허파로 숨을 쉬므로 숨을 쉬려면 수면으로 올라와야 한다. 한 번의 잠수는 보통 15~30분 정도 이어진다.",
      },
      crawl: {
        name: "모래사장 기어오르기",
        description:
          "산란기의 암컷은 밤에 뭍으로 올라와 좌우 앞지느러미발을 번갈아 내디디며 모래사장을 기어오른다. 일본은 북태평양의 유일한 산란지다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tortuga boba",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada batiendo arriba y abajo las aletas delanteras, en forma de ala, las dos a la vez, a diferencia de las tortugas de agua dulce, que reman alternando las patas.",
      },
      breathe: {
        name: "Salir a respirar",
        description:
          "Respira con pulmones, así que tiene que subir a la superficie para tomar aire. Una inmersión típica dura entre 15 y 30 minutos.",
      },
      crawl: {
        name: "Arrastrarse por la playa",
        description:
          "En la época de puesta, la hembra sale del mar de noche y sube por la playa arrastrándose con las aletas delanteras, que mueve de forma alterna. Japón es la única zona de anidación de la especie en el Pacífico Norte.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Tortue caouanne",
    behaviors: {
      swim: {
        name: "Nager",
        description:
          "Nage en battant de haut en bas ses nageoires avant en forme d’ailes, les deux en même temps, contrairement aux tortues d’eau douce, qui rament en alternant les membres.",
      },
      breathe: {
        name: "Remonter respirer",
        description:
          "Elle respire avec des poumons et doit donc remonter à la surface pour respirer. Une plongée dure généralement de 15 à 30 minutes.",
      },
      crawl: {
        name: "Ramper sur la plage",
        description:
          "À la saison de ponte, la femelle vient à terre la nuit et remonte la plage en avançant tour à tour ses nageoires avant. Le Japon est le seul lieu de ponte du Pacifique Nord.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Unechte Karettschildkröte",
    behaviors: {
      swim: {
        name: "Schwimmen",
        description:
          "Schlägt die flügelartigen Vorderflossen gleichzeitig auf und ab, anders als Süßwasserschildkröten, die abwechselnd mit den Beinen rudern.",
      },
      breathe: {
        name: "Zum Atmen auftauchen",
        description:
          "Atmet mit Lungen und muss deshalb zum Luftholen an die Oberfläche kommen. Ein typischer Tauchgang dauert 15 bis 30 Minuten.",
      },
      crawl: {
        name: "Den Strand hinaufkriechen",
        description:
          "In der Nistzeit kommt das Weibchen nachts an Land und kriecht den Strand hinauf, wobei es die Vorderflossen abwechselnd vorsetzt. Japan ist das einzige Nistgebiet im Nordpazifik.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tartaruga-cabeçuda",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada batendo para cima e para baixo as nadadeiras dianteiras, em forma de asa, as duas ao mesmo tempo, ao contrário das tartarugas de água doce, que remam alternando as patas.",
      },
      breathe: {
        name: "Subir para respirar",
        description:
          "Respira com pulmões, por isso precisa subir à superfície para tomar ar. Um mergulho típico dura de 15 a 30 minutos.",
      },
      crawl: {
        name: "Subir pela praia",
        description:
          "Na época de desova, a fêmea sai do mar à noite e se arrasta praia acima, alternando as nadadeiras dianteiras. O Japão é o único local de desova da espécie no Pacífico Norte.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
