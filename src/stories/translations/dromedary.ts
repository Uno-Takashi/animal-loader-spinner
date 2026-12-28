import type { DROMEDARY_INFO } from "../../mammals/dromedary.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const dromedary: SpeciesTranslations<typeof DROMEDARY_INFO> = {
  "zh-CN": {
    name: "单峰驼",
    behaviors: {
      walk: {
        name: "行走",
        description: "同一侧的前腿和后腿几乎同时向前迈，然后换另一侧的两条腿。",
      },
      sit: {
        name: "卧下和起身",
        description: "先用前膝跪地，再折起后腿，最后放低胸部卧下。起身时，前膝仍跪着，先抬起臀部。",
      },
    },
    morphs: {
      "light-brown": "浅棕色",
      "dark-brown": "深棕色",
      white: "白色",
      black: "黑色",
    },
  },
  ko: {
    name: "단봉낙타",
    behaviors: {
      walk: {
        name: "걷기",
        description:
          "같은 쪽 앞다리와 뒷다리를 거의 동시에 앞으로 내딛고, 이어서 반대쪽 두 다리를 내딛는다.",
      },
      sit: {
        name: "앉기와 일어서기",
        description:
          "앞무릎을 꿇고 뒷다리를 접은 다음 마지막으로 가슴을 내려 앉는다. 일어설 때는 무릎을 꿇은 채 엉덩이를 먼저 든다.",
      },
    },
    morphs: {
      "light-brown": "연한 갈색",
      "dark-brown": "짙은 갈색",
      white: "흰색",
      black: "검은색",
    },
  },
  es: {
    name: "Dromedario",
    behaviors: {
      walk: {
        name: "Caminar",
        description:
          "Adelanta casi a la vez la pata delantera y la trasera de un mismo lado, y luego las dos del otro lado.",
      },
      sit: {
        name: "Echarse y levantarse",
        description:
          "Se arrodilla con las patas delanteras, dobla las traseras y por último baja el pecho al suelo. Para levantarse alza primero la grupa, todavía de rodillas.",
      },
    },
    morphs: {
      "light-brown": "Marrón claro",
      "dark-brown": "Marrón oscuro",
      white: "Blanco",
      black: "Negro",
    },
  },
  fr: {
    name: "Dromadaire",
    behaviors: {
      walk: {
        name: "Marcher",
        description:
          "Avance presque en même temps la patte avant et la patte arrière d’un même côté, puis les deux de l’autre côté.",
      },
      sit: {
        name: "Se coucher et se relever",
        description:
          "Se met à genoux, replie les pattes arrière, puis pose la poitrine au sol. Pour se relever, il lève d’abord la croupe, encore à genoux.",
      },
    },
    morphs: {
      "light-brown": "Brun clair",
      "dark-brown": "Brun foncé",
      white: "Blanc",
      black: "Noir",
    },
  },
  de: {
    name: "Dromedar",
    behaviors: {
      walk: {
        name: "Gehen",
        description:
          "Setzt Vorder- und Hinterbein einer Seite fast gleichzeitig vor, danach die beiden der anderen Seite.",
      },
      sit: {
        name: "Sich hinlegen und aufstehen",
        description:
          "Geht vorn auf die Knie, knickt die Hinterbeine ein und senkt zuletzt die Brust auf den Boden. Beim Aufstehen hebt es zuerst das Hinterteil, noch auf den Knien.",
      },
    },
    morphs: {
      "light-brown": "Hellbraun",
      "dark-brown": "Dunkelbraun",
      white: "Weiß",
      black: "Schwarz",
    },
  },
  "pt-BR": {
    name: "Dromedário",
    behaviors: {
      walk: {
        name: "Andar",
        description:
          "Avança quase ao mesmo tempo a pata dianteira e a traseira do mesmo lado, e depois as duas do outro lado.",
      },
      sit: {
        name: "Deitar e levantar",
        description:
          "Ajoelha-se nas patas dianteiras, dobra as traseiras e por fim baixa o peito até o chão. Para se levantar, ergue primeiro a garupa, ainda de joelhos.",
      },
    },
    morphs: {
      "light-brown": "Marrom-claro",
      "dark-brown": "Marrom-escuro",
      white: "Branco",
      black: "Preto",
    },
  },
};
