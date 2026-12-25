import type { HUMBOLDT_PENGUIN_INFO } from "../../birds/humboldt-penguin.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const humboldtPenguin: SpeciesTranslations<typeof HUMBOLDT_PENGUIN_INFO> = {
  "zh-CN": {
    name: "洪堡企鹅",
    behaviors: {
      hurdle: {
        name: "跨栏跳",
        description:
          "迈着小步走来，俯身蹲下，双脚并拢跃过低矮的栏架，双脚着地后继续往前走。在日本的一些水族馆，洪堡企鹅会为了得到鱼作奖励而这样做。",
      },
      bray: {
        name: "仰头鸣叫",
        description:
          "伸长脖子，喙指向天空，张开鳍状翅，发出驴叫般响亮的叫声。这是繁殖期吸引配偶的炫耀行为。",
      },
      waddle: {
        name: "摇摆行走",
        description: "身体直立，迈着又小又快的步子行走，鳍状翅略微离开身体。",
      },
    },
    morphs: { normal: "成鸟", juvenile: "幼鸟" },
  },
  ko: {
    name: "훔볼트펭귄",
    behaviors: {
      hurdle: {
        name: "허들 넘기",
        description:
          "작은 걸음으로 다가와 몸을 웅크린 뒤, 두 발을 모아 낮은 허들을 뛰어넘고 두 발로 착지해 계속 걸어간다. 일본의 일부 수족관에서는 훔볼트펭귄이 물고기를 상으로 받으며 허들을 넘는다.",
      },
      bray: {
        name: "하늘 보고 울기",
        description:
          "목을 늘여 부리를 하늘로 향하고 플리퍼를 펼친 채 당나귀처럼 큰 소리로 운다. 번식기에 짝을 끌어들이기 위한 과시 행동이다.",
      },
      waddle: {
        name: "뒤뚱뒤뚱 걷기",
        description:
          "몸을 세운 채 작고 빠른 걸음으로 걷는다. 날개(플리퍼)는 몸에서 조금 떼고 있다.",
      },
    },
    morphs: { normal: "성조", juvenile: "유조" },
  },
  es: {
    name: "Pingüino de Humboldt",
    behaviors: {
      hurdle: {
        name: "Saltar la valla",
        description:
          "Se acerca con pasitos cortos, se agacha, salta una valla baja con los dos pies juntos, cae sobre ambos y sigue andando. En algunos acuarios de Japón, los pingüinos de Humboldt lo hacen a cambio de pescado.",
      },
      bray: {
        name: "Rebuznar",
        description:
          "Estira el cuello, apunta el pico al cielo, extiende las aletas y emite una llamada fuerte, como un burro. Es una exhibición de la época de cría para atraer pareja.",
      },
      waddle: {
        name: "Andar bamboleándose",
        description:
          "Camina erguido, con pasos cortos y rápidos. Mantiene las aletas un poco separadas del cuerpo.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Manchot de Humboldt",
    behaviors: {
      hurdle: {
        name: "Sauter la haie",
        description:
          "S’approche à petits pas, s’accroupit, franchit une haie basse à pieds joints, retombe sur ses deux pattes et reprend sa marche. Dans certains aquariums du Japon, des manchots de Humboldt le font contre une récompense de poisson.",
      },
      bray: {
        name: "Braire",
        description:
          "Étire le cou, pointe le bec vers le ciel, écarte les ailerons et lance un cri puissant, comme un âne. Une parade de la saison de reproduction qui attire un partenaire.",
      },
      waddle: {
        name: "Se dandiner",
        description:
          "Marche le corps dressé, à petits pas rapides. Les ailerons restent un peu écartés du corps.",
      },
    },
    morphs: { normal: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Humboldt-Pinguin",
    behaviors: {
      hurdle: {
        name: "Hürdensprung",
        description:
          "Kommt mit kleinen Schritten heran, duckt sich, springt mit beiden Füßen zugleich über eine niedrige Hürde, landet auf beiden Füßen und geht weiter. In einigen Aquarien in Japan tun Humboldt-Pinguine das für eine Belohnung aus Fisch.",
      },
      bray: {
        name: "Eselsruf",
        description:
          "Streckt den Hals, richtet den Schnabel zum Himmel, breitet die Flossen aus und ruft laut wie ein Esel. Ein Balzverhalten der Brutzeit, das einen Partner anlockt.",
      },
      waddle: {
        name: "Watscheln",
        description:
          "Geht aufrecht mit kleinen, schnellen Schritten. Die Flossen sind etwas vom Körper abgespreizt.",
      },
    },
    morphs: { normal: "Altvogel", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Pinguim-de-humboldt",
    behaviors: {
      hurdle: {
        name: "Saltar a barreira",
        description:
          "Aproxima-se com passos curtos, agacha-se, salta uma barreira baixa com os dois pés juntos, pousa sobre ambos e segue andando. Em alguns aquários do Japão, pinguins-de-humboldt fazem isso em troca de peixe.",
      },
      bray: {
        name: "Zurrar",
        description:
          "Estica o pescoço, aponta o bico para o céu, abre as nadadeiras e vocaliza alto, como um burro. Uma exibição da época reprodutiva que atrai um parceiro.",
      },
      waddle: {
        name: "Andar gingando",
        description:
          "Anda ereto, com passos curtos e rápidos. As nadadeiras ficam um pouco afastadas do corpo.",
      },
    },
    morphs: { normal: "Adulto", juvenile: "Juvenil" },
  },
};
