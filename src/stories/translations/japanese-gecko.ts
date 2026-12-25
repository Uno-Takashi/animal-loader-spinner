import type { JAPANESE_GECKO_INFO } from "../../reptiles/japanese-gecko.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japaneseGecko: SpeciesTranslations<typeof JAPANESE_GECKO_INFO> = {
  "zh-CN": {
    name: "多疣壁虎",
    behaviors: {
      "wall-walk": {
        name: "爬墙",
        description:
          "靠趾垫上的细毛附着在墙上，处于对角的前后肢轮流迈步。粘在墙上的脚固定不动，躯干和尾巴左右弯曲，带动身体向前。它没有眼睑，所以从不眨眼。",
      },
      "eye-lick": {
        name: "舔眼睛",
        description: "它没有眼睑，眼睛上覆盖着一层透明的鳞片。它不眨眼，而是伸出舌头把眼睛舔干净。",
      },
      ambush: {
        name: "伏击昆虫",
        description:
          "夜间在灯光附近的墙上静止不动，等趋光的昆虫靠近后，脚仍粘在墙上，身体猛然前探将其捕获。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "도마뱀붙이",
    behaviors: {
      "wall-walk": {
        name: "벽 걷기",
        description:
          "발가락 패드의 가는 털로 벽에 달라붙어, 대각선에 있는 다리를 번갈아 내디디며 걷는다. 벽에 붙은 발은 그 자리에 둔 채, 몸통과 꼬리를 좌우로 구부리며 몸을 앞으로 옮긴다. 눈꺼풀이 없어서 눈을 깜박이지 않는다.",
      },
      "eye-lick": {
        name: "눈 핥기",
        description:
          "눈꺼풀 대신 투명한 비늘이 눈을 덮고 있다. 눈을 깜박이는 대신 혀를 뻗어 눈을 닦아 낸다.",
      },
      ambush: {
        name: "벌레 기다리기",
        description:
          "밤에 불빛 근처의 벽에서 꼼짝하지 않고 기다리다가, 불빛에 모여든 벌레가 가까이 오면 발을 벽에 붙인 채 몸을 단숨에 뻗어 잡는다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Gecko japonés",
    behaviors: {
      "wall-walk": {
        name: "Caminar por la pared",
        description:
          "Se adhiere a la pared con los finos pelos de las almohadillas de los dedos y camina alternando las patas en diagonal. El pie adherido no se mueve de su sitio mientras el tronco y la cola se curvan de un lado a otro y el cuerpo avanza. No tiene párpados, así que nunca parpadea.",
      },
      "eye-lick": {
        name: "Lamerse el ojo",
        description:
          "En lugar de párpados, una escama transparente le cubre los ojos. Como no parpadea, saca la lengua y se limpia cada ojo con ella.",
      },
      ambush: {
        name: "Acechar insectos",
        description:
          "De noche permanece inmóvil en una pared cerca de una luz y, cuando se acerca un insecto atraído por ella, se abalanza sobre él sin despegar los pies de la pared.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Gecko du Japon",
    behaviors: {
      "wall-walk": {
        name: "Marcher sur un mur",
        description:
          "S’accroche au mur grâce aux poils fins de ses coussinets et marche en avançant tour à tour ses membres diagonaux. Un pied collé au mur reste en place, tandis que le tronc et la queue ondulent d’un côté à l’autre et que le corps avance. Sans paupières, il ne cligne jamais des yeux.",
      },
      "eye-lick": {
        name: "Se lécher l’œil",
        description:
          "Ses yeux sont recouverts d’une écaille transparente au lieu de paupières. Plutôt que de cligner des yeux, il sort la langue et nettoie chaque œil.",
      },
      ambush: {
        name: "Chasser à l’affût",
        description:
          "La nuit, il se tient immobile sur un mur près d’une lumière puis, les pieds toujours collés au mur, se jette sur un insecte attiré par la lumière dès que celui-ci s’approche.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Japanischer Hausgecko",
    behaviors: {
      "wall-walk": {
        name: "An der Wand laufen",
        description:
          "Haftet mit den feinen Härchen seiner Zehenpolster an der Wand und setzt beim Laufen abwechselnd die diagonal gegenüberliegenden Beine vor. Ein haftender Fuß bleibt an seiner Stelle, während sich Rumpf und Schwanz hin und her biegen und der Körper an ihm vorbeizieht. Er hat keine Augenlider und blinzelt daher nie.",
      },
      "eye-lick": {
        name: "Auge ablecken",
        description:
          "Statt Augenlidern bedeckt eine durchsichtige Schuppe die Augen. Anstatt zu blinzeln, streckt er die Zunge heraus und wischt die Augen damit sauber.",
      },
      ambush: {
        name: "Insekten auflauern",
        description:
          "Sitzt nachts reglos an einer Wand nahe einer Lampe. Kommt ein vom Licht angelocktes Insekt nahe genug, schnellt er vor, während die Füße weiter an der Wand haften.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Lagartixa-japonesa",
    behaviors: {
      "wall-walk": {
        name: "Andar na parede",
        description:
          "Agarra-se à parede com os pelos finos das almofadas dos dedos e anda alternando as patas em diagonal. A pata presa à parede não sai do lugar, enquanto o tronco e a cauda se curvam de um lado para o outro e o corpo avança. Não tem pálpebras, por isso nunca pisca.",
      },
      "eye-lick": {
        name: "Lamber o olho",
        description:
          "Seus olhos são cobertos por uma escama transparente, em vez de pálpebras. Em vez de piscar, estica a língua e limpa cada olho.",
      },
      ambush: {
        name: "Emboscar insetos",
        description:
          "À noite, fica imóvel em uma parede perto de uma luz; quando um inseto atraído pela luz chega perto, lança o corpo sobre ele, com as patas ainda presas à parede.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
