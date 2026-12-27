import type { ROCK_PIGEON_INFO } from "../../birds/rock-pigeon.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const rockPigeon: SpeciesTranslations<typeof ROCK_PIGEON_INFO> = {
  "zh-CN": {
    name: "原鸽（野化家鸽）",
    behaviors: {
      walk: {
        name: "行走",
        description: "把头向前一伸，让头停在空中不动，等身体跟上来后再伸一次；每走一步伸一次。",
      },
      "bow-coo": {
        name: "鞠躬鸣叫",
        description: "雄鸽求偶：鼓起脖子，挺直身体，展开尾羽，然后深深低头鞠躬，发出“咕咕”声。",
      },
    },
    morphs: {
      "blue-bar": "灰色双带",
      checker: "雨点",
      "ash-red": "灰红色",
      spread: "黑色",
      white: "白色",
    },
  },
  ko: {
    name: "바위비둘기(집비둘기)",
    behaviors: {
      walk: {
        name: "걷기",
        description:
          "머리를 앞으로 쑥 내민 뒤 몸이 따라올 때까지 허공에 그대로 멈춰 두었다가 다시 내민다. 한 걸음마다 한 번씩 되풀이한다.",
      },
      "bow-coo": {
        name: "고개 숙여 구구 울기",
        description:
          "수컷의 구애 행동이다. 목을 부풀리고 몸을 세운 뒤, 꼬리를 펼친 채 몸을 깊이 숙이며 구구 하고 운다.",
      },
    },
    morphs: {
      "blue-bar": "회색 두 줄무늬",
      checker: "바둑무늬",
      "ash-red": "적갈색",
      spread: "검은색",
      white: "흰색",
    },
  },
  es: {
    name: "Paloma bravía (paloma doméstica)",
    behaviors: {
      walk: {
        name: "Caminar",
        description:
          "Lanza la cabeza hacia delante, la mantiene inmóvil en el aire hasta que el cuerpo la alcanza y la lanza de nuevo, una vez por cada paso.",
      },
      "bow-coo": {
        name: "Inclinarse y arrullar",
        description:
          "El macho en cortejo se yergue con el cuello hinchado y la cola abierta en abanico; luego se inclina mucho y arrulla.",
      },
    },
    morphs: {
      "blue-bar": "Barra azul",
      checker: "Atrigado",
      "ash-red": "Rojo ceniza",
      spread: "Negro",
      white: "Blanco",
    },
  },
  fr: {
    name: "Pigeon biset (pigeon des villes)",
    behaviors: {
      walk: {
        name: "Marcher",
        description:
          "Il projette la tête vers l’avant, la garde immobile dans l’espace jusqu’à ce que le corps l’ait rattrapée, puis recommence, une fois à chaque pas.",
      },
      "bow-coo": {
        name: "S’incliner et roucouler",
        description:
          "Le mâle qui parade se dresse, le cou gonflé et la queue en éventail, puis s’incline très bas et roucoule.",
      },
    },
    morphs: {
      "blue-bar": "Bleu barré",
      checker: "Écaillé",
      "ash-red": "Rouge cendré",
      spread: "Noir",
      white: "Blanc",
    },
  },
  de: {
    name: "Felsentaube (Stadttaube)",
    behaviors: {
      walk: {
        name: "Gehen",
        description:
          "Stößt den Kopf nach vorn, hält ihn still in der Luft, bis der Körper nachgekommen ist, und stößt ihn wieder vor, einmal bei jedem Schritt.",
      },
      "bow-coo": {
        name: "Verbeugen und Gurren",
        description:
          "Der balzende Täuber richtet sich mit aufgeblähtem Hals und gefächertem Schwanz auf, verbeugt sich dann tief und gurrt.",
      },
    },
    morphs: {
      "blue-bar": "Blau mit Binden",
      checker: "Gehämmert",
      "ash-red": "Aschrot",
      spread: "Schwarz",
      white: "Weiß",
    },
  },
  "pt-BR": {
    name: "Pombo-doméstico (pombo-comum)",
    behaviors: {
      walk: {
        name: "Andar",
        description:
          "Lança a cabeça para a frente, mantém-na parada no ar até o corpo alcançá-la e a lança de novo, uma vez a cada passo.",
      },
      "bow-coo": {
        name: "Curvar-se e arrulhar",
        description:
          "O macho em corte se ergue com o pescoço inflado e a cauda aberta em leque; depois se curva bem baixo e arrulha.",
      },
    },
    morphs: {
      "blue-bar": "Cinza com duas barras",
      checker: "Quadriculado",
      "ash-red": "Vermelho-acinzentado",
      spread: "Preto",
      white: "Branco",
    },
  },
};
