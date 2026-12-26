import type { GRAY_WOLF_INFO } from "../../mammals/gray-wolf.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const grayWolf: SpeciesTranslations<typeof GRAY_WOLF_INFO> = {
  "zh-CN": {
    name: "灰狼",
    behaviors: {
      howl: {
        name: "长嚎",
        description:
          "抬起头，嘴朝天空长嚎。它用嚎叫寻找远处的同群伙伴，也警告别的狼群不要靠近。它并不是对着月亮嚎叫。",
      },
      trot: {
        name: "小跑",
        description: "不知疲倦地小跑，这是它长途移动时的常用步态。",
      },
    },
    morphs: { normal: "原色", black: "黑色", white: "白色" },
  },
  ko: {
    name: "회색늑대",
    behaviors: {
      howl: {
        name: "울부짖기",
        description:
          "머리를 들고 주둥이를 하늘로 향한 채 길게 울부짖는다. 멀리 있는 같은 무리의 동료를 찾고, 다른 무리에게는 다가오지 말라고 경고한다. 달을 보고 울부짖는 것이 아니다.",
      },
      trot: {
        name: "속보(트로트)",
        description: "지치지 않는 속보로 나아간다. 먼 거리를 이동할 때의 평소 걸음이다.",
      },
    },
    morphs: { normal: "노멀", black: "검은색", white: "흰색" },
  },
  es: {
    name: "Lobo gris",
    behaviors: {
      howl: {
        name: "Aullido",
        description:
          "Levanta la cabeza y aúlla con el hocico hacia el cielo. Aúlla para localizar a los miembros de su manada a gran distancia y para advertir a otras manadas que no se acerquen. No aúlla a la luna.",
      },
      trot: {
        name: "Trote",
        description:
          "Avanza con un trote incansable, su paso habitual para recorrer largas distancias.",
      },
    },
    morphs: { normal: "Normal", black: "Negro", white: "Blanco" },
  },
  fr: {
    name: "Loup gris",
    behaviors: {
      howl: {
        name: "Hurlement",
        description:
          "Lève la tête et hurle, le museau vers le ciel. Il hurle pour retrouver de loin les membres de sa meute et pour avertir les autres meutes de ne pas approcher. Il ne hurle pas à la lune.",
      },
      trot: {
        name: "Trot",
        description:
          "Avance d’un trot infatigable, son allure habituelle pour parcourir de longues distances.",
      },
    },
    morphs: { normal: "Normal", black: "Noir", white: "Blanc" },
  },
  de: {
    name: "Wolf",
    behaviors: {
      howl: {
        name: "Heulen",
        description:
          "Hebt den Kopf und heult mit der Schnauze zum Himmel. Heulend sucht er über weite Entfernungen nach Mitgliedern seines Rudels und warnt andere Rudel davor, näher zu kommen. Den Mond heult er nicht an.",
      },
      trot: {
        name: "Trab",
        description: "Läuft in unermüdlichem Trab, seiner üblichen Gangart für weite Strecken.",
      },
    },
    morphs: { normal: "Normal", black: "Schwarz", white: "Weiß" },
  },
  "pt-BR": {
    name: "Lobo-cinzento",
    behaviors: {
      howl: {
        name: "Uivo",
        description:
          "Levanta a cabeça e uiva com o focinho para o céu. Uiva para localizar membros da sua alcateia a grande distância e para avisar outras alcateias para não se aproximarem. Não uiva para a lua.",
      },
      trot: {
        name: "Trote",
        description:
          "Avança em trote incansável, seu andamento habitual para percorrer longas distâncias.",
      },
    },
    morphs: { normal: "Normal", black: "Preto", white: "Branco" },
  },
};
