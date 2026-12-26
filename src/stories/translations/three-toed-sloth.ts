import type { THREE_TOED_SLOTH_INFO } from "../../mammals/three-toed-sloth.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const threeToedSloth: SpeciesTranslations<typeof THREE_TOED_SLOTH_INFO> = {
  "zh-CN": {
    name: "褐喉树懒",
    behaviors: {
      travel: {
        name: "倒挂在树枝下移动",
        description: "肚皮朝上倒挂在树枝下，用钩状的爪子抓住树枝，一次移动一条腿，慢慢前进。",
      },
      "look-around": {
        name: "转头张望",
        description: "倒挂着转动头部。脖子能转得很远，所以身体倒着，脸也能保持正的方向。",
      },
    },
    morphs: { normal: "原色", algae: "附生藻类的绿色皮毛", male: "雄性（背部斑块）" },
  },
  ko: {
    name: "갈색목세발가락나무늘보",
    behaviors: {
      travel: {
        name: "가지에 매달려 이동하기",
        description:
          "배를 위로 하고 가지 아래에 매달려, 갈고리 같은 발톱으로 가지를 잡으며 팔다리를 하나씩 옮겨 천천히 나아간다.",
      },
      "look-around": {
        name: "고개 돌려 둘러보기",
        description:
          "매달린 채로 고개를 돌린다. 목이 많이 돌아가서 몸이 뒤집혀 있어도 얼굴을 바로 둘 수 있다.",
      },
    },
    morphs: { normal: "노멀", algae: "녹조류로 초록빛이 된 털", male: "수컷(등 무늬)" },
  },
  es: {
    name: "Perezoso de garganta marrón",
    behaviors: {
      travel: {
        name: "Avanzar bajo una rama",
        description:
          "Cuelga panza arriba bajo una rama y avanza despacio por ella, una extremidad tras otra, sujetándose con sus garras en forma de gancho.",
      },
      "look-around": {
        name: "Mirar alrededor",
        description:
          "Gira la cabeza mientras cuelga. El cuello gira tanto que la cara queda derecha aunque el cuerpo esté boca arriba.",
      },
    },
    morphs: {
      normal: "Normal",
      algae: "Verde por las algas",
      male: "Macho (mancha dorsal)",
    },
  },
  fr: {
    name: "Paresseux à gorge brune",
    behaviors: {
      travel: {
        name: "Avancer sous une branche",
        description:
          "Suspendu sous une branche, le ventre en l’air, il avance lentement, un membre après l’autre, en s’accrochant avec ses griffes en crochet.",
      },
      "look-around": {
        name: "Regarder autour de lui",
        description:
          "Tourne la tête tout en restant suspendu. Le cou tourne si loin que la face reste à l’endroit alors que le corps est à l’envers.",
      },
    },
    morphs: {
      normal: "Normal",
      algae: "Vert à cause des algues",
      male: "Mâle (tache dorsale)",
    },
  },
  de: {
    name: "Braunkehl-Faultier",
    behaviors: {
      travel: {
        name: "Unter einem Ast hangeln",
        description:
          "Hängt mit dem Bauch nach oben unter einem Ast und bewegt sich langsam an ihm entlang, ein Bein nach dem anderen, festgehalten mit den Hakenkrallen.",
      },
      "look-around": {
        name: "Umherschauen",
        description:
          "Dreht im Hängen den Kopf. Der Hals dreht sich so weit, dass das Gesicht richtig herum bleibt, obwohl der Körper auf dem Kopf steht.",
      },
    },
    morphs: {
      normal: "Normal",
      algae: "Grün durch Algen",
      male: "Männchen (Rückenfleck)",
    },
  },
  "pt-BR": {
    name: "Preguiça-comum",
    behaviors: {
      travel: {
        name: "Avançar sob um galho",
        description:
          "Fica pendurada sob um galho, de barriga para cima, e avança devagar, um membro de cada vez, segurando-se com as garras em forma de gancho.",
      },
      "look-around": {
        name: "Olhar ao redor",
        description:
          "Vira a cabeça enquanto está pendurada. O pescoço gira tanto que o rosto fica na posição normal, embora o corpo esteja de cabeça para baixo.",
      },
    },
    morphs: {
      normal: "Normal",
      algae: "Verde por causa das algas",
      male: "Macho (mancha nas costas)",
    },
  },
};
