import type { AFRICAN_ELEPHANT_INFO } from "../../mammals/african-elephant.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const africanElephant: SpeciesTranslations<typeof AFRICAN_ELEPHANT_INFO> = {
  "zh-CN": {
    name: "非洲草原象",
    behaviors: {
      "dust-bath": {
        name: "沙土浴",
        description: "用鼻子铲起泥土，抛撒并喷到身上。这层尘土保护皮肤免受日晒和虫咬。",
      },
      "ear-flap": {
        name: "扇耳朵",
        description: "天热时扇动巨大的耳朵。流经耳朵的血液变凉，带走身体的热量。",
      },
      walk: {
        name: "行走",
        description: "柱子一样的腿像钟摆般摆动前行。后脚迈出之后，同侧的前脚跟着迈出。",
      },
    },
    morphs: { gray: "灰色", "tsavo-red": "察沃红", "etosha-white": "埃托沙白" },
  },
  ko: {
    name: "아프리카코끼리",
    behaviors: {
      "dust-bath": {
        name: "흙 목욕",
        description:
          "코로 흙을 퍼 올려 몸 위로 던지고 불어 뿌린다. 흙먼지 층이 햇볕과 벌레로부터 피부를 지켜 준다.",
      },
      "ear-flap": {
        name: "귀 펄럭이기",
        description:
          "더울 때 커다란 귀를 펄럭인다. 귀를 흐르는 피가 식으면서 몸의 열이 빠져나간다.",
      },
      walk: {
        name: "걷기",
        description: "기둥 같은 다리를 진자처럼 흔들며 걷는다. 뒷발 다음에 같은 쪽 앞발이 나간다.",
      },
    },
    morphs: { gray: "회색", "tsavo-red": "차보의 붉은색", "etosha-white": "에토샤의 흰색" },
  },
  es: {
    name: "Elefante africano de sabana",
    behaviors: {
      "dust-bath": {
        name: "Baño de polvo",
        description:
          "Recoge tierra con la trompa y se la lanza y sopla sobre el cuerpo. La capa de polvo protege la piel del sol y de los insectos.",
      },
      "ear-flap": {
        name: "Aleteo de orejas",
        description:
          "Agita sus grandes orejas cuando hace calor. La sangre que pasa por ellas se enfría y saca el calor del cuerpo.",
      },
      walk: {
        name: "Marcha",
        description:
          "Camina sobre patas como columnas que oscilan como péndulos. A cada pata trasera le sigue la delantera del mismo lado.",
      },
    },
    morphs: { gray: "Gris", "tsavo-red": "Rojo de Tsavo", "etosha-white": "Blanco de Etosha" },
  },
  fr: {
    name: "Éléphant de savane d’Afrique",
    behaviors: {
      "dust-bath": {
        name: "Bain de poussière",
        description:
          "Ramasse de la terre avec sa trompe, puis la lance et la souffle sur son corps. La couche de poussière protège la peau du soleil et des insectes.",
      },
      "ear-flap": {
        name: "Battement d’oreilles",
        description:
          "Bat de ses grandes oreilles quand il fait chaud. Le sang qui y circule refroidit et évacue la chaleur du corps.",
      },
      walk: {
        name: "Marche",
        description:
          "Marche sur des pattes en forme de piliers qui oscillent comme des pendules. Chaque patte arrière est suivie de la patte avant du même côté.",
      },
    },
    morphs: { gray: "Gris", "tsavo-red": "Rouge de Tsavo", "etosha-white": "Blanc d’Etosha" },
  },
  de: {
    name: "Afrikanischer Elefant",
    behaviors: {
      "dust-bath": {
        name: "Staubbad",
        description:
          "Nimmt mit dem Rüssel Erde auf, wirft und bläst sie sich über den Körper. Die Staubschicht schützt die Haut vor Sonne und Insekten.",
      },
      "ear-flap": {
        name: "Ohrenfächeln",
        description:
          "Fächelt bei Hitze mit den großen Ohren. Das Blut, das durch sie fließt, kühlt ab und führt Wärme aus dem Körper ab.",
      },
      walk: {
        name: "Gehen",
        description:
          "Geht auf säulenartigen Beinen, die wie Pendel schwingen. Auf jeden Hinterfuß folgt der Vorderfuß derselben Seite.",
      },
    },
    morphs: { gray: "Grau", "tsavo-red": "Tsavo-Rot", "etosha-white": "Etosha-Weiß" },
  },
  "pt-BR": {
    name: "Elefante-africano-de-savana",
    behaviors: {
      "dust-bath": {
        name: "Banho de poeira",
        description:
          "Recolhe terra com a tromba e a joga e sopra sobre o corpo. A camada de poeira protege a pele do sol e dos insetos.",
      },
      "ear-flap": {
        name: "Abanar as orelhas",
        description:
          "Abana as grandes orelhas quando está quente. O sangue que passa por elas esfria e leva o calor para fora do corpo.",
      },
      walk: {
        name: "Caminhada",
        description:
          "Caminha sobre pernas como pilares que balançam como pêndulos. A cada pata traseira segue-se a dianteira do mesmo lado.",
      },
    },
    morphs: { gray: "Cinza", "tsavo-red": "Vermelho de Tsavo", "etosha-white": "Branco de Etosha" },
  },
};
