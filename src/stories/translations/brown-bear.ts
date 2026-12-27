import type { BROWN_BEAR_INFO } from "../../mammals/brown-bear.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const brownBear: SpeciesTranslations<typeof BROWN_BEAR_INFO> = {
  "zh-CN": {
    name: "棕熊",
    behaviors: {
      rub: {
        name: "用树干蹭背",
        description:
          "用后腿站立，背靠树干蹭来蹭去。屈膝滑下，再撑起身子。留在树上的气味告诉其他棕熊：它来过这里。",
      },
      fish: {
        name: "在瀑布上等鲑鱼",
        description:
          "站在瀑布顶端，静静等待逆流而上的鲑鱼跃起。一条鲑鱼从它面前跃过，又落回水中逃走了。",
      },
    },
    morphs: { brown: "棕色", blond: "浅金色", dark: "深棕色" },
  },
  ko: {
    name: "불곰",
    behaviors: {
      rub: {
        name: "나무에 등 비비기",
        description:
          "뒷발로 서서 나무줄기에 등을 대고 비빈다. 무릎을 굽혀 주르륵 내려갔다가 다시 몸을 밀어 올린다. 나무에 남긴 냄새로 자신이 다녀갔음을 다른 불곰에게 알린다.",
      },
      fish: {
        name: "폭포 위에서 연어 기다리기",
        description:
          "폭포 위에 서서, 강을 거슬러 오르는 연어가 뛰어오르기를 가만히 기다린다. 한 마리가 눈앞에서 뛰어오르지만, 다시 물에 떨어져 달아난다.",
      },
    },
    morphs: { brown: "갈색", blond: "금빛", dark: "짙은 갈색" },
  },
  es: {
    name: "Oso pardo",
    behaviors: {
      rub: {
        name: "Frotarse contra un árbol",
        description:
          "De pie sobre las patas traseras, se frota la espalda contra un tronco. Dobla las rodillas, se desliza hacia abajo y vuelve a impulsarse hacia arriba. El olor que deja indica a otros osos que ha estado allí.",
      },
      fish: {
        name: "Esperar al salmón",
        description:
          "Espera inmóvil en lo alto de una cascada a que salten los salmones que remontan el río. Uno salta ante él, vuelve a caer al agua y se escapa.",
      },
    },
    morphs: { brown: "Marrón", blond: "Rubio", dark: "Marrón oscuro" },
  },
  fr: {
    name: "Ours brun",
    behaviors: {
      rub: {
        name: "Se frotter à un arbre",
        description:
          "Debout sur les pattes arrière, il se frotte le dos contre un tronc. Il plie les genoux, glisse vers le bas, puis se redresse en poussant sur ses pattes. L’odeur qu’il laisse signale son passage aux autres ours.",
      },
      fish: {
        name: "Attendre le saumon",
        description:
          "Immobile en haut d’une cascade, il attend que sautent les saumons qui remontent la rivière. L’un d’eux bondit devant lui, retombe dans l’eau et s’échappe.",
      },
    },
    morphs: { brown: "Brun", blond: "Blond", dark: "Brun foncé" },
  },
  de: {
    name: "Braunbär",
    behaviors: {
      rub: {
        name: "Rücken am Baum reiben",
        description:
          "Steht auf den Hinterbeinen und reibt den Rücken an einem Stamm. Er geht in die Knie, rutscht hinunter und drückt sich wieder hoch. Der Geruch, den er hinterlässt, verrät anderen Bären, dass er da war.",
      },
      fish: {
        name: "Auf Lachse warten",
        description:
          "Steht reglos oben an einem Wasserfall und wartet darauf, dass Lachse auf dem Weg flussaufwärts springen. Einer springt an ihm vorbei, fällt ins Wasser zurück und entkommt.",
      },
    },
    morphs: { brown: "Braun", blond: "Blond", dark: "Dunkelbraun" },
  },
  "pt-BR": {
    name: "Urso-pardo",
    behaviors: {
      rub: {
        name: "Esfregar as costas numa árvore",
        description:
          "De pé sobre as patas traseiras, esfrega as costas num tronco. Dobra os joelhos, desliza para baixo e empurra o corpo de novo para cima. O cheiro que deixa avisa outros ursos de que ele esteve ali.",
      },
      fish: {
        name: "Esperar pelo salmão",
        description:
          "Imóvel no alto de uma cachoeira, espera que saltem os salmões que sobem o rio. Um deles salta à sua frente, volta a cair na água e escapa.",
      },
    },
    morphs: { brown: "Marrom", blond: "Loiro", dark: "Marrom-escuro" },
  },
};
