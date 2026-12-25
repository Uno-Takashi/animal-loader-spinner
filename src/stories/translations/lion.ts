import type { LION_INFO } from "../../mammals/lion.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const lion: SpeciesTranslations<typeof LION_INFO> = {
  "zh-CN": {
    name: "狮",
    behaviors: {
      roar: {
        name: "吼叫",
        description:
          "先是低沉的呻吟，接着大声吼叫，最后以一连串短促的低吼结束。吼声用来宣示领地，并与远处的狮群成员保持联系。",
      },
      walk: {
        name: "行走",
        description: "从容地行走。雄狮会步行巡视领地，一直走到边缘。",
      },
      yawn: {
        name: "打哈欠",
        description: "张大嘴打哈欠。放松时最常见，还会在狮群成员之间传染。",
      },
    },
    morphs: { male: "雄狮", "dark-mane": "雄狮（黑鬃）", female: "雌狮", white: "白狮（雄）" },
  },
  ko: {
    name: "사자",
    behaviors: {
      roar: {
        name: "포효",
        description:
          "낮은 신음으로 시작해 크게 포효하고, 짧은 소리를 잇달아 내며 끝낸다. 영역을 알리고 멀리 있는 무리와 연락한다.",
      },
      walk: {
        name: "걷기",
        description: "느긋하게 걷는다. 수컷은 영역의 가장자리까지 걸어서 순찰한다.",
      },
      yawn: {
        name: "하품",
        description:
          "입을 크게 벌려 하품한다. 편안히 쉴 때 가장 많이 하며, 무리의 다른 사자에게 옮는다.",
      },
    },
    morphs: {
      male: "수컷",
      "dark-mane": "수컷(검은 갈기)",
      female: "암컷",
      white: "백사자(수컷)",
    },
  },
  es: {
    name: "León",
    behaviors: {
      roar: {
        name: "Rugido",
        description:
          "Empieza con un gemido, sigue con rugidos plenos y termina con una serie de gruñidos cortos. El rugido anuncia el territorio y mantiene el contacto con los miembros lejanos de la manada.",
      },
      walk: {
        name: "Marcha",
        description:
          "Camina con paso tranquilo. Los machos patrullan a pie su territorio, hasta los bordes.",
      },
      yawn: {
        name: "Bostezo",
        description:
          "Bosteza abriendo mucho la boca. Los leones bostezan sobre todo cuando están relajados, y los miembros de la manada se contagian.",
      },
    },
    morphs: {
      male: "Macho",
      "dark-mane": "Macho de melena oscura",
      female: "Hembra",
      white: "León blanco (macho)",
    },
  },
  fr: {
    name: "Lion",
    behaviors: {
      roar: {
        name: "Rugissement",
        description:
          "Commence par un gémissement, enchaîne des rugissements puissants et finit par une série de grognements brefs. Le rugissement annonce le territoire et garde le contact avec les membres éloignés de la troupe.",
      },
      walk: {
        name: "Marche",
        description:
          "Marche d’un pas tranquille. Les mâles patrouillent à pied leur territoire, jusqu’à ses limites.",
      },
      yawn: {
        name: "Bâillement",
        description:
          "Bâille en ouvrant grand la gueule. Les lions bâillent surtout quand ils sont détendus, et le bâillement se transmet dans la troupe.",
      },
    },
    morphs: {
      male: "Mâle",
      "dark-mane": "Mâle à crinière sombre",
      female: "Femelle",
      white: "Lion blanc (mâle)",
    },
  },
  de: {
    name: "Löwe",
    behaviors: {
      roar: {
        name: "Brüllen",
        description:
          "Beginnt mit einem Stöhnen, brüllt dann mit voller Kraft und endet mit einer Reihe kurzer Grunzlaute. Das Brüllen kündigt das Revier an und hält den Kontakt zu entfernten Mitgliedern des Rudels.",
      },
      walk: {
        name: "Gehen",
        description: "Geht in ruhigem Schritt. Männchen laufen ihr Revier bis an die Ränder ab.",
      },
      yawn: {
        name: "Gähnen",
        description:
          "Gähnt mit weit geöffnetem Maul. Löwen gähnen am meisten, wenn sie entspannt sind, und stecken einander im Rudel damit an.",
      },
    },
    morphs: {
      male: "Männchen",
      "dark-mane": "Männchen mit dunkler Mähne",
      female: "Weibchen",
      white: "Weißer Löwe (Männchen)",
    },
  },
  "pt-BR": {
    name: "Leão",
    behaviors: {
      roar: {
        name: "Rugido",
        description:
          "Começa com um gemido, passa a rugidos plenos e termina com uma série de grunhidos curtos. O rugido anuncia o território e mantém o contato com os membros distantes do grupo.",
      },
      walk: {
        name: "Caminhada",
        description:
          "Caminha com passo tranquilo. Os machos patrulham o território a pé, até as bordas.",
      },
      yawn: {
        name: "Bocejo",
        description:
          "Boceja com a boca bem aberta. Os leões bocejam mais quando estão relaxados, e o bocejo passa de um para outro no grupo.",
      },
    },
    morphs: {
      male: "Macho",
      "dark-mane": "Macho de juba escura",
      female: "Fêmea",
      white: "Leão-branco (macho)",
    },
  },
};
