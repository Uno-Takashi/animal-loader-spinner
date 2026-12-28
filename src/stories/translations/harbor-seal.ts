import type { HARBOR_SEAL_INFO } from "../../mammals/harbor-seal.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const harborSeal: SpeciesTranslations<typeof HARBOR_SEAL_INFO> = {
  "zh-CN": {
    name: "港海豹",
    behaviors: {
      "banana-pose": {
        name: "香蕉姿势",
        description:
          "在岩石上休息时被浪花溅到，便抬起头和后鳍肢，身体弯得像一根香蕉。只有肚子贴着岩石。",
      },
      bottling: {
        name: "竖着漂浮睡觉",
        description: "身体竖直漂在水中，只把头露出水面，闭着眼睛睡觉。呼吸时鼻孔会张开。",
      },
      crawl: {
        name: "用肚子爬行",
        description:
          "后鳍肢不能转到身体下面，所以没法用它们走路。在陆地上，它靠肚子一拱一拱地前进，像毛毛虫一样。",
      },
    },
    morphs: { light: "浅色型", dark: "深色型" },
  },
  ko: {
    name: "참물범",
    behaviors: {
      "banana-pose": {
        name: "바나나 자세",
        description:
          "바위 위에서 쉬다가 파도를 맞으면 머리와 뒷지느러미발을 들어 올려 몸을 바나나처럼 구부린다. 바위에 닿는 것은 배뿐이다.",
      },
      bottling: {
        name: "선 채로 떠서 자기",
        description:
          "몸을 세워 물에 뜬 채 머리만 물 밖으로 내밀고 눈을 감고 잔다. 숨을 쉴 때 콧구멍이 열린다.",
      },
      crawl: {
        name: "배로 기어가기",
        description:
          "뒷지느러미발을 몸 아래로 돌릴 수 없어 그것으로 걷지 못한다. 땅에서는 배를 들썩이며 애벌레처럼 나아간다.",
      },
    },
    morphs: { light: "밝은색형", dark: "어두운색형" },
  },
  es: {
    name: "Foca común",
    behaviors: {
      "banana-pose": {
        name: "Postura de plátano",
        description:
          "Cuando una ola la salpica mientras descansa en una roca, la foca levanta la cabeza y las aletas traseras y se curva como un plátano. Solo el vientre toca la roca.",
      },
      bottling: {
        name: "Dormir flotando en vertical",
        description:
          "Duerme flotando en vertical, con los ojos cerrados y solo la cabeza fuera del agua. Los orificios nasales se abren cuando respira.",
      },
      crawl: {
        name: "Arrastrarse sobre el vientre",
        description:
          "No puede caminar con las aletas traseras, porque no giran hasta quedar debajo del cuerpo. En tierra avanza sobre el vientre, ondulando como una oruga.",
      },
    },
    morphs: { light: "Clara", dark: "Oscura" },
  },
  fr: {
    name: "Phoque veau-marin",
    behaviors: {
      "banana-pose": {
        name: "Position en banane",
        description:
          "Éclaboussé par une vague alors qu’il se repose sur un rocher, il relève la tête et les nageoires arrière et se courbe comme une banane. Seul son ventre touche le rocher.",
      },
      bottling: {
        name: "Dormir à la verticale",
        description:
          "Il dort en flottant à la verticale, les yeux fermés, la tête seule hors de l’eau. Ses narines s’ouvrent quand il respire.",
      },
      crawl: {
        name: "Ramper sur le ventre",
        description:
          "Il ne peut pas marcher sur ses nageoires arrière, car elles ne se replient pas sous son corps. À terre, il avance sur le ventre en ondulant comme une chenille.",
      },
    },
    morphs: { light: "Clair", dark: "Sombre" },
  },
  de: {
    name: "Seehund",
    behaviors: {
      "banana-pose": {
        name: "Bananenstellung",
        description:
          "Spritzt ihn beim Ausruhen auf einem Felsen eine Welle nass, hebt er Kopf und Hinterflossen und krümmt sich wie eine Banane. Nur der Bauch berührt den Felsen.",
      },
      bottling: {
        name: "Aufrecht im Wasser schlafen",
        description:
          "Schläft aufrecht im Wasser treibend, mit geschlossenen Augen und nur dem Kopf über der Oberfläche. Zum Atmen öffnen sich die Nasenlöcher.",
      },
      crawl: {
        name: "Auf dem Bauch robben",
        description:
          "Auf den Hinterflossen kann er nicht laufen, weil sie sich nicht unter den Körper drehen lassen. An Land robbt er auf dem Bauch voran, wellenförmig wie eine Raupe.",
      },
    },
    morphs: { light: "Hell", dark: "Dunkel" },
  },
  "pt-BR": {
    name: "Foca-comum",
    behaviors: {
      "banana-pose": {
        name: "Pose de banana",
        description:
          "Quando uma onda a respinga enquanto ela descansa em uma rocha, a foca ergue a cabeça e as nadadeiras traseiras e se curva como uma banana. Só a barriga toca a rocha.",
      },
      bottling: {
        name: "Dormir boiando na vertical",
        description:
          "Dorme boiando na vertical, de olhos fechados e só com a cabeça fora da água. As narinas se abrem quando ela respira.",
      },
      crawl: {
        name: "Rastejar de barriga",
        description:
          "Não consegue andar com as nadadeiras traseiras, porque elas não giram para baixo do corpo. Em terra, avança de barriga, ondulando como uma lagarta.",
      },
    },
    morphs: { light: "Clara", dark: "Escura" },
  },
};
