import type { PLAINS_ZEBRA_INFO } from "../../mammals/plains-zebra.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const plainsZebra: SpeciesTranslations<typeof PLAINS_ZEBRA_INFO> = {
  "zh-CN": {
    name: "平原斑马",
    behaviors: {
      "chin-rest": {
        name: "互相搭着下巴休息",
        description:
          "两匹斑马头尾相错地站在一起休息，各自把下巴搭在对方的背上。甩动的尾巴也会替对方赶走苍蝇。",
      },
      groom: {
        name: "互相理毛",
        description: "两匹斑马并排站立，用门齿刮擦对方颈部和背部的毛，互相梳理。",
      },
    },
    morphs: { normal: "原色", golden: "金色" },
  },
  ko: {
    name: "사바나얼룩말",
    behaviors: {
      "chin-rest": {
        name: "서로 턱을 얹고 쉬기",
        description:
          "두 마리가 머리와 꼬리를 엇갈려 나란히 서서, 서로의 등에 턱을 얹고 쉰다. 휘두르는 꼬리는 상대에게 꼬이는 파리도 쫓아 준다.",
      },
      groom: {
        name: "서로 털 손질하기",
        description: "두 마리가 나란히 서서 앞니로 상대의 목과 등 털을 긁어 서로 손질해 준다.",
      },
    },
    morphs: { normal: "노멀", golden: "금색" },
  },
  es: {
    name: "Cebra de llanura",
    behaviors: {
      "chin-rest": {
        name: "Descansar con la barbilla apoyada",
        description:
          "Dos cebras descansan de pie, colocadas cabeza con cola, cada una con la barbilla sobre el lomo de la otra. Al agitar la cola también espantan las moscas de su compañera.",
      },
      groom: {
        name: "Acicalarse mutuamente",
        description:
          "Dos cebras, de pie una junto a la otra, se acicalan mutuamente: cada una raspa con los incisivos el pelaje del cuello y del lomo de su compañera.",
      },
    },
    morphs: { normal: "Normal", golden: "Dorada" },
  },
  fr: {
    name: "Zèbre des plaines",
    behaviors: {
      "chin-rest": {
        name: "Se reposer le menton posé",
        description:
          "Deux zèbres se reposent debout, tête-bêche, chacun le menton posé sur le dos de l’autre. En fouettant l’air, leur queue éloigne aussi les mouches du partenaire.",
      },
      groom: {
        name: "Se toiletter mutuellement",
        description:
          "Debout côte à côte, deux zèbres se toilettent mutuellement : chacun racle de ses incisives le pelage du cou et du dos de l’autre.",
      },
    },
    morphs: { normal: "Normal", golden: "Doré" },
  },
  de: {
    name: "Steppenzebra",
    behaviors: {
      "chin-rest": {
        name: "Mit aufgelegtem Kinn ruhen",
        description:
          "Zwei Zebras ruhen Kopf an Schweif nebeneinander, jedes mit dem Kinn auf dem Rücken des anderen. Mit dem Schweif vertreiben sie auch die Fliegen vom Partner.",
      },
      groom: {
        name: "Gegenseitige Fellpflege",
        description:
          "Zwei Zebras stehen nebeneinander und pflegen sich gegenseitig: Jedes schabt mit den Schneidezähnen das Fell an Hals und Rücken des anderen.",
      },
    },
    morphs: { normal: "Normal", golden: "Golden" },
  },
  "pt-BR": {
    name: "Zebra-da-planície",
    behaviors: {
      "chin-rest": {
        name: "Descansar com o queixo apoiado",
        description:
          "Duas zebras descansam em pé, cabeça com cauda, cada uma com o queixo sobre o dorso da outra. Ao abanar a cauda, também espantam as moscas da companheira.",
      },
      groom: {
        name: "Limpar-se mutuamente",
        description:
          "Em pé, lado a lado, duas zebras cuidam do pelo uma da outra, raspando com os incisivos a pelagem do pescoço e do dorso.",
      },
    },
    morphs: { normal: "Normal", golden: "Dourada" },
  },
};
