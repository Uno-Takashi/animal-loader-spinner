import type { KOI_INFO } from "../../fishes/koi.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const koi: SpeciesTranslations<typeof KOI_INFO> = {
  "zh-CN": {
    name: "锦鲤",
    behaviors: {
      "swim-round": {
        name: "绕圈游动",
        description:
          "摆几下尾巴向前游，然后伸直身体、张开胸鳍滑行。转弯时身体弯成 C 形，尾巴再甩回来，接着继续游。",
      },
      hover: {
        name: "悬停",
        description:
          "停在原处，几乎不向前游。左右两片圆圆的胸鳍同时张开，再同时侧立起来，尾巴慢慢摆动。",
      },
    },
    morphs: {
      kohaku: "红白",
      sanke: "大正三色",
      showa: "昭和三色",
      tancho: "丹顶",
      ogon: "黄金",
      asagi: "浅黄",
    },
  },
  ko: {
    name: "비단잉어",
    behaviors: {
      "swim-round": {
        name: "돌며 헤엄치기",
        description:
          "꼬리를 몇 번 흔들어 나아간 뒤, 몸을 곧게 펴고 가슴지느러미를 펼친 채 미끄러지듯 헤엄친다. 몸을 C자로 구부려 방향을 바꾸고, 꼬리를 되돌려 치며 다시 헤엄친다.",
      },
      hover: {
        name: "호버링",
        description:
          "거의 나아가지 않고 제자리에 머문다. 둥근 가슴지느러미 양쪽을 함께 펼쳤다가 함께 모로 세우고, 꼬리를 천천히 흔든다.",
      },
    },
    morphs: {
      kohaku: "홍백",
      sanke: "대정삼색",
      showa: "소화삼색",
      tancho: "단정",
      ogon: "황금",
      asagi: "천황",
    },
  },
  es: {
    name: "Carpa koi",
    behaviors: {
      "swim-round": {
        name: "Nadar dando vueltas",
        description:
          "Da unos golpes de cola y luego se desliza con el cuerpo recto y las aletas pectorales extendidas. Para girar, se dobla en forma de C, devuelve la cola de un golpe y sigue nadando.",
      },
      hover: {
        name: "Suspensión en el agua",
        description:
          "Se queda en el sitio y apenas avanza. Sus dos aletas pectorales redondas se abren y se ponen de canto a la vez, mientras la cola se mece despacio.",
      },
    },
    morphs: {
      kohaku: "Kohaku",
      sanke: "Sanke (Taisho Sanshoku)",
      showa: "Showa (Showa Sanshoku)",
      tancho: "Tancho",
      ogon: "Ogon",
      asagi: "Asagi",
    },
  },
  fr: {
    name: "Carpe koï",
    behaviors: {
      "swim-round": {
        name: "Nager en rond",
        description:
          "Elle donne quelques coups de queue, puis glisse, le corps droit et les nageoires pectorales déployées. Pour tourner, elle se courbe en C, ramène la queue d’un coup et repart.",
      },
      hover: {
        name: "Nage sur place",
        description:
          "Elle reste sur place et n’avance presque pas. Ses deux nageoires pectorales rondes s’ouvrent puis se mettent de chant, ensemble, tandis que sa queue ondule lentement.",
      },
    },
    morphs: {
      kohaku: "Kohaku",
      sanke: "Sanke (Taisho Sanshoku)",
      showa: "Showa (Showa Sanshoku)",
      tancho: "Tancho",
      ogon: "Ogon",
      asagi: "Asagi",
    },
  },
  de: {
    name: "Koi",
    behaviors: {
      "swim-round": {
        name: "Im Kreis schwimmen",
        description:
          "Er schlägt ein paar Mal mit dem Schwanz und gleitet dann mit geradem Körper und ausgebreiteten Brustflossen. Zum Wenden krümmt er sich zu einem C, schlägt den Schwanz zurück und schwimmt weiter.",
      },
      hover: {
        name: "Schweben",
        description:
          "Er bleibt auf der Stelle und schwimmt kaum vorwärts. Seine beiden runden Brustflossen öffnen sich und stellen sich hochkant, beide zugleich, während der Schwanz langsam hin und her schwingt.",
      },
    },
    morphs: {
      kohaku: "Kohaku",
      sanke: "Sanke (Taisho Sanshoku)",
      showa: "Showa (Showa Sanshoku)",
      tancho: "Tancho",
      ogon: "Ogon",
      asagi: "Asagi",
    },
  },
  "pt-BR": {
    name: "Carpa koi",
    behaviors: {
      "swim-round": {
        name: "Nadar em círculos",
        description:
          "Bate a cauda algumas vezes e depois desliza com o corpo reto e as nadadeiras peitorais abertas. Para virar, curva-se em forma de C, traz a cauda de volta num golpe e segue nadando.",
      },
      hover: {
        name: "Pairar na água",
        description:
          "Fica no lugar e quase não avança. As duas nadadeiras peitorais redondas se abrem e ficam de perfil ao mesmo tempo, enquanto a cauda balança devagar.",
      },
    },
    morphs: {
      kohaku: "Kohaku",
      sanke: "Sanke (Taisho Sanshoku)",
      showa: "Showa (Showa Sanshoku)",
      tancho: "Tancho",
      ogon: "Ogon",
      asagi: "Asagi",
    },
  },
};
