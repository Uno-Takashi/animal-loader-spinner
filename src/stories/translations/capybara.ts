import type { CAPYBARA_INFO } from "../../mammals/capybara.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const capybara: SpeciesTranslations<typeof CAPYBARA_INFO> = {
  "zh-CN": {
    name: "水豚",
    behaviors: {
      soak: {
        name: "泡温泉",
        description:
          "日本的动物园冬天会为它准备露天温泉。泡进热水后，眼皮慢慢垂下，眼睛眯到几乎闭上。",
      },
      swim: {
        name: "游泳",
        description: "把鼻孔、眼睛和耳朵露出水面，四条腿一起划水前进。",
      },
      peek: {
        name: "探出水面",
        description: "身体藏在水里，只把眼睛、耳朵和鼻孔露出水面，察看周围的动静。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "카피바라",
    behaviors: {
      soak: {
        name: "온천욕",
        description:
          "일본 동물원이 겨울이면 마련해 주는 노천탕. 따뜻한 물에 들어가면 눈꺼풀이 내려와 눈이 거의 감긴다.",
      },
      swim: {
        name: "헤엄치기",
        description: "콧구멍과 눈, 귀를 물 위로 내놓고 네 다리를 모두 저어 헤엄친다.",
      },
      peek: {
        name: "물 밖 엿보기",
        description: "몸은 물속에 숨긴 채 눈과 귀, 콧구멍만 물 위로 내밀어 주변을 살핀다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Capibara",
    behaviors: {
      soak: {
        name: "Baño termal",
        description:
          "El baño al aire libre que los zoológicos de Japón le preparan en invierno. En el agua caliente baja los párpados hasta casi cerrar los ojos.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando con las cuatro patas, con los orificios nasales, los ojos y las orejas fuera del agua.",
      },
      peek: {
        name: "Asomarse",
        description:
          "Saca del agua solo los ojos, las orejas y los orificios nasales para saber qué hay a su alrededor, con el resto del cuerpo oculto.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Capybara",
    behaviors: {
      soak: {
        name: "Bain chaud",
        description:
          "Le bain en plein air que les zoos du Japon lui préparent en hiver. Dans l’eau chaude, ses paupières descendent jusqu’à presque fermer les yeux.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage en pagayant des quatre pattes, les narines, les yeux et les oreilles hors de l’eau.",
      },
      peek: {
        name: "Émerger pour observer",
        description:
          "Ne sort de l’eau que les yeux, les oreilles et les narines pour savoir ce qui l’entoure, le reste du corps caché.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Capybara",
    behaviors: {
      soak: {
        name: "Bad in der heißen Quelle",
        description:
          "Das Freiluftbad, das Zoos in Japan ihm im Winter bereiten. Im heißen Wasser sinken die Lider, bis die Augen fast geschlossen sind.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Schwimmt, indem es mit allen vier Beinen paddelt, Nasenlöcher, Augen und Ohren über dem Wasser.",
      },
      peek: {
        name: "Aus dem Wasser spähen",
        description:
          "Hebt nur Augen, Ohren und Nasenlöcher aus dem Wasser, um zu erfahren, was um es herum vorgeht, während der übrige Körper verborgen bleibt.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Capivara",
    behaviors: {
      soak: {
        name: "Banho termal",
        description:
          "O banho ao ar livre que os zoológicos do Japão preparam para ela no inverno. Na água quente, as pálpebras descem até quase fechar os olhos.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando com as quatro patas, com as narinas, os olhos e as orelhas fora da água.",
      },
      peek: {
        name: "Espiar da água",
        description:
          "Põe fora da água só os olhos, as orelhas e as narinas para saber o que há em volta, com o resto do corpo escondido.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
