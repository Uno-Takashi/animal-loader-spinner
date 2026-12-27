import type { RED_FOX_INFO } from "../../mammals/red-fox.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redFox: SpeciesTranslations<typeof RED_FOX_INFO> = {
  "zh-CN": {
    name: "赤狐",
    behaviors: {
      mousing: {
        name: "扑雪捕鼠",
        description:
          "压低头，双耳朝前，倾听雪下老鼠的动静。然后高高跃起，前脚和鼻尖先扎进雪里，再倒退着钻出来。",
      },
      sleep: {
        name: "蜷缩着睡觉",
        description: "在雪地上蜷成一团睡觉，蓬松的尾巴盖住鼻子，抵御寒冷。",
      },
    },
    morphs: { red: "红色", cross: "十字狐", silver: "银狐" },
  },
  ko: {
    name: "붉은여우",
    behaviors: {
      mousing: {
        name: "눈 속으로 뛰어드는 사냥",
        description:
          "머리를 낮추고 귀를 앞으로 향한 채 눈 밑에 있는 쥐의 소리를 듣는다. 높이 뛰어올라 앞발과 코끝부터 눈 속으로 뛰어들고, 뒷걸음질로 빠져나온다.",
      },
      sleep: {
        name: "웅크리고 자기",
        description: "눈 위에서 몸을 둥글게 말고 잔다. 복슬복슬한 꼬리로 코를 덮어 추위를 막는다.",
      },
    },
    morphs: { red: "붉은색", cross: "십자무늬", silver: "은색(은여우)" },
  },
  es: {
    name: "Zorro rojo",
    behaviors: {
      mousing: {
        name: "Salto de caza en la nieve",
        description:
          "Escucha, con la cabeza baja y las orejas hacia delante, a un ratón bajo la nieve. Salta muy alto, se zambulle en la nieve con las patas delanteras y el hocico por delante, y sale retrocediendo.",
      },
      sleep: {
        name: "Dormir acurrucado",
        description:
          "Duerme acurrucado sobre la nieve, con la cola tupida sobre el hocico para protegerse del frío.",
      },
    },
    morphs: { red: "Rojo", cross: "Cruzado", silver: "Plateado" },
  },
  fr: {
    name: "Renard roux",
    behaviors: {
      mousing: {
        name: "Mulotage",
        description:
          "Tête basse et oreilles vers l’avant, il écoute une souris sous la neige. Il bondit très haut, plonge dans la neige, pattes avant et museau en premier, puis ressort à reculons.",
      },
      sleep: {
        name: "Dormir en boule",
        description:
          "Dort roulé en boule sur la neige, sa queue touffue sur le museau pour se protéger du froid.",
      },
    },
    morphs: { red: "Roux", cross: "Croisé", silver: "Argenté" },
  },
  de: {
    name: "Rotfuchs",
    behaviors: {
      mousing: {
        name: "Mäusesprung",
        description:
          "Lauscht mit gesenktem Kopf und nach vorn gerichteten Ohren auf eine Maus unter dem Schnee. Er springt hoch, taucht mit Vorderpfoten und Schnauze voran in den Schnee und zieht sich rückwärts wieder heraus.",
      },
      sleep: {
        name: "Zusammengerollt schlafen",
        description:
          "Schläft zusammengerollt auf dem Schnee, den buschigen Schwanz zum Schutz vor der Kälte über der Nase.",
      },
    },
    morphs: { red: "Rot", cross: "Kreuzfuchs", silver: "Silberfuchs" },
  },
  "pt-BR": {
    name: "Raposa-vermelha",
    behaviors: {
      mousing: {
        name: "Salto de caça na neve",
        description:
          "Escuta, de cabeça baixa e orelhas para a frente, um rato sob a neve. Salta bem alto, mergulha na neve com as patas dianteiras e o focinho à frente e sai recuando.",
      },
      sleep: {
        name: "Dormir enrolada",
        description:
          "Dorme enrolada sobre a neve, com a cauda peluda sobre o focinho para se proteger do frio.",
      },
    },
    morphs: { red: "Vermelha", cross: "Cruzada", silver: "Prateada" },
  },
};
