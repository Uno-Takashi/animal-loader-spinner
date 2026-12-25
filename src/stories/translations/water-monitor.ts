import type { WATER_MONITOR_INFO } from "../../reptiles/water-monitor.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const waterMonitor: SpeciesTranslations<typeof WATER_MONITOR_INFO> = {
  "zh-CN": {
    name: "圆鼻巨蜥",
    behaviors: {
      swim: {
        name: "游泳",
        description:
          "四肢紧贴体侧不动，靠侧扁的长尾从尾根开始左右波动，推动身体前进。躯干几乎不弯曲。",
      },
      "tongue-flick": {
        name: "吐舌行走",
        description: "在陆地上行走时，不断吞吐分叉的长舌头，探查周围的气味。",
      },
      "tail-lash": {
        name: "甩尾自卫",
        description: "被逼到绝路时，它会横向甩动长尾抽打来犯者。肌肉发达的尾巴也是它的防御武器。",
      },
    },
    morphs: { normal: "原色", "black-dragon": "黑龙（黑化）" },
  },
  ko: {
    name: "물왕도마뱀",
    behaviors: {
      swim: {
        name: "헤엄치기",
        description:
          "네 다리를 옆구리에 붙인 채 움직이지 않고, 옆으로 납작한 긴 꼬리를 밑동부터 좌우로 물결치게 하여 나아간다. 몸통은 거의 구부러지지 않는다.",
      },
      "tongue-flick": {
        name: "혀 날름거리며 걷기",
        description: "땅 위를 걸으면서 두 갈래로 갈라진 긴 혀를 날름거려 주변의 냄새를 맡는다.",
      },
      "tail-lash": {
        name: "꼬리 휘두르기",
        description:
          "궁지에 몰리면 긴 꼬리를 상대에게 옆으로 후려친다. 근육질의 꼬리는 몸을 지키는 무기이기도 하다.",
      },
    },
    morphs: { normal: "노멀", "black-dragon": "블랙드래곤(흑화형)" },
  },
  es: {
    name: "Varano acuático",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Mantiene las patas quietas y pegadas a los costados y se impulsa con ondulaciones laterales de la cola, larga y aplanada, que empiezan en su base. El tronco apenas se curva.",
      },
      "tongue-flick": {
        name: "Caminar sacando la lengua",
        description:
          "Camina por tierra mientras saca y mete su larga lengua bífida para oler lo que lo rodea.",
      },
      "tail-lash": {
        name: "Dar coletazos",
        description:
          "Cuando se ve acorralado, lanza la larga cola de lado contra el intruso. Esta cola musculosa es también su arma de defensa.",
      },
    },
    morphs: { normal: "Normal", "black-dragon": "Black Dragon (melánico)" },
  },
  fr: {
    name: "Varan malais",
    behaviors: {
      swim: {
        name: "Nager",
        description:
          "Garde les membres immobiles le long du corps et se propulse par les ondulations latérales de sa longue queue aplatie, qui partent de la base de la queue. Le tronc fléchit à peine.",
      },
      "tongue-flick": {
        name: "Marcher en dardant la langue",
        description:
          "Marche sur la terre ferme en sortant et en rentrant sa longue langue fourchue pour sentir ce qui l’entoure.",
      },
      "tail-lash": {
        name: "Fouetter de la queue",
        description:
          "Acculé, il donne des coups latéraux de sa longue queue à l’intrus. Cette queue musclée est aussi son arme de défense.",
      },
    },
    morphs: { normal: "Normal", "black-dragon": "Black Dragon (mélanique)" },
  },
  de: {
    name: "Bindenwaran",
    behaviors: {
      swim: {
        name: "Schwimmen",
        description:
          "Hält die Beine still an den Körper gelegt und treibt sich mit seitlichen Wellen des langen, abgeflachten Schwanzes an, die an der Schwanzwurzel beginnen. Der Rumpf biegt sich kaum.",
      },
      "tongue-flick": {
        name: "Züngelnd laufen",
        description:
          "Läuft an Land und bewegt dabei die lange, gespaltene Zunge vor und zurück, um Gerüche der Umgebung aufzunehmen.",
      },
      "tail-lash": {
        name: "Mit dem Schwanz schlagen",
        description:
          "Schlägt in die Enge getrieben mit dem langen Schwanz seitlich nach dem Eindringling. Der muskulöse Schwanz dient auch als Verteidigungswaffe.",
      },
    },
    morphs: { normal: "Normal", "black-dragon": "Black Dragon (melanistisch)" },
  },
  "pt-BR": {
    name: "Varano-malaio",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Mantém as patas imóveis junto ao corpo e avança com ondulações laterais da cauda longa e achatada, que começam na base. O tronco quase não se curva.",
      },
      "tongue-flick": {
        name: "Andar dardejando a língua",
        description:
          "Anda em terra enquanto projeta e recolhe a língua longa e bifurcada para sentir os cheiros ao redor.",
      },
      "tail-lash": {
        name: "Chicotear com a cauda",
        description:
          "Quando encurralado, golpeia o intruso de lado com a cauda longa. Musculosa, a cauda é também sua arma de defesa.",
      },
    },
    morphs: { normal: "Normal", "black-dragon": "Black Dragon (melânico)" },
  },
};
