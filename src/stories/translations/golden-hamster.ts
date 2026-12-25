import type { GOLDEN_HAMSTER_INFO } from "../../mammals/golden-hamster.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const goldenHamster: SpeciesTranslations<typeof GOLDEN_HAMSTER_INFO> = {
  "zh-CN": {
    name: "黄金仓鼠",
    behaviors: {
      "wheel-run": {
        name: "跑轮",
        description: "自愿在跑轮里奔跑，有时一夜能让跑轮转一万圈以上。它更喜欢大的跑轮。",
      },
      pouch: {
        name: "塞满颊囊",
        description: "把食物塞进从脸颊一直延伸到肩部的颊囊。野生个体就这样把食物运回洞穴。",
      },
    },
    morphs: {
      golden: "原色（金色）",
      cream: "黑眼奶油色",
      banded: "金色环带",
      sable: "紫貂色",
      white: "红眼白色",
    },
  },
  ko: {
    name: "골든 햄스터",
    behaviors: {
      "wheel-run": {
        name: "쳇바퀴 달리기",
        description:
          "스스로 쳇바퀴에 들어가 달린다. 하룻밤에 1만 바퀴 넘게 돌리기도 하며, 큰 쳇바퀴를 더 좋아한다.",
      },
      pouch: {
        name: "볼주머니 채우기",
        description:
          "볼에서 어깨까지 이어지는 볼주머니에 먹이를 채워 넣는다. 야생에서는 그대로 굴까지 나른다.",
      },
    },
    morphs: {
      golden: "골든",
      cream: "크림(검은 눈)",
      banded: "골든 밴디드",
      sable: "세이블",
      white: "화이트(붉은 눈)",
    },
  },
  es: {
    name: "Hámster dorado",
    behaviors: {
      "wheel-run": {
        name: "Correr en la rueda",
        description:
          "Corre en una rueda por voluntad propia; algunas noches le da más de 10 000 vueltas. Prefiere las ruedas grandes.",
      },
      pouch: {
        name: "Llenarse los abazones",
        description:
          "Mete comida en los abazones, que van de las mejillas a los hombros. En la naturaleza la lleva así a su madriguera.",
      },
    },
    morphs: {
      golden: "Dorado",
      cream: "Crema de ojos negros",
      banded: "Dorado con banda",
      sable: "Sable",
      white: "Blanco de ojos rojos",
    },
  },
  fr: {
    name: "Hamster doré",
    behaviors: {
      "wheel-run": {
        name: "Courir dans la roue",
        description:
          "Court de lui-même dans une roue ; certaines nuits, il lui fait faire plus de 10 000 tours. Il préfère les grandes roues.",
      },
      pouch: {
        name: "Remplir ses abajoues",
        description:
          "Bourre de nourriture ses abajoues, qui vont des joues aux épaules. Dans la nature, il la transporte ainsi jusqu’à son terrier.",
      },
    },
    morphs: {
      golden: "Doré",
      cream: "Crème aux yeux noirs",
      banded: "Doré à bande",
      sable: "Sable",
      white: "Blanc aux yeux rouges",
    },
  },
  de: {
    name: "Goldhamster",
    behaviors: {
      "wheel-run": {
        name: "Laufen im Rad",
        description:
          "Läuft aus eigenem Antrieb im Laufrad, in manchen Nächten mehr als 10 000 Umdrehungen. Große Räder sind ihm lieber.",
      },
      pouch: {
        name: "Backentaschen füllen",
        description:
          "Stopft Futter in seine Backentaschen, die von den Wangen bis zu den Schultern reichen. In der Natur trägt er es darin in seinen Bau.",
      },
    },
    morphs: {
      golden: "Gold",
      cream: "Creme mit schwarzen Augen",
      banded: "Gold mit weißem Band",
      sable: "Sable",
      white: "Weiß mit roten Augen",
    },
  },
  "pt-BR": {
    name: "Hamster-sírio",
    behaviors: {
      "wheel-run": {
        name: "Correr na roda",
        description:
          "Corre na roda por vontade própria; em algumas noites, dá mais de 10 mil voltas. Prefere rodas grandes.",
      },
      pouch: {
        name: "Encher as bochechas",
        description:
          "Enche de comida as bolsas das bochechas, que vão das faces até os ombros. Na natureza, leva a comida assim até a toca.",
      },
    },
    morphs: {
      golden: "Dourado",
      cream: "Creme de olhos pretos",
      banded: "Dourado com faixa",
      sable: "Sable",
      white: "Branco de olhos vermelhos",
    },
  },
};
