import type { SULPHUR_CRESTED_COCKATOO_INFO } from "../../birds/sulphur-crested-cockatoo.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const sulphurCrestedCockatoo: SpeciesTranslations<typeof SULPHUR_CRESTED_COCKATOO_INFO> = {
  "zh-CN": {
    name: "葵花凤头鹦鹉",
    behaviors: {
      dance: {
        name: "随音乐起舞",
        description:
          "张开羽冠，低头再挺身，每次挺身都抬起一只脚。已知人工饲养的个体会这样随着音乐舞动。",
      },
      crest: {
        name: "竖起羽冠",
        description:
          "把贴在头上的黄色羽冠竖起，像扇子一样展开，再收回去。察觉危险或求偶等兴奋的时候会这样做。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "큰유황앵무",
    behaviors: {
      dance: {
        name: "음악에 맞춰 춤추기",
        description:
          "볏을 펼치고 머리를 숙였다가 몸을 쭉 펴며, 그때마다 한쪽 발을 든다. 사육되는 새 가운데 음악에 맞춰 이렇게 움직이는 개체가 알려져 있다.",
      },
      crest: {
        name: "볏 세우기",
        description:
          "머리에 눕혀 둔 노란 볏을 세워 부채처럼 펼쳤다가 다시 눕힌다. 위험을 알아차렸을 때나 구애할 때처럼 흥분하면 세운다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Cacatúa galerita",
    behaviors: {
      dance: {
        name: "Bailar",
        description:
          "Con la cresta desplegada se inclina y se yergue, y levanta una pata cada vez que sube. Se sabe de aves en cautividad que se mueven así con la música.",
      },
      crest: {
        name: "Alzar la cresta",
        description:
          "Levanta la cresta amarilla que tenía recostada sobre la cabeza, la abre como un abanico y la vuelve a recostar. Lo hace cuando está excitada, por ejemplo al advertir un peligro o durante el cortejo.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Cacatoès à huppe jaune",
    behaviors: {
      dance: {
        name: "Danser",
        description:
          "La huppe déployée, il s’incline puis se redresse, et lève une patte à chaque fois qu’il remonte. On connaît des oiseaux en captivité qui bougent ainsi sur de la musique.",
      },
      crest: {
        name: "Dresser la huppe",
        description:
          "Dresse la huppe jaune couchée sur sa tête, l’ouvre en éventail, puis la rabat. Il le fait quand il est excité, par exemple s’il remarque un danger ou pendant la parade nuptiale.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Gelbhaubenkakadu",
    behaviors: {
      dance: {
        name: "Tanzen",
        description:
          "Mit gespreizter Haube verbeugt er sich und richtet sich auf, und bei jedem Aufrichten hebt er einen Fuß. Von Vögeln in Menschenobhut ist bekannt, dass sie sich so zu Musik bewegen.",
      },
      crest: {
        name: "Haube aufstellen",
        description:
          "Stellt die gelbe Haube auf, die am Kopf anlag, spreizt sie wie einen Fächer und legt sie wieder an. Das tut er, wenn er erregt ist, etwa wenn er eine Gefahr bemerkt oder bei der Balz.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Cacatua-de-crista-amarela",
    behaviors: {
      dance: {
        name: "Dançar",
        description:
          "Com a crista aberta, ela se curva e se ergue, e levanta um pé cada vez que sobe. Sabe-se de aves em cativeiro que se movem assim ao som de música.",
      },
      crest: {
        name: "Erguer a crista",
        description:
          "Ergue a crista amarela que estava deitada sobre a cabeça, abre-a como um leque e volta a deitá-la. Faz isso quando está excitada, como ao perceber um perigo ou durante a corte.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
