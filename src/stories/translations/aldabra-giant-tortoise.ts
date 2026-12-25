import type { ALDABRA_GIANT_TORTOISE_INFO } from "../../reptiles/aldabra-giant-tortoise.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const aldabraGiantTortoise: SpeciesTranslations<typeof ALDABRA_GIANT_TORTOISE_INFO> = {
  "zh-CN": {
    name: "亚达伯拉象龟",
    behaviors: {
      walk: {
        name: "高抬龟壳行走",
        description:
          "粗壮的柱状四肢像象腿一样笔直向下伸展，将沉重的龟壳高高撑离地面，缓慢行走。休息时腹甲贴地趴下。",
      },
      "neck-stretch": {
        name: "向上伸颈",
        description: "它的脖子即使就其体型而言也很长，会尽力伸直，取食离地约 1 米高的枝叶。",
      },
      withdraw: {
        name: "缩头",
        description:
          "受到威胁时迅速缩回头部，头和颈能完全收进壳内。颈部是笔直向后缩，而不是向侧面弯折。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "알다브라코끼리거북",
    behaviors: {
      walk: {
        name: "등딱지를 높이 들고 걷기",
        description:
          "코끼리 다리처럼 굵은 기둥 모양의 다리를 아래로 곧게 뻗고, 무거운 등딱지를 땅에서 높이 들어 올린 채 천천히 걷는다. 쉴 때는 배딱지를 땅에 대고 엎드린다.",
      },
      "neck-stretch": {
        name: "목을 높이 뻗기",
        description:
          "몸집에 비해서도 아주 긴 목을 한껏 뻗어, 땅에서 약 1m 높이에 있는 나뭇가지의 잎까지 먹는다.",
      },
      withdraw: {
        name: "머리 집어넣기",
        description:
          "위협을 느끼면 머리를 재빨리 등딱지 속으로 집어넣는다. 머리와 목은 등딱지 안에 완전히 들어간다. 목을 옆으로 접지 않고 뒤로 곧게 당긴다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Tortuga gigante de Aldabra",
    behaviors: {
      walk: {
        name: "Caminar con el caparazón en alto",
        description:
          "Camina despacio con sus patas gruesas y columnares, parecidas a las de un elefante, extendidas hacia abajo y el pesado caparazón muy separado del suelo. Cuando descansa, se tumba con el plastrón apoyado en el suelo.",
      },
      "neck-stretch": {
        name: "Estirar el cuello hacia arriba",
        description:
          "Estira al máximo el cuello, muy largo incluso para su tamaño, para comer hojas de ramas situadas hasta a un metro del suelo, aproximadamente.",
      },
      withdraw: {
        name: "Esconder la cabeza",
        description:
          "Ante una amenaza, esconde rápidamente la cabeza; esta y el cuello caben por completo dentro del caparazón. La retrae en línea recta hacia atrás, sin doblar el cuello hacia un lado.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Tortue géante d’Aldabra",
    behaviors: {
      walk: {
        name: "Marcher la carapace haute",
        description:
          "Marche lentement, ses pattes épaisses en colonnes, semblables à celles d’un éléphant, tendues droit vers le bas et sa lourde carapace portée bien au-dessus du sol. Au repos, elle se couche, le plastron posé au sol.",
      },
      "neck-stretch": {
        name: "Tendre le cou vers le haut",
        description:
          "Étire au maximum son cou, très long même pour sa taille, pour brouter les branches jusqu’à environ un mètre du sol.",
      },
      withdraw: {
        name: "Rentrer la tête",
        description:
          "Menacée, elle rentre rapidement la tête ; la tête et le cou tiennent entièrement dans la carapace. Elle recule la tête tout droit, sans replier le cou sur le côté.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Aldabra-Riesenschildkröte",
    behaviors: {
      walk: {
        name: "Mit hoch getragenem Panzer gehen",
        description:
          "Geht langsam auf dicken, säulenförmigen Beinen, die an einen Elefanten erinnern. Die Beine sind gerade nach unten gestreckt und tragen den schweren Panzer hoch über dem Boden. Beim Ausruhen liegt der Bauchpanzer auf dem Boden auf.",
      },
      "neck-stretch": {
        name: "Hals nach oben strecken",
        description:
          "Streckt den selbst für ihre Größe sehr langen Hals so weit wie möglich aus, um an Zweigen bis in etwa einem Meter Höhe zu fressen.",
      },
      withdraw: {
        name: "Kopf einziehen",
        description:
          "Zieht bei Bedrohung schnell den Kopf ein; Kopf und Hals passen vollständig in den Panzer. Der Kopf wird gerade nach hinten gezogen, der Hals nicht seitlich eingeklappt.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Tartaruga-gigante-de-aldabra",
    behaviors: {
      walk: {
        name: "Andar com o casco erguido",
        description:
          "Anda devagar, com as patas grossas como colunas, semelhantes às de um elefante, esticadas para baixo e o casco pesado bem acima do chão. Quando descansa, deita-se com o plastrão apoiado no chão.",
      },
      "neck-stretch": {
        name: "Esticar o pescoço para cima",
        description:
          "Estica ao máximo o pescoço, muito longo mesmo para o seu tamanho, para comer as folhas de galhos a até cerca de um metro do chão.",
      },
      withdraw: {
        name: "Recolher a cabeça",
        description:
          "Quando se sente ameaçada, recolhe rapidamente a cabeça; a cabeça e o pescoço cabem inteiros dentro do casco. Ela puxa a cabeça direto para trás, sem dobrar o pescoço para o lado.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
