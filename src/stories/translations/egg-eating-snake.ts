import type { EGG_EATING_SNAKE_INFO } from "../../reptiles/egg-eating-snake.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const eggEatingSnake: SpeciesTranslations<typeof EGG_EATING_SNAKE_INFO> = {
  "zh-CN": {
    name: "菱形食卵蛇",
    behaviors: {
      "eat-egg": {
        name: "吞蛋",
        description:
          "上下颌一步一步地套过比头宽得多的鸟蛋。在喉咙里，它用脊椎的骨突刺穿蛋壳，挤出蛋液咽下。压扁折叠的蛋壳再从嘴里吐出来。",
      },
      "smell-egg": {
        name: "闻蛋",
        description: "吞吐分叉的舌头探查鸟蛋。凭舌头收集到的气味，认出蛋是食物。",
      },
    },
    morphs: {
      rhombic: "菱形斑纹",
      striped: "条纹",
      plain: "素色",
      "red-brown": "红褐色",
    },
  },
  ko: {
    name: "아프리카알뱀",
    behaviors: {
      "eat-egg": {
        name: "알 삼키기",
        description:
          "머리보다 훨씬 굵은 새알 위로 위턱과 아래턱을 조금씩 옮겨 가며 삼킨다. 목 안에서 등뼈의 돌기로 껍데기에 구멍을 내고 내용물을 짜내어 삼킨다. 납작하게 접힌 껍데기는 입으로 다시 뱉어 낸다.",
      },
      "smell-egg": {
        name: "알 냄새 맡기",
        description:
          "두 갈래로 갈라진 혀를 날름거려 새알을 살핀다. 혀가 모은 냄새로 알이 먹이임을 알아본다.",
      },
    },
    morphs: {
      rhombic: "마름모무늬",
      striped: "줄무늬",
      plain: "민무늬",
      "red-brown": "적갈색",
    },
  },
  es: {
    name: "Serpiente comedora de huevos común",
    behaviors: {
      "eat-egg": {
        name: "Comerse un huevo",
        description:
          "Avanza las mandíbulas paso a paso sobre un huevo de ave mucho más ancho que su cabeza. En la garganta, unas espinas de la columna vertebral perforan la cáscara, y la serpiente exprime el contenido y se lo traga. La cáscara, aplastada y plegada, vuelve a salir por la boca.",
      },
      "smell-egg": {
        name: "Oler el huevo",
        description:
          "Examina un huevo de ave sacando y metiendo la lengua bífida. Por el olor que recoge la lengua, reconoce el huevo como alimento.",
      },
    },
    morphs: {
      rhombic: "Rómbica",
      striped: "Rayada",
      plain: "Lisa",
      "red-brown": "Marrón rojizo",
    },
  },
  fr: {
    name: "Serpent mangeur d’œufs",
    behaviors: {
      "eat-egg": {
        name: "Avaler un œuf",
        description:
          "Il fait avancer ses mâchoires pas à pas sur un œuf d’oiseau bien plus large que sa tête. Dans sa gorge, des épines de la colonne vertébrale percent la coquille, puis il en presse le contenu et l’avale. La coquille, aplatie et repliée, ressort par la bouche.",
      },
      "smell-egg": {
        name: "Flairer l’œuf",
        description:
          "Il examine un œuf d’oiseau en dardant sa langue fourchue. À l’odeur que la langue recueille, il reconnaît l’œuf comme de la nourriture.",
      },
    },
    morphs: {
      rhombic: "À losanges",
      striped: "Rayé",
      plain: "Uni",
      "red-brown": "Brun-rouge",
    },
  },
  de: {
    name: "Gewöhnliche afrikanische Eierschlange",
    behaviors: {
      "eat-egg": {
        name: "Ein Ei fressen",
        description:
          "Schiebt die Kiefer Schritt für Schritt über ein Vogelei, das viel breiter ist als der Kopf. Im Schlund durchstechen Dornen der Wirbelsäule die Schale, und die Schlange presst den Inhalt heraus und schluckt ihn. Die platt gedrückte, gefaltete Schale kommt durch das Maul wieder heraus.",
      },
      "smell-egg": {
        name: "Das Ei beriechen",
        description:
          "Prüft ein Vogelei züngelnd mit der gespaltenen Zunge. Am Geruch, den die Zunge aufnimmt, erkennt sie das Ei als Nahrung.",
      },
    },
    morphs: {
      rhombic: "Rautenmuster",
      striped: "Gestreift",
      plain: "Einfarbig",
      "red-brown": "Rotbraun",
    },
  },
  "pt-BR": {
    name: "Cobra-comedora-de-ovos",
    behaviors: {
      "eat-egg": {
        name: "Comer um ovo",
        description:
          "Avança as mandíbulas passo a passo sobre um ovo de ave muito mais largo que a cabeça. Na garganta, espinhos da coluna vertebral perfuram a casca, e a cobra espreme o conteúdo e o engole. A casca, achatada e dobrada, volta a sair pela boca.",
      },
      "smell-egg": {
        name: "Cheirar o ovo",
        description:
          "Examina um ovo de ave projetando e recolhendo a língua bifurcada. Pelo cheiro que a língua recolhe, reconhece o ovo como alimento.",
      },
    },
    morphs: {
      rhombic: "Rômbica",
      striped: "Listrada",
      plain: "Lisa",
      "red-brown": "Marrom-avermelhada",
    },
  },
};
