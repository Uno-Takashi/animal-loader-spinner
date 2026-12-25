import type { HERMANN_TORTOISE_INFO } from "../../reptiles/hermann-tortoise.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const hermannTortoise: SpeciesTranslations<typeof HERMANN_TORTOISE_INFO> = {
  "zh-CN": {
    name: "赫曼陆龟",
    behaviors: {
      retreat: {
        name: "缩进壳内",
        description:
          "把头、四肢和尾巴收进壳内，因此成体很少有天敌。颈部是笔直向后缩，而不是向侧面弯折。",
      },
      walk: {
        name: "行走",
        description:
          "行走缓慢，后肢落地后，同侧的前肢接着落地，而对角的前后肢几乎同时着地。每只脚在一个步态周期的大部分时间里都踩在地面上。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "헤르만육지거북",
    behaviors: {
      retreat: {
        name: "등딱지 속으로 숨기",
        description:
          "머리와 다리, 꼬리를 등딱지 속으로 집어넣어 몸을 지킨다. 이 방어 덕분에 다 자란 거북은 천적이 거의 없다. 목을 옆으로 접지 않고 뒤로 곧게 당긴다.",
      },
      walk: {
        name: "걷기",
        description:
          "뒷다리에 이어 같은 쪽 앞다리를 내디디며, 대각선에 있는 앞다리와 뒷다리가 거의 동시에 땅에 닿는 걸음으로 천천히 걷는다. 한 걸음 가운데 대부분의 시간 동안 발이 땅에 닿아 있다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tortuga mediterránea",
    behaviors: {
      retreat: {
        name: "Esconderse en el caparazón",
        description:
          "Esconde la cabeza, las patas y la cola en el caparazón, gracias a lo cual los adultos tienen pocos depredadores. Retrae la cabeza en línea recta hacia atrás, sin doblar el cuello hacia un lado.",
      },
      walk: {
        name: "Caminar",
        description:
          "Camina despacio: a cada pata trasera le sigue la delantera del mismo lado, y las patas en diagonal se apoyan casi a la vez. Cada pie permanece en el suelo durante la mayor parte del paso.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Tortue d’Hermann",
    behaviors: {
      retreat: {
        name: "Se retirer dans la carapace",
        description:
          "Rentre la tête, les membres et la queue dans sa carapace, une protection grâce à laquelle les adultes ont peu de prédateurs. Elle recule la tête tout droit, sans replier le cou sur le côté.",
      },
      walk: {
        name: "Marcher",
        description:
          "Marche lentement, chaque patte arrière étant suivie de la patte avant du même côté : les membres diagonaux se posent presque en même temps, et chaque pied reste au sol pendant la majeure partie du cycle de marche.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Griechische Landschildkröte",
    behaviors: {
      retreat: {
        name: "Sich in den Panzer zurückziehen",
        description:
          "Zieht Kopf, Beine und Schwanz in den Panzer ein; dank dieses Schutzes haben erwachsene Tiere nur wenige Fressfeinde. Der Kopf wird gerade nach hinten gezogen, der Hals nicht seitlich eingeklappt.",
      },
      walk: {
        name: "Gehen",
        description:
          "Geht langsam: Auf jedes Hinterbein folgt das Vorderbein derselben Seite, und diagonal gegenüberliegende Beine setzen fast gleichzeitig auf. Jeder Fuß bleibt für den größten Teil des Schritts am Boden.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tartaruga-de-hermann",
    behaviors: {
      retreat: {
        name: "Recolher-se no casco",
        description:
          "Recolhe a cabeça, as patas e a cauda no casco, defesa que deixa os adultos com poucos predadores. Puxa a cabeça direto para trás, sem dobrar o pescoço para o lado.",
      },
      walk: {
        name: "Andar",
        description:
          "Anda devagar: depois de cada pata traseira, pisa com a dianteira do mesmo lado, e as patas em diagonal tocam o chão quase juntas. Cada pata fica no chão durante a maior parte da passada.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
