import type { CHINESE_SOFTSHELL_TURTLE_INFO } from "../../reptiles/chinese-softshell-turtle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const chineseSoftshellTurtle: SpeciesTranslations<typeof CHINESE_SOFTSHELL_TURTLE_INFO> = {
  "zh-CN": {
    name: "中华鳖",
    behaviors: {
      snorkel: {
        name: "探鼻换气",
        description:
          "平时埋在水底的泥沙中休息。换气时伸长脖子，只把管状的吻端露出水面，就像使用呼吸管一样。",
      },
      swim: {
        name: "游泳",
        description:
          "用四肢划水游动，脚上有宽大的蹼。轻巧而柔韧的甲壳让它在开阔水域中也能活动自如。",
      },
      strike: {
        name: "突袭猎物",
        description: "潜伏在水底，待猎物靠近时伸出脖子一口咬住。甲壳的颜色与周围的泥沙相近。",
      },
    },
    morphs: { normal: "原色（野生型）", albino: "白化" },
  },
  ko: {
    name: "중국자라",
    behaviors: {
      snorkel: {
        name: "코끝 내밀고 숨쉬기",
        description:
          "평소에는 물속 바닥의 모래나 진흙에 몸을 묻고 쉰다. 숨을 쉴 때는 긴 목을 뻗어 대롱처럼 튀어나온 주둥이 끝만 스노클처럼 물 밖으로 내민다.",
      },
      swim: {
        name: "헤엄치기",
        description:
          "큼직한 물갈퀴가 있는 네 다리로 물을 저어 헤엄친다. 등딱지가 가볍고 유연해서 탁 트인 물속에서도 쉽게 움직인다.",
      },
      strike: {
        name: "먹이 낚아채기",
        description:
          "물속 바닥에 숨어 기다리다가 먹이가 가까이 오면 목을 뻗어 덥석 문다. 등딱지는 주변의 모래나 진흙과 비슷한 색이다.",
      },
    },
    morphs: { normal: "노멀(야생형)", albino: "알비노" },
  },
  es: {
    name: "Tortuga china de caparazón blando",
    behaviors: {
      snorkel: {
        name: "Respirar con el hocico fuera",
        description:
          "Descansa enterrada en la arena o el barro del fondo. Para respirar estira su largo cuello y asoma sobre el agua solo la punta del hocico tubular, como si fuera un tubo de buceo.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando con las cuatro extremidades, que terminan en grandes pies palmeados. El caparazón, ligero y flexible, le permite moverse con facilidad en aguas abiertas.",
      },
      strike: {
        name: "Atrapar a la presa",
        description:
          "Acecha en el fondo y estira el cuello para atrapar a las presas que se acercan. Su caparazón tiene un color parecido al de la arena o el barro que la rodea.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)", albino: "Albino" },
  },
  fr: {
    name: "Trionyx de Chine",
    behaviors: {
      snorkel: {
        name: "Respirer par le bout du museau",
        description:
          "Se repose enfoui dans le sable ou la vase du fond. Pour respirer, il étire son long cou et ne sort de l’eau que le bout de son museau tubulaire, comme un tuba.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage en ramant avec ses quatre membres, terminés par de larges pattes palmées. Sa carapace légère et souple lui permet de se déplacer facilement en pleine eau.",
      },
      strike: {
        name: "Happer une proie",
        description:
          "À l’affût au fond de l’eau, il étire vivement le cou pour happer les proies qui s’approchent. Sa carapace a la couleur du sable ou de la vase qui l’entoure.",
      },
    },
    morphs: { normal: "Normal (type sauvage)", albino: "Albinos" },
  },
  de: {
    name: "Chinesische Weichschildkröte",
    behaviors: {
      snorkel: {
        name: "Schnorcheln",
        description:
          "Ruht am Grund, in Sand oder Schlamm eingegraben. Zum Atmen streckt sie den langen Hals und hält nur die Spitze ihrer röhrenförmigen Schnauze wie einen Schnorchel aus dem Wasser.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Rudert mit allen vier Beinen, die in großen Füßen mit Schwimmhäuten enden. Mit dem leichten, biegsamen Panzer bewegt sie sich mühelos im offenen Wasser.",
      },
      strike: {
        name: "Beute packen",
        description:
          "Lauert am Grund und schnappt mit vorgestrecktem Hals nach Beute, die ihr nahe kommt. Der Panzer hat eine ähnliche Farbe wie der Sand oder Schlamm der Umgebung.",
      },
    },
    morphs: { normal: "Normal (Wildform)", albino: "Albino" },
  },
  "pt-BR": {
    name: "Tartaruga-de-casco-mole-chinesa",
    behaviors: {
      snorkel: {
        name: "Respirar com o focinho para fora",
        description:
          "Descansa enterrada na areia ou na lama do fundo. Para respirar, estica o pescoço longo e põe só a ponta do focinho tubular acima da água, como um snorkel.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada remando com as quatro patas, que terminam em grandes pés com membranas entre os dedos. O casco leve e flexível permite que se mova com facilidade em águas abertas.",
      },
      strike: {
        name: "Abocanhar a presa",
        description:
          "Fica à espreita no fundo e estica o pescoço para abocanhar a presa que se aproxima. O casco tem uma cor parecida com a da areia ou da lama ao redor.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)", albino: "Albino" },
  },
};
