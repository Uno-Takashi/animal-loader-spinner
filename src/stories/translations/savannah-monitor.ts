import type { SAVANNAH_MONITOR_INFO } from "../../reptiles/savannah-monitor.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const savannahMonitor: SpeciesTranslations<typeof SAVANNAH_MONITOR_INFO> = {
  "zh-CN": {
    name: "草原巨蜥",
    behaviors: {
      walk: {
        name: "吐舌行走",
        description:
          "行走时躯干左右弯曲，处于对角的前后肢同时迈步，并吞吐像蛇一样分叉的淡蓝色舌头探查气味。",
      },
      "tail-lash": {
        name: "甩尾防御",
        description:
          "被逼到绝路时，它会站定不退，发出响亮的嘶嘶声，左右猛甩尾巴，随时准备抽打对方。",
      },
      dig: {
        name: "挖洞",
        description:
          "用短而有力的前肢左右交替刨土。它会在洞穴中躲过一天中最热的时段，雌性还会自己挖产卵的洞。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "사바나왕도마뱀",
    behaviors: {
      walk: {
        name: "혀 날름거리며 걷기",
        description:
          "몸통을 좌우로 구부리고 대각선에 있는 다리를 함께 내디디며 걷는다. 뱀처럼 두 갈래로 갈라진 푸르스름한 혀를 날름거려 냄새를 맡는다.",
      },
      "tail-lash": {
        name: "꼬리 휘두르며 위협하기",
        description:
          "궁지에 몰리면 달아나지 않고 버티면서, 쉭쉭 큰 소리를 내고 꼬리를 좌우로 거세게 휘두르며 상대를 후려칠 태세를 취한다.",
      },
      dig: {
        name: "굴 파기",
        description:
          "짧고 힘센 앞다리로 흙을 번갈아 긁어낸다. 하루 중 가장 더운 시간에는 굴에 숨어 지내며, 암컷은 알을 낳을 구멍도 스스로 판다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Varano de sabana",
    behaviors: {
      walk: {
        name: "Caminar sacando la lengua",
        description:
          "Camina curvando el tronco de un lado a otro y moviendo a la vez las patas en diagonal, mientras saca y mete una lengua azulada y bífida, como la de una serpiente, para captar olores.",
      },
      "tail-lash": {
        name: "Defenderse a coletazos",
        description:
          "Cuando se ve acorralado, planta cara, bufa con fuerza y agita la cola de un lado a otro, listo para golpear.",
      },
      dig: {
        name: "Excavar",
        description:
          "Aparta la tierra con las patas delanteras, cortas y potentes, primero una y luego la otra. Se refugia en madrigueras durante las horas de más calor, y las hembras excavan sus propios nidos.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Varan des savanes",
    behaviors: {
      walk: {
        name: "Marcher en dardant la langue",
        description:
          "Marche en ondulant le tronc d’un côté à l’autre, les membres diagonaux avançant ensemble, et darde une langue bleuâtre et fourchue, semblable à celle d’un serpent, pour capter les odeurs.",
      },
      "tail-lash": {
        name: "Se défendre à coups de queue",
        description:
          "Acculé, il tient bon, siffle bruyamment et agite violemment la queue d’un côté à l’autre, prêt à frapper.",
      },
      dig: {
        name: "Creuser",
        description:
          "Racle la terre avec ses pattes avant courtes et puissantes, l’une après l’autre. Il s’abrite dans des terriers aux heures les plus chaudes, et les femelles creusent elles-mêmes leur nid.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Steppenwaran",
    behaviors: {
      walk: {
        name: "Züngelnd laufen",
        description:
          "Läuft mit seitlich schlängelndem Rumpf und setzt die diagonal gegenüberliegenden Beine gemeinsam vor. Dabei züngelt er mit seiner gespaltenen, schlangenartigen, bläulichen Zunge, um Gerüche zu prüfen.",
      },
      "tail-lash": {
        name: "Drohend mit dem Schwanz schlagen",
        description:
          "Weicht in die Enge getrieben nicht zurück, faucht laut und schlägt den Schwanz heftig hin und her, bereit, den Angreifer zu treffen.",
      },
      dig: {
        name: "Graben",
        description:
          "Scharrt mit den kurzen, kräftigen Vorderbeinen abwechselnd Erde weg. Die heißesten Stunden verbringt er in Erdhöhlen, und die Weibchen graben ihre Nisthöhlen selbst.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Varano-da-savana",
    behaviors: {
      walk: {
        name: "Andar dardejando a língua",
        description:
          "Anda curvando o tronco de um lado para o outro e movendo juntas as patas em diagonal, enquanto projeta e recolhe a língua azulada e bifurcada, como a de uma serpente, para sondar os cheiros.",
      },
      "tail-lash": {
        name: "Chicotear com a cauda",
        description:
          "Quando encurralado, não recua: sibila alto e agita a cauda com força de um lado para o outro, pronto para golpear.",
      },
      dig: {
        name: "Cavar",
        description:
          "Retira a terra com as patas dianteiras, curtas e fortes, uma depois da outra. Abriga-se em tocas nas horas mais quentes, e as fêmeas cavam os próprios ninhos.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
