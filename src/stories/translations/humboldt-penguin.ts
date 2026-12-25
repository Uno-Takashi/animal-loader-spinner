import type { HUMBOLDT_PENGUIN_INFO } from "../../birds/humboldt-penguin.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const humboldtPenguin: SpeciesTranslations<typeof HUMBOLDT_PENGUIN_INFO> = {
  "zh-CN": {
    name: "洪堡企鹅",
    behaviors: {
      waddle: {
        name: "摇摆行走",
        description: "身体直立，左右摇摆：一只脚承重时，抬起另一只脚向前迈。张开鳍状翅，保持平衡。",
      },
      bray: {
        name: "仰头鸣叫",
        description:
          "伸长脖子，喙指向天空，张开鳍状翅，发出驴叫般响亮的叫声。这是繁殖期吸引配偶的炫耀行为。",
      },
      jump: {
        name: "双脚跳",
        description: "双脚并拢起跳，不挥动鳍状翅，腾空片刻后落地。",
      },
    },
    morphs: { normal: "成鸟", juvenile: "亚成鸟" },
  },
  ko: {
    name: "훔볼트펭귄",
    behaviors: {
      waddle: {
        name: "뒤뚱뒤뚱 걷기",
        description:
          "몸을 세운 채 좌우로 흔들며, 한 발로 몸을 받치는 동안 다른 발을 들어 앞으로 내딛는다. 날개(플리퍼)를 벌려 균형을 잡는다.",
      },
      bray: {
        name: "하늘 보고 울기",
        description:
          "목을 늘여 부리를 하늘로 향하고 플리퍼를 펼친 채 당나귀처럼 큰 소리로 운다. 번식기에 짝을 끌어들이기 위한 과시 행동이다.",
      },
      jump: {
        name: "두 발로 뛰기",
        description: "두 발을 모아 뛰어올라, 플리퍼를 움직이지 않은 채 잠깐 떠 있다가 착지한다.",
      },
    },
    morphs: { normal: "성조", juvenile: "유조" },
  },
  es: {
    name: "Pingüino de Humboldt",
    behaviors: {
      waddle: {
        name: "Andar bamboleándose",
        description:
          "Balancea el cuerpo erguido de un lado a otro: mientras un pie lo sostiene, levanta el otro y lo adelanta. Mantiene las aletas separadas para equilibrarse.",
      },
      bray: {
        name: "Rebuznar",
        description:
          "Estira el cuello, apunta el pico al cielo, extiende las aletas y emite una llamada fuerte, como un burro. Es una exhibición de la época de cría para atraer pareja.",
      },
      jump: {
        name: "Saltar",
        description:
          "Se impulsa con los dos pies a la vez, permanece un instante en el aire sin mover las aletas y aterriza.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Manchot de Humboldt",
    behaviors: {
      waddle: {
        name: "Se dandiner",
        description:
          "Balance son corps dressé d’un côté à l’autre : pendant qu’une patte le porte, l’autre se lève et avance. Les ailerons écartés l’aident à garder l’équilibre.",
      },
      bray: {
        name: "Braire",
        description:
          "Étire le cou, pointe le bec vers le ciel, écarte les ailerons et lance un cri puissant, comme un âne. Une parade de la saison de reproduction qui attire un partenaire.",
      },
      jump: {
        name: "Sauter",
        description:
          "Prend appel des deux pattes à la fois, s’élève un court instant sans bouger les ailerons, puis retombe sur ses pattes.",
      },
    },
    morphs: { normal: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Humboldt-Pinguin",
    behaviors: {
      waddle: {
        name: "Watscheln",
        description:
          "Wiegt den aufrechten Körper von einer Seite zur anderen: Während ein Fuß ihn trägt, wird der andere gehoben und nach vorn gebracht. Die abgespreizten Flossen halten das Gleichgewicht.",
      },
      bray: {
        name: "Eselsruf",
        description:
          "Streckt den Hals, richtet den Schnabel zum Himmel, breitet die Flossen aus und ruft laut wie ein Esel. Ein Balzverhalten der Brutzeit, das einen Partner anlockt.",
      },
      jump: {
        name: "Springen",
        description:
          "Stößt sich mit beiden Füßen zugleich ab, fliegt ein kurzes Stück, ohne die Flossen zu bewegen, und landet.",
      },
    },
    morphs: { normal: "Altvogel", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Pinguim-de-humboldt",
    behaviors: {
      waddle: {
        name: "Andar gingando",
        description:
          "Balança o corpo ereto de um lado para o outro: enquanto um pé o sustenta, o outro é erguido e levado à frente. As nadadeiras ficam afastadas para dar equilíbrio.",
      },
      bray: {
        name: "Zurrar",
        description:
          "Estica o pescoço, aponta o bico para o céu, abre as nadadeiras e vocaliza alto, como um burro. Uma exibição da época reprodutiva que atrai um parceiro.",
      },
      jump: {
        name: "Saltar",
        description:
          "Toma impulso com os dois pés juntos, fica um instante no ar sem mexer as nadadeiras e pousa.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil" },
  },
};
