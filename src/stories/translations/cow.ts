import type { COW_INFO } from "../../mammals/cow.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const cow: SpeciesTranslations<typeof COW_INFO> = {
  "zh-CN": {
    name: "奶牛（荷斯坦牛）",
    behaviors: {
      "chew-cud": {
        name: "反刍",
        description:
          "把已经咽下的草送回口中，下颌左右移动，重新咀嚼。咽下之后，过几秒下一口又会返回口中。",
      },
      "lick-nose": {
        name: "舔鼻子",
        description: "用舌头舔鼻子。健康的牛经常这样做。",
      },
      "shoo-flies": {
        name: "驱赶苍蝇",
        description: "甩头、扇动耳朵、摆动尾巴，把苍蝇赶走。",
      },
    },
    morphs: { "black-and-white": "黑白花", "red-and-white": "红白花" },
  },
  ko: {
    name: "젖소(홀스타인)",
    behaviors: {
      "chew-cud": {
        name: "되새김질",
        description:
          "한 번 삼킨 풀을 입으로 되돌려 아래턱을 옆으로 움직이며 다시 씹는다. 삼키고 나면 몇 초 뒤에 다음 한 입이 올라온다.",
      },
      "lick-nose": {
        name: "코 핥기",
        description: "혀로 코를 핥는다. 건강한 소는 자주 이렇게 한다.",
      },
      "shoo-flies": {
        name: "파리 쫓기",
        description: "머리를 흔들고 귀를 펄럭이고 꼬리를 휘둘러 파리를 쫓는다.",
      },
    },
    morphs: { "black-and-white": "흑백 얼룩", "red-and-white": "적백 얼룩" },
  },
  es: {
    name: "Vaca (Holstein-frisona)",
    behaviors: {
      "chew-cud": {
        name: "Rumiar",
        description:
          "Devuelve a la boca la hierba que ya había tragado y la mastica de nuevo, moviendo la mandíbula inferior hacia los lados. Pocos segundos después de tragarla, sube el siguiente bocado.",
      },
      "lick-nose": {
        name: "Lamerse la nariz",
        description: "Se lame la nariz con la lengua. Una vaca sana lo hace a menudo.",
      },
      "shoo-flies": {
        name: "Espantar moscas",
        description: "Sacude la cabeza, agita las orejas y mueve la cola para espantar las moscas.",
      },
    },
    morphs: { "black-and-white": "Blanco y negro", "red-and-white": "Rojo y blanco" },
  },
  fr: {
    name: "Vache (Holstein)",
    behaviors: {
      "chew-cud": {
        name: "Ruminer",
        description:
          "Fait remonter dans sa bouche l’herbe déjà avalée et la mâche de nouveau, en déplaçant la mâchoire inférieure sur le côté. Quelques secondes après la déglutition, la bouchée suivante remonte.",
      },
      "lick-nose": {
        name: "Se lécher le mufle",
        description: "Se lèche le mufle avec la langue. Une vache en bonne santé le fait souvent.",
      },
      "shoo-flies": {
        name: "Repousser les mouches",
        description:
          "Secoue la tête, bat des oreilles et agite la queue pour repousser les mouches.",
      },
    },
    morphs: { "black-and-white": "Pie noir", "red-and-white": "Pie rouge" },
  },
  de: {
    name: "Kuh (Holstein-Rind)",
    behaviors: {
      "chew-cud": {
        name: "Wiederkäuen",
        description:
          "Holt schon geschlucktes Gras ins Maul zurück und kaut es noch einmal, wobei sich der Unterkiefer seitwärts bewegt. Wenige Sekunden nach dem Schlucken kommt der nächste Bissen hoch.",
      },
      "lick-nose": {
        name: "Nase lecken",
        description: "Leckt sich mit der Zunge die Nase. Eine gesunde Kuh tut das oft.",
      },
      "shoo-flies": {
        name: "Fliegen verscheuchen",
        description:
          "Schüttelt den Kopf, schlägt mit den Ohren und schwingt den Schwanz, um Fliegen zu verscheuchen.",
      },
    },
    morphs: { "black-and-white": "Schwarzbunt", "red-and-white": "Rotbunt" },
  },
  "pt-BR": {
    name: "Vaca (holandesa)",
    behaviors: {
      "chew-cud": {
        name: "Ruminar",
        description:
          "Traz de volta à boca o capim que já engoliu e o mastiga de novo, movendo a mandíbula para os lados. Poucos segundos depois de engolir, sobe o bocado seguinte.",
      },
      "lick-nose": {
        name: "Lamber o nariz",
        description: "Lambe o nariz com a língua. Uma vaca saudável faz isso com frequência.",
      },
      "shoo-flies": {
        name: "Espantar moscas",
        description: "Sacode a cabeça, abana as orelhas e balança a cauda para espantar as moscas.",
      },
    },
    morphs: { "black-and-white": "Preto e branco", "red-and-white": "Vermelho e branco" },
  },
};
