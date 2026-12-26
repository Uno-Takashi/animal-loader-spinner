import type { RED_EYED_TREE_FROG_INFO } from "../../amphibians/red-eyed-tree-frog.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redEyedTreeFrog: SpeciesTranslations<typeof RED_EYED_TREE_FROG_INFO> = {
  "zh-CN": {
    name: "红眼树蛙",
    behaviors: {
      wake: {
        name: "醒来",
        description:
          "睡觉时把腿收拢到身边，遮住体侧的颜色，并用带金色花纹的薄膜盖住眼睛。眼睛一睁开就露出红色，起身时体侧的条纹也显现出来。它在夜间活动。",
      },
      shake: {
        name: "摇动树枝",
        description:
          "雄蛙相争时用四肢站起，快速屈伸后腿，使身体抖动。振动沿着植物传开，成为给对手的信号。",
      },
    },
    morphs: {
      "blue-flanks": "蓝色体侧",
      "orange-flanks": "橙色体侧",
      "purple-flanks": "紫色体侧",
    },
  },
  ko: {
    name: "붉은눈청개구리",
    behaviors: {
      wake: {
        name: "잠에서 깨기",
        description:
          "잘 때는 다리를 몸에 붙여 옆구리의 색을 가리고, 금색 무늬가 있는 막으로 눈을 덮는다. 눈을 뜨면 붉은 눈이 드러나고, 몸을 일으키면 옆구리의 줄무늬가 보인다. 밤에 활동한다.",
      },
      shake: {
        name: "가지 흔들기",
        description:
          "수컷끼리 다툴 때 네 다리로 일어서서 뒷다리를 빠르게 굽혔다 펴며 몸을 흔든다. 그 진동이 식물을 타고 전해져 상대에게 보내는 신호가 된다.",
      },
    },
    morphs: {
      "blue-flanks": "파란색 옆구리",
      "orange-flanks": "주황색 옆구리",
      "purple-flanks": "보라색 옆구리",
    },
  },
  es: {
    name: "Rana de ojos rojos",
    behaviors: {
      wake: {
        name: "Despertar",
        description:
          "Dormida, recoge las patas, lo que oculta el color de sus costados, y se cubre los ojos con una membrana con dibujos dorados. Se abren los ojos rojos y, al levantarse, se ven los costados rayados. Es activa de noche.",
      },
      shake: {
        name: "Sacudir la rama",
        description:
          "En una disputa entre machos se levanta sobre las cuatro patas y dobla y estira rápidamente las traseras, de modo que el cuerpo tiembla. Las vibraciones recorren la planta y son una señal para el rival.",
      },
    },
    morphs: {
      "blue-flanks": "Costados azules",
      "orange-flanks": "Costados naranjas",
      "purple-flanks": "Costados morados",
    },
  },
  fr: {
    name: "Rainette aux yeux rouges",
    behaviors: {
      wake: {
        name: "Se réveiller",
        description:
          "Endormie, elle replie ses pattes, ce qui cache la couleur de ses flancs, et couvre ses yeux d’une membrane aux motifs dorés. Les yeux rouges s’ouvrent et, quand elle se redresse, les flancs rayés apparaissent. Elle est active la nuit.",
      },
      shake: {
        name: "Secouer la branche",
        description:
          "Lors d’un affrontement entre mâles, elle se dresse sur ses quatre pattes, puis plie et tend rapidement les pattes arrière, ce qui secoue son corps. Les vibrations parcourent la plante et sont un signal pour le rival.",
      },
    },
    morphs: {
      "blue-flanks": "Flancs bleus",
      "orange-flanks": "Flancs orange",
      "purple-flanks": "Flancs violets",
    },
  },
  de: {
    name: "Rotaugenlaubfrosch",
    behaviors: {
      wake: {
        name: "Aufwachen",
        description:
          "Im Schlaf zieht er die Beine an, was die Farbe seiner Flanken verbirgt, und bedeckt die Augen mit einer golden gemusterten Haut. Die roten Augen öffnen sich, und beim Aufrichten werden die gestreiften Flanken sichtbar. Er ist nachtaktiv.",
      },
      shake: {
        name: "Am Zweig rütteln",
        description:
          "Im Streit zwischen Männchen stellt er sich auf alle viere und beugt und streckt schnell die Hinterbeine, sodass sein Körper bebt. Die Schwingungen laufen durch die Pflanze und sind ein Signal an den Rivalen.",
      },
    },
    morphs: {
      "blue-flanks": "Blaue Flanken",
      "orange-flanks": "Orange Flanken",
      "purple-flanks": "Violette Flanken",
    },
  },
  "pt-BR": {
    name: "Perereca-de-olhos-vermelhos",
    behaviors: {
      wake: {
        name: "Acordar",
        description:
          "Ao dormir, recolhe as pernas, o que esconde a cor dos flancos, e cobre os olhos com uma membrana de desenhos dourados. Os olhos vermelhos se abrem e, quando ela se levanta, aparecem os flancos listrados. É ativa à noite.",
      },
      shake: {
        name: "Sacudir o galho",
        description:
          "Na disputa entre machos, fica de pé sobre as quatro patas e dobra e estica depressa as pernas de trás, de modo que o corpo treme. As vibrações percorrem a planta e são um sinal para o rival.",
      },
    },
    morphs: {
      "blue-flanks": "Flancos azuis",
      "orange-flanks": "Flancos laranja",
      "purple-flanks": "Flancos roxos",
    },
  },
};
