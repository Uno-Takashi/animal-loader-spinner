import type { BLUE_FOOTED_BOOBY_INFO } from "../../birds/blue-footed-booby.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const blueFootedBooby: SpeciesTranslations<typeof BLUE_FOOTED_BOOBY_INFO> = {
  "zh-CN": {
    name: "蓝脚鲣鸟",
    behaviors: {
      dance: {
        name: "求偶舞",
        description:
          "夸张地轮流抬起左右两只蓝脚，让脚蹼清楚可见。雄鸟和雌鸟都会根据脚的颜色来判断对方。",
      },
      "sky-point": {
        name: "指天",
        description:
          "把喙指向天空，翘起尾羽，张开翅膀并让翼尖朝上。这是与舞蹈一起展示的求偶姿势，雄鸟会发出哨声。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "푸른발얼가니새",
    behaviors: {
      dance: {
        name: "구애 춤",
        description:
          "파란 발을 번갈아 과장되게 들어 올려 물갈퀴가 잘 보이게 한다. 수컷과 암컷 모두 발의 색으로 상대를 가늠한다.",
      },
      "sky-point": {
        name: "하늘 가리키기",
        description:
          "부리를 하늘로 향하고 꼬리를 세우며, 날개 끝이 위로 가도록 날개를 펼친다. 춤과 함께 보여 주는 구애 자세로, 수컷은 휘파람 같은 소리를 낸다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Piquero de patas azules",
    behaviors: {
      dance: {
        name: "Danza de cortejo",
        description:
          "Levanta una pata azul tras otra de forma exagerada, para que se vean bien las membranas. Tanto el macho como la hembra valoran a la pareja por el color de las patas.",
      },
      "sky-point": {
        name: "Apuntar al cielo",
        description:
          "Apunta el pico al cielo, levanta la cola y abre las alas con las puntas hacia arriba. Es una postura de cortejo que acompaña a la danza, y el macho silba.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Fou à pieds bleus",
    behaviors: {
      dance: {
        name: "Danse nuptiale",
        description:
          "Lève ses pieds bleus l’un après l’autre de façon exagérée, pour bien montrer les palmures. Le mâle comme la femelle jugent leur partenaire à la couleur de ses pieds.",
      },
      "sky-point": {
        name: "Pointer vers le ciel",
        description:
          "Pointe le bec vers le ciel, relève la queue et ouvre les ailes, extrémités vers le haut. C’est une posture de parade nuptiale qui accompagne la danse, et le mâle siffle.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Blaufußtölpel",
    behaviors: {
      dance: {
        name: "Balztanz",
        description:
          "Hebt übertrieben einen blauen Fuß nach dem anderen, sodass die Schwimmhäute gut zu sehen sind. Männchen und Weibchen beurteilen den Partner nach der Farbe seiner Füße.",
      },
      "sky-point": {
        name: "Schnabel zum Himmel",
        description:
          "Richtet den Schnabel zum Himmel, stellt den Schwanz auf und breitet die Flügel mit den Spitzen nach oben aus. Es ist eine Balzpose, die zum Tanz gehört, und das Männchen pfeift.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Atobá-de-pés-azuis",
    behaviors: {
      dance: {
        name: "Dança de corte",
        description:
          "Levanta os pés azuis um após o outro de forma exagerada, para que as membranas fiquem bem à vista. Tanto o macho quanto a fêmea avaliam o parceiro pela cor dos pés.",
      },
      "sky-point": {
        name: "Apontar para o céu",
        description:
          "Aponta o bico para o céu, ergue a cauda e abre as asas com as pontas para cima. É uma pose de corte que acompanha a dança, e o macho assobia.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
