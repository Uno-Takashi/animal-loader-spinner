import type { ARMADILLO_LIZARD_INFO } from "../../reptiles/armadillo-lizard.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const armadilloLizard: SpeciesTranslations<typeof ARMADILLO_LIZARD_INFO> = {
  "zh-CN": {
    name: "犰狳环尾蜥",
    behaviors: {
      "tail-bite": {
        name: "咬尾成环",
        description:
          "受到威胁时蜷起身体，咬住自己的尾巴围成一圈，将带刺且覆有硬鳞的背部和尾巴朝外，把柔软的腹部藏在内侧。它会保持不动，等危险过去后再松口。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "아르마딜로도마뱀",
    behaviors: {
      "tail-bite": {
        name: "꼬리를 물고 몸 말기",
        description:
          "위협을 느끼면 몸을 말고 자기 꼬리를 물어 고리 모양이 된다. 가시 돋친 단단한 비늘로 덮인 등과 꼬리를 바깥으로 향하게 하고, 부드러운 배는 고리 안쪽에 숨긴다. 그대로 가만히 있다가 위험이 지나가면 꼬리를 놓는다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Lagarto armadillo",
    behaviors: {
      "tail-bite": {
        name: "Enroscarse y morderse la cola",
        description:
          "Ante una amenaza se enrosca y se sujeta la cola con las mandíbulas, de modo que el lomo y la cola, acorazados y espinosos, quedan hacia fuera y el vientre blando, oculto dentro del anillo. Se queda inmóvil y se suelta cuando ha pasado el peligro.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Cordyle cataphracte",
    behaviors: {
      "tail-bite": {
        name: "Se mordre la queue en anneau",
        description:
          "Menacé, il s’enroule et saisit sa propre queue dans ses mâchoires : son dos et sa queue, épineux et cuirassés, sont tournés vers l’extérieur, et son ventre mou est caché à l’intérieur de l’anneau. Il reste immobile, puis lâche prise une fois le danger passé.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Panzergürtelschweif",
    behaviors: {
      "tail-bite": {
        name: "Sich in den Schwanz beißen",
        description:
          "Rollt sich bei Bedrohung ein und hält den eigenen Schwanz mit dem Maul fest. Der stachelige, gepanzerte Rücken und der Schwanz zeigen nach außen, der weiche Bauch liegt geschützt im Inneren des Rings. So verharrt er reglos und lässt erst los, wenn die Gefahr vorüber ist.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Lagarto-tatu",
    behaviors: {
      "tail-bite": {
        name: "Morder a cauda e formar um anel",
        description:
          "Quando se sente ameaçado, enrola-se e prende a própria cauda com a boca, voltando para fora o dorso e a cauda, espinhosos e encouraçados, e escondendo a barriga macia dentro do anel. Fica imóvel e solta a cauda quando o perigo passa.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
