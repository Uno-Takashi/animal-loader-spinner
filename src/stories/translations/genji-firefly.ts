import type { GENJI_FIREFLY_INFO } from "../../insects/genji-firefly.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const genjiFirefly: SpeciesTranslations<typeof GENJI_FIREFLY_INFO> = {
  "zh-CN": {
    name: "源氏萤",
    behaviors: {
      glow: {
        name: "边飞边发光",
        description:
          "雄虫斜立着身体飞行，腹部末端的发光器慢慢变亮，再更慢地变暗，如此反复，寻找雌虫。",
      },
      sync: {
        name: "一齐发光",
        description: "成群飞行的雄虫保持相同的节奏，所有的光一起变亮，一起变暗。",
      },
      perch: {
        name: "在叶上发光",
        description: "雌虫停在草或树叶上，不跟随雄虫的节奏，每次只单独亮一下。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "겐지반딧불이",
    behaviors: {
      glow: {
        name: "날면서 빛나기",
        description:
          "수컷은 몸을 가파르게 기울인 채 날면서 배 끝의 발광기를 천천히 밝히고 더 천천히 끈다. 이를 되풀이하며 암컷을 찾는다.",
      },
      sync: {
        name: "함께 빛나기",
        description: "무리 지어 나는 수컷들이 같은 박자를 지키며 모두 함께 밝아지고 어두워진다.",
      },
      perch: {
        name: "잎 위에서 빛나기",
        description: "암컷은 풀이나 나뭇잎에 앉아 수컷의 박자와 맞추지 않고 한 번씩 따로 빛난다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Luciérnaga Genji",
    behaviors: {
      glow: {
        name: "Brillar en vuelo",
        description:
          "El macho vuela con el cuerpo muy inclinado, y el órgano luminoso del final del abdomen se enciende despacio y se apaga más despacio aún, una y otra vez, mientras busca una hembra.",
      },
      sync: {
        name: "Brillar juntas",
        description:
          "Los machos que vuelan en grupo mantienen el mismo ritmo, y todas sus luces aumentan y se apagan a la vez.",
      },
      perch: {
        name: "Brillar sobre una hoja",
        description:
          "La hembra se posa en la hierba o en una hoja y emite brillos sueltos, sin seguir el ritmo de los machos.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Luciole Genji",
    behaviors: {
      glow: {
        name: "Luire en vol",
        description:
          "Le mâle vole le corps fortement incliné, et l’organe lumineux du bout de l’abdomen s’éclaire lentement puis s’éteint plus lentement encore. Il répète ce signal pendant qu’il cherche une femelle.",
      },
      sync: {
        name: "Luire ensemble",
        description:
          "Les mâles qui volent en groupe gardent le même rythme, et toutes leurs lumières s’intensifient et faiblissent ensemble.",
      },
      perch: {
        name: "Luire sur une feuille",
        description:
          "La femelle se pose sur l’herbe ou sur une feuille et émet des lueurs isolées, sans suivre le rythme des mâles.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Genji-Glühwürmchen",
    behaviors: {
      glow: {
        name: "Leuchten im Flug",
        description:
          "Das Männchen fliegt mit steil geneigtem Körper; das Leuchtorgan am Ende des Hinterleibs wird langsam hell und noch langsamer dunkel, immer wieder, während es ein Weibchen sucht.",
      },
      sync: {
        name: "Gemeinsam leuchten",
        description:
          "Männchen, die in einer Gruppe fliegen, halten denselben Rhythmus, und alle Lichter werden zusammen hell und dunkel.",
      },
      perch: {
        name: "Leuchten auf einem Blatt",
        description:
          "Das Weibchen sitzt auf Gras oder einem Blatt und gibt einzelne Lichtimpulse ab, nicht im Takt der Männchen.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Vagalume-Genji",
    behaviors: {
      glow: {
        name: "Brilhar em voo",
        description:
          "O macho voa com o corpo bem inclinado, e o órgão luminoso no fim do abdômen acende devagar e apaga mais devagar ainda, repetidas vezes, enquanto procura uma fêmea.",
      },
      sync: {
        name: "Brilhar juntos",
        description:
          "Os machos que voam em grupo mantêm o mesmo ritmo, e todas as luzes aumentam e diminuem juntas.",
      },
      perch: {
        name: "Brilhar sobre uma folha",
        description:
          "A fêmea pousa na grama ou em uma folha e emite brilhos isolados, fora do ritmo dos machos.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
