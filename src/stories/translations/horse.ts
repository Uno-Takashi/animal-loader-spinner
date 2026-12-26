import type { HORSE_INFO } from "../../mammals/horse.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const horse: SpeciesTranslations<typeof HORSE_INFO> = {
  "zh-CN": {
    name: "马",
    behaviors: {
      gallop: {
        name: "袭步奔跑",
        description: "马最快的步法。四蹄依次着地，后蹄先落，前蹄后落，随后有一瞬间四蹄全部腾空。",
      },
      graze: {
        name: "吃草",
        description: "低下头吃草。自由放牧的马一天中有一半以上的时间在进食。",
      },
    },
    morphs: {
      bay: "骝毛",
      chestnut: "栗毛",
      black: "黑毛",
      grey: "青毛",
      palomino: "帕洛米诺",
      pinto: "花马",
    },
  },
  ko: {
    name: "말",
    behaviors: {
      gallop: {
        name: "전력 질주",
        description:
          "말의 가장 빠른 걸음걸이. 뒷발부터 앞발까지 네 발이 차례로 땅에 닿고, 이어서 네 발이 모두 공중에 뜨는 순간이 있다.",
      },
      graze: {
        name: "풀 뜯기",
        description:
          "머리를 숙여 풀을 뜯는다. 자유롭게 풀을 뜯으며 사는 말은 하루의 절반 이상을 먹으며 보낸다.",
      },
    },
    morphs: {
      bay: "갈색",
      chestnut: "밤색",
      black: "검은색",
      grey: "회색",
      palomino: "팔로미노",
      pinto: "얼룩",
    },
  },
  es: {
    name: "Caballo",
    behaviors: {
      gallop: {
        name: "Galopar",
        description:
          "Es su aire más rápido. Los cuatro cascos tocan el suelo uno tras otro, primero los de atrás, y después hay un instante con los cuatro en el aire.",
      },
      graze: {
        name: "Pastar",
        description:
          "Baja la cabeza y come hierba. Los caballos que pastan en libertad pasan más de la mitad del día comiendo.",
      },
    },
    morphs: {
      bay: "Castaño",
      chestnut: "Alazán",
      black: "Negro",
      grey: "Tordo",
      palomino: "Palomino",
      pinto: "Pío",
    },
  },
  fr: {
    name: "Cheval",
    behaviors: {
      gallop: {
        name: "Galoper",
        description:
          "Son allure la plus rapide. Les quatre sabots touchent le sol l’un après l’autre, les postérieurs d’abord, puis vient un instant où tous les quatre sont en l’air.",
      },
      graze: {
        name: "Brouter",
        description:
          "Baisse la tête et broute l’herbe. Les chevaux qui paissent en liberté passent plus de la moitié de la journée à manger.",
      },
    },
    morphs: {
      bay: "Bai",
      chestnut: "Alezan",
      black: "Noir",
      grey: "Gris",
      palomino: "Palomino",
      pinto: "Pie",
    },
  },
  de: {
    name: "Pferd",
    behaviors: {
      gallop: {
        name: "Galoppieren",
        description:
          "Seine schnellste Gangart. Die vier Hufe setzen nacheinander auf, die hinteren zuerst, und dann sind einen Augenblick lang alle vier in der Luft.",
      },
      graze: {
        name: "Grasen",
        description:
          "Senkt den Kopf und frisst Gras. Frei lebende, grasende Pferde verbringen mehr als die Hälfte des Tages mit Fressen.",
      },
    },
    morphs: {
      bay: "Brauner",
      chestnut: "Fuchs",
      black: "Rappe",
      grey: "Schimmel",
      palomino: "Palomino",
      pinto: "Schecke",
    },
  },
  "pt-BR": {
    name: "Cavalo",
    behaviors: {
      gallop: {
        name: "Galopar",
        description:
          "É a sua andadura mais rápida. Os quatro cascos tocam o chão um após o outro, primeiro os de trás, e depois há um instante com os quatro no ar.",
      },
      graze: {
        name: "Pastar",
        description:
          "Abaixa a cabeça e come capim. Cavalos que pastam em liberdade passam mais da metade do dia comendo.",
      },
    },
    morphs: {
      bay: "Castanho",
      chestnut: "Alazão",
      black: "Preto",
      grey: "Tordilho",
      palomino: "Palomino",
      pinto: "Pampa",
    },
  },
};
