import type { JAPANESE_GRASS_LIZARD_INFO } from "../../reptiles/japanese-grass-lizard.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japaneseGrassLizard: SpeciesTranslations<typeof JAPANESE_GRASS_LIZARD_INFO> = {
  "zh-CN": {
    name: "日本草蜥",
    behaviors: {
      bask: {
        name: "晒太阳",
        description:
          "在向阳处静止不动，提高体温。它会把身体压得又薄又宽，并张开四肢，以接受更多阳光。",
      },
      dash: {
        name: "草间疾行",
        description:
          "在草丛中飞快穿行，停下来观察，然后继续疾行。占全长三分之二的长尾拖在身后，帮助保持平衡。",
      },
      "tongue-flick": {
        name: "吐舌探味",
        description:
          "把头转向感兴趣的东西，吐舌探查。发现猎物时也是如此：先转头朝向猎物，靠近并吐舌，然后才咬下去。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "일본장지뱀",
    behaviors: {
      bask: {
        name: "일광욕하기",
        description:
          "볕이 드는 곳에서 가만히 몸을 덥힌다. 몸을 얇고 넓게 펴고 다리도 벌려 햇볕을 더 많이 받는다.",
      },
      dash: {
        name: "풀숲 내달리기",
        description:
          "풀숲을 재빨리 내달리다 멈춰 주위를 살피고는 다시 내달린다. 전체 길이의 3분의 2를 차지하는 긴 꼬리가 뒤로 늘어져 몸의 균형을 잡아 준다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "관심이 가는 쪽으로 머리를 돌리고 혀를 날름거려 확인한다. 먹이를 찾았을 때도 머리를 돌려 다가간 다음 혀를 날름거리고 나서 문다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Lagartija japonesa de la hierba",
    behaviors: {
      bask: {
        name: "Tomar el sol",
        description:
          "Permanece quieta en un lugar soleado para calentarse, con el cuerpo aplanado y ensanchado y las patas extendidas para recibir más sol.",
      },
      dash: {
        name: "Correr entre la hierba",
        description:
          "Corre como una flecha entre la hierba, se detiene a observar y vuelve a arrancar. La larga cola, que ocupa dos tercios de su longitud, va detrás y la ayuda a mantener el equilibrio.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Gira la cabeza hacia algo y lo examina sacando y metiendo la lengua, igual que cuando se orienta hacia una presa, se acerca y la explora con la lengua antes de morder.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Lézard des herbes du Japon",
    behaviors: {
      bask: {
        name: "Se chauffer au soleil",
        description:
          "Reste immobile dans un endroit ensoleillé pour se réchauffer, le corps aplati et élargi, les membres écartés pour capter davantage de soleil.",
      },
      dash: {
        name: "Filer dans l’herbe",
        description:
          "File dans l’herbe, s’arrête pour observer, puis repart. Sa longue queue, qui représente les deux tiers de sa longueur, traîne derrière lui et l’aide à garder l’équilibre.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "Tourne la tête vers ce qui l’intrigue et darde la langue pour l’examiner, comme il le fait face à une proie : il s’oriente vers elle, s’approche et darde la langue avant de mordre.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Japanischer Schnellläufer",
    behaviors: {
      bask: {
        name: "Sich sonnen",
        description:
          "Verharrt an einem sonnigen Platz, um sich aufzuwärmen. Dabei macht er den Körper flach und breit und spreizt die Beine ab, um mehr Sonne einzufangen.",
      },
      dash: {
        name: "Durchs Gras huschen",
        description:
          "Huscht durchs Gras, hält an, um zu beobachten, und huscht weiter. Der lange Schwanz, der zwei Drittel der Gesamtlänge ausmacht, zieht hinterher und hält ihn im Gleichgewicht.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Richtet den Kopf auf etwas und prüft es züngelnd. Ebenso verhält er sich bei Beute: Er richtet sich auf sie aus, nähert sich und züngelt, bevor er zubeißt.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Lagarto-do-capim-japonês",
    behaviors: {
      bask: {
        name: "Tomar sol",
        description:
          "Fica parado em um lugar ensolarado para se aquecer, achatando e alargando o corpo e abrindo as patas para receber mais sol.",
      },
      dash: {
        name: "Correr pelo capim",
        description:
          "Dispara pelo capim, para, observa e dispara de novo. A cauda longa, que ocupa dois terços do seu comprimento, segue atrás e o mantém equilibrado.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Vira a cabeça para algo e projeta a língua para examiná-lo, como faz diante de uma presa: volta-se para ela, aproxima-se e a sonda com a língua antes de morder.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
