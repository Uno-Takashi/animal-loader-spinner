import type { EMPEROR_DRAGONFLY_INFO } from "../../insects/emperor-dragonfly.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const emperorDragonfly: SpeciesTranslations<typeof EMPEROR_DRAGONFLY_INFO> = {
  "zh-CN": {
    name: "帝王伟蜓",
    behaviors: {
      patrol: {
        name: "巡飞领地",
        description: "雄虫在水边占据领地，沿着固定的路线来回飞行，并赶走别的雄虫。",
      },
      groom: {
        name: "清洁身体",
        description:
          "它很少停落，休息时身体竖直悬挂。观察到的停歇个体，只在清洁身体或进食时才转动头部。",
      },
    },
    morphs: { male: "雄虫", female: "雌虫" },
  },
  ko: {
    name: "황제잠자리",
    behaviors: {
      patrol: {
        name: "영역 순찰 비행",
        description:
          "수컷은 물가에 영역을 차지하고 정해진 길을 따라 왔다 갔다 난다. 다른 수컷이 오면 쫓아낸다.",
      },
      groom: {
        name: "몸 손질",
        description:
          "좀처럼 내려앉지 않으며, 쉴 때는 몸을 세로로 늘어뜨려 매달린다. 앉아 있는 개체가 머리를 움직인 것은 몸을 손질하거나 먹을 때뿐이었다.",
      },
    },
    morphs: { male: "수컷", female: "암컷" },
  },
  es: {
    name: "Emperador azul",
    behaviors: {
      patrol: {
        name: "Vuelo de patrulla",
        description:
          "El macho ocupa un territorio junto al agua y vuela de un lado a otro por una ruta fija. Ahuyenta a los machos rivales.",
      },
      groom: {
        name: "Acicalarse",
        description:
          "Rara vez se posa, y cuando descansa cuelga en vertical. A los ejemplares posados solo se les vio mover la cabeza mientras se limpiaban o comían.",
      },
    },
    morphs: { male: "Macho", female: "Hembra" },
  },
  fr: {
    name: "Anax empereur",
    behaviors: {
      patrol: {
        name: "Vol de patrouille",
        description:
          "Le mâle occupe un territoire au bord de l’eau et fait des allers-retours le long d’un trajet fixe. Il repousse les mâles rivaux.",
      },
      groom: {
        name: "Faire sa toilette",
        description:
          "Il se pose rarement et se suspend à la verticale pour se reposer. Posés, les individus observés ne bougeaient la tête que pour se nettoyer ou manger.",
      },
    },
    morphs: { male: "Mâle", female: "Femelle" },
  },
  de: {
    name: "Große Königslibelle",
    behaviors: {
      patrol: {
        name: "Patrouillenflug",
        description:
          "Das Männchen besetzt ein Revier am Wasser und fliegt auf einer festen Strecke hin und her. Rivalen vertreibt es.",
      },
      groom: {
        name: "Sich putzen",
        description:
          "Sie setzt sich selten und hängt in Ruhe senkrecht. Sitzende Tiere bewegten den Kopf nur, wenn sie sich putzten oder fraßen.",
      },
    },
    morphs: { male: "Männchen", female: "Weibchen" },
  },
  "pt-BR": {
    name: "Tira-olhos-imperador",
    behaviors: {
      patrol: {
        name: "Voo de patrulha",
        description:
          "O macho ocupa um território junto à água e voa de um lado para o outro por uma rota fixa. Ele afugenta os machos rivais.",
      },
      groom: {
        name: "Limpar-se",
        description:
          "Raramente pousa e, quando descansa, fica pendurado na vertical. Os indivíduos pousados só foram vistos mexendo a cabeça enquanto se limpavam ou comiam.",
      },
    },
    morphs: { male: "Macho", female: "Fêmea" },
  },
};
