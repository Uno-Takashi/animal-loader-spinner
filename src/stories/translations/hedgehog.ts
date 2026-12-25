import type { HEDGEHOG_INFO } from "../../mammals/hedgehog.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const hedgehog: SpeciesTranslations<typeof HEDGEHOG_INFO> = {
  "zh-CN": {
    name: "四趾刺猬",
    behaviors: {
      curl: {
        name: "蜷成球",
        description: "受惊时竖起刺、压低身体，把背部松弛的带刺皮肤拉过来裹住全身，变成一个刺球。",
      },
      anoint: {
        name: "涂抹唾液",
        description:
          "舔过或咬过某种东西（往往气味很浓）之后，会产生泡沫状的唾液，并用长舌头涂在自己的刺上。目的尚不清楚。",
      },
      forage: {
        name: "觅食",
        description: "夜里一边用鼻子哼哧哼哧地嗅，一边走很远的路寻找食物。",
      },
    },
    morphs: {
      "salt-and-pepper": "椒盐色（标准）",
      cinnamon: "肉桂色",
      albino: "白化",
      pinto: "花斑（Pinto）",
    },
  },
  ko: {
    name: "네발가락고슴도치",
    behaviors: {
      curl: {
        name: "몸 말기",
        description:
          "겁을 먹으면 가시를 세우고 몸을 낮춘 뒤, 등의 늘어진 가시 피부를 몸 둘레로 끌어당겨 가시 공이 된다.",
      },
      anoint: {
        name: "안팅(거품 바르기)",
        description:
          "냄새가 강한 것 등을 핥거나 깨문 뒤 거품 같은 침을 만들어, 긴 혀로 자기 가시에 바른다. 목적은 알려져 있지 않다.",
      },
      forage: {
        name: "먹이 찾기",
        description: "밤에 코를 킁킁거리며 먹이를 찾아 먼 거리를 걷는다.",
      },
    },
    morphs: {
      "salt-and-pepper": "솔트 앤 페퍼(스탠다드)",
      cinnamon: "시나몬",
      albino: "알비노",
      pinto: "핀토",
    },
  },
  es: {
    name: "Erizo de vientre blanco",
    behaviors: {
      curl: {
        name: "Hacerse una bola",
        description:
          "Cuando se asusta, eriza las púas, se agacha y estira la piel suelta y espinosa alrededor del cuerpo hasta quedar hecho una bola de púas.",
      },
      anoint: {
        name: "Autounción",
        description:
          "Tras lamer o morder algo, a menudo de olor fuerte, produce una saliva espumosa y se la pone en las púas con su larga lengua. Se desconoce para qué.",
      },
      forage: {
        name: "Búsqueda de alimento",
        description:
          "De noche recorre largas distancias en busca de comida, resoplando con la nariz mientras camina.",
      },
    },
    morphs: {
      "salt-and-pepper": "Salt & pepper (sal y pimienta)",
      cinnamon: "Cinnamon (canela)",
      albino: "Albino",
      pinto: "Pinto",
    },
  },
  fr: {
    name: "Hérisson à ventre blanc",
    behaviors: {
      curl: {
        name: "Se mettre en boule",
        description:
          "Effrayé, il dresse ses piquants, se tapit et tire la peau lâche et épineuse autour de son corps jusqu’à former une boule de piquants.",
      },
      anoint: {
        name: "Auto-onction",
        description:
          "Après avoir léché ou mordu quelque chose, souvent à l’odeur forte, il produit une salive mousseuse et la dépose sur ses piquants avec sa longue langue. On ignore pourquoi.",
      },
      forage: {
        name: "Recherche de nourriture",
        description:
          "La nuit, il parcourt de longues distances à la recherche de nourriture, en reniflant bruyamment.",
      },
    },
    morphs: {
      "salt-and-pepper": "Salt & pepper (poivre et sel)",
      cinnamon: "Cinnamon (cannelle)",
      albino: "Albinos",
      pinto: "Pinto",
    },
  },
  de: {
    name: "Weißbauchigel",
    behaviors: {
      curl: {
        name: "Einrollen",
        description:
          "Erschrickt er, stellt er die Stacheln auf, duckt sich und zieht die lose Stachelhaut um den ganzen Körper, bis er eine Stachelkugel ist.",
      },
      anoint: {
        name: "Selbstbespeicheln",
        description:
          "Nachdem er etwas beleckt oder angebissen hat, oft etwas stark Riechendes, bildet er schaumigen Speichel und trägt ihn mit der langen Zunge auf seine Stacheln auf. Wozu, ist unbekannt.",
      },
      forage: {
        name: "Nahrungssuche",
        description:
          "Nachts läuft er auf der Suche nach Nahrung weite Strecken und schnüffelt dabei hörbar.",
      },
    },
    morphs: {
      "salt-and-pepper": "Salt & Pepper (Pfeffer und Salz)",
      cinnamon: "Cinnamon (Zimt)",
      albino: "Albino",
      pinto: "Pinto",
    },
  },
  "pt-BR": {
    name: "Ouriço-pigmeu-africano",
    behaviors: {
      curl: {
        name: "Enrolar-se",
        description:
          "Quando se assusta, eriça os espinhos, agacha-se e puxa a pele solta e espinhosa em volta do corpo até virar uma bola de espinhos.",
      },
      anoint: {
        name: "Autounção",
        description:
          "Depois de lamber ou morder algo, muitas vezes de cheiro forte, produz uma saliva espumosa e a passa nos próprios espinhos com a língua comprida. Não se sabe para quê.",
      },
      forage: {
        name: "Busca de alimento",
        description:
          "À noite, percorre longas distâncias em busca de comida, fungando enquanto anda.",
      },
    },
    morphs: {
      "salt-and-pepper": "Salt & pepper (sal e pimenta)",
      cinnamon: "Cinnamon (canela)",
      albino: "Albino",
      pinto: "Pinto",
    },
  },
};
