import type { MUTE_SWAN_INFO } from "../../birds/mute-swan.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const muteSwan: SpeciesTranslations<typeof MUTE_SWAN_INFO> = {
  "zh-CN": {
    name: "疣鼻天鹅",
    behaviors: {
      courtship: {
        name: "求偶",
        description:
          "每年春天，成对的两只天鹅在水面上相互鞠躬，再把脖子靠在一起，常常形成一个心形。",
      },
      "carry-cygnets": {
        name: "背着雏鸟游泳",
        description: "刚孵出的雏鸟常常骑在父母的背上，这样既暖和又受到保护，还能节省体力。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "혹고니",
    behaviors: {
      courtship: {
        name: "구애",
        description:
          "해마다 봄이면 짝을 이룬 두 마리가 물 위에서 서로 고개를 숙여 인사하고 목을 맞댄다. 맞댄 두 목은 하트 모양을 이룰 때가 많다.",
      },
      "carry-cygnets": {
        name: "새끼를 등에 태우고 헤엄치기",
        description:
          "갓 부화한 새끼는 어미나 아비의 등에 자주 올라탄다. 따뜻하고 보호받을 수 있으며 힘도 아낄 수 있다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Cisne vulgar",
    behaviors: {
      courtship: {
        name: "Cortejo",
        description:
          "Cada primavera, las dos aves de una pareja se hacen reverencias sobre el agua y juntan los cuellos, que a menudo forman un corazón.",
      },
      "carry-cygnets": {
        name: "Nadar con los pollos a cuestas",
        description:
          "Los pollos recién nacidos suelen montar en el lomo de uno de sus padres. Allí están calientes y protegidos, y ahorran energía.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Cygne tuberculé",
    behaviors: {
      courtship: {
        name: "Parade nuptiale",
        description:
          "Chaque printemps, les deux oiseaux d’un couple s’inclinent l’un devant l’autre sur l’eau et rapprochent leurs cous, qui forment souvent un cœur.",
      },
      "carry-cygnets": {
        name: "Nager avec ses petits sur le dos",
        description:
          "Les cygneaux qui viennent d’éclore montent souvent sur le dos d’un de leurs parents. Ils y sont au chaud et protégés, et économisent leur énergie.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Höckerschwan",
    behaviors: {
      courtship: {
        name: "Balz",
        description:
          "Jedes Frühjahr verneigen sich die beiden Vögel eines Paares auf dem Wasser voreinander und legen die Hälse aneinander, die dabei oft ein Herz bilden.",
      },
      "carry-cygnets": {
        name: "Mit Küken auf dem Rücken schwimmen",
        description:
          "Frisch geschlüpfte Küken reiten oft auf dem Rücken eines Elternteils. Dort haben sie es warm, sind geschützt und sparen Kraft.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Cisne-branco",
    behaviors: {
      courtship: {
        name: "Cortejo",
        description:
          "Toda primavera, as duas aves de um casal fazem reverências uma à outra sobre a água e juntam os pescoços, que muitas vezes formam um coração.",
      },
      "carry-cygnets": {
        name: "Nadar com os filhotes nas costas",
        description:
          "Os filhotes recém-nascidos costumam pegar carona nas costas de um dos pais. Ali ficam aquecidos e protegidos e poupam energia.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
