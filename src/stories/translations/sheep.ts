import type { SHEEP_INFO } from "../../mammals/sheep.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const sheep: SpeciesTranslations<typeof SHEEP_INFO> = {
  "zh-CN": {
    name: "绵羊（萨福克羊）",
    behaviors: {
      spring: {
        name: "蹦跳",
        description: "小羊的玩耍方式。身体不太弯曲，靠腿的弹力连续多次跳离地面。",
      },
      graze: {
        name: "吃草",
        description:
          "低下头，用下门牙和上颌坚硬的齿垫夹住草并切断。即使低着头，横长的瞳孔也几乎与地面平行。",
      },
    },
    morphs: { "black-faced": "黑脸", white: "白色", black: "黑色" },
  },
  ko: {
    name: "양(서퍽)",
    behaviors: {
      spring: {
        name: "깡충깡충 뛰기",
        description:
          "새끼 양의 놀이. 몸을 그다지 구부리지 않고 다리의 탄력으로 잇따라 여러 번 뛰어오른다.",
      },
      graze: {
        name: "풀 뜯기",
        description:
          "머리를 숙이고 아래 앞니와 위턱의 단단한 잇몸 사이에 풀을 끼워 끊어 먹는다. 머리를 숙여도 가로로 긴 눈동자는 땅과 거의 나란하다.",
      },
    },
    morphs: { "black-faced": "검은 얼굴", white: "흰색", black: "검은색" },
  },
  es: {
    name: "Oveja (Suffolk)",
    behaviors: {
      spring: {
        name: "Brincar",
        description:
          "Así juegan los corderos: con el cuerpo bastante rígido, saltan del suelo varias veces seguidas con el impulso de las patas.",
      },
      graze: {
        name: "Pastar",
        description:
          "Baja la cabeza y corta la hierba entre los incisivos inferiores y la almohadilla dura de la mandíbula superior. Aun así, sus pupilas alargadas siguen casi paralelas al suelo.",
      },
    },
    morphs: { "black-faced": "Cara negra", white: "Blanco", black: "Negro" },
  },
  fr: {
    name: "Mouton (Suffolk)",
    behaviors: {
      spring: {
        name: "Bondir",
        description:
          "C’est ainsi que jouent les agneaux. Le corps plutôt raide, ils bondissent plusieurs fois de suite grâce au ressort de leurs pattes.",
      },
      graze: {
        name: "Brouter",
        description:
          "Baisse la tête et coupe l’herbe entre ses incisives du bas et le bourrelet dur de la mâchoire supérieure. Même alors, ses pupilles allongées restent presque parallèles au sol.",
      },
    },
    morphs: { "black-faced": "Tête noire", white: "Blanc", black: "Noir" },
  },
  de: {
    name: "Schaf (Suffolk)",
    behaviors: {
      spring: {
        name: "Springen",
        description:
          "So spielen Lämmer: Mit recht steif gehaltenem Körper federn sie mehrmals hintereinander mit den Beinen vom Boden ab.",
      },
      graze: {
        name: "Grasen",
        description:
          "Senkt den Kopf und rupft das Gras zwischen den unteren Schneidezähnen und der harten Platte des Oberkiefers ab. Selbst dann bleiben die länglichen Pupillen fast parallel zum Boden.",
      },
    },
    morphs: { "black-faced": "Schwarzer Kopf", white: "Weiß", black: "Schwarz" },
  },
  "pt-BR": {
    name: "Ovelha (Suffolk)",
    behaviors: {
      spring: {
        name: "Saltitar",
        description:
          "É assim que os cordeiros brincam: com o corpo bastante rígido, saltam do chão várias vezes seguidas com o impulso das patas.",
      },
      graze: {
        name: "Pastar",
        description:
          "Abaixa a cabeça e corta o capim entre os incisivos inferiores e a almofada dura do maxilar superior. Mesmo assim, as pupilas alongadas ficam quase paralelas ao chão.",
      },
    },
    morphs: { "black-faced": "Cara preta", white: "Branco", black: "Preto" },
  },
};
