import type { GREEN_TREE_PYTHON_INFO } from "../../reptiles/green-tree-python.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const greenTreePython: SpeciesTranslations<typeof GREEN_TREE_PYTHON_INFO> = {
  "zh-CN": {
    name: "绿树蟒",
    behaviors: {
      perch: {
        name: "盘枝休息",
        description:
          "把身体一圈圈搭在水平的树枝上，形如马鞍，头放在圈的中央休息。它是伏击型捕食者，几乎一直保持这个姿势不动。",
      },
      "caudal-lure": {
        name: "摆尾诱猎",
        description:
          "身体不动，垂下尾巴，只让尾尖像虫子一样扭动，引诱小型猎物进入捕食范围（尾部引诱）。这种行为尤其多见于幼体，据说会随年龄增长而减少。",
      },
      "tongue-flick": {
        name: "吐信",
        description:
          "头搁在盘绕的身体中央，快速吞吐分叉的舌头，收集气味颗粒。这是所有蛇类共有的化学感觉行为。",
      },
    },
    morphs: { normal: "原色（成体）", "yellow-juvenile": "黄色幼体" },
  },
  ko: {
    name: "그린트리파이톤",
    behaviors: {
      perch: {
        name: "가지에 몸을 걸고 쉬기",
        description:
          "수평으로 뻗은 가지에 몸을 겹겹이 걸쳐 안장 모양의 똬리를 틀고, 그 한가운데에 머리를 얹고 쉰다. 매복해서 사냥하는 포식자로, 이 자세에서 거의 움직이지 않는다.",
      },
      "caudal-lure": {
        name: "꼬리 끝으로 먹이 꾀기",
        description:
          "몸은 움직이지 않고, 늘어뜨린 꼬리의 끝만 벌레처럼 꿈틀거려 작은 먹이를 가까이 꾀어 들인다(꼬리 유인 행동). 특히 어린 개체에서 많이 보고되며, 자라면서 줄어든다고 한다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "똬리 한가운데에 머리를 얹은 채, 두 갈래로 갈라진 혀를 날름거려 냄새 입자를 모은다. 모든 뱀에게 공통된 화학 감각이다.",
      },
    },
    morphs: { normal: "노멀(성체)", "yellow-juvenile": "노란색 유체" },
  },
  es: {
    name: "Pitón arborícola verde",
    behaviors: {
      perch: {
        name: "Descansar enroscada en una rama",
        description:
          "Cuelga el cuerpo en lazos sobre una rama horizontal, como una silla de montar, y descansa con la cabeza en el centro. Caza al acecho y apenas abandona esta postura.",
      },
      "caudal-lure": {
        name: "Atraer con la punta de la cola",
        description:
          "Sin mover el cuerpo, deja colgar la cola y agita solo la punta como un gusano para atraer presas pequeñas a su alcance (señuelo caudal). Se ha descrito sobre todo en juveniles y se dice que disminuye con la edad.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Con la cabeza apoyada en el centro de sus anillos, saca y mete la lengua bífida para recoger partículas de olor: es el sentido químico que comparten todas las serpientes.",
      },
    },
    morphs: { normal: "Normal (adulto)", "yellow-juvenile": "Juvenil amarillo" },
  },
  fr: {
    name: "Python arboricole vert",
    behaviors: {
      perch: {
        name: "Se reposer enroulé sur une branche",
        description:
          "Il dispose son corps en boucles sur une branche horizontale, comme une selle, et se repose la tête au milieu des boucles. Ce prédateur à l’affût ne quitte presque jamais cette posture.",
      },
      "caudal-lure": {
        name: "Appâter avec le bout de la queue",
        description:
          "Le corps immobile, il laisse pendre sa queue et n’en agite que le bout, comme un ver, pour attirer de petites proies à sa portée (leurre caudal). Ce comportement est surtout signalé chez les juvéniles et diminuerait avec l’âge.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "La tête posée au milieu de ses anneaux, il darde sa langue fourchue pour capter des particules odorantes, un sens chimique commun à tous les serpents.",
      },
    },
    morphs: { normal: "Normal (adulte)", "yellow-juvenile": "Juvénile jaune" },
  },
  de: {
    name: "Grüner Baumpython",
    behaviors: {
      perch: {
        name: "In Schlingen auf dem Ast ruhen",
        description:
          "Legt den Körper in Schlingen wie einen Sattel über einen waagerechten Ast und ruht mit dem Kopf in der Mitte der Schlingen. Er ist ein Lauerjäger und verlässt diese Haltung kaum.",
      },
      "caudal-lure": {
        name: "Mit der Schwanzspitze locken",
        description:
          "Hält den Körper still, lässt den Schwanz herabhängen und bewegt nur die Spitze wie einen Wurm, um kleine Beutetiere in Reichweite zu locken (Caudal Luring). Beschrieben wird das vor allem bei Jungtieren; mit dem Alter soll es nachlassen.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Lässt die gespaltene Zunge vor- und zurückschnellen, während der Kopf in der Mitte der Schlingen ruht, und nimmt so Duftpartikel auf. Diesen chemischen Sinn haben alle Schlangen.",
      },
    },
    morphs: { normal: "Normal (ausgewachsen)", "yellow-juvenile": "Gelbes Jungtier" },
  },
  "pt-BR": {
    name: "Píton-verde",
    behaviors: {
      perch: {
        name: "Repousar enrolada no galho",
        description:
          "Dispõe o corpo em voltas sobre um galho horizontal, como uma sela, e descansa com a cabeça no meio delas. É uma predadora de emboscada e quase não sai dessa postura.",
      },
      "caudal-lure": {
        name: "Atrair presas com a cauda",
        description:
          "Com o corpo parado, deixa a cauda pendente e agita só a ponta, como um verme, para atrair pequenas presas até o seu alcance (engodo caudal). É um comportamento relatado sobretudo em juvenis, e diz-se que diminui com a idade.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Com a cabeça apoiada no meio das voltas do corpo, projeta e recolhe a língua bifurcada para captar partículas de cheiro: é o sentido químico comum a todas as serpentes.",
      },
    },
    morphs: { normal: "Normal (adulto)", "yellow-juvenile": "Juvenil amarelo" },
  },
};
