import type { OCEAN_SUNFISH_INFO } from "../../fishes/ocean-sunfish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const oceanSunfish: SpeciesTranslations<typeof OCEAN_SUNFISH_INFO> = {
  "zh-CN": {
    name: "翻车鲀",
    behaviors: {
      swim: {
        name: "游泳",
        description:
          "高高的背鳍和臀鳍同时向同一侧摆动，推动身体前进。它没有尾鳍，身体末端是波浪形边缘的“舵鳍”。",
      },
      bask: {
        name: "侧躺在海面",
        description:
          "侧躺在海面上漂浮。原因尚无定论：可能是在潜入寒冷的深水之后重新暖和身体，也可能是让其他动物啄走寄生虫。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "개복치",
    behaviors: {
      swim: {
        name: "헤엄치기",
        description:
          "높이 솟은 등지느러미와 뒷지느러미를 동시에 같은 쪽으로 흔들어 나아간다. 꼬리지느러미가 없고, 몸은 물결 모양의 가장자리(클라부스)로 끝난다.",
      },
      bask: {
        name: "해수면에 옆으로 눕기",
        description:
          "해수면에 옆으로 누워 떠다닌다. 이유는 아직 확실히 밝혀지지 않았다. 차갑고 깊은 물에 잠수한 뒤 몸을 다시 데우거나, 기생충을 떼어 내게 하려는 것일 수 있다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Pez luna",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada moviendo sus altas aletas dorsal y anal hacia el mismo lado al mismo tiempo. No tiene aleta caudal: el cuerpo termina en un borde ondulado, el clavus.",
      },
      bask: {
        name: "Tumbarse de lado en la superficie",
        description:
          "Se tumba de lado en la superficie y se deja llevar. El motivo no está claro: quizá vuelva a calentarse tras bucear en aguas frías y profundas, o deje que le quiten los parásitos.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Poisson-lune",
    behaviors: {
      swim: {
        name: "Nager",
        description:
          "Nage en balançant ses hautes nageoires dorsale et anale du même côté, en même temps. Il n’a pas de nageoire caudale : son corps se termine par un bord ondulé, le clavus.",
      },
      bask: {
        name: "Se coucher sur le flanc en surface",
        description:
          "Se couche sur le flanc à la surface et dérive. La raison n’est pas établie : il se réchaufferait après avoir plongé dans des eaux froides et profondes, ou se ferait retirer ses parasites.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Mondfisch",
    behaviors: {
      swim: {
        name: "Schwimmen",
        description:
          "Schwimmt, indem er die hohe Rücken- und die hohe Afterflosse gleichzeitig zur selben Seite schwingt. Eine Schwanzflosse hat er nicht: Der Körper endet in einem gewellten Saum, dem Clavus.",
      },
      bask: {
        name: "Seitlich an der Oberfläche liegen",
        description:
          "Liegt auf der Seite an der Wasseroberfläche und lässt sich treiben. Warum, ist nicht geklärt: Vielleicht wärmt er sich nach Tauchgängen in kaltes, tiefes Wasser wieder auf, oder er lässt sich Parasiten absammeln.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Peixe-lua",
    behaviors: {
      swim: {
        name: "Nadar",
        description:
          "Nada balançando as altas nadadeiras dorsal e anal para o mesmo lado ao mesmo tempo. Não tem nadadeira caudal: o corpo termina em uma borda ondulada, o clavus.",
      },
      bask: {
        name: "Deitar de lado na superfície",
        description:
          "Deita-se de lado na superfície e fica à deriva. O motivo não está claro: talvez volte a se aquecer depois de mergulhar em águas frias e profundas, ou deixe que lhe tirem os parasitas.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
