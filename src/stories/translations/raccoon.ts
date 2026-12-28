import type { RACCOON_INFO } from "../../mammals/raccoon.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const raccoon: SpeciesTranslations<typeof RACCOON_INFO> = {
  "zh-CN": {
    name: "浣熊",
    behaviors: {
      feel: {
        name: "在水中摸索食物",
        description: "在水边用前爪摸索水中的食物，摸到后用两只前爪搓一搓，加以辨认。",
      },
      descend: {
        name: "头朝下爬下树",
        description: "后脚能转向后方，因此也可以头朝下爬下树。",
      },
    },
    morphs: { gray: "原色（灰色）", dark: "深色个体", blond: "浅金色", albino: "白化" },
  },
  ko: {
    name: "라쿤",
    behaviors: {
      feel: {
        name: "물속 먹이 더듬어 찾기",
        description:
          "물가에서 앞발로 물속의 먹이를 더듬어 찾는다. 찾아낸 것은 두 앞발로 문질러 확인한다.",
      },
      descend: {
        name: "머리부터 나무에서 내려오기",
        description: "뒷발을 뒤쪽으로 돌릴 수 있어서 머리를 아래로 하고 나무에서 내려올 수도 있다.",
      },
    },
    morphs: { gray: "노멀(회색)", dark: "어두운색 개체", blond: "금빛", albino: "알비노" },
  },
  es: {
    name: "Mapache",
    behaviors: {
      feel: {
        name: "Buscar comida a tientas en el agua",
        description:
          "Cerca de la orilla, busca comida a tientas bajo el agua con las patas delanteras y frota entre ellas lo que encuentra para examinarlo.",
      },
      descend: {
        name: "Bajar del árbol de cabeza",
        description:
          "Puede girar las patas traseras hacia atrás y, por eso, también bajar de un árbol cabeza abajo.",
      },
    },
    morphs: { gray: "Normal (gris)", dark: "Oscuro", blond: "Rubio", albino: "Albino" },
  },
  fr: {
    name: "Raton laveur",
    behaviors: {
      feel: {
        name: "Chercher sa nourriture à tâtons sous l’eau",
        description:
          "Près du bord, il cherche à tâtons sa nourriture sous l’eau avec ses pattes avant, puis frotte entre elles ce qu’il trouve pour l’examiner.",
      },
      descend: {
        name: "Descendre la tête la première",
        description:
          "Il peut tourner ses pattes postérieures vers l’arrière, et donc aussi descendre d’un arbre la tête la première.",
      },
    },
    morphs: { gray: "Normal (gris)", dark: "Sombre", blond: "Blond", albino: "Albinos" },
  },
  de: {
    name: "Waschbär",
    behaviors: {
      feel: {
        name: "Unter Wasser nach Nahrung tasten",
        description:
          "Tastet in Ufernähe mit den Vorderpfoten unter Wasser nach Nahrung und reibt seinen Fund zwischen ihnen, um ihn zu untersuchen.",
      },
      descend: {
        name: "Kopfüber vom Baum klettern",
        description:
          "Kann die Hinterfüße nach hinten drehen und deshalb auch mit dem Kopf voran von einem Baum klettern.",
      },
    },
    morphs: { gray: "Normal (grau)", dark: "Dunkel", blond: "Blond", albino: "Albino" },
  },
  "pt-BR": {
    name: "Guaxinim-norte-americano",
    behaviors: {
      feel: {
        name: "Procurar comida tateando na água",
        description:
          "Perto da margem, procura comida tateando debaixo d’água com as patas dianteiras e esfrega entre elas o que encontra, para examinar.",
      },
      descend: {
        name: "Descer da árvore de cabeça",
        description:
          "Consegue virar as patas traseiras para trás e, por isso, também descer de uma árvore de cabeça para baixo.",
      },
    },
    morphs: { gray: "Normal (cinza)", dark: "Escuro", blond: "Loiro", albino: "Albino" },
  },
};
