import type { CHAMBERED_NAUTILUS_INFO } from "../../mollusks/chambered-nautilus.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const chamberedNautilus: SpeciesTranslations<typeof CHAMBERED_NAUTILUS_INFO> = {
  "zh-CN": {
    name: "珍珠鹦鹉螺",
    behaviors: {
      jet: {
        name: "喷射游泳",
        description:
          "从漏斗喷出水，让壳朝前，倒退着游泳。每喷一次，壳就晃动一下，再像钟摆一样荡回来。",
      },
      hide: {
        name: "躲进壳里",
        description: "被触碰时，它把身体缩进壳里，用厚实的革质头巾封住壳口，过后再出来。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "황제앵무조개",
    behaviors: {
      jet: {
        name: "제트 추진",
        description:
          "깔때기로 물을 내뿜어 껍데기 쪽을 앞으로 하여 뒤로 헤엄친다. 물을 뿜을 때마다 껍데기가 흔들렸다가 진자처럼 되돌아온다.",
      },
      hide: {
        name: "껍데기 속으로 숨기",
        description:
          "건드리면 몸을 껍데기 속으로 끌어들이고 두껍고 가죽 같은 두건으로 입구를 막는다. 나중에 다시 나온다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Nautilo común",
    behaviors: {
      jet: {
        name: "Propulsión a chorro",
        description:
          "Expulsa agua por el sifón y nada hacia atrás, con la concha por delante. Con cada chorro la concha se balancea y vuelve como un péndulo.",
      },
      hide: {
        name: "Esconderse en la concha",
        description:
          "Si lo tocan, se retira al interior de la concha y cierra la abertura con su capuchón grueso, parecido al cuero. Más tarde vuelve a salir.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Nautile flammé",
    behaviors: {
      jet: {
        name: "Propulsion par jet",
        description:
          "Expulse de l’eau par le siphon et nage à reculons, la coquille en avant. À chaque jet, la coquille bascule puis revient comme un pendule.",
      },
      hide: {
        name: "Se cacher dans sa coquille",
        description:
          "Quand on le touche, il se retire dans sa coquille et en ferme l’ouverture avec son capuchon épais, semblable à du cuir. Plus tard, il ressort.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Gemeines Perlboot",
    behaviors: {
      jet: {
        name: "Rückstoßschwimmen",
        description:
          "Stößt Wasser durch den Trichter aus und schwimmt rückwärts, mit der Schale voran. Bei jedem Stoß schaukelt die Schale und schwingt wie ein Pendel zurück.",
      },
      hide: {
        name: "Sich in die Schale zurückziehen",
        description:
          "Bei Berührung zieht es sich in die Schale zurück und verschließt die Öffnung mit seiner dicken, ledrigen Kopfkappe. Später kommt es wieder heraus.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Náutilo-imperador",
    behaviors: {
      jet: {
        name: "Propulsão a jato",
        description:
          "Expulsa água pelo sifão e nada para trás, com a concha à frente. A cada jato, a concha balança e volta como um pêndulo.",
      },
      hide: {
        name: "Esconder-se na concha",
        description:
          "Ao ser tocado, recolhe-se para dentro da concha e fecha a abertura com o capuz grosso, parecido com couro. Mais tarde sai de novo.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
