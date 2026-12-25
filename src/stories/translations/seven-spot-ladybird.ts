import type { SEVEN_SPOT_LADYBIRD_INFO } from "../../insects/seven-spot-ladybird.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const sevenSpotLadybird: SpeciesTranslations<typeof SEVEN_SPOT_LADYBIRD_INFO> = {
  "zh-CN": {
    name: "七星瓢虫",
    behaviors: {
      "take-off": {
        name: "起飞",
        description:
          "爬到高处，张开红色的鞘翅，一下子展开折叠着的后翅飞起来。落下后先合上鞘翅，再把露在外面的后翅折好收到下面。",
      },
      walk: { name: "行走", description: "用六条短短的足在叶子上走来走去。" },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "칠성무당벌레",
    behaviors: {
      "take-off": {
        name: "날아오르기",
        description:
          "높은 곳으로 기어올라 붉은 딱지날개를 펴고, 접어 둔 뒷날개를 단숨에 펼쳐 날아오른다. 내려앉으면 딱지날개를 먼저 닫고, 밖으로 나온 뒷날개를 그 밑으로 접어 넣는다.",
      },
      walk: { name: "걷기", description: "짧은 다리 여섯 개로 잎 위를 돌아다닌다." },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Mariquita de siete puntos",
    behaviors: {
      "take-off": {
        name: "Alzar el vuelo",
        description:
          "Trepa a un punto alto, abre los élitros rojos, despliega en un momento las alas posteriores y alza el vuelo. Al posarse cierra primero los élitros y luego pliega debajo las alas posteriores, que aún asoman.",
      },
      walk: { name: "Caminar", description: "Camina por una hoja con sus seis patas cortas." },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Coccinelle à sept points",
    behaviors: {
      "take-off": {
        name: "Envol",
        description:
          "Grimpe vers un point haut, ouvre ses élytres rouges, déplie en un instant ses ailes postérieures et s’envole. Une fois posée, elle ferme d’abord les élytres, puis replie dessous les ailes postérieures qui dépassent.",
      },
      walk: { name: "Marcher", description: "Marche sur une feuille avec ses six courtes pattes." },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Siebenpunkt-Marienkäfer",
    behaviors: {
      "take-off": {
        name: "Abfliegen",
        description:
          "Klettert zu einer hohen Stelle, öffnet die roten Deckflügel, entfaltet in einem Augenblick die Hinterflügel und fliegt ab. Nach der Landung schließt er zuerst die Deckflügel und faltet dann die noch herausragenden Hinterflügel darunter.",
      },
      walk: { name: "Gehen", description: "Geht auf sechs kurzen Beinen auf einem Blatt umher." },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Joaninha-de-sete-pintas",
    behaviors: {
      "take-off": {
        name: "Levantar voo",
        description:
          "Sobe até um ponto alto, abre os élitros vermelhos, desdobra num instante as asas posteriores e levanta voo. Ao pousar, fecha primeiro os élitros e depois dobra embaixo deles as asas posteriores que ficaram para fora.",
      },
      walk: { name: "Andar", description: "Anda por uma folha com suas seis patas curtas." },
    },
    morphs: { normal: "Normal" },
  },
};
