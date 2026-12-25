import type { BLUE_TONGUED_SKINK_INFO } from "../../reptiles/blue-tongued-skink.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const blueTonguedSkink: SpeciesTranslations<typeof BLUE_TONGUED_SKINK_INFO> = {
  "zh-CN": {
    name: "斜纹蓝舌蜥",
    behaviors: {
      "tongue-display": {
        name: "亮出蓝舌",
        description:
          "被逼到绝路时抬起头，张大嘴，从粉色的口腔中伸出宽大的蓝舌头，同时鼓起身体。这是用来惊吓捕食者的虚张声势。",
      },
      "tongue-flick": {
        name: "吐舌探味",
        description:
          "不张大嘴，只让舌尖一伸一缩，把气味颗粒送到口腔顶部的器官。这是在探查气味，而不是威吓。",
      },
      walk: { name: "贴地行走", description: "身体沉重、四肢短小，腹部贴近地面，靠短腿缓慢行走。" },
    },
    morphs: { normal: "原色", albino: "白化", hypermelanistic: "超黑化" },
  },
  ko: {
    name: "호주푸른혀도마뱀",
    behaviors: {
      "tongue-display": {
        name: "파란 혀 내보이기",
        description:
          "궁지에 몰리면 머리를 들고 입을 크게 벌려, 분홍색 입 안에서 넓적한 파란 혀를 내밀며 몸을 부풀린다. 포식자를 놀라게 하려는 허세다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "입을 크게 벌리지 않고 혀끝만 내밀었다 넣으며 냄새 입자를 입천장의 기관으로 옮긴다. 냄새를 맡는 행동이지 위협이 아니다.",
      },
      walk: {
        name: "배를 낮추고 걷기",
        description: "몸통이 무겁고 다리가 짧아, 배를 땅 가까이 낮춘 채 짧은 다리로 천천히 걷는다.",
      },
    },
    morphs: { normal: "노멀", albino: "알비노", hypermelanistic: "하이퍼멜라니스틱" },
  },
  es: {
    name: "Escinco de lengua azul",
    behaviors: {
      "tongue-display": {
        name: "Mostrar la lengua azul",
        description:
          "Cuando se ve acorralado, levanta la cabeza, abre mucho la boca y saca de su interior rosado la ancha lengua azul mientras hincha el cuerpo: un engaño para asustar a los depredadores.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Saca y mete solo la punta de la lengua, sin abrir mucho la boca, y lleva partículas de olor al órgano situado en el paladar. Así explora los olores; no es una amenaza.",
      },
      walk: {
        name: "Caminar a ras de suelo",
        description:
          "De cuerpo pesado y extremidades cortas, camina despacio con el vientre cerca del suelo.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", hypermelanistic: "Hipermelánico" },
  },
  fr: {
    name: "Scinque à langue bleue",
    behaviors: {
      "tongue-display": {
        name: "Exhiber la langue bleue",
        description:
          "Acculé, il lève la tête, ouvre grand la gueule et sort sa large langue bleue de sa bouche rose tout en gonflant le corps : un bluff pour surprendre les prédateurs.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "Sort et rentre seulement le bout de la langue, sans ouvrir grand la gueule, pour porter les particules odorantes jusqu’à l’organe situé dans son palais. Il analyse les odeurs ; ce n’est pas une menace.",
      },
      walk: {
        name: "Marcher ventre à terre",
        description:
          "Le corps lourd et les membres courts, il marche lentement sur ses petites pattes, le ventre près du sol.",
      },
    },
    morphs: { normal: "Normal", albino: "Albinos", hypermelanistic: "Hypermélanique" },
  },
  de: {
    name: "Gemeiner Blauzungenskink",
    behaviors: {
      "tongue-display": {
        name: "Blaue Zunge zeigen",
        description:
          "Hebt in die Enge getrieben den Kopf, reißt das Maul weit auf und streckt die breite blaue Zunge aus dem rosafarbenen Maul, während er den Körper aufbläht: ein Bluff, der Fressfeinde erschreckt.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Streckt nur die Zungenspitze heraus und zieht sie wieder ein, ohne das Maul aufzureißen. So gelangen Duftpartikel zum Organ im Gaumen. Er prüft damit Gerüche und droht nicht.",
      },
      walk: {
        name: "Dicht am Boden laufen",
        description:
          "Läuft mit seinem schweren Körper langsam auf kurzen Beinen, den Bauch dicht am Boden.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", hypermelanistic: "Hypermelanistisch" },
  },
  "pt-BR": {
    name: "Lagarto-de-língua-azul",
    behaviors: {
      "tongue-display": {
        name: "Exibir a língua azul",
        description:
          "Quando encurralado, ergue a cabeça, escancara a boca e põe para fora, do interior rosado, a língua azul e larga, enquanto infla o corpo: um blefe para assustar predadores.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Projeta e recolhe só a ponta da língua, sem escancarar a boca, e leva partículas de cheiro ao órgão no céu da boca. Está sondando os cheiros, não ameaçando.",
      },
      walk: {
        name: "Andar rente ao chão",
        description: "De corpo pesado e patas curtas, anda devagar, com a barriga perto do chão.",
      },
    },
    morphs: { normal: "Normal", albino: "Albino", hypermelanistic: "Hipermelanístico" },
  },
};
