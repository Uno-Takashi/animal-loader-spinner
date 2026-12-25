import type { CAT_INFO } from "../../mammals/cat.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const cat: SpeciesTranslations<typeof CAT_INFO> = {
  "zh-CN": {
    name: "猫",
    behaviors: {
      "tail-up": {
        name: "竖起尾巴",
        description: "把尾巴笔直竖起，是友好的问候。尾巴尖有时会稍微弯向一侧。",
      },
      "slow-blink": {
        name: "慢眨眼",
        description: "面对人时，先眯几次眼睛，再慢慢闭上。见于平静友好的互动中。",
      },
      knead: {
        name: "踩奶",
        description:
          "像原地踏步一样，前爪左右交替按压柔软的东西。幼猫吃奶时会这样做，许多成年猫也会在毯子上这样做。",
      },
    },
    morphs: {
      "brown-tabby": "狸花（棕虎斑）",
      "red-tabby": "橘猫（橘虎斑）",
      calico: "三花",
      tuxedo: "奶牛猫（黑白）",
      black: "黑猫",
      white: "白猫",
    },
  },
  ko: {
    name: "고양이",
    behaviors: {
      "tail-up": {
        name: "꼬리 세우기",
        description: "꼬리를 똑바로 세워 친근하게 인사한다. 꼬리 끝이 한쪽으로 살짝 굽기도 한다.",
      },
      "slow-blink": {
        name: "느린 눈 깜박임",
        description:
          "사람을 마주 보고 눈을 몇 번 가늘게 떴다가 천천히 감는다. 차분하고 친근하게 교감할 때 볼 수 있다.",
      },
      knead: {
        name: "꾹꾹이",
        description:
          "제자리걸음을 하듯 앞발을 번갈아 부드러운 것에 꾹꾹 누른다. 새끼가 젖을 먹을 때 하는 행동이며, 다 자란 뒤에도 담요 위에서 하는 고양이가 많다.",
      },
    },
    morphs: {
      "brown-tabby": "고등어(갈색 태비)",
      "red-tabby": "치즈 태비",
      calico: "삼색이",
      tuxedo: "턱시도",
      black: "검은 고양이",
      white: "흰 고양이",
    },
  },
  es: {
    name: "Gato",
    behaviors: {
      "tail-up": {
        name: "Cola en alto",
        description:
          "Levanta la cola en vertical, un saludo amistoso. La punta puede doblarse un poco hacia un lado.",
      },
      "slow-blink": {
        name: "Parpadeo lento",
        description:
          "De cara a una persona, entorna los ojos varias veces y luego los cierra despacio, en un contacto tranquilo y amistoso.",
      },
      knead: {
        name: "Amasar",
        description:
          "Presiona con las patas delanteras, una tras otra, algo blando, como si caminara sin moverse del sitio. Los gatitos lo hacen al mamar y muchos adultos lo siguen haciendo sobre las mantas.",
      },
    },
    morphs: {
      "brown-tabby": "Atigrado marrón",
      "red-tabby": "Atigrado naranja",
      calico: "Calicó",
      tuxedo: "Esmoquin (blanco y negro)",
      black: "Negro",
      white: "Blanco",
    },
  },
  fr: {
    name: "Chat",
    behaviors: {
      "tail-up": {
        name: "Queue dressée",
        description:
          "Dresse la queue à la verticale, une salutation amicale. Le bout peut se courber légèrement d’un côté.",
      },
      "slow-blink": {
        name: "Clignement lent",
        description:
          "Face à une personne, il plisse les yeux plusieurs fois, puis les ferme lentement, lors d’un contact calme et amical.",
      },
      knead: {
        name: "Patounage",
        description:
          "Appuie ses pattes avant l’une après l’autre sur quelque chose de mou, comme s’il marchait sur place. Les chatons le font en tétant, et beaucoup d’adultes le font encore sur les couvertures.",
      },
    },
    morphs: {
      "brown-tabby": "Tigré brun",
      "red-tabby": "Tigré roux",
      calico: "Calico",
      tuxedo: "Tuxedo (noir et blanc)",
      black: "Noir",
      white: "Blanc",
    },
  },
  de: {
    name: "Hauskatze",
    behaviors: {
      "tail-up": {
        name: "Schwanz aufstellen",
        description:
          "Stellt den Schwanz senkrecht auf, ein freundlicher Gruß. Die Spitze kann sich leicht zur Seite biegen.",
      },
      "slow-blink": {
        name: "Langsames Blinzeln",
        description:
          "Einem Menschen zugewandt, kneift sie mehrmals die Augen zusammen und schließt sie dann langsam, bei ruhigem, freundlichem Kontakt.",
      },
      knead: {
        name: "Treteln",
        description:
          "Drückt die Vorderpfoten abwechselnd in etwas Weiches, als ginge sie auf der Stelle. Kätzchen tun es beim Saugen, und viele erwachsene Katzen tun es noch auf Decken.",
      },
    },
    morphs: {
      "brown-tabby": "Braun getigert",
      "red-tabby": "Rot getigert",
      calico: "Calico (Glückskatze)",
      tuxedo: "Tuxedo (schwarz-weiß)",
      black: "Schwarz",
      white: "Weiß",
    },
  },
  "pt-BR": {
    name: "Gato",
    behaviors: {
      "tail-up": {
        name: "Cauda erguida",
        description:
          "Ergue a cauda na vertical, um cumprimento amigável. A ponta pode se curvar um pouco para um lado.",
      },
      "slow-blink": {
        name: "Piscada lenta",
        description:
          "De frente para uma pessoa, semicerra os olhos algumas vezes e depois os fecha devagar, em um contato calmo e amigável.",
      },
      knead: {
        name: "Amassar pãozinho",
        description:
          "Pressiona as patas dianteiras, uma de cada vez, em algo macio, como se andasse sem sair do lugar. Os filhotes fazem isso ao mamar, e muitos adultos ainda o fazem em cobertores.",
      },
    },
    morphs: {
      "brown-tabby": "Tigrado marrom",
      "red-tabby": "Tigrado laranja",
      calico: "Cálico (tricolor)",
      tuxedo: "Frajola (preto e branco)",
      black: "Preto",
      white: "Branco",
    },
  },
};
