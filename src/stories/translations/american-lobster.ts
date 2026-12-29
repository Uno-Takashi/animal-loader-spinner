import type { AMERICAN_LOBSTER_INFO } from "../../crustaceans/american-lobster.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const americanLobster: SpeciesTranslations<typeof AMERICAN_LOBSTER_INFO> = {
  "zh-CN": {
    name: "美洲螯龙虾",
    behaviors: {
      bulldoze: {
        name: "把沙子推出洞外",
        description:
          "夜里像推土机一样，把巢穴里的沙子和碎屑推到外面，暴风雨过后尤其常见。负责推的是嘴边的足和靠前的步足。",
      },
      "claw-spread": {
        name: "张开大螯威吓",
        description:
          "抬高身体，把一对大螯向两侧张开，威吓对手。有别的龙虾靠近时，它也会到巢穴外面这样做。",
      },
    },
    morphs: { normal: "原色", blue: "蓝色", yellow: "黄色", calico: "花斑", split: "左右双色" },
  },
  ko: {
    name: "미국바닷가재",
    behaviors: {
      bulldoze: {
        name: "굴의 모래 밀어내기",
        description:
          "밤에 굴 안의 모래와 부스러기를 불도저처럼 밖으로 밀어낸다. 폭풍이 지나간 뒤에 특히 자주 볼 수 있다. 입 주위의 다리와 앞쪽 걷는다리로 민다.",
      },
      "claw-spread": {
        name: "집게발을 벌려 위협하기",
        description:
          "몸을 들어 올리고 커다란 집게발을 양옆으로 넓게 벌려 상대를 위협한다. 다른 바닷가재가 다가오면 굴 밖에 나와서 하기도 한다.",
      },
    },
    morphs: {
      normal: "노멀",
      blue: "파란색",
      yellow: "노란색",
      calico: "캘리코",
      split: "좌우 2색",
    },
  },
  es: {
    name: "Bogavante americano",
    behaviors: {
      bulldoze: {
        name: "Sacar la arena",
        description:
          "De noche empuja la arena y los restos fuera de su refugio como un bulldozer, sobre todo después de las tormentas. Empuja con las patas que rodean la boca y con las primeras patas marchadoras.",
      },
      "claw-spread": {
        name: "Abrir las pinzas",
        description:
          "Levanta el cuerpo y abre mucho sus grandes pinzas para amenazar a un rival. A veces lo hace fuera de su refugio cuando se acerca otro bogavante.",
      },
    },
    morphs: {
      normal: "Normal",
      blue: "Azul",
      yellow: "Amarillo",
      calico: "Cálico",
      split: "Bicolor",
    },
  },
  fr: {
    name: "Homard américain",
    behaviors: {
      bulldoze: {
        name: "Pousser le sable dehors",
        description:
          "La nuit, pousse le sable et les débris hors de son abri comme un bulldozer, surtout après les tempêtes. Ce sont les pattes autour de la bouche et les premières pattes marcheuses qui poussent.",
      },
      "claw-spread": {
        name: "Écarter les pinces",
        description:
          "Soulève son corps et écarte largement ses grandes pinces pour menacer un adversaire. Il le fait parfois hors de son abri, quand un autre homard s’approche.",
      },
    },
    morphs: {
      normal: "Normal",
      blue: "Bleu",
      yellow: "Jaune",
      calico: "Calico",
      split: "Bicolore",
    },
  },
  de: {
    name: "Amerikanischer Hummer",
    behaviors: {
      bulldoze: {
        name: "Sand hinausschieben",
        description:
          "Schiebt nachts wie ein Bulldozer Sand und Schutt aus seinem Unterschlupf, besonders nach Stürmen. Geschoben wird mit den Beinen am Mund und den vorderen Laufbeinen.",
      },
      "claw-spread": {
        name: "Scheren spreizen",
        description:
          "Hebt den Körper und spreizt die großen Scheren weit, um einem Gegner zu drohen. Manchmal tut er das vor seinem Unterschlupf, wenn sich ein anderer Hummer nähert.",
      },
    },
    morphs: {
      normal: "Normal",
      blue: "Blau",
      yellow: "Gelb",
      calico: "Calico",
      split: "Zweifarbig",
    },
  },
  "pt-BR": {
    name: "Lagosta-americana",
    behaviors: {
      bulldoze: {
        name: "Empurrar a areia para fora",
        description:
          "À noite, empurra a areia e os detritos para fora do abrigo como um buldôzer, principalmente depois de tempestades. Quem empurra são as patas ao redor da boca e as primeiras patas locomotoras.",
      },
      "claw-spread": {
        name: "Abrir as pinças",
        description:
          "Ergue o corpo e abre bem as grandes pinças para ameaçar um adversário. Às vezes faz isso fora do abrigo, quando outra lagosta se aproxima.",
      },
    },
    morphs: {
      normal: "Normal",
      blue: "Azul",
      yellow: "Amarelo",
      calico: "Cálico",
      split: "Bicolor",
    },
  },
};
