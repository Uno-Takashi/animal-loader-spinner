import type { GRIFFON_VULTURE_INFO } from "../../birds/griffon-vulture.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const griffonVulture: SpeciesTranslations<typeof GRIFFON_VULTURE_INFO> = {
  "zh-CN": {
    name: "欧亚兀鹫",
    behaviors: {
      "spread-wings": {
        name: "展开双翅",
        description:
          "伸长脖子站直，把双翅大大张开并保持一段时间。天热时用来散热，洗浴后用来晾干羽毛。",
      },
      tuck: {
        name: "缩起脖子",
        description:
          "把脖子缩进领圈般的羽毛里，双翅贴紧身体，蹲伏下来。这是寒冷时减少热量散失的姿势。",
      },
    },
    morphs: { normal: "普通" },
  },
  ko: {
    name: "그리폰독수리",
    behaviors: {
      "spread-wings": {
        name: "날개 펼치기",
        description:
          "목을 길게 뻗고 서서 두 날개를 활짝 펼친 채 한동안 그대로 있다. 더울 때 열을 내보내거나 목욕한 뒤 깃털을 말리는 자세다.",
      },
      tuck: {
        name: "목 움츠리기",
        description:
          "목을 목도리 같은 깃털 속으로 움츠리고, 날개를 몸에 붙인 채 웅크리듯 몸을 낮춘다. 추울 때 열을 빼앗기지 않으려는 자세다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Buitre leonado",
    behaviors: {
      "spread-wings": {
        name: "Abrir las alas",
        description:
          "Se yergue con el cuello estirado, abre mucho las dos alas y las mantiene así. Lo hace para perder calor cuando hace calor y para secarse el plumaje después de bañarse.",
      },
      tuck: {
        name: "Encoger el cuello",
        description:
          "Recoge el cuello en la gola de plumas, mantiene las alas pegadas al cuerpo y se agacha sobre las patas. Lo hace para conservar el calor cuando hace frío.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Vautour fauve",
    behaviors: {
      "spread-wings": {
        name: "Ouvrir les ailes",
        description:
          "Se dresse, le cou tendu, ouvre largement les deux ailes et les garde ainsi. Il évacue la chaleur quand il fait chaud et sèche son plumage après le bain.",
      },
      tuck: {
        name: "Rentrer le cou",
        description:
          "Rentre le cou dans sa collerette, garde les ailes contre le corps et se tasse sur ses pattes. Il conserve ainsi sa chaleur quand il fait froid.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Gänsegeier",
    behaviors: {
      "spread-wings": {
        name: "Flügel ausbreiten",
        description:
          "Richtet sich mit gestrecktem Hals auf, öffnet beide Flügel weit und hält sie so. Damit gibt er bei Hitze Wärme ab und trocknet nach dem Bad sein Gefieder.",
      },
      tuck: {
        name: "Hals einziehen",
        description:
          "Zieht den Hals in die Halskrause ein, hält die Flügel am Körper und lässt sich auf die Beine nieder. So spart er bei Kälte Wärme.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Grifo-eurasiático",
    behaviors: {
      "spread-wings": {
        name: "Abrir as asas",
        description:
          "Fica ereto com o pescoço esticado, abre bem as duas asas e as mantém assim. Faz isso para perder calor quando está quente e para secar as penas depois do banho.",
      },
      tuck: {
        name: "Encolher o pescoço",
        description:
          "Recolhe o pescoço no colar de penas, mantém as asas junto ao corpo e se abaixa sobre as pernas. Faz isso para conservar o calor quando está frio.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
