import type { PRAYING_MANTIS_INFO } from "../../insects/praying-mantis.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const prayingMantis: SpeciesTranslations<typeof PRAYING_MANTIS_INFO> = {
  "zh-CN": {
    name: "薄翅螳",
    behaviors: {
      peer: {
        name: "左右摇摆身体",
        description: "上半身左右摇摆，头部始终正对前方，并根据景象的移动来判断到草茎等物体的距离。",
      },
      threat: {
        name: "威吓",
        description:
          "受到威胁时，张开前足，露出基部的黑斑，并竖起翅膀，还会用后翅摩擦腹部发出嘶嘶声。",
      },
    },
    morphs: { green: "绿色型", brown: "褐色型", yellow: "黄色型" },
  },
  ko: {
    name: "항라사마귀",
    behaviors: {
      peer: {
        name: "몸을 좌우로 흔들기",
        description:
          "머리는 정면을 향한 채 상체를 좌우로 흔든다. 이때 풍경이 어긋나 보이는 정도로 풀 줄기 같은 물체까지의 거리를 잰다.",
      },
      threat: {
        name: "위협하기",
        description:
          "위협을 느끼면 앞다리를 벌려 밑부분의 검은 무늬를 드러내고 날개를 세운다. 뒷날개를 배에 비벼 쉭쉭 소리도 낸다.",
      },
    },
    morphs: { green: "초록색", brown: "갈색", yellow: "노란색" },
  },
  es: {
    name: "Mantis religiosa",
    behaviors: {
      peer: {
        name: "Balancearse de lado a lado",
        description:
          "Balancea la parte delantera del cuerpo de lado a lado mientras la cabeza sigue mirando al frente. Por cómo se desplaza la imagen calcula la distancia a un tallo u otro objeto.",
      },
      threat: {
        name: "Amenazar",
        description:
          "Si se siente amenazada, abre las patas delanteras para mostrar la mancha negra de su base y levanta las alas. También sisea frotando las alas posteriores contra el abdomen.",
      },
    },
    morphs: { green: "Verde", brown: "Marrón", yellow: "Amarillo" },
  },
  fr: {
    name: "Mante religieuse",
    behaviors: {
      peer: {
        name: "Se balancer de gauche à droite",
        description:
          "Balance l’avant du corps de gauche à droite tandis que la tête continue de regarder droit devant. Le déplacement de l’image lui permet d’évaluer la distance d’une tige ou d’un autre objet.",
      },
      threat: {
        name: "Menacer",
        description:
          "Lorsqu’elle se sent menacée, elle écarte les pattes avant pour montrer la tache noire de leur base et dresse les ailes. Elle siffle aussi en frottant les ailes postérieures contre l’abdomen.",
      },
    },
    morphs: { green: "Vert", brown: "Brun", yellow: "Jaune" },
  },
  de: {
    name: "Europäische Gottesanbeterin",
    behaviors: {
      peer: {
        name: "Hin und her schwanken",
        description:
          "Schwankt mit dem Vorderkörper hin und her, während der Kopf weiter geradeaus schaut. Daran, wie sich das Bild verschiebt, erkennt sie die Entfernung zu einem Halm oder einem anderen Gegenstand.",
      },
      threat: {
        name: "Drohen",
        description:
          "Fühlt sie sich bedroht, öffnet sie die Fangbeine, zeigt den schwarzen Fleck an deren Ansatz und stellt die Flügel auf. Außerdem zischt sie, indem sie die Hinterflügel am Hinterleib reibt.",
      },
    },
    morphs: { green: "Grün", brown: "Braun", yellow: "Gelb" },
  },
  "pt-BR": {
    name: "Louva-a-deus-comum",
    behaviors: {
      peer: {
        name: "Balançar de um lado para o outro",
        description:
          "Balança a parte da frente do corpo de um lado para o outro enquanto a cabeça continua olhando para a frente. Pelo deslocamento da imagem, calcula a distância até um caule ou outro objeto.",
      },
      threat: {
        name: "Ameaçar",
        description:
          "Quando se sente ameaçado, abre as patas dianteiras para mostrar a mancha preta na base delas e ergue as asas. Também sibila esfregando as asas posteriores no abdômen.",
      },
    },
    morphs: { green: "Verde", brown: "Marrom", yellow: "Amarelo" },
  },
};
