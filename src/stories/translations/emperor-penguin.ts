import type { EMPEROR_PENGUIN_INFO } from "../../birds/emperor-penguin.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const emperorPenguin: SpeciesTranslations<typeof EMPEROR_PENGUIN_INFO> = {
  "zh-CN": {
    name: "帝企鹅",
    behaviors: {
      "feed-chick": {
        name: "喂脚上的雏鸟",
        description:
          "雏鸟坐在亲鸟的脚上，躲在腹部的皮褶下，上下晃着头讨食。亲鸟俯下身张开喙，雏鸟把喙伸进去取食吐出的食物。起初由雄鸟喂养，之后双亲都会喂。",
      },
      toboggan: {
        name: "腹部滑行",
        description:
          "腹部贴着雪地滑行，左右两脚交替蹬雪，鳍状翅也向后划动。在雪和冰上，它有时这样滑行来代替行走。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "황제펭귄",
    behaviors: {
      "feed-chick": {
        name: "발 위의 새끼에게 먹이 주기",
        description:
          "새끼는 부모 새의 발 위에 앉아 배의 피부 주름 아래에서 머리를 위아래로 흔들며 먹이를 조른다. 부모 새가 몸을 굽혀 부리를 벌리면 새끼가 부리를 넣어 게워 낸 먹이를 먹는다. 처음에는 수컷이, 나중에는 암수가 모두 먹인다.",
      },
      toboggan: {
        name: "배로 미끄러지기",
        description:
          "눈 위에 배를 대고 엎드려 두 발로 번갈아 눈을 밀고 플리퍼도 뒤로 저으며 미끄러져 나아간다. 눈과 얼음 위에서는 걷는 대신 이렇게 이동하기도 한다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Pingüino emperador",
    behaviors: {
      "feed-chick": {
        name: "Alimentar al polluelo sobre los pies",
        description:
          "El polluelo se sienta sobre los pies del adulto, bajo un pliegue de piel del vientre, y mueve la cabeza arriba y abajo pidiendo comida. El adulto se inclina y abre el pico, y el polluelo mete el suyo para tomar el alimento regurgitado. Al principio lo alimenta el macho; más tarde, ambos progenitores.",
      },
      toboggan: {
        name: "Deslizarse sobre el vientre",
        description:
          "Tumbado sobre el vientre, empuja la nieve con un pie y luego con el otro y barre hacia atrás con las aletas. Sobre nieve y hielo a veces avanza así en lugar de caminar.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Manchot empereur",
    behaviors: {
      "feed-chick": {
        name: "Nourrir le poussin sur ses pattes",
        description:
          "Le poussin est assis sur les pattes de l’adulte, sous un repli de peau du ventre, et agite la tête de haut en bas pour réclamer à manger. L’adulte se penche et ouvre le bec ; le poussin y plonge le sien pour prendre la nourriture régurgitée. Le mâle le nourrit d’abord, puis les deux parents.",
      },
      toboggan: {
        name: "Glisser sur le ventre",
        description:
          "Couché sur le ventre, il pousse la neige d’une patte puis de l’autre et balaie vers l’arrière avec ses ailerons. Sur la neige et la glace, il avance parfois ainsi au lieu de marcher.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Kaiserpinguin",
    behaviors: {
      "feed-chick": {
        name: "Das Küken auf den Füßen füttern",
        description:
          "Das Küken sitzt auf den Füßen des Altvogels unter einer Hautfalte des Bauches und bettelt, indem es den Kopf auf und ab bewegt. Der Altvogel beugt sich hinunter und öffnet den Schnabel; das Küken steckt seinen Schnabel hinein und nimmt die hervorgewürgte Nahrung. Zuerst füttert das Männchen, später füttern beide Eltern.",
      },
      toboggan: {
        name: "Auf dem Bauch rutschen",
        description:
          "Auf dem Bauch liegend stößt er sich abwechselnd mit den Füßen im Schnee ab und streicht mit den Flossen nach hinten. Auf Schnee und Eis kommt er manchmal so voran, statt zu gehen.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Pinguim-imperador",
    behaviors: {
      "feed-chick": {
        name: "Alimentar o filhote sobre os pés",
        description:
          "O filhote fica sentado sobre os pés do adulto, sob uma dobra de pele do ventre, e balança a cabeça para cima e para baixo pedindo comida. O adulto se curva e abre o bico, e o filhote enfia o seu para pegar o alimento regurgitado. No começo é o macho que alimenta; depois, os dois pais.",
      },
      toboggan: {
        name: "Deslizar de barriga",
        description:
          "Deitado de barriga, empurra a neve com um pé e depois com o outro e varre para trás com as nadadeiras. Sobre neve e gelo, às vezes avança assim em vez de andar.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
