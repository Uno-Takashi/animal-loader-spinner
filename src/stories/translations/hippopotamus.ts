import type { HIPPOPOTAMUS_INFO } from "../../mammals/hippopotamus.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const hippopotamus: SpeciesTranslations<typeof HIPPOPOTAMUS_INFO> = {
  "zh-CN": {
    name: "河马",
    behaviors: {
      gape: {
        name: "张大嘴",
        description: "把上下颌张得极大，露出长长的獠牙。看起来像打哈欠，但也是一种威吓的动作。",
      },
      surface: {
        name: "浮出水面换气",
        description:
          "待在水里，只露出眼睛、耳朵和鼻孔。头部露出水面时，猛地喷出一口气，并用力甩动耳朵，把水甩掉。",
      },
    },
    morphs: { normal: "原色（野生型）", pink: "粉色（白变）" },
  },
  ko: {
    name: "하마",
    behaviors: {
      gape: {
        name: "입 크게 벌리기",
        description:
          "턱을 아주 크게 벌려 긴 엄니를 드러낸다. 하품처럼 보이지만 상대를 위협하는 행동이기도 하다.",
      },
      surface: {
        name: "숨 쉬러 올라오기",
        description:
          "눈과 귀와 콧구멍만 내놓고 물속에 있다. 물 위로 올라오면 숨을 세차게 내뿜고, 귀를 힘껏 흔들어 물을 털어 낸다.",
      },
    },
    morphs: { normal: "노멀(야생형)", pink: "분홍색(루시스틱)" },
  },
  es: {
    name: "Hipopótamo común",
    behaviors: {
      gape: {
        name: "Boca muy abierta",
        description:
          "Abre muchísimo las mandíbulas y enseña sus largos colmillos. Parece un bostezo, pero también es una señal de amenaza.",
      },
      surface: {
        name: "Salir a respirar",
        description:
          "Está en el agua con solo los ojos, las orejas y los orificios nasales fuera. Al salir, expulsa el aire de golpe y agita con fuerza las orejas para sacarse el agua.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)", pink: "Rosa (leucístico)" },
  },
  fr: {
    name: "Hippopotame amphibie",
    behaviors: {
      gape: {
        name: "Gueule grande ouverte",
        description:
          "Ouvre démesurément les mâchoires et montre ses longues défenses. On dirait un bâillement, mais c’est aussi une menace.",
      },
      surface: {
        name: "Remontée pour respirer",
        description:
          "Se tient dans l’eau, seuls les yeux, les oreilles et les narines dehors. Quand il remonte, il expulse l’air d’un coup et agite vivement les oreilles pour en chasser l’eau.",
      },
    },
    morphs: { normal: "Normal (type sauvage)", pink: "Rose (leucistique)" },
  },
  de: {
    name: "Flusspferd",
    behaviors: {
      gape: {
        name: "Maul aufreißen",
        description:
          "Reißt das Maul riesig weit auf und zeigt die langen Hauer. Es sieht aus wie Gähnen, ist aber auch eine Drohgebärde.",
      },
      surface: {
        name: "Auftauchen zum Atmen",
        description:
          "Liegt im Wasser, nur Augen, Ohren und Nasenlöcher schauen heraus. Beim Auftauchen stößt es den Atem kräftig aus und wedelt heftig mit den Ohren, um das Wasser herauszubekommen.",
      },
    },
    morphs: { normal: "Normal (Wildform)", pink: "Rosa (leuzistisch)" },
  },
  "pt-BR": {
    name: "Hipopótamo-comum",
    behaviors: {
      gape: {
        name: "Boca escancarada",
        description:
          "Abre enormemente as mandíbulas e mostra as longas presas. Parece um bocejo, mas também é um sinal de ameaça.",
      },
      surface: {
        name: "Subir para respirar",
        description:
          "Fica na água só com os olhos, as orelhas e as narinas de fora. Ao subir, solta o ar de uma vez e abana as orelhas com força para tirar a água.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)", pink: "Rosa (leucístico)" },
  },
};
