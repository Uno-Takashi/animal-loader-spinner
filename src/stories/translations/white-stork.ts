import type { WHITE_STORK_INFO } from "../../birds/white-stork.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const whiteStork: SpeciesTranslations<typeof WHITE_STORK_INFO> = {
  "zh-CN": {
    name: "白鹳",
    behaviors: {
      clatter: {
        name: "击喙",
        description:
          "把头猛地向后仰，直到贴上背部，再向前低下，其间上下喙不断相击，发出嗒嗒声。它在巢上这样迎接伴侣。",
      },
      walk: {
        name: "行走",
        description: "在草地和田野上缓慢行走，寻找地面上的小动物。",
      },
    },
    morphs: { adult: "成鸟", juvenile: "幼鸟" },
  },
  ko: {
    name: "홍부리황새",
    behaviors: {
      clatter: {
        name: "부리 부딪치기",
        description:
          "머리를 등에 닿을 때까지 힘껏 뒤로 젖혔다가 다시 앞으로 내리면서, 그동안 위아래 부리를 계속 맞부딪쳐 소리를 낸다. 둥지에서 짝을 맞이할 때 이렇게 한다.",
      },
      walk: {
        name: "걷기",
        description: "풀밭과 들판을 천천히 걸으며 땅에 있는 작은 동물을 찾는다.",
      },
    },
    morphs: { adult: "성조", juvenile: "유조" },
  },
  es: {
    name: "Cigüeña blanca",
    behaviors: {
      clatter: {
        name: "Crotorar",
        description:
          "Echa la cabeza hacia atrás hasta tocar el dorso y luego la baja de nuevo por delante, mientras entrechoca sin parar las dos mitades del pico. Así saluda a su pareja en el nido.",
      },
      walk: {
        name: "Caminar",
        description: "Camina despacio por prados y campos y busca animales pequeños en el suelo.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Cigogne blanche",
    behaviors: {
      clatter: {
        name: "Claqueter",
        description:
          "Rejette la tête en arrière jusqu’à toucher le dos, puis la rabaisse vers l’avant, sans cesser d’entrechoquer les deux moitiés du bec. Elle salue ainsi son partenaire au nid.",
      },
      walk: {
        name: "Marcher",
        description:
          "Marche lentement dans les prés et les champs et cherche de petits animaux au sol.",
      },
    },
    morphs: { adult: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Weißstorch",
    behaviors: {
      clatter: {
        name: "Klappern",
        description:
          "Wirft den Kopf zurück, bis er den Rücken berührt, senkt ihn dann vorn wieder und schlägt dabei die beiden Schnabelhälften aufeinander. So begrüßt er seinen Partner am Nest.",
      },
      walk: {
        name: "Gehen",
        description: "Geht langsam über Wiesen und Felder und sucht am Boden nach kleinen Tieren.",
      },
    },
    morphs: { adult: "Altvogel", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Cegonha-branca",
    behaviors: {
      clatter: {
        name: "Gloterar",
        description:
          "Joga a cabeça para trás até encostar no dorso e depois a abaixa de novo à frente, batendo sem parar uma metade do bico na outra. É assim que cumprimenta o parceiro no ninho.",
      },
      walk: {
        name: "Andar",
        description: "Anda devagar por prados e campos e procura pequenos animais no chão.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
};
