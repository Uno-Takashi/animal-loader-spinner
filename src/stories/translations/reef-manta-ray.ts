import type { REEF_MANTA_RAY_INFO } from "../../fishes/reef-manta-ray.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const reefMantaRay: SpeciesTranslations<typeof REEF_MANTA_RAY_INFO> = {
  "zh-CN": {
    name: "阿氏蝠鲼",
    behaviors: {
      somersault: {
        name: "翻筋斗觅食",
        description: "在浮游生物密集的地方，张大嘴巴，展开头鳍，接连向后翻筋斗进食。",
      },
      cruise: {
        name: "扇动胸鳍游动",
        description: "像鸟扇动翅膀一样，上下摆动宽大的胸鳍游动。动作从鳍的根部传向末端，头鳍卷起。",
      },
    },
    morphs: { normal: "原色", black: "黑色（黑化）" },
  },
  ko: {
    name: "암초대왕쥐가오리",
    behaviors: {
      somersault: {
        name: "공중제비 돌며 먹기",
        description:
          "플랑크톤이 빽빽한 곳에서 입을 크게 벌리고 머리지느러미를 편 채 뒤로 도는 공중제비를 잇달아 하며 먹는다.",
      },
      cruise: {
        name: "가슴지느러미를 저어 헤엄치기",
        description:
          "큰 가슴지느러미를 새의 날개처럼 위아래로 저어 헤엄친다. 움직임은 뿌리에서 끝으로 전해지고, 머리지느러미는 말려 있다.",
      },
    },
    morphs: { normal: "노멀", black: "검은색(흑화형)" },
  },
  es: {
    name: "Mantarraya de arrecife",
    behaviors: {
      somersault: {
        name: "Voltereta para comer",
        description:
          "Donde el plancton es denso, se alimenta dando una voltereta hacia atrás tras otra, con la boca muy abierta y las aletas cefálicas desplegadas.",
      },
      cruise: {
        name: "Nadar aleteando",
        description:
          "Nada batiendo sus grandes aletas pectorales arriba y abajo como las alas de un ave. El movimiento va de la base a la punta y las aletas cefálicas van enrolladas.",
      },
    },
    morphs: { normal: "Normal", black: "Negro (melánico)" },
  },
  fr: {
    name: "Raie manta de récif",
    behaviors: {
      somersault: {
        name: "Se nourrir en saltos arrière",
        description:
          "Là où le plancton est dense, elle se nourrit en enchaînant les saltos arrière, la gueule grande ouverte et les nageoires céphaliques déployées.",
      },
      cruise: {
        name: "Nager en battant des nageoires",
        description:
          "Nage en battant de haut en bas ses grandes nageoires pectorales, comme les ailes d’un oiseau. Le mouvement va de la base à la pointe et les nageoires céphaliques sont enroulées.",
      },
    },
    morphs: { normal: "Normal", black: "Noir (mélanique)" },
  },
  de: {
    name: "Riffmanta",
    behaviors: {
      somersault: {
        name: "Fressen im Rückwärtssalto",
        description:
          "Wo das Plankton dicht ist, frisst er in einem Rückwärtssalto nach dem anderen, das Maul weit geöffnet und die Kopfflossen entrollt.",
      },
      cruise: {
        name: "Mit Flossenschlag schwimmen",
        description:
          "Schwimmt, indem er die großen Brustflossen wie Vogelflügel auf und ab schlägt. Die Bewegung läuft von der Basis zur Spitze, und die Kopfflossen sind eingerollt.",
      },
    },
    morphs: { normal: "Normal", black: "Schwarz (melanistisch)" },
  },
  "pt-BR": {
    name: "Manta-dos-recifes",
    behaviors: {
      somersault: {
        name: "Cambalhota para comer",
        description:
          "Onde o plâncton é denso, alimenta-se dando uma cambalhota para trás após a outra, com a boca bem aberta e as nadadeiras cefálicas desenroladas.",
      },
      cruise: {
        name: "Nadar batendo as nadadeiras",
        description:
          "Nada batendo as grandes nadadeiras peitorais para cima e para baixo, como as asas de uma ave. O movimento vai da base à ponta, e as nadadeiras cefálicas ficam enroladas.",
      },
    },
    morphs: { normal: "Normal", black: "Preto (melânico)" },
  },
};
