import type { SIKA_DEER_INFO } from "../../mammals/sika-deer.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const sikaDeer: SpeciesTranslations<typeof SIKA_DEER_INFO> = {
  "zh-CN": {
    name: "梅花鹿",
    behaviors: {
      bow: {
        name: "鞠躬",
        description:
          "把耳朵转向前方，低下头，再抬起来。奈良公园的鹿会对着手拿鹿仙贝的人一遍又一遍地这样做，一般认为这是在与人的长年接触中形成的习惯。",
      },
      "eat-leaf": {
        name: "吃落叶",
        description: "从地上叼起一片落叶吃掉。奈良公园的鹿除了草，也吃落叶和橡子。",
      },
    },
    morphs: {
      "male-summer": "雄鹿（夏毛）",
      "female-summer": "雌鹿（夏毛）",
      "male-winter": "雄鹿（冬毛）",
      "female-winter": "雌鹿（冬毛）",
    },
  },
  ko: {
    name: "꽃사슴",
    behaviors: {
      bow: {
        name: "고개 숙여 인사하기",
        description:
          "귀를 앞으로 돌리고 고개를 숙였다가 다시 든다. 나라 공원의 사슴이 사슴 센베이를 든 사람을 향해 몇 번이고 되풀이하는 몸짓으로, 오랜 세월 사람과 접하면서 생겨난 것으로 여겨진다.",
      },
      "eat-leaf": {
        name: "낙엽 먹기",
        description:
          "땅에 떨어진 잎을 주워 먹는다. 나라 공원의 사슴은 풀 말고도 낙엽과 도토리를 먹는다.",
      },
    },
    morphs: {
      "male-summer": "수컷(여름털)",
      "female-summer": "암컷(여름털)",
      "male-winter": "수컷(겨울털)",
      "female-winter": "암컷(겨울털)",
    },
  },
  es: {
    name: "Ciervo sica",
    behaviors: {
      bow: {
        name: "Hacer una reverencia",
        description:
          "Vuelve las orejas hacia delante, baja la cabeza y la levanta de nuevo. Los ciervos del parque de Nara lo repiten una y otra vez ante quien lleva galletas para ciervos, y se cree que la costumbre surgió tras muchos años de contacto con las personas.",
      },
      "eat-leaf": {
        name: "Comer una hoja caída",
        description:
          "Recoge del suelo una hoja caída y se la come. Además de hierba, los ciervos del parque de Nara comen hojas caídas y bellotas.",
      },
    },
    morphs: {
      "male-summer": "Macho (pelaje de verano)",
      "female-summer": "Hembra (pelaje de verano)",
      "male-winter": "Macho (pelaje de invierno)",
      "female-winter": "Hembra (pelaje de invierno)",
    },
  },
  fr: {
    name: "Cerf sika",
    behaviors: {
      bow: {
        name: "S’incliner",
        description:
          "Tourne les oreilles vers l’avant, baisse la tête et la relève. Les cerfs du parc de Nara le font encore et encore devant les gens qui tiennent des galettes pour cerfs, et l’on pense que cette habitude est née de longues années de contact avec l’être humain.",
      },
      "eat-leaf": {
        name: "Manger une feuille tombée",
        description:
          "Ramasse une feuille tombée sur le sol et la mange. En plus de l’herbe, les cerfs du parc de Nara mangent des feuilles mortes et des glands.",
      },
    },
    morphs: {
      "male-summer": "Mâle (pelage d’été)",
      "female-summer": "Femelle (pelage d’été)",
      "male-winter": "Mâle (pelage d’hiver)",
      "female-winter": "Femelle (pelage d’hiver)",
    },
  },
  de: {
    name: "Sikahirsch",
    behaviors: {
      bow: {
        name: "Sich verbeugen",
        description:
          "Stellt die Ohren nach vorn, senkt den Kopf und hebt ihn wieder. Die Hirsche im Nara-Park tun das immer wieder vor Menschen, die Hirschcracker in der Hand halten; vermutlich ist die Gewohnheit in vielen Jahren des Umgangs mit Menschen entstanden.",
      },
      "eat-leaf": {
        name: "Ein gefallenes Blatt fressen",
        description:
          "Nimmt ein gefallenes Blatt vom Boden auf und frisst es. Neben Gras fressen die Hirsche im Nara-Park auch Falllaub und Eicheln.",
      },
    },
    morphs: {
      "male-summer": "Männchen (Sommerfell)",
      "female-summer": "Weibchen (Sommerfell)",
      "male-winter": "Männchen (Winterfell)",
      "female-winter": "Weibchen (Winterfell)",
    },
  },
  "pt-BR": {
    name: "Cervo-sika",
    behaviors: {
      bow: {
        name: "Fazer reverência",
        description:
          "Vira as orelhas para a frente, abaixa a cabeça e a levanta de novo. Os cervos do Parque de Nara fazem isso repetidas vezes diante de quem segura biscoitos para cervos, e acredita-se que o hábito tenha surgido em muitos anos de contato com as pessoas.",
      },
      "eat-leaf": {
        name: "Comer uma folha caída",
        description:
          "Pega do chão uma folha caída e a come. Além de capim, os cervos do Parque de Nara comem folhas caídas e bolotas.",
      },
    },
    morphs: {
      "male-summer": "Macho (pelagem de verão)",
      "female-summer": "Fêmea (pelagem de verão)",
      "male-winter": "Macho (pelagem de inverno)",
      "female-winter": "Fêmea (pelagem de inverno)",
    },
  },
};
