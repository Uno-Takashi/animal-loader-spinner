import type { PEACOCK_SPIDER_INFO } from "../../arachnids/peacock-spider.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const peacockSpider: SpeciesTranslations<typeof PEACOCK_SPIDER_INFO> = {
  "zh-CN": {
    name: "孔雀蜘蛛",
    behaviors: {
      "fan-dance": {
        name: "扇舞",
        description:
          "雄蛛的求偶舞。它竖起色彩鲜艳的扇面左右摆动，同时上下挥动第三对足，并横向移步。",
      },
      "fan-raise": {
        name: "展开扇面",
        description:
          "雄蛛抬起腹部，把两侧的褶片展开成扇面，有时还会缓缓开合。不求偶时，褶片裹在腹部周围。",
      },
      jump: {
        name: "跳跃",
        description: "主要靠较长的第三对足蹬地跃起。扇面保持收拢。",
      },
    },
    morphs: { normal: "原色（雄性）" },
  },
  ko: {
    name: "공작거미",
    behaviors: {
      "fan-dance": {
        name: "부채춤",
        description:
          "수컷의 구애 춤. 색이 화려한 부채를 세워 좌우로 흔들면서 셋째 다리 한 쌍을 올렸다 내리고 옆으로 걸음을 옮긴다.",
      },
      "fan-raise": {
        name: "부채 펼치기",
        description:
          "수컷이 배를 들어 올리고 양옆의 덮개를 펼쳐 부채로 만들며, 때로는 천천히 여닫는다. 구애하지 않을 때는 덮개가 배를 감싸고 있다.",
      },
      jump: {
        name: "점프",
        description: "주로 긴 셋째 다리 한 쌍으로 땅을 박차고 뛰어오른다. 부채는 접은 채로 둔다.",
      },
    },
    morphs: { normal: "노멀(수컷)" },
  },
  es: {
    name: "Araña pavo real",
    behaviors: {
      "fan-dance": {
        name: "Danza del abanico",
        description:
          "La danza de cortejo del macho. Mantiene en alto su abanico de colores y lo mece de un lado a otro mientras agita el tercer par de patas y da pasos laterales.",
      },
      "fan-raise": {
        name: "Desplegar el abanico",
        description:
          "El macho levanta el abdomen y despliega las solapas de los lados en un abanico, que a veces abre y cierra despacio. Cuando no corteja, las solapas envuelven el abdomen.",
      },
      jump: {
        name: "Salto",
        description:
          "Salta del suelo impulsándose sobre todo con el largo tercer par de patas. El abanico permanece plegado.",
      },
    },
    morphs: { normal: "Normal (macho)" },
  },
  fr: {
    name: "Araignée-paon",
    behaviors: {
      "fan-dance": {
        name: "Danse de l’éventail",
        description:
          "La danse nuptiale du mâle. Il dresse son éventail coloré et le balance d’un côté à l’autre tout en agitant sa troisième paire de pattes et en faisant des pas de côté.",
      },
      "fan-raise": {
        name: "Déployer l’éventail",
        description:
          "Le mâle relève l’abdomen et déploie en éventail ses volets latéraux, qu’il ouvre et referme parfois lentement. Hors de la parade, les volets enveloppent l’abdomen.",
      },
      jump: {
        name: "Saut",
        description:
          "Bondit du sol en poussant surtout sur sa longue troisième paire de pattes. L’éventail reste replié.",
      },
    },
    morphs: { normal: "Normal (mâle)" },
  },
  de: {
    name: "Pfauenspinne",
    behaviors: {
      "fan-dance": {
        name: "Fächertanz",
        description:
          "Der Balztanz des Männchens. Es hält seinen bunten Fächer hoch und schwenkt ihn hin und her, während es mit dem dritten Beinpaar winkt und seitwärts geht.",
      },
      "fan-raise": {
        name: "Fächer aufstellen",
        description:
          "Das Männchen hebt den Hinterleib und klappt die Lappen an den Seiten zu einem Fächer auf, den es manchmal langsam auf und zu bewegt. Wenn es nicht balzt, liegen die Lappen um den Hinterleib.",
      },
      jump: {
        name: "Sprung",
        description:
          "Springt vom Boden ab, vor allem mit dem langen dritten Beinpaar. Der Fächer bleibt eingeklappt.",
      },
    },
    morphs: { normal: "Normal (Männchen)" },
  },
  "pt-BR": {
    name: "Aranha-pavão",
    behaviors: {
      "fan-dance": {
        name: "Dança do leque",
        description:
          "A dança de corte do macho. Ele mantém erguido o leque colorido e o balança de um lado para o outro enquanto agita o terceiro par de pernas e dá passos laterais.",
      },
      "fan-raise": {
        name: "Abrir o leque",
        description:
          "O macho levanta o abdômen e abre as abas dos lados em um leque, que às vezes abre e fecha devagar. Quando não está cortejando, as abas ficam enroladas no abdômen.",
      },
      jump: {
        name: "Salto",
        description:
          "Salta do chão, impulsionando-se principalmente com o longo terceiro par de pernas. O leque fica fechado.",
      },
    },
    morphs: { normal: "Normal (macho)" },
  },
};
