import type { JAPANESE_MAMUSHI_INFO } from "../../reptiles/japanese-mamushi.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japaneseMamushi: SpeciesTranslations<typeof JAPANESE_MAMUSHI_INFO> = {
  "zh-CN": {
    name: "日本蝮",
    behaviors: {
      "tail-vibrate": {
        name: "抖尾威吓",
        description:
          "察觉危险时，它保持盘曲，抬起颈部，快速抖动尾尖，发出警告声。它没有响环，尾巴末端细而尖。",
      },
      "tongue-flick": {
        name: "吐信",
        description: "抬起颈部，吞吐深色的分叉舌头，探查周围的气味。处于警戒状态时也会这样做。",
      },
      ambush: {
        name: "落叶中伏击",
        description:
          "盘起身体，压低头部，在落叶中一动不动，等待猎物进入捕食范围。它的体色和花纹与落叶融为一体。",
      },
    },
    morphs: { normal: "原色", red: "红色（赤蝮）", melanistic: "黑化" },
  },
  ko: {
    name: "일본살무사",
    behaviors: {
      "tail-vibrate": {
        name: "꼬리 떨기",
        description:
          "위험을 느끼면 똬리를 튼 채 목을 들고, 꼬리 끝을 빠르게 떨어 경고하는 소리를 낸다. 방울뱀 같은 방울은 없으며, 꼬리 끝은 가늘고 뾰족하다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "목을 든 채 두 갈래로 갈라진 어두운색 혀를 날름거려 주변의 냄새를 맡는다. 경계할 때도 이런 행동을 한다.",
      },
      ambush: {
        name: "낙엽 속에서 매복하기",
        description:
          "똬리를 틀고 머리를 낮춘 채 낙엽 사이에서 꼼짝하지 않고, 먹이가 닿을 만한 거리까지 오기를 기다린다. 몸의 색과 무늬가 낙엽과 잘 어우러진다.",
      },
    },
    morphs: { normal: "노멀", red: "붉은색(아카마무시)", melanistic: "흑화형" },
  },
  es: {
    name: "Mamushi de Blomhoff",
    behaviors: {
      "tail-vibrate": {
        name: "Hacer vibrar la cola",
        description:
          "Cuando percibe un peligro, permanece enroscada, levanta el cuello y hace vibrar con rapidez la punta de la cola, lo que produce un sonido de advertencia. No tiene cascabel: la cola termina en una punta fina.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Con el cuello levantado, saca y mete la lengua bífida y oscura para captar los olores que la rodean. También lo hace cuando está alerta.",
      },
      ambush: {
        name: "Acechar entre hojas caídas",
        description:
          "Enroscada y con la cabeza baja, permanece inmóvil entre las hojas caídas y espera a que una presa se ponga a su alcance. Sus colores y su dibujo se confunden con la hojarasca.",
      },
    },
    morphs: { normal: "Normal", red: "Rojo (akamamushi)", melanistic: "Melánico" },
  },
  fr: {
    name: "Mamushi du Japon",
    behaviors: {
      "tail-vibrate": {
        name: "Faire vibrer la queue",
        description:
          "Lorsqu’il perçoit un danger, il reste enroulé, dresse le cou et fait vibrer rapidement le bout de sa queue, ce qui produit un son d’avertissement. Il n’a pas de sonnette : sa queue se termine en pointe fine.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "Le cou dressé, il darde sa langue sombre et fourchue pour capter les odeurs alentour. Il le fait aussi lorsqu’il est en alerte.",
      },
      ambush: {
        name: "Guetter parmi les feuilles mortes",
        description:
          "Enroulé, la tête basse, il reste immobile parmi les feuilles mortes et attend qu’une proie passe à sa portée. Ses couleurs et ses motifs se fondent dans la litière de feuilles.",
      },
    },
    morphs: { normal: "Normal", red: "Rouge (akamamushi)", melanistic: "Mélanique" },
  },
  de: {
    name: "Mamushi",
    behaviors: {
      "tail-vibrate": {
        name: "Schwanz vibrieren lassen",
        description:
          "Bleibt bei Gefahr zusammengerollt, hebt den Hals und lässt die Schwanzspitze schnell vibrieren, was ein Warngeräusch erzeugt. Eine Rassel hat sie nicht: Der Schwanz läuft in eine feine Spitze aus.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Lässt mit erhobenem Hals die dunkle, gespaltene Zunge vor- und zurückschnellen, um die Gerüche der Umgebung zu prüfen. Das tut sie auch, wenn sie wachsam ist.",
      },
      ambush: {
        name: "Im Laub lauern",
        description:
          "Liegt zusammengerollt mit tief gehaltenem Kopf reglos im Falllaub und wartet, bis Beute in Reichweite kommt. Farbe und Zeichnung verschmelzen mit dem Laub.",
      },
    },
    morphs: { normal: "Normal", red: "Rot (Akamamushi)", melanistic: "Melanistisch" },
  },
  "pt-BR": {
    name: "Mamushi",
    behaviors: {
      "tail-vibrate": {
        name: "Vibrar a cauda",
        description:
          "Quando percebe perigo, continua enrolada, ergue o pescoço e vibra rapidamente a ponta da cauda, produzindo um som de advertência. Não tem chocalho: a cauda termina em uma ponta fina.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Com o pescoço erguido, projeta e recolhe a língua escura e bifurcada para sondar os cheiros ao redor. Também faz isso quando está em alerta.",
      },
      ambush: {
        name: "Emboscar entre as folhas",
        description:
          "Enrolada e com a cabeça baixa, fica imóvel entre as folhas caídas e espera a presa chegar ao seu alcance. Suas cores e seu padrão se confundem com a serrapilheira.",
      },
    },
    morphs: { normal: "Normal", red: "Vermelho (akamamushi)", melanistic: "Melânico" },
  },
};
