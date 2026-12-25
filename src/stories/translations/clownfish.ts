import type { CLOWNFISH_INFO } from "../../fishes/clownfish.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const clownfish: SpeciesTranslations<typeof CLOWNFISH_INFO> = {
  "zh-CN": {
    name: "眼斑双锯鱼",
    behaviors: {
      nestle: {
        name: "钻进海葵",
        description: "在海葵的触手间游动，用腹部和鳍摩擦触手。体表的黏液保护它不被触手蜇伤。",
      },
      fan: {
        name: "给卵扇水",
        description:
          "卵产在海葵旁的岩石上，主要由雄鱼照料。它用鳍把新鲜的水扇向卵，并用嘴清除杂物。",
      },
    },
    morphs: {
      normal: "原色",
      black: "黑色（达尔文）",
      snowflake: "雪花",
      naked: "无纹（Naked）",
    },
  },
  ko: {
    name: "흰동가리(오셀라리스)",
    behaviors: {
      nestle: {
        name: "말미잘에 파고들기",
        description:
          "말미잘의 촉수 사이를 헤엄치며 배와 지느러미를 문지른다. 몸의 점액이 촉수의 독으로부터 몸을 지켜 준다.",
      },
      fan: {
        name: "알에 물 보내기",
        description:
          "말미잘 옆 바위에 낳은 알을 주로 수컷이 돌본다. 지느러미로 부채질해 신선한 물을 보내고, 입으로 찌꺼기를 떼어 낸다.",
      },
    },
    morphs: {
      normal: "노멀",
      black: "블랙(다윈)",
      snowflake: "스노우플레이크",
      naked: "네이키드",
    },
  },
  es: {
    name: "Pez payaso común",
    behaviors: {
      nestle: {
        name: "Meterse en la anémona",
        description:
          "Nada entre los tentáculos de su anémona y frota contra ellos el vientre y las aletas. La mucosidad de su cuerpo lo protege de la picadura.",
      },
      fan: {
        name: "Abanicar los huevos",
        description:
          "Sobre todo el macho cuida de los huevos, puestos en una roca junto a la anémona. Con las aletas les lleva agua fresca y con la boca quita la suciedad.",
      },
    },
    morphs: {
      normal: "Normal",
      black: "Negro (Darwin)",
      snowflake: "Snowflake",
      naked: "Naked",
    },
  },
  fr: {
    name: "Poisson-clown à trois bandes",
    behaviors: {
      nestle: {
        name: "Se blottir dans l’anémone",
        description:
          "Nage entre les tentacules de son anémone et y frotte son ventre et ses nageoires. Le mucus de son corps le protège de leurs piqûres.",
      },
      fan: {
        name: "Ventiler les œufs",
        description:
          "C’est surtout le mâle qui soigne les œufs, pondus sur une roche près de l’anémone. Il leur envoie de l’eau fraîche avec ses nageoires et retire les débris avec sa bouche.",
      },
    },
    morphs: {
      normal: "Normal",
      black: "Noir (Darwin)",
      snowflake: "Snowflake",
      naked: "Naked",
    },
  },
  de: {
    name: "Falscher Clownfisch",
    behaviors: {
      nestle: {
        name: "In die Anemone kuscheln",
        description:
          "Schwimmt zwischen den Tentakeln seiner Seeanemone und reibt Bauch und Flossen daran. Der Schleim auf seinem Körper schützt ihn vor ihrem Nesselgift.",
      },
      fan: {
        name: "Die Eier befächeln",
        description:
          "Vor allem das Männchen pflegt die Eier, die auf einem Felsen neben der Anemone liegen. Es fächelt ihnen mit den Flossen frisches Wasser zu und entfernt Schmutz mit dem Maul.",
      },
    },
    morphs: {
      normal: "Normal",
      black: "Schwarz (Darwin)",
      snowflake: "Snowflake",
      naked: "Naked",
    },
  },
  "pt-BR": {
    name: "Peixe-palhaço-comum",
    behaviors: {
      nestle: {
        name: "Aninhar-se na anêmona",
        description:
          "Nada entre os tentáculos da sua anêmona e esfrega neles o ventre e as nadadeiras. O muco do corpo o protege das queimaduras.",
      },
      fan: {
        name: "Abanar os ovos",
        description:
          "É sobretudo o macho que cuida dos ovos, postos numa rocha ao lado da anêmona. Ele abana água fresca sobre eles com as nadadeiras e tira a sujeira com a boca.",
      },
    },
    morphs: {
      normal: "Normal",
      black: "Preto (Darwin)",
      snowflake: "Snowflake",
      naked: "Naked",
    },
  },
};
