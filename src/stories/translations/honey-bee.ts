import type { HONEY_BEE_INFO } from "../../insects/honey-bee.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const honeyBee: SpeciesTranslations<typeof HONEY_BEE_INFO> = {
  "zh-CN": {
    name: "西方蜜蜂",
    behaviors: {
      "waggle-dance": {
        name: "摇摆舞",
        description:
          "在巢脾上左右摆动身体向前直行，再轮流从右侧和左侧绕回起点。这种舞蹈把食物来源的方向和距离告诉同伴。",
      },
      "flower-visit": {
        name: "访花",
        description: "先在花的上方悬停，再落下采集花粉。采到的花粉压成团，装在后足的花粉篮里带走。",
      },
    },
    morphs: { italian: "意大利蜂", carniolan: "卡尼鄂拉蜂", dark: "欧洲黑蜂" },
  },
  ko: {
    name: "양봉꿀벌",
    behaviors: {
      "waggle-dance": {
        name: "8자 춤",
        description:
          "벌집 위에서 몸을 좌우로 흔들며 곧게 나아간 뒤, 오른쪽과 왼쪽으로 번갈아 돌아 제자리로 온다. 먹이가 있는 방향과 거리를 동료에게 알리는 춤이다.",
      },
      "flower-visit": {
        name: "꽃에 앉기",
        description:
          "꽃 위에서 정지 비행을 하다가 내려앉아 꽃가루를 모은다. 모은 꽃가루는 뒷다리의 꽃가루 바구니에 뭉쳐 나른다.",
      },
    },
    morphs: { italian: "이탈리아꿀벌", carniolan: "카니올란꿀벌", dark: "유럽흑색꿀벌" },
  },
  es: {
    name: "Abeja melífera europea",
    behaviors: {
      "waggle-dance": {
        name: "Danza del meneo",
        description:
          "Avanza en línea recta sobre el panal meneando el cuerpo de un lado a otro y vuelve al inicio, una vez por la derecha y otra por la izquierda. La danza indica a sus compañeras la dirección y la distancia de una fuente de alimento.",
      },
      "flower-visit": {
        name: "Visita a una flor",
        description:
          "Se queda suspendida sobre la flor antes de posarse y recoge polen. Lo lleva apelmazado en las cestillas de las patas traseras.",
      },
    },
    morphs: { italian: "Italiana", carniolan: "Carniola", dark: "Abeja negra europea" },
  },
  fr: {
    name: "Abeille européenne",
    behaviors: {
      "waggle-dance": {
        name: "Danse frétillante",
        description:
          "Avance en ligne droite sur le rayon en balançant le corps d’un côté à l’autre, puis revient au départ, tantôt par la droite, tantôt par la gauche. La danse indique à ses congénères la direction et la distance d’une source de nourriture.",
      },
      "flower-visit": {
        name: "Visite d’une fleur",
        description:
          "Fait du surplace au-dessus de la fleur avant de se poser, puis récolte du pollen. Elle le transporte tassé dans les corbeilles de ses pattes arrière.",
      },
    },
    morphs: { italian: "Italienne", carniolan: "Carniolienne", dark: "Abeille noire" },
  },
  de: {
    name: "Westliche Honigbiene",
    behaviors: {
      "waggle-dance": {
        name: "Schwänzeltanz",
        description:
          "Läuft geradeaus über die Wabe und schwingt dabei den Körper hin und her, dann kehrt sie abwechselnd rechts- und linksherum zum Anfang zurück. Der Tanz zeigt den Stockgenossinnen Richtung und Entfernung einer Futterquelle.",
      },
      "flower-visit": {
        name: "Blütenbesuch",
        description:
          "Schwebt vor dem Aufsetzen über der Blüte und sammelt dann Pollen. Sie trägt ihn, zu Klumpen gepresst, in den Körbchen der Hinterbeine.",
      },
    },
    morphs: {
      italian: "Italienische Biene",
      carniolan: "Kärntner Biene",
      dark: "Dunkle Europäische Biene",
    },
  },
  "pt-BR": {
    name: "Abelha-europeia",
    behaviors: {
      "waggle-dance": {
        name: "Dança do requebrado",
        description:
          "Avança em linha reta sobre o favo balançando o corpo de um lado para o outro e volta ao início, ora pela direita, ora pela esquerda. A dança informa às companheiras a direção e a distância de uma fonte de alimento.",
      },
      "flower-visit": {
        name: "Visita à flor",
        description:
          "Paira sobre a flor antes de pousar e coleta pólen. Ela o carrega compactado nas corbículas das patas traseiras.",
      },
    },
    morphs: { italian: "Italiana", carniolan: "Carníola", dark: "Abelha-negra-europeia" },
  },
};
