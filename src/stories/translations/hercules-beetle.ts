import type { HERCULES_BEETLE_INFO } from "../../insects/hercules-beetle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const herculesBeetle: SpeciesTranslations<typeof HERCULES_BEETLE_INFO> = {
  "zh-CN": {
    name: "长戟大兜虫",
    behaviors: {
      pincer: {
        name: "用角夹住",
        description: "雄虫之间争斗的动作：两支角大大张开，再像钳子一样合拢，夹住对手。",
      },
      "rear-up": {
        name: "直立而起",
        description: "牢牢夹住对手后，雄虫只用后足和腹部末端支撑，高高立起，其余四足伸向空中。",
      },
      bow: {
        name: "上下晃动身体",
        description:
          "前足一屈一伸，让身体前部上下晃动。争斗之前也能看到，但更多见于争斗之后的胜者。",
      },
    },
    morphs: { normal: "黄褐色（干燥时）", dark: "黑色（潮湿时）" },
  },
  ko: {
    name: "헤라클레스장수풍뎅이",
    behaviors: {
      pincer: {
        name: "뿔로 집기",
        description:
          "수컷끼리 싸울 때의 동작. 두 뿔을 크게 벌렸다가 집게처럼 오므려 상대를 붙잡는다.",
      },
      "rear-up": {
        name: "일어서기",
        description:
          "상대를 단단히 붙잡은 수컷은 뒷다리와 배 끝만으로 몸을 받치고 높이 일어서며, 나머지 네 다리를 허공으로 뻗는다.",
      },
      bow: {
        name: "몸을 위아래로 흔들기",
        description:
          "앞다리를 굽혔다 펴며 몸의 앞부분을 위아래로 흔든다. 싸우기 전에도 보이지만, 싸움이 끝난 뒤 이긴 수컷이 하는 경우가 더 많다.",
      },
    },
    morphs: { normal: "황갈색(건조할 때)", dark: "검은색(습할 때)" },
  },
  es: {
    name: "Escarabajo hércules",
    behaviors: {
      pincer: {
        name: "Pinza con los cuernos",
        description:
          "El movimiento de una pelea entre machos: los dos cuernos se abren mucho y se cierran como unas tenazas para sujetar al rival.",
      },
      "rear-up": {
        name: "Erguirse",
        description:
          "Con el rival bien sujeto, el macho se yergue sobre las patas traseras y la punta del abdomen, con las otras cuatro patas extendidas en el aire.",
      },
      bow: {
        name: "Balancear el cuerpo",
        description:
          "Dobla y estira las patas delanteras, de modo que la parte delantera del cuerpo sube y baja. Se ve antes de una pelea y, más a menudo, en el ganador después de ella.",
      },
    },
    morphs: { normal: "Oliva (aire seco)", dark: "Negro (aire húmedo)" },
  },
  fr: {
    name: "Dynaste Hercule",
    behaviors: {
      pincer: {
        name: "Pince des cornes",
        description:
          "Le geste d’un combat entre mâles : les deux cornes s’écartent largement puis se referment comme une pince pour saisir le rival.",
      },
      "rear-up": {
        name: "Se dresser",
        description:
          "Une fois le rival bien saisi, le mâle se dresse sur ses pattes arrière et le bout de son abdomen, les quatre autres pattes tendues en l’air.",
      },
      bow: {
        name: "Balancer le corps",
        description:
          "Plie et tend les pattes avant, si bien que l’avant du corps monte et descend. S’observe avant un combat et, plus souvent, chez le vainqueur après celui-ci.",
      },
    },
    morphs: { normal: "Olive (air sec)", dark: "Noir (air humide)" },
  },
  de: {
    name: "Herkuleskäfer",
    behaviors: {
      pincer: {
        name: "Mit den Hörnern zupacken",
        description:
          "Die Bewegung aus dem Kampf der Männchen: Die beiden Hörner öffnen sich weit und schließen sich wie eine Zange, um den Rivalen zu packen.",
      },
      "rear-up": {
        name: "Sich aufrichten",
        description:
          "Hat das Männchen den Rivalen fest im Griff, richtet es sich auf den Hinterbeinen und der Spitze des Hinterleibs hoch auf und streckt die übrigen vier Beine in die Luft.",
      },
      bow: {
        name: "Auf und ab wippen",
        description:
          "Beugt und streckt die Vorderbeine, sodass der vordere Teil des Körpers auf und ab wippt. Zu sehen vor einem Kampf und häufiger beim Sieger danach.",
      },
    },
    morphs: { normal: "Oliv (trockene Luft)", dark: "Schwarz (feuchte Luft)" },
  },
  "pt-BR": {
    name: "Besouro-hércules",
    behaviors: {
      pincer: {
        name: "Pinça com os chifres",
        description:
          "O movimento de uma luta entre machos: os dois chifres se abrem bem e se fecham como uma tenaz para agarrar o rival.",
      },
      "rear-up": {
        name: "Erguer-se",
        description:
          "Com o rival bem preso, o macho se ergue sobre as patas traseiras e a ponta do abdômen, com as outras quatro patas estendidas no ar.",
      },
      bow: {
        name: "Balançar o corpo",
        description:
          "Dobra e estica as patas dianteiras, de modo que a parte da frente do corpo sobe e desce. Visto antes de uma luta e, com mais frequência, no vencedor depois dela.",
      },
    },
    morphs: { normal: "Oliva (ar seco)", dark: "Preto (ar úmido)" },
  },
};
