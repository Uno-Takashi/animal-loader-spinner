import type { JAPANESE_SKINK_INFO } from "../../reptiles/japanese-skink.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const japaneseSkink: SpeciesTranslations<typeof JAPANESE_SKINK_INFO> = {
  "zh-CN": {
    name: "日本石龙子",
    behaviors: {
      dart: {
        name: "疾行躲藏",
        description:
          "受惊时，身体和尾巴左右扭动，迅速而敏捷地冲向隐蔽处。幼体亮蓝色的尾巴拖在身后，格外醒目。",
      },
      "tail-autotomy": {
        name: "断尾",
        description:
          "遭到攻击时自行断尾，迅速逃走。断下的尾巴会继续扭动一段时间，吸引捕食者的注意。",
      },
      bask: {
        name: "晒太阳",
        description:
          "晴天时来到石墙和开阔的地面上，静静趴着晒暖身体，同时留意四周，随时准备逃向隐蔽处。",
      },
    },
    morphs: { juvenile: "幼体", "adult-female": "成年雌性", "adult-male": "成年雄性" },
  },
  ko: {
    name: "일본도마뱀",
    behaviors: {
      dart: {
        name: "재빨리 숨기",
        description:
          "놀라면 몸과 꼬리를 좌우로 구부리며 날쌔게 달려 숨을 곳으로 달아난다. 어린 개체는 선명한 파란색 꼬리가 뒤따르며 눈에 띈다.",
      },
      "tail-autotomy": {
        name: "꼬리 끊기",
        description:
          "공격을 받으면 꼬리를 스스로 끊고 재빨리 달아난다. 끊어진 꼬리는 한동안 계속 펄떡거리며 포식자의 주의를 끈다.",
      },
      bask: {
        name: "일광욕하기",
        description:
          "맑은 날 돌담이나 탁 트인 땅에 나와 가만히 엎드려 몸을 덥힌다. 주위를 살피다가 놀라면 곧바로 숨을 곳으로 달아난다.",
      },
    },
    morphs: { juvenile: "유체", "adult-female": "암컷 성체", "adult-male": "수컷 성체" },
  },
  es: {
    name: "Escinco japonés de cinco líneas",
    behaviors: {
      dart: {
        name: "Correr a esconderse",
        description:
          "Cuando se asusta, corre a refugiarse, rápido y ágil, ondulando el cuerpo y la cola de un lado a otro. En los juveniles, la cola de color azul vivo destaca por detrás.",
      },
      "tail-autotomy": {
        name: "Desprenderse de la cola",
        description:
          "Cuando lo atacan, se desprende de la cola y huye a toda prisa. La cola suelta sigue agitándose un rato y mantiene ocupada la atención del depredador.",
      },
      bask: {
        name: "Tomar el sol",
        description:
          "Los días soleados sale a muros de piedra y terrenos abiertos y se queda quieto para calentarse, atento a su alrededor y listo para correr a refugiarse.",
      },
    },
    morphs: { juvenile: "Juvenil", "adult-female": "Hembra adulta", "adult-male": "Macho adulto" },
  },
  fr: {
    name: "Scinque du Japon",
    behaviors: {
      dart: {
        name: "Filer à l’abri",
        description:
          "Surpris, il file se mettre à l’abri, rapide et agile, le corps et la queue ondulant d’un côté à l’autre. Chez les jeunes, la queue bleu vif traîne derrière.",
      },
      "tail-autotomy": {
        name: "Abandonner sa queue",
        description:
          "Attaqué, il se sépare de sa queue et s’enfuit. La queue détachée continue de s’agiter un moment et retient l’attention du prédateur.",
      },
      bask: {
        name: "Se chauffer au soleil",
        description:
          "Les jours de beau temps, il sort sur les murs de pierre et les terrains dégagés et reste immobile pour se réchauffer, en surveillant les alentours, prêt à filer à l’abri.",
      },
    },
    morphs: { juvenile: "Juvénile", "adult-female": "Femelle adulte", "adult-male": "Mâle adulte" },
  },
  de: {
    name: "Japanischer Fünfstreifenskink",
    behaviors: {
      dart: {
        name: "In Deckung huschen",
        description:
          "Huscht aufgeschreckt schnell und wendig in Deckung, wobei sich Körper und Schwanz hin und her schlängeln. Bei Jungtieren zieht der leuchtend blaue Schwanz hinterher.",
      },
      "tail-autotomy": {
        name: "Schwanz abwerfen",
        description:
          "Wirft bei einem Angriff den Schwanz ab und huscht davon. Der abgeworfene Schwanz zappelt noch eine Weile weiter und lenkt den Fressfeind ab.",
      },
      bask: {
        name: "Sich sonnen",
        description:
          "Kommt an sonnigen Tagen auf Steinmauern und offene Flächen und liegt still, um sich aufzuwärmen. Dabei beobachtet er die Umgebung, jederzeit bereit, in Deckung zu flüchten.",
      },
    },
    morphs: {
      juvenile: "Jungtier",
      "adult-female": "Erwachsenes Weibchen",
      "adult-male": "Erwachsenes Männchen",
    },
  },
  "pt-BR": {
    name: "Lagarto-japonês-de-cinco-linhas",
    behaviors: {
      dart: {
        name: "Correr para o abrigo",
        description:
          "Quando se assusta, corre para se esconder, rápido e ágil, com o corpo e a cauda serpenteando de um lado para o outro. Nos juvenis, a cauda, de um azul vivo, chama a atenção logo atrás.",
      },
      "tail-autotomy": {
        name: "Soltar a cauda",
        description:
          "Quando atacado, solta a própria cauda e foge em disparada. A cauda solta continua se debatendo por algum tempo e prende a atenção do predador.",
      },
      bask: {
        name: "Tomar sol",
        description:
          "Em dias ensolarados, sai para muros de pedra e terrenos abertos e fica parado para se aquecer, observando os arredores, pronto para correr até um esconderijo.",
      },
    },
    morphs: { juvenile: "Juvenil", "adult-female": "Fêmea adulta", "adult-male": "Macho adulto" },
  },
};
