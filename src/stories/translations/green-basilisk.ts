import type { GREEN_BASILISK_INFO } from "../../reptiles/green-basilisk.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const greenBasilisk: SpeciesTranslations<typeof GREEN_BASILISK_INFO> = {
  "zh-CN": {
    name: "双冠蜥",
    behaviors: {
      "water-run": {
        name: "水上奔跑",
        description:
          "躲避捕食者时，它会抬起上半身，用后肢在水面上奔跑：脚掌拍击水面，向后划水，再赶在下沉之前抽出。跑出几米后便沉入水中游泳。",
      },
      perch: {
        name: "枝头静伏",
        description: "在水面上方的树枝上一动不动。它以守候的方式捕食，下方的水面就是它的逃生路线。",
      },
    },
    morphs: { normal: "原色（成年雄性）", female: "成年雌性" },
  },
  ko: {
    name: "그린바실리스크",
    behaviors: {
      "water-run": {
        name: "물 위 달리기",
        description:
          "포식자를 피해 달아날 때 몸을 일으켜 뒷다리로 물 위를 달린다. 발로 수면을 때리고 뒤로 저은 다음, 가라앉기 전에 빼낸다. 몇 미터를 달리고 나면 가라앉아 헤엄친다.",
      },
      perch: {
        name: "나뭇가지에서 기다리기",
        description:
          "물 위로 뻗은 나뭇가지에서 꼼짝하지 않고 지낸다. 가만히 앉아 먹이를 기다리는 도마뱀으로, 아래쪽의 물은 도망갈 길이 된다.",
      },
    },
    morphs: { normal: "노멀(수컷 성체)", female: "암컷 성체" },
  },
  es: {
    name: "Basilisco verde",
    behaviors: {
      "water-run": {
        name: "Correr sobre el agua",
        description:
          "Al huir de un depredador, se yergue y corre por el agua sobre las patas traseras: cada pie golpea la superficie, empuja hacia atrás y sale antes de hundirse. A los pocos metros se hunde y sigue a nado.",
      },
      perch: {
        name: "Reposar en una rama",
        description:
          "Permanece inmóvil en una rama sobre el agua. Caza al acecho, y el agua que tiene debajo es su vía de escape.",
      },
    },
    morphs: { normal: "Normal (macho adulto)", female: "Hembra adulta" },
  },
  fr: {
    name: "Basilic vert",
    behaviors: {
      "water-run": {
        name: "Courir sur l’eau",
        description:
          "Pour fuir un prédateur, il se dresse et court sur l’eau avec ses pattes arrière : chaque pied frappe la surface, pousse vers l’arrière et ressort avant de s’enfoncer. Au bout de quelques mètres, il s’enfonce et nage.",
      },
      perch: {
        name: "Se percher",
        description:
          "Reste immobile sur une branche au-dessus de l’eau. Il chasse à l’affût, et l’eau en contrebas lui sert d’issue de secours.",
      },
    },
    morphs: { normal: "Normal (mâle adulte)", female: "Femelle adulte" },
  },
  de: {
    name: "Stirnlappenbasilisk",
    behaviors: {
      "water-run": {
        name: "Über das Wasser rennen",
        description:
          "Richtet sich auf der Flucht vor Fressfeinden auf und rennt auf den Hinterbeinen über das Wasser: Jeder Fuß schlägt auf die Oberfläche, drückt nach hinten und wird herausgezogen, bevor er einsinkt. Nach einigen Metern sinkt er ein und schwimmt.",
      },
      perch: {
        name: "Auf dem Ast sitzen",
        description:
          "Sitzt reglos auf einem Ast über dem Wasser. Er ist ein Lauerjäger, und das Wasser unter ihm ist sein Fluchtweg.",
      },
    },
    morphs: { normal: "Normal (erwachsenes Männchen)", female: "Erwachsenes Weibchen" },
  },
  "pt-BR": {
    name: "Basilisco-verde",
    behaviors: {
      "water-run": {
        name: "Correr sobre a água",
        description:
          "Ao fugir de um predador, ergue o corpo e corre sobre a água com as patas traseiras: cada pé bate na superfície, empurra a água para trás e sai antes de afundar. Depois de alguns metros, ele afunda e passa a nadar.",
      },
      perch: {
        name: "Repousar no galho",
        description:
          "Fica imóvel em um galho acima da água. Caça à espreita, e a água logo abaixo é sua rota de fuga.",
      },
    },
    morphs: { normal: "Normal (macho adulto)", female: "Fêmea adulta" },
  },
};
