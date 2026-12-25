import type { BEARDED_DRAGON_INFO } from "../../reptiles/bearded-dragon.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const beardedDragon: SpeciesTranslations<typeof BEARDED_DRAGON_INFO> = {
  "zh-CN": {
    name: "鬃狮蜥",
    behaviors: {
      "arm-wave": {
        name: "挥手",
        description: "用三条腿站立，抬起一只前肢缓慢画圈，这是化解冲突的顺从信号；随后慢慢低下头。",
      },
      "head-bob": {
        name: "点头",
        description:
          "鼓起并变黑喉部的“胡须”，快速上下点头。这是雄性显示优势地位的行为，含义与挥手相反。",
      },
      gaping: {
        name: "张嘴散热",
        description: "晒太阳时一直张着嘴，通过蒸发散热。这不是威吓，因此“胡须”保持放松。",
      },
    },
    morphs: { normal: "原色", hypo: "淡化", red: "红色", citrus: "柑橘", zero: "Zero" },
  },
  ko: {
    name: "비어디드래곤",
    behaviors: {
      "arm-wave": {
        name: "앞다리 흔들기",
        description:
          "세 다리로 서서 한쪽 앞다리를 들어 천천히 원을 그리며 돌린다. 싸울 뜻이 없음을 알리는 복종의 신호다. 다 돌리고 나면 머리를 천천히 숙인다.",
      },
      "head-bob": {
        name: "머리 끄덕이기",
        description:
          "턱 밑의 ‘수염’을 부풀려 검게 물들이고 머리를 빠르게 위아래로 흔든다. 수컷이 우위를 과시하는 행동으로, 앞다리 흔들기와는 반대되는 뜻이다.",
      },
      gaping: {
        name: "입 벌려 체온 낮추기",
        description:
          "일광욕을 하는 동안 입을 벌리고 있으면서 수분 증발로 열을 내보낸다. 위협하는 행동이 아니므로 ‘수염’은 부풀리지 않는다.",
      },
    },
    morphs: { normal: "노멀", hypo: "하이포", red: "레드", citrus: "시트러스", zero: "제로" },
  },
  es: {
    name: "Dragón barbudo",
    behaviors: {
      "arm-wave": {
        name: "Saludar con la pata",
        description:
          "Se apoya en tres patas y mueve despacio en círculos una de las delanteras, una señal de sumisión que evita el enfrentamiento; después baja lentamente la cabeza.",
      },
      "head-bob": {
        name: "Cabecear",
        description:
          "Sube y baja la cabeza con rapidez, con la barba hinchada y ennegrecida: es la exhibición de dominancia del macho, lo contrario de saludar con la pata.",
      },
      gaping: {
        name: "Abrir la boca para regular la temperatura",
        description:
          "Mantiene la boca abierta mientras toma el sol para perder calor por evaporación. No es una amenaza, así que la barba sigue relajada.",
      },
    },
    morphs: { normal: "Normal", hypo: "Hypo", red: "Rojo", citrus: "Citrus", zero: "Zero" },
  },
  fr: {
    name: "Agame barbu du centre",
    behaviors: {
      "arm-wave": {
        name: "Saluer de la patte",
        description:
          "En appui sur trois pattes, il fait tourner lentement une patte avant, un signal de soumission qui désamorce la confrontation, puis incline lentement la tête.",
      },
      "head-bob": {
        name: "Hocher la tête",
        description:
          "Hoche rapidement la tête, la barbe gonflée et noircie : une parade de dominance du mâle, à l’opposé du salut de la patte.",
      },
      gaping: {
        name: "Garder la gueule ouverte",
        description:
          "Garde la gueule ouverte pendant qu’il se chauffe au soleil, afin de dissiper la chaleur par évaporation. Ce n’est pas une menace : la barbe reste donc détendue.",
      },
    },
    morphs: { normal: "Normal", hypo: "Hypo", red: "Rouge", citrus: "Citrus", zero: "Zero" },
  },
  de: {
    name: "Streifenköpfige Bartagame",
    behaviors: {
      "arm-wave": {
        name: "Mit dem Arm winken",
        description:
          "Steht auf drei Beinen und lässt ein Vorderbein langsam kreisen, ein Zeichen der Unterwerfung, das Konflikte entschärft. Danach senkt sie langsam den Kopf.",
      },
      "head-bob": {
        name: "Mit dem Kopf nicken",
        description:
          "Nickt schnell mit dem Kopf, während der Bart aufgestellt und schwarz gefärbt ist: das Dominanzverhalten der Männchen und das Gegenteil des Armwinkens.",
      },
      gaping: {
        name: "Maul zum Abkühlen öffnen",
        description:
          "Hält beim Sonnen das Maul offen, um durch Verdunstung Wärme abzugeben. Das ist keine Drohgebärde, daher bleibt der Bart entspannt.",
      },
    },
    morphs: { normal: "Normal", hypo: "Hypo", red: "Rot", citrus: "Citrus", zero: "Zero" },
  },
  "pt-BR": {
    name: "Dragão-barbudo-central",
    behaviors: {
      "arm-wave": {
        name: "Acenar com a pata",
        description:
          "Apoia-se em três patas e gira devagar uma das patas dianteiras, um sinal de submissão que evita o confronto; depois, abaixa a cabeça lentamente.",
      },
      "head-bob": {
        name: "Balançar a cabeça",
        description:
          "Balança a cabeça rapidamente para cima e para baixo, com a barba inflada e enegrecida: é a exibição de dominância do macho, o oposto do aceno com a pata.",
      },
      gaping: {
        name: "Abrir a boca para se refrescar",
        description:
          "Mantém a boca aberta enquanto toma sol, para perder calor por evaporação. Não é uma ameaça, por isso a barba continua relaxada.",
      },
    },
    morphs: { normal: "Normal", hypo: "Hypo", red: "Vermelho", citrus: "Citrus", zero: "Zero" },
  },
};
