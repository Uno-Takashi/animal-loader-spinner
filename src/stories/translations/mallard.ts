import type { MALLARD_INFO } from "../../birds/mallard.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const mallard: SpeciesTranslations<typeof MALLARD_INFO> = {
  "zh-CN": {
    name: "绿头鸭",
    behaviors: {
      dabble: {
        name: "倒立觅食",
        description:
          "身体前倾，直到尾巴笔直朝上，一边划动双脚，一边在水下取食。恢复姿势后，甩甩头，摆摆尾巴。",
      },
      swim: {
        name: "游泳",
        description: "左右蹼足轮流划水前进，不时摆动尾巴。",
      },
    },
    morphs: { drake: "雄鸟", female: "雌鸟", white: "白色（家鸭）" },
  },
  ko: {
    name: "청둥오리",
    behaviors: {
      dabble: {
        name: "물구나무서서 먹이 찾기",
        description:
          "꼬리가 똑바로 위를 향할 때까지 몸을 앞으로 기울이고, 발을 저으며 물속에서 먹이를 먹는다. 몸을 바로 세우면 머리를 털고 꼬리를 흔든다.",
      },
      swim: {
        name: "헤엄치기",
        description: "물갈퀴가 있는 발로 번갈아 물을 저어 헤엄치고, 가끔 꼬리를 흔든다.",
      },
    },
    morphs: { drake: "수컷", female: "암컷", white: "흰색(집오리)" },
  },
  es: {
    name: "Ánade azulón",
    behaviors: {
      dabble: {
        name: "Comer cabeza abajo",
        description:
          "Se inclina hacia delante hasta que la cola apunta hacia arriba y come bajo el agua mientras mueve las patas. Al enderezarse, sacude la cabeza y menea la cola.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando con una pata palmeada y luego con la otra, y de vez en cuando menea la cola.",
      },
    },
    morphs: { drake: "Macho", female: "Hembra", white: "Blanco (doméstico)" },
  },
  fr: {
    name: "Canard colvert",
    behaviors: {
      dabble: {
        name: "Barboter en basculant",
        description:
          "Bascule vers l’avant jusqu’à ce que sa queue pointe vers le ciel et se nourrit sous l’eau en agitant les pattes. Une fois redressé, il secoue la tête et remue la queue.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage en ramant d’une patte palmée puis de l’autre, et remue la queue de temps en temps.",
      },
    },
    morphs: { drake: "Mâle", female: "Femelle", white: "Blanc (domestique)" },
  },
  de: {
    name: "Stockente",
    behaviors: {
      dabble: {
        name: "Gründeln",
        description:
          "Kippt nach vorn, bis der Schwanz senkrecht nach oben zeigt, und frisst unter Wasser, während die Füße paddeln. Wieder aufgerichtet, schüttelt sie den Kopf und wackelt mit dem Schwanz.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Schwimmt, indem sie abwechselnd mit den Schwimmfüßen rudert, und wackelt ab und zu mit dem Schwanz.",
      },
    },
    morphs: { drake: "Männchen", female: "Weibchen", white: "Weiß (Hausente)" },
  },
  "pt-BR": {
    name: "Pato-real",
    behaviors: {
      dabble: {
        name: "Comer de cabeça para baixo",
        description:
          "Inclina-se para a frente até a cauda apontar para cima e come debaixo d’água enquanto agita os pés. Ao se endireitar, sacode a cabeça e balança a cauda.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando com um pé palmado de cada vez e, de vez em quando, balança a cauda.",
      },
    },
    morphs: { drake: "Macho", female: "Fêmea", white: "Branco (doméstico)" },
  },
};
