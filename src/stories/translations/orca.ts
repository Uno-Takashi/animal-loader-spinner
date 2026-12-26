import type { ORCA_INFO } from "../../mammals/orca.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const orca: SpeciesTranslations<typeof ORCA_INFO> = {
  "zh-CN": {
    name: "虎鲸",
    behaviors: {
      "spy-hop": {
        name: "浮窥",
        description:
          "竖直身体上升，直到两只眼睛都露出水面，然后再沉下去。一般认为这是为了观察水面上的情况。",
      },
      surface: {
        name: "浮出水面换气",
        description:
          "浮到水面，用头顶唯一的呼吸孔换气。成年雄性的背鳍可高达1.8米，是所有鲸豚中最高的。",
      },
    },
    morphs: { normal: "原色", white: "白色" },
  },
  ko: {
    name: "범고래",
    behaviors: {
      "spy-hop": {
        name: "스파이호핑",
        description:
          "몸을 세워 두 눈이 물 밖으로 나올 때까지 올라왔다가 다시 가라앉는다. 물 위를 살펴보려는 행동으로 여겨진다.",
      },
      surface: {
        name: "수면에서 숨쉬기",
        description:
          "수면으로 올라와 머리 위에 하나뿐인 분수공으로 숨을 쉰다. 다 자란 수컷의 등지느러미는 높이가 1.8m에 이르며, 고래류 가운데 가장 높다.",
      },
    },
    morphs: { normal: "노멀", white: "흰색" },
  },
  es: {
    name: "Orca",
    behaviors: {
      "spy-hop": {
        name: "Espionaje",
        description:
          "Sube en vertical hasta sacar los dos ojos del agua y vuelve a hundirse. Se cree que lo hace para ver lo que hay sobre la superficie.",
      },
      surface: {
        name: "Salir a respirar",
        description:
          "Sube a la superficie y respira por el único espiráculo, en lo alto de la cabeza. La aleta dorsal de un macho adulto alcanza 1,8 m, la más alta de todos los cetáceos.",
      },
    },
    morphs: { normal: "Normal", white: "Blanco" },
  },
  fr: {
    name: "Orque",
    behaviors: {
      "spy-hop": {
        name: "Espionnage",
        description:
          "Monte à la verticale jusqu’à sortir les deux yeux de l’eau, puis redescend. On pense qu’elle observe ainsi ce qui se passe au-dessus de la surface.",
      },
      surface: {
        name: "Remonter respirer",
        description:
          "Remonte à la surface et respire par l’unique évent, au sommet de la tête. La nageoire dorsale d’un mâle adulte atteint 1,8 m, la plus haute de tous les cétacés.",
      },
    },
    morphs: { normal: "Normal", white: "Blanc" },
  },
  de: {
    name: "Schwertwal",
    behaviors: {
      "spy-hop": {
        name: "Spyhopping",
        description:
          "Steigt senkrecht auf, bis beide Augen aus dem Wasser sind, und sinkt wieder zurück. Vermutlich sieht er sich so an, was über der Oberfläche ist.",
      },
      surface: {
        name: "Auftauchen zum Atmen",
        description:
          "Kommt an die Oberfläche und atmet durch das einzige Blasloch oben auf dem Kopf. Die Rückenfinne eines erwachsenen Männchens wird bis zu 1,8 m hoch, die höchste aller Wale.",
      },
    },
    morphs: { normal: "Normal", white: "Weiß" },
  },
  "pt-BR": {
    name: "Orca",
    behaviors: {
      "spy-hop": {
        name: "Espiar",
        description:
          "Sobe na vertical até os dois olhos saírem da água e volta a afundar. Acredita-se que faça isso para ver o que há acima da superfície.",
      },
      surface: {
        name: "Subir para respirar",
        description:
          "Sobe à superfície e respira pelo único espiráculo, no alto da cabeça. A nadadeira dorsal de um macho adulto chega a 1,8 m, a mais alta de todos os cetáceos.",
      },
    },
    morphs: { normal: "Normal", white: "Branco" },
  },
};
