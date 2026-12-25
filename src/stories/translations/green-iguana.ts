import type { GREEN_IGUANA_INFO } from "../../reptiles/green-iguana.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const greenIguana: SpeciesTranslations<typeof GREEN_IGUANA_INFO> = {
  "zh-CN": {
    name: "绿鬣蜥",
    behaviors: {
      "head-bob": {
        name: "点头",
        description:
          "展开喉部的垂皮并上下点头。雄性会在视野开阔的枝头上以此宣示领地，求偶时也会使用。",
      },
      "tail-whip": {
        name: "甩尾自卫",
        description: "被逼到绝路时，它会展开喉部垂皮，让身体显得更大，并像挥鞭一样甩动长尾来自卫。",
      },
      bask: {
        name: "晒太阳",
        description: "静静趴在水面上方的树枝上，晒太阳提高体温。有时会慢慢展开喉部垂皮来吸收热量。",
      },
    },
    morphs: { normal: "原色（绿色）", red: "红色", blue: "蓝色（缺黄）", albino: "白化" },
  },
  ko: {
    name: "녹색이구아나",
    behaviors: {
      "head-bob": {
        name: "머리 끄덕이기",
        description:
          "목 밑의 늘어진 피부(듀랩)를 펼치고 머리를 위아래로 흔든다. 수컷이 훤히 트인 가지 위에서 영역을 알리는 행동으로, 구애할 때도 쓴다.",
      },
      "tail-whip": {
        name: "꼬리 휘두르기",
        description:
          "궁지에 몰리면 듀랩을 펼쳐 몸을 더 커 보이게 하고, 긴 꼬리를 채찍처럼 휘둘러 몸을 지킨다.",
      },
      bask: {
        name: "일광욕하기",
        description:
          "물 위로 뻗은 나뭇가지에서 가만히 햇볕을 쬐어 몸을 덥힌다. 때로는 열을 흡수하는 듀랩을 천천히 펼치기도 한다.",
      },
    },
    morphs: { normal: "노멀(그린)", red: "레드", blue: "블루(아잔틱)", albino: "알비노" },
  },
  es: {
    name: "Iguana verde",
    behaviors: {
      "head-bob": {
        name: "Cabecear",
        description:
          "Despliega la papada y mueve la cabeza arriba y abajo: es la exhibición con la que el macho anuncia su territorio desde una rama despejada, y también la usa en el cortejo.",
      },
      "tail-whip": {
        name: "Dar latigazos con la cola",
        description:
          "Cuando se ve acorralada, despliega la papada, hace que su cuerpo parezca más grande y se defiende usando la larga cola como un látigo.",
      },
      bask: {
        name: "Tomar el sol",
        description:
          "Permanece quieta en una rama sobre el agua y se calienta al sol; a veces despliega despacio la papada, que absorbe calor.",
      },
    },
    morphs: { normal: "Normal (verde)", red: "Rojo", blue: "Azul (Axanthic)", albino: "Albino" },
  },
  fr: {
    name: "Iguane vert",
    behaviors: {
      "head-bob": {
        name: "Hocher la tête",
        description:
          "Déploie son fanon et hoche la tête : la parade par laquelle un mâle signale son territoire depuis un perchoir dégagé, également utilisée pour la cour.",
      },
      "tail-whip": {
        name: "Fouetter de la queue",
        description:
          "Acculé, il déploie son fanon, fait paraître son corps plus gros et se défend en donnant des coups de sa longue queue, comme avec un fouet.",
      },
      bask: {
        name: "Se chauffer au soleil",
        description:
          "Reste immobile sur une branche au-dessus de l’eau et se réchauffe au soleil, en déployant parfois lentement son fanon, qui absorbe la chaleur.",
      },
    },
    morphs: { normal: "Normal (vert)", red: "Rouge", blue: "Bleu (axanthique)", albino: "Albinos" },
  },
  de: {
    name: "Grüner Leguan",
    behaviors: {
      "head-bob": {
        name: "Mit dem Kopf nicken",
        description:
          "Spreizt die Kehlwamme und nickt mit dem Kopf: So zeigt ein Männchen von einem gut sichtbaren Sitzplatz aus sein Revier an. Auch bei der Balz kommt das Verhalten vor.",
      },
      "tail-whip": {
        name: "Mit dem Schwanz peitschen",
        description:
          "Spreizt in die Enge getrieben die Kehlwamme, lässt den Körper größer wirken und schlägt zur Verteidigung mit dem langen Schwanz wie mit einer Peitsche.",
      },
      bask: {
        name: "Sich sonnen",
        description:
          "Verharrt still auf einem Ast über dem Wasser und wärmt sich in der Sonne. Manchmal spreizt er dabei langsam die Kehlwamme, die Wärme aufnimmt.",
      },
    },
    morphs: { normal: "Normal (grün)", red: "Rot", blue: "Blau (axanthisch)", albino: "Albino" },
  },
  "pt-BR": {
    name: "Iguana-verde",
    behaviors: {
      "head-bob": {
        name: "Balançar a cabeça",
        description:
          "Abre a barbela e balança a cabeça para cima e para baixo: é a exibição que o macho faz em um poleiro exposto para anunciar seu território, usada também no cortejo.",
      },
      "tail-whip": {
        name: "Chicotear com a cauda",
        description:
          "Quando encurralada, abre a barbela, faz o corpo parecer maior e usa a cauda longa como um chicote para se defender.",
      },
      bask: {
        name: "Tomar sol",
        description:
          "Fica parada em um galho acima da água e se aquece ao sol, às vezes abrindo devagar a barbela, que absorve calor.",
      },
    },
    morphs: {
      normal: "Normal (verde)",
      red: "Vermelho",
      blue: "Azul (axântico)",
      albino: "Albino",
    },
  },
};
