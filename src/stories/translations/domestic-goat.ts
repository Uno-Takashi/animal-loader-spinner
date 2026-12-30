import type { DOMESTIC_GOAT_INFO } from "../../mammals/domestic-goat.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const domesticGoat: SpeciesTranslations<typeof DOMESTIC_GOAT_INFO> = {
  "zh-CN": {
    name: "山羊",
    behaviors: {
      "reach-up": {
        name: "站起来吃树叶",
        description:
          "用后腿站起来，把前脚搭在树干上，从枝头扯下一片叶子，再放下前脚把它吃掉。山羊这样做，是为了吃到四脚着地时够不着的高处树叶；即使低处有食物，它们也会这样做。",
      },
      "feed-in-tree": {
        name: "在树上吃叶子",
        description:
          "站在粗树枝上，低下头扯下一片叶子，再抬起头咀嚼。山羊会爬树，这在反刍动物中很少见；它们爬上树，是为了吃到从地面够不着的树叶。",
      },
    },
    morphs: {
      white: "白色",
      chamois: "岩羚羊色（棕色和黑色）",
      toggenburg: "吐根堡（灰棕色和白色）",
      black: "黑色",
    },
  },
  ko: {
    name: "염소",
    behaviors: {
      "reach-up": {
        name: "일어서서 잎 먹기",
        description:
          "뒷다리로 일어서서 앞발을 나무줄기에 대고 가지에서 잎을 뜯은 다음, 앞발을 내리고 먹는다. 네 발로 서서는 닿지 않는 높은 잎을 먹으려는 행동으로, 낮은 곳에 먹이가 있을 때도 한다.",
      },
      "feed-in-tree": {
        name: "나무 위에서 잎 먹기",
        description:
          "굵은 나뭇가지 위에 서서 목을 숙여 잎을 뜯고, 머리를 들어 씹는다. 염소는 되새김 동물로는 드물게 나무에 올라, 땅에서는 닿지 않는 잎을 먹는다.",
      },
    },
    morphs: {
      white: "흰색",
      chamois: "샤무아색(갈색과 검은색)",
      toggenburg: "토겐부르크(회갈색과 흰색)",
      black: "검은색",
    },
  },
  es: {
    name: "Cabra doméstica",
    behaviors: {
      "reach-up": {
        name: "Erguirse para alcanzar hojas",
        description:
          "Se levanta sobre las patas traseras, apoya las delanteras en el tronco, arranca una hoja de la rama, vuelve a bajar y se la come. Las cabras lo hacen para comer hojas que no alcanzan a cuatro patas, aunque haya alimento más abajo.",
      },
      "feed-in-tree": {
        name: "Comer en un árbol",
        description:
          "De pie sobre una rama gruesa, baja el cuello, arranca una hoja y levanta la cabeza para masticarla. Las cabras trepan a los árboles, algo raro entre los rumiantes, para comer hojas que no alcanzan desde el suelo.",
      },
    },
    morphs: {
      white: "Blanco",
      chamois: "Gamuzado (marrón y negro)",
      toggenburg: "Toggenburg (pardo grisáceo y blanco)",
      black: "Negro",
    },
  },
  fr: {
    name: "Chèvre domestique",
    behaviors: {
      "reach-up": {
        name: "Se dresser pour atteindre les feuilles",
        description:
          "Se dresse sur ses pattes arrière, pose les pattes avant contre le tronc, arrache une feuille à la branche, redescend et la mange. Les chèvres font cela pour manger des feuilles trop hautes pour elles à quatre pattes, même quand il y a de la nourriture plus bas.",
      },
      "feed-in-tree": {
        name: "Manger dans un arbre",
        description:
          "Debout sur une grosse branche, baisse le cou, arrache une feuille et relève la tête pour la mâcher. Les chèvres grimpent aux arbres, ce qui est rare chez les ruminants, pour manger des feuilles hors d’atteinte depuis le sol.",
      },
    },
    morphs: {
      white: "Blanc",
      chamois: "Chamoisé (brun et noir)",
      toggenburg: "Toggenbourg (gris-brun et blanc)",
      black: "Noir",
    },
  },
  de: {
    name: "Hausziege",
    behaviors: {
      "reach-up": {
        name: "Sich nach Blättern aufrichten",
        description:
          "Stellt sich auf die Hinterbeine, setzt die Vorderfüße an den Stamm, reißt ein Blatt vom Ast, kommt wieder herunter und frisst es. So fressen Ziegen Blätter, an die sie auf allen vieren nicht herankommen, auch wenn weiter unten Futter steht.",
      },
      "feed-in-tree": {
        name: "Im Baum fressen",
        description:
          "Steht auf einem dicken Ast, senkt den Hals, reißt ein Blatt ab und hebt zum Kauen den Kopf. Ziegen klettern auf Bäume, was unter Wiederkäuern selten ist, um Blätter zu fressen, die sie vom Boden aus nicht erreichen.",
      },
    },
    morphs: {
      white: "Weiß",
      chamois: "Gämsfarbig (Braun und Schwarz)",
      toggenburg: "Toggenburger (Graubraun und Weiß)",
      black: "Schwarz",
    },
  },
  "pt-BR": {
    name: "Cabra-doméstica",
    behaviors: {
      "reach-up": {
        name: "Erguer-se para alcançar folhas",
        description:
          "Ergue-se nas patas traseiras, apoia as dianteiras no tronco, arranca uma folha do galho, desce de novo e a come. As cabras fazem isso para comer folhas que não alcançam com as quatro patas no chão, mesmo quando há alimento mais embaixo.",
      },
      "feed-in-tree": {
        name: "Comer na árvore",
        description:
          "De pé em um galho grosso, abaixa o pescoço, arranca uma folha e levanta a cabeça para mastigar. As cabras sobem em árvores, algo raro entre os ruminantes, para comer folhas que não alcançam do chão.",
      },
    },
    morphs: {
      white: "Branco",
      chamois: "Chamoisée (marrom e preto)",
      toggenburg: "Toggenburg (marrom-acinzentado e branco)",
      black: "Preto",
    },
  },
};
