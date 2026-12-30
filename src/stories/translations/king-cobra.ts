import type { KING_COBRA_INFO } from "../../reptiles/king-cobra.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const kingCobra: SpeciesTranslations<typeof KING_COBRA_INFO> = {
  "zh-CN": {
    name: "眼镜王蛇",
    behaviors: {
      hood: {
        name: "膨扁颈部竖起身体",
        description:
          "竖起身体前部，最多可达全长的三分之一左右，并把颈部膨扁，呈狭长形。这是它受到刺激时的警告姿势，头始终保持水平，跟随所注视目标的动作。",
      },
      "build-nest": {
        name: "用落叶筑巢",
        description:
          "已知唯一会在地面上筑巢的蛇。成年雌蛇把身体前部弯成钩状，将落叶拢过来，然后盘在堆好的落叶堆上。",
      },
    },
    morphs: { normal: "原色（成体）", black: "黑色（成体）", juvenile: "幼体" },
  },
  ko: {
    name: "킹코브라",
    behaviors: {
      hood: {
        name: "후드 펼치고 서기",
        description:
          "몸 앞부분을 최대 전체 길이의 3분의 1가량까지 세우고 좁고 긴 후드를 펼친다. 자극을 받았을 때 취하는 경고 자세로, 머리를 수평으로 유지한 채 바라보는 대상의 움직임을 좇는다.",
      },
      "build-nest": {
        name: "낙엽으로 둥지 짓기",
        description:
          "땅 위에 둥지를 짓는 것으로 알려진 유일한 뱀. 다 자란 암컷은 몸 앞부분을 갈고리처럼 구부려 낙엽을 끌어모으고, 쌓아 올린 더미 위에서 똬리를 튼다.",
      },
    },
    morphs: { normal: "노멀(성체)", black: "검은색(성체)", juvenile: "유체" },
  },
  es: {
    name: "Cobra real",
    behaviors: {
      hood: {
        name: "Desplegar la capucha",
        description:
          "Levanta hasta un tercio del cuerpo y despliega su capucha larga y estrecha. Lo hace como advertencia cuando la molestan, y sigue lo que observa con la cabeza siempre horizontal.",
      },
      "build-nest": {
        name: "Hacer un nido",
        description:
          "La única serpiente que se sabe que construye un nido en la superficie del suelo. La hembra adulta arrastra hojas secas con un lazo de la parte delantera de su cuerpo y se enrosca encima del montón.",
      },
    },
    morphs: { normal: "Normal (adulto)", black: "Negro (adulto)", juvenile: "Juvenil" },
  },
  fr: {
    name: "Cobra royal",
    behaviors: {
      hood: {
        name: "Déployer sa coiffe",
        description:
          "Dresse jusqu’à un tiers de son corps et déploie sa coiffe longue et étroite. C’est un avertissement quand il est dérangé : il suit ce qu’il observe en gardant la tête à l’horizontale.",
      },
      "build-nest": {
        name: "Construire un nid",
        description:
          "Le seul serpent connu pour construire un nid à la surface du sol. La femelle adulte ramène des feuilles mortes avec une boucle de l’avant de son corps, puis se love au sommet du tas.",
      },
    },
    morphs: { normal: "Normal (adulte)", black: "Noir (adulte)", juvenile: "Juvénile" },
  },
  de: {
    name: "Königskobra",
    behaviors: {
      hood: {
        name: "Die Haube spreizen",
        description:
          "Richtet bis zu einem Drittel ihres Körpers auf und spreizt ihre lange, schmale Haube. So warnt sie, wenn sie gestört wird, und folgt mit waagerecht gehaltenem Kopf dem, was sie beobachtet.",
      },
      "build-nest": {
        name: "Ein Nest bauen",
        description:
          "Die einzige Schlange, von der bekannt ist, dass sie ein oberirdisches Nest baut. Das ausgewachsene Weibchen zieht mit einer Schlinge seines Vorderkörpers trockenes Laub heran und liegt dann zusammengerollt auf dem Haufen.",
      },
    },
    morphs: {
      normal: "Normal (ausgewachsen)",
      black: "Schwarz (ausgewachsen)",
      juvenile: "Jungtier",
    },
  },
  "pt-BR": {
    name: "Cobra-real",
    behaviors: {
      hood: {
        name: "Abrir o capuz",
        description:
          "Ergue até um terço do corpo e abre o capuz longo e estreito. Faz isso como advertência quando é perturbada, e acompanha o que observa com a cabeça sempre na horizontal.",
      },
      "build-nest": {
        name: "Fazer um ninho",
        description:
          "A única serpente que se sabe que constrói um ninho na superfície do solo. A fêmea adulta puxa folhas secas com um laço da parte da frente do corpo e se enrola em cima do monte.",
      },
    },
    morphs: { normal: "Normal (adulto)", black: "Preto (adulto)", juvenile: "Juvenil" },
  },
};
