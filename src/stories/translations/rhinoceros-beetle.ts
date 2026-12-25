import type { RHINOCEROS_BEETLE_INFO } from "../../insects/rhinoceros-beetle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const rhinocerosBeetle: SpeciesTranslations<typeof RHINOCEROS_BEETLE_INFO> = {
  "zh-CN": {
    name: "双叉犀金龟（独角仙）",
    behaviors: {
      "horn-pry": {
        name: "用角撬起",
        description: "雄虫争夺树液时的动作：把长角的尖端插到对手身下，再像杠杆一样甩头向上撬起。",
      },
      "sap-feed": {
        name: "舔食树液",
        description: "把头埋进树皮的伤口，用刷子般的橙色口器吸取渗出的树液。",
      },
      "wing-spread": {
        name: "展翅",
        description:
          "先抬起坚硬的鞘翅，再展开折叠在下面的薄薄的后翅。收拢时鞘翅先合上，后翅再慢慢收进下面。",
      },
    },
    morphs: { normal: "黑褐色", red: "红色", black: "黑色" },
  },
  ko: {
    name: "장수풍뎅이",
    behaviors: {
      "horn-pry": {
        name: "뿔로 들어 올리기",
        description:
          "나무즙을 두고 수컷끼리 싸울 때의 동작. 긴 뿔 끝을 상대의 몸 밑에 넣고 머리를 지렛대처럼 젖혀 들어 올린다.",
      },
      "sap-feed": {
        name: "나무즙 핥기",
        description: "나무의 상처에 머리를 묻고, 솔처럼 생긴 주황색 입으로 배어 나온 즙을 핥는다.",
      },
      "wing-spread": {
        name: "날개 펴기",
        description:
          "단단한 딱지날개를 먼저 들어 올리고 그 밑에 접혀 있던 얇은 뒷날개를 편다. 닫을 때는 딱지날개가 먼저 닫히고, 뒷날개는 그 밑으로 천천히 접혀 들어간다.",
      },
    },
    morphs: { normal: "흑갈색", red: "붉은색", black: "검은색" },
  },
  es: {
    name: "Escarabajo rinoceronte japonés",
    behaviors: {
      "horn-pry": {
        name: "Palanca con el cuerno",
        description:
          "El movimiento de una pelea entre machos por la savia: mete la punta del cuerno largo debajo del rival y lo levanta con la cabeza como una palanca.",
      },
      "sap-feed": {
        name: "Beber savia",
        description:
          "Hunde la cabeza en una herida del árbol y absorbe la savia con sus piezas bucales anaranjadas, parecidas a un cepillo.",
      },
      "wing-spread": {
        name: "Abrir las alas",
        description:
          "Primero levanta los élitros duros y luego despliega las finas alas posteriores que guardan debajo. Al cerrar, los élitros bajan primero y las alas se recogen despacio debajo.",
      },
    },
    morphs: { normal: "Pardo oscuro", red: "Rojo", black: "Negro" },
  },
  fr: {
    name: "Scarabée-rhinocéros japonais",
    behaviors: {
      "horn-pry": {
        name: "Levier avec la corne",
        description:
          "Le geste d’un combat entre mâles pour la sève : la pointe de la longue corne passe sous le rival, puis la tête la relève comme un levier.",
      },
      "sap-feed": {
        name: "Lécher la sève",
        description:
          "Plonge la tête dans une blessure de l’arbre et absorbe la sève avec ses pièces buccales orangées en forme de brosse.",
      },
      "wing-spread": {
        name: "Ouvrir les ailes",
        description:
          "Soulève d’abord les élytres durs, puis déplie les fines ailes postérieures rangées dessous. Les élytres se referment en premier et les ailes sont lentement repliées dessous.",
      },
    },
    morphs: { normal: "Brun foncé", red: "Rouge", black: "Noir" },
  },
  de: {
    name: "Japanischer Nashornkäfer",
    behaviors: {
      "horn-pry": {
        name: "Mit dem Horn hebeln",
        description:
          "Die Bewegung aus dem Kampf der Männchen um Baumsaft: Die Spitze des langen Horns fährt unter den Rivalen, dann hebelt der Kopf sie nach oben.",
      },
      "sap-feed": {
        name: "Baumsaft lecken",
        description:
          "Steckt den Kopf in eine Wunde des Baumes und nimmt den Saft mit den orangefarbenen, bürstenartigen Mundwerkzeugen auf.",
      },
      "wing-spread": {
        name: "Flügel ausbreiten",
        description:
          "Hebt zuerst die harten Deckflügel und entfaltet dann die dünnen Hinterflügel darunter. Beim Schließen kommen die Deckflügel zuerst, die Hinterflügel werden langsam darunter eingezogen.",
      },
    },
    morphs: { normal: "Dunkelbraun", red: "Rot", black: "Schwarz" },
  },
  "pt-BR": {
    name: "Besouro-rinoceronte-japonês",
    behaviors: {
      "horn-pry": {
        name: "Alavanca com o chifre",
        description:
          "O movimento de uma luta entre machos pela seiva: a ponta do chifre longo entra por baixo do rival e a cabeça a levanta como uma alavanca.",
      },
      "sap-feed": {
        name: "Lamber seiva",
        description:
          "Enfia a cabeça em uma ferida da árvore e absorve a seiva com as peças bucais alaranjadas, parecidas com uma escova.",
      },
      "wing-spread": {
        name: "Abrir as asas",
        description:
          "Primeiro levanta os élitros duros e depois desdobra as asas posteriores finas guardadas embaixo. Ao fechar, os élitros descem primeiro e as asas são recolhidas devagar por baixo.",
      },
    },
    morphs: { normal: "Marrom-escuro", red: "Vermelho", black: "Preto" },
  },
};
