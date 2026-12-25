import type { SALTWATER_CROCODILE_INFO } from "../../reptiles/saltwater-crocodile.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const saltwaterCrocodile: SpeciesTranslations<typeof SALTWATER_CROCODILE_INFO> = {
  "zh-CN": {
    name: "湾鳄",
    behaviors: {
      "death-roll": {
        name: "死亡翻滚",
        description: "咬住大型猎物，整个身体绕长轴旋转，将其撕成能够吞下的小块。",
      },
      float: {
        name: "低浮水面",
        description:
          "身体浸在水中，只把眼睛和鼻孔露出水面。等待猎物或体温过高需要降温时，会这样漂浮。",
      },
      gape: {
        name: "张嘴静卧",
        description: "张大嘴静止不动地休息。一般认为这可以防止头部过热，但其作用尚无定论。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "바다악어",
    behaviors: {
      "death-roll": {
        name: "데스롤",
        description:
          "큰 먹이를 문 채 몸의 긴 축을 중심으로 온몸을 빙빙 돌려, 삼킬 수 있는 크기로 뜯어낸다.",
      },
      float: {
        name: "눈과 코만 내놓고 떠 있기",
        description:
          "몸은 물속에 잠그고 눈과 콧구멍만 수면 위로 내놓은 채 떠 있다. 먹이를 기다릴 때나 너무 뜨거워진 몸을 식힐 때 볼 수 있다.",
      },
      gape: {
        name: "입 벌리고 쉬기",
        description:
          "입을 크게 벌린 채 꼼짝하지 않고 쉰다. 머리가 과열되는 것을 막아 준다고 여겨지지만, 그 기능은 아직 확실히 밝혀지지 않았다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Cocodrilo de agua salada",
    behaviors: {
      "death-roll": {
        name: "Hacer el giro de la muerte",
        description:
          "Despedaza las presas grandes en trozos que pueda tragar: las muerde sin soltarlas y gira todo el cuerpo sobre su eje longitudinal.",
      },
      float: {
        name: "Flotar a ras del agua",
        description:
          "Flota con el cuerpo sumergido y solo los ojos y las fosas nasales sobre la superficie, como cuando espera a una presa o se refresca tras haberse calentado demasiado.",
      },
      gape: {
        name: "Reposar con la boca abierta",
        description:
          "Descansa inmóvil con la boca muy abierta. Se cree que así evita que la cabeza se caliente en exceso, pero su función no está clara.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Crocodile marin",
    behaviors: {
      "death-roll": {
        name: "Faire le rouleau de la mort",
        description:
          "Déchire les grandes proies en morceaux qu’il peut avaler : il les mord et fait tourner tout son corps autour de son axe longitudinal.",
      },
      float: {
        name: "Flotter à fleur d’eau",
        description:
          "Flotte, le corps sous l’eau, seuls les yeux et les narines dépassant de la surface, comme lorsqu’il guette une proie ou se rafraîchit après avoir eu trop chaud.",
      },
      gape: {
        name: "Garder la gueule ouverte",
        description:
          "Se repose immobile, la gueule grande ouverte. On pense que cela évite à la tête de surchauffer, mais la fonction de ce comportement n’est pas établie.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Leistenkrokodil",
    behaviors: {
      "death-roll": {
        name: "Todesrolle ausführen",
        description:
          "Zerreißt große Beute in schluckbare Stücke, indem es zubeißt und den ganzen Körper um die eigene Längsachse dreht.",
      },
      float: {
        name: "Tief im Wasser treiben",
        description:
          "Treibt mit dem Körper unter Wasser, sodass nur Augen und Nasenlöcher herausragen, etwa beim Lauern auf Beute oder zum Abkühlen, wenn ihm zu heiß geworden ist.",
      },
      gape: {
        name: "Maul aufsperren",
        description:
          "Ruht reglos mit weit geöffnetem Maul. Vermutlich schützt das den Kopf vor Überhitzung, die Funktion ist aber nicht abschließend geklärt.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Crocodilo-de-água-salgada",
    behaviors: {
      "death-roll": {
        name: "Fazer o giro da morte",
        description:
          "Despedaça presas grandes em partes que consegue engolir: morde e gira o corpo inteiro em torno do próprio eixo longitudinal.",
      },
      float: {
        name: "Flutuar quase submerso",
        description:
          "Flutua com o corpo debaixo da água e só os olhos e as narinas acima da superfície, como quando espera uma presa ou se refresca depois de se aquecer demais.",
      },
      gape: {
        name: "Ficar de boca aberta",
        description:
          "Descansa imóvel, com a boca bem aberta. Acredita-se que isso evite o superaquecimento da cabeça, mas a função ainda não está esclarecida.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
