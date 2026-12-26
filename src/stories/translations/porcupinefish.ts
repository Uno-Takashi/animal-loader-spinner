import type { PORCUPINEFISH_INFO } from "../../fishes/porcupinefish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const porcupinefish: SpeciesTranslations<typeof PORCUPINEFISH_INFO> = {
  "zh-CN": {
    name: "六斑刺鲀",
    behaviors: {
      inflate: {
        name: "鼓成球",
        description:
          "受到威胁时，它一口接一口地把水吞进胃里，直到鼓成一个球。皮肤被撑开，原本平贴的棘刺随之竖起。危险过去后，它会恢复原来的体形。",
      },
      swim: {
        name: "游泳",
        description: "棘刺平贴身体，在海底附近慢慢游动。主要靠胸鳍、背鳍和臀鳍前进。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "가시복",
    behaviors: {
      inflate: {
        name: "부풀기",
        description:
          "위협을 느끼면 물을 여러 번 삼켜 위에 채우고 공처럼 부푼다. 피부가 늘어나면서 누워 있던 가시가 선다. 위험이 지나가면 원래 몸으로 돌아온다.",
      },
      swim: {
        name: "헤엄치기",
        description:
          "가시를 눕힌 채 바닥 근처를 천천히 헤엄친다. 주로 가슴지느러미, 등지느러미, 뒷지느러미를 움직여 나아간다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Pez erizo balón",
    behaviors: {
      inflate: {
        name: "Inflarse",
        description:
          "Si se siente amenazado, bombea agua al estómago, trago a trago, hasta convertirse en una bola. La piel se estira y las espinas, antes plegadas, se levantan. Pasado el peligro, se desinfla.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada despacio cerca del fondo, con las espinas plegadas. Se mueve sobre todo con las aletas pectorales, la dorsal y la anal.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Poisson-hérisson tacheté",
    behaviors: {
      inflate: {
        name: "Se gonfler",
        description:
          "Menacé, il avale de l’eau, gorgée après gorgée, et en remplit son estomac jusqu’à devenir une boule. La peau s’étire et les épines, jusque-là couchées, se dressent. Le danger passé, il se dégonfle.",
      },
      swim: {
        name: "Nager",
        description:
          "Nage lentement près du fond, les épines couchées. Il avance surtout à l’aide de ses nageoires pectorales, dorsale et anale.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Braunflecken-Igelfisch",
    behaviors: {
      inflate: {
        name: "Sich aufblasen",
        description:
          "Bei Gefahr pumpt er Schluck für Schluck Wasser in den Magen, bis er eine Kugel ist. Die Haut dehnt sich, und die zuvor angelegten Stacheln richten sich auf. Ist die Gefahr vorbei, wird er wieder schlank.",
      },
      swim: {
        name: "Schwimmen",
        description:
          "Schwimmt langsam in Bodennähe, die Stacheln angelegt. Er bewegt sich vor allem mit Brust-, Rücken- und Afterflosse.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Peixe-balão-de-espinhos-longos",
    behaviors: {
      inflate: {
        name: "Inflar",
        description:
          "Quando se sente ameaçado, bombeia água para o estômago, gole após gole, até virar uma bola. A pele se estica e os espinhos, antes deitados, se levantam. Passado o perigo, ele desinfla.",
      },
      swim: {
        name: "Nadar",
        description:
          "Nada devagar perto do fundo, com os espinhos deitados. Move-se principalmente com as nadadeiras peitorais, dorsal e anal.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
