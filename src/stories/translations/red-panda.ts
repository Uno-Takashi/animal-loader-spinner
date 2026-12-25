import type { RED_PANDA_INFO } from "../../mammals/red-panda.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redPanda: SpeciesTranslations<typeof RED_PANDA_INFO> = {
  "zh-CN": {
    name: "小熊猫",
    behaviors: {
      "stand-up": {
        name: "站立",
        description:
          "用后腿站起来，把前爪举到耳朵附近，尾巴贴在地上。这是邀请同伴玩耍，或让自己显得更大时的姿势。",
      },
      "branch-rest": {
        name: "趴在树枝上休息",
        description: "腹部贴着树枝趴下，四肢垂在两侧，下巴搁在树枝上休息。",
      },
      walk: {
        name: "行走",
        description: "尾巴保持水平，同侧的前后脚大致一起移动。前腿向内倾斜，走起路来摇摇摆摆。",
      },
    },
    morphs: { styani: "中华小熊猫", fulgens: "喜马拉雅小熊猫" },
  },
  ko: {
    name: "레서판다",
    behaviors: {
      "stand-up": {
        name: "일어서기",
        description:
          "뒷다리로 일어서서 앞발을 귀 근처까지 들어 올린다. 꼬리는 땅에 댄다. 놀자고 할 때나 몸을 크게 보이려 할 때의 자세다.",
      },
      "branch-rest": {
        name: "나뭇가지에서 쉬기",
        description: "나뭇가지에 엎드려 다리를 양옆으로 늘어뜨리고 턱을 가지에 얹은 채 쉰다.",
      },
      walk: {
        name: "걷기",
        description:
          "꼬리를 수평으로 유지하고, 같은 쪽 앞발과 뒷발을 거의 함께 움직이며 걷는다. 앞다리가 안쪽으로 기울어 있어 뒤뚱뒤뚱 걷는다.",
      },
    },
    morphs: { styani: "중국레서판다", fulgens: "히말라야레서판다" },
  },
  es: {
    name: "Panda rojo",
    behaviors: {
      "stand-up": {
        name: "Ponerse de pie",
        description:
          "Se levanta sobre las patas traseras y alza las delanteras hacia las orejas, con la cola en el suelo. Lo hace para invitar a jugar o para parecer más grande.",
      },
      "branch-rest": {
        name: "Descansar en una rama",
        description:
          "Descansa boca abajo sobre una rama, con las patas colgando a ambos lados y la barbilla apoyada en ella.",
      },
      walk: {
        name: "Caminar",
        description:
          "Camina con la cola horizontal y mueve casi a la vez las patas del mismo lado. Las patas delanteras se inclinan hacia dentro, lo que le da un andar bamboleante.",
      },
    },
    morphs: { styani: "Panda rojo chino", fulgens: "Panda rojo del Himalaya" },
  },
  fr: {
    name: "Panda roux",
    behaviors: {
      "stand-up": {
        name: "Se dresser",
        description:
          "Se dresse sur ses pattes arrière et lève ses pattes avant vers les oreilles, la queue au sol. Il le fait pour inviter au jeu ou pour paraître plus grand.",
      },
      "branch-rest": {
        name: "Se reposer sur une branche",
        description:
          "Se repose à plat ventre sur une branche, les pattes pendant de chaque côté et le menton posé dessus.",
      },
      walk: {
        name: "Marcher",
        description:
          "Marche la queue à l’horizontale, en avançant presque ensemble les pattes du même côté. Ses pattes avant inclinées vers l’intérieur lui donnent une démarche dandinante.",
      },
    },
    morphs: { styani: "Panda roux de Chine", fulgens: "Panda roux de l’Himalaya" },
  },
  de: {
    name: "Kleiner Panda (Roter Panda)",
    behaviors: {
      "stand-up": {
        name: "Aufrichten",
        description:
          "Richtet sich auf den Hinterbeinen auf und hebt die Vorderpfoten zu den Ohren, der Schwanz liegt am Boden. So lädt er zum Spielen ein oder macht sich größer.",
      },
      "branch-rest": {
        name: "Auf einem Ast ruhen",
        description:
          "Ruht bäuchlings auf einem Ast, die Beine hängen zu beiden Seiten herab, das Kinn liegt auf dem Ast.",
      },
      walk: {
        name: "Gehen",
        description:
          "Geht mit waagerecht gehaltenem Schwanz und bewegt die Beine derselben Seite fast gleichzeitig. Die einwärts geneigten Vorderbeine geben ihm einen watschelnden Gang.",
      },
    },
    morphs: { styani: "Chinesischer Kleiner Panda", fulgens: "Westlicher Kleiner Panda" },
  },
  "pt-BR": {
    name: "Panda-vermelho",
    behaviors: {
      "stand-up": {
        name: "Ficar de pé",
        description:
          "Fica de pé sobre as patas traseiras e ergue as dianteiras em direção às orelhas, com a cauda no chão. Faz isso para convidar a brincar ou para parecer maior.",
      },
      "branch-rest": {
        name: "Descansar em um galho",
        description:
          "Descansa de bruços em um galho, com as patas pendendo dos dois lados e o queixo apoiado nele.",
      },
      walk: {
        name: "Andar",
        description:
          "Anda com a cauda na horizontal, movendo quase juntas as patas do mesmo lado. As patas dianteiras inclinadas para dentro lhe dão um andar gingado.",
      },
    },
    morphs: { styani: "Panda-vermelho-chinês", fulgens: "Panda-vermelho-do-himalaia" },
  },
};
