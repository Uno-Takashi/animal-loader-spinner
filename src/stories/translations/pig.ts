import type { PIG_INFO } from "../../mammals/pig.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const pig: SpeciesTranslations<typeof PIG_INFO> = {
  "zh-CN": {
    name: "猪（大白猪）",
    behaviors: {
      wallow: {
        name: "泥浴",
        description:
          "前腿先跪进泥里，再趴下，身体前后扭动。起身时会甩头。猪几乎不出汗，靠泥浴降温。",
      },
      root: {
        name: "拱土",
        description: "用扁平的鼻端拱翻泥土，寻找食物。尾巴垂着。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "돼지(요크셔)",
    behaviors: {
      wallow: {
        name: "진흙 목욕",
        description:
          "앞무릎부터 진흙에 들어가 배를 깔고 엎드려 몸을 앞뒤로 흔든다. 일어날 때 머리를 흔든다. 땀을 거의 흘리지 않으며 진흙 속에서 몸을 식힌다.",
      },
      root: {
        name: "코로 땅 파기",
        description: "납작한 코끝으로 땅을 파헤쳐 먹이를 찾는다. 꼬리는 늘어뜨린다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Cerdo (Large White)",
    behaviors: {
      wallow: {
        name: "Baño de barro",
        description:
          "Dobla primero las patas delanteras, se echa en el barro sobre el vientre y se menea hacia delante y hacia atrás. Al levantarse, sacude la cabeza. Apenas suda y se refresca en el barro.",
      },
      root: {
        name: "Hozar",
        description:
          "Remueve la tierra con el hocico plano en busca de alimento. La cola le cuelga.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Cochon (Large White)",
    behaviors: {
      wallow: {
        name: "Bain de boue",
        description:
          "Plie d’abord les pattes avant, se couche sur le ventre dans la boue et se tortille d’avant en arrière. En se relevant, il secoue la tête. Il ne transpire presque pas et se rafraîchit dans la boue.",
      },
      root: {
        name: "Fouir",
        description: "Retourne la terre avec son groin plat pour chercher à manger. Sa queue pend.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Hausschwein (Large White)",
    behaviors: {
      wallow: {
        name: "Suhlen",
        description:
          "Geht vorn in die Knie, legt sich im Schlamm auf den Bauch und schiebt sich vor und zurück. Beim Aufstehen schüttelt es den Kopf. Es schwitzt kaum und kühlt sich im Schlamm ab.",
      },
      root: {
        name: "Wühlen",
        description:
          "Wühlt mit der flachen Rüsselscheibe die Erde um und sucht Futter. Der Schwanz hängt herab.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Porco (Large White)",
    behaviors: {
      wallow: {
        name: "Banho de lama",
        description:
          "Dobra primeiro as patas dianteiras, deita-se de barriga na lama e se remexe para a frente e para trás. Ao se levantar, sacode a cabeça. Quase não sua e se refresca na lama.",
      },
      root: {
        name: "Fuçar",
        description:
          "Revira a terra com o focinho achatado em busca de comida. A cauda fica pendurada.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
