import type { LEAFCUTTER_ANT_INFO } from "../../insects/leafcutter-ant.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const leafcutterAnt: SpeciesTranslations<typeof LEAFCUTTER_ANT_INFO> = {
  "zh-CN": {
    name: "巨首芭切叶蚁",
    behaviors: {
      "leaf-carry": {
        name: "搬运叶片",
        description: "用上颚叼着切下的叶片，沿着蚁道走回巢穴，蚁群在巢里用叶片培养真菌。",
      },
      "leaf-rider": {
        name: "叶片上的小工蚁",
        description: "一只很小的工蚁骑在正被搬运的叶片上，赶走想在搬运者身上产卵的寄生蝇。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "가위개미",
    behaviors: {
      "leaf-carry": {
        name: "잎 나르기",
        description:
          "잘라 낸 잎 조각을 큰턱으로 물고 개미길을 따라 둥지로 나른다. 무리는 둥지에서 그 잎으로 곰팡이를 기른다.",
      },
      "leaf-rider": {
        name: "잎에 올라탄 작은 일개미",
        description:
          "아주 작은 일개미가 운반 중인 잎 위에 올라타, 나르는 개미에게 알을 낳으려는 기생 파리를 막는다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Hormiga arriera roja",
    behaviors: {
      "leaf-carry": {
        name: "Llevar una hoja",
        description:
          "Lleva en las mandíbulas un trozo de hoja por el sendero hasta el nido, donde la colonia cultiva un hongo sobre él.",
      },
      "leaf-rider": {
        name: "Pasajera en la hoja",
        description:
          "Una obrera diminuta viaja sobre la hoja que otra transporta y mantiene a raya a las moscas parásitas que intentan poner un huevo en la portadora.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Fourmi coupe-feuille à front poilu",
    behaviors: {
      "leaf-carry": {
        name: "Porter une feuille",
        description:
          "Porte dans ses mandibules un morceau de feuille le long de la piste jusqu’au nid, où la colonie y cultive un champignon.",
      },
      "leaf-rider": {
        name: "Passagère sur la feuille",
        description:
          "Une minuscule ouvrière voyage sur la feuille transportée et repousse les mouches parasites qui cherchent à pondre un œuf sur la porteuse.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Blattschneiderameise",
    behaviors: {
      "leaf-carry": {
        name: "Blatt tragen",
        description:
          "Trägt ein Blattstück in den Kiefern über die Ameisenstraße zum Nest, wo die Kolonie darauf einen Pilz züchtet.",
      },
      "leaf-rider": {
        name: "Mitfahrerin auf dem Blatt",
        description:
          "Eine winzige Arbeiterin fährt auf dem getragenen Blatt mit und hält parasitische Fliegen ab, die ein Ei an der Trägerin ablegen wollen.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Saúva-da-mata",
    behaviors: {
      "leaf-carry": {
        name: "Carregar uma folha",
        description:
          "Carrega nas mandíbulas um pedaço de folha pela trilha até o ninho, onde a colônia cultiva um fungo sobre ele.",
      },
      "leaf-rider": {
        name: "Passageira na folha",
        description:
          "Uma operária minúscula viaja sobre a folha que está sendo carregada e afasta as moscas parasitas que tentam pôr um ovo na carregadora.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
