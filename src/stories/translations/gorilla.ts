import type { GORILLA_INFO } from "../../mammals/gorilla.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const gorilla: SpeciesTranslations<typeof GORILLA_INFO> = {
  "zh-CN": {
    name: "西部低地大猩猩",
    behaviors: {
      "chest-beat": {
        name: "捶胸",
        description: "用双腿站起来，以拢起或摊平的手掌拍打胸部。成年雄性以此威吓来犯者。",
      },
      "knuckle-walk": {
        name: "指背行走",
        description: "弯起手指，用手指的背面撑住体重，四肢着地行走。",
      },
    },
    morphs: {
      silverback: "银背（成年雄性）",
      female: "成年雌性",
      albino: "白化（雪花）",
    },
  },
  ko: {
    name: "서부저지고릴라",
    behaviors: {
      "chest-beat": {
        name: "가슴 두드리기",
        description:
          "두 다리로 일어서서 오므리거나 편 손으로 가슴을 두드린다. 다 자란 수컷이 공격하려는 상대를 위협할 때 한다.",
      },
      "knuckle-walk": {
        name: "너클 보행",
        description: "손가락을 구부리고 손가락 등으로 체중을 받치며 네발로 걷는다.",
      },
    },
    morphs: {
      silverback: "실버백(다 자란 수컷)",
      female: "다 자란 암컷",
      albino: "알비노(스노플레이크)",
    },
  },
  es: {
    name: "Gorila occidental de llanura",
    behaviors: {
      "chest-beat": {
        name: "Golpearse el pecho",
        description:
          "Se yergue sobre las piernas y se golpea el pecho con las manos ahuecadas o planas. El macho adulto lo hace para intimidar a un agresor.",
      },
      "knuckle-walk": {
        name: "Caminar sobre los nudillos",
        description:
          "Camina a cuatro patas con los dedos de las manos doblados y apoya el peso en el dorso de los dedos.",
      },
    },
    morphs: {
      silverback: "Espalda plateada (macho adulto)",
      female: "Hembra adulta",
      albino: "Albino (Copito de Nieve)",
    },
  },
  fr: {
    name: "Gorille des plaines de l’Ouest",
    behaviors: {
      "chest-beat": {
        name: "Se frapper la poitrine",
        description:
          "Se dresse sur ses jambes et se frappe la poitrine, les mains creusées ou à plat. Le mâle adulte le fait pour intimider un agresseur.",
      },
      "knuckle-walk": {
        name: "Marcher sur les phalanges",
        description:
          "Marche à quatre pattes, les doigts repliés, en portant son poids sur le dos des doigts.",
      },
    },
    morphs: {
      silverback: "Dos argenté (mâle adulte)",
      female: "Femelle adulte",
      albino: "Albinos (Flocon de Neige)",
    },
  },
  de: {
    name: "Westlicher Flachlandgorilla",
    behaviors: {
      "chest-beat": {
        name: "Brusttrommeln",
        description:
          "Richtet sich auf den Hinterbeinen auf und schlägt sich mit gewölbten oder flachen Händen auf die Brust. Ein erwachsenes Männchen schüchtert damit einen Angreifer ein.",
      },
      "knuckle-walk": {
        name: "Knöchelgang",
        description:
          "Läuft auf allen vieren mit eingerollten Fingern und stützt sein Gewicht auf die Fingerrücken.",
      },
    },
    morphs: {
      silverback: "Silberrücken (erwachsenes Männchen)",
      female: "Erwachsenes Weibchen",
      albino: "Albino (Schneeflocke)",
    },
  },
  "pt-BR": {
    name: "Gorila-ocidental-das-terras-baixas",
    behaviors: {
      "chest-beat": {
        name: "Bater no peito",
        description:
          "Fica de pé sobre as pernas e bate no peito com as mãos em concha ou espalmadas. O macho adulto faz isso para intimidar um agressor.",
      },
      "knuckle-walk": {
        name: "Andar sobre os nós dos dedos",
        description:
          "Anda de quatro com os dedos das mãos dobrados, apoiando o peso no dorso dos dedos.",
      },
    },
    morphs: {
      silverback: "Dorso-prateado (macho adulto)",
      female: "Fêmea adulta",
      albino: "Albino (Floco de Neve)",
    },
  },
};
