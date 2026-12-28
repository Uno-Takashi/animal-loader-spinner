import type { CLEANER_SHRIMP_INFO } from "../../crustaceans/cleaner-shrimp.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const cleanerShrimp: SpeciesTranslations<typeof CLEANER_SHRIMP_INFO> = {
  "zh-CN": {
    name: "安波鞭腕虾",
    behaviors: {
      signal: {
        name: "向鱼发信号",
        description: "挥动长长的白色触角，摇动白色的前足和身体，告诉鱼儿清洁站正在营业。",
      },
      clean: {
        name: "给鱼做清洁",
        description: "爬到海鳝身上，吃掉它身上的寄生虫和死皮。虾得到食物，鱼也摆脱了寄生虫。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "예쁜줄무늬꼬마새우",
    behaviors: {
      signal: {
        name: "물고기에게 신호 보내기",
        description:
          "길고 하얀 더듬이와 하얀 앞다리를 흔들고 몸을 움직여 청소하는 곳이 열려 있다고 물고기에게 알린다.",
      },
      clean: {
        name: "물고기 청소하기",
        description:
          "곰치의 몸에 올라가 기생충과 죽은 피부를 먹는다. 새우는 먹이를 얻고 물고기는 기생충에서 벗어난다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Camarón limpiador del Pacífico",
    behaviors: {
      signal: {
        name: "Hacer señales a los peces",
        description:
          "Agita sus largas antenas blancas y balancea sus patas delanteras blancas y el cuerpo para avisar a los peces de que su estación de limpieza está abierta.",
      },
      clean: {
        name: "Limpiar un pez",
        description:
          "Se sube a una morena y se come sus parásitos y su piel muerta. El camarón consigue alimento y el pez se libra de sus parásitos.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Crevette-barbier d’Amboine",
    behaviors: {
      signal: {
        name: "Faire signe aux poissons",
        description:
          "Agite ses longues antennes blanches et balance ses pattes avant blanches et son corps pour signaler aux poissons que sa station de nettoyage est ouverte.",
      },
      clean: {
        name: "Nettoyer un poisson",
        description:
          "Grimpe sur une murène et mange ses parasites et ses peaux mortes. La crevette y trouve un repas, et le poisson est débarrassé de ses parasites.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Indopazifische Weißband-Putzergarnele",
    behaviors: {
      signal: {
        name: "Den Fischen Zeichen geben",
        description:
          "Schwenkt ihre langen weißen Antennen und wiegt ihre weißen Vorderbeine und den Körper hin und her, um den Fischen zu zeigen, dass ihre Putzstation geöffnet ist.",
      },
      clean: {
        name: "Einen Fisch putzen",
        description:
          "Klettert auf eine Muräne und frisst deren Parasiten und abgestorbene Haut. Die Garnele bekommt Futter, und der Fisch wird seine Parasiten los.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Camarão-limpador-do-pacífico",
    behaviors: {
      signal: {
        name: "Sinalizar para os peixes",
        description:
          "Agita as longas antenas brancas e balança as patas dianteiras brancas e o corpo para avisar os peixes de que sua estação de limpeza está aberta.",
      },
      clean: {
        name: "Limpar um peixe",
        description:
          "Sobe em uma moreia e come seus parasitas e sua pele morta. O camarão ganha alimento, e o peixe fica livre dos parasitas.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
