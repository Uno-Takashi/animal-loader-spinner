import type { GREAT_WHITE_SHARK_INFO } from "../../fishes/great-white-shark.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const greatWhiteShark: SpeciesTranslations<typeof GREAT_WHITE_SHARK_INFO> = {
  "zh-CN": {
    name: "大白鲨",
    behaviors: {
      "swim-glide": {
        name: "摆尾上升，滑行下潜",
        description: "左右摆动尾鳍，向上游动；下潜时停止摆尾，滑行下沉。这样比水平游动更省力。",
      },
      "spy-hop": {
        name: "浮窥",
        description: "把头探出水面，观察水面上的东西。它是好奇心很强的鲨鱼，视力也很好。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "백상아리",
    behaviors: {
      "swim-glide": {
        name: "헤엄쳐 오르고 활강하기",
        description:
          "꼬리지느러미를 좌우로 저어 위로 헤엄치고, 내려갈 때는 꼬리를 멈춘 채 미끄러지듯 가라앉는다. 수평으로 헤엄치는 것보다 힘이 덜 든다.",
      },
      "spy-hop": {
        name: "스파이호핑",
        description:
          "머리를 물 밖으로 내밀어 물 위에 있는 것을 살펴본다. 호기심이 많고 시력도 좋은 상어다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Tiburón blanco",
    behaviors: {
      "swim-glide": {
        name: "Subir nadando y bajar planeando",
        description:
          "Sube batiendo la cola de lado a lado; luego la deja quieta y baja planeando. Así gasta menos energía que nadando en horizontal.",
      },
      "spy-hop": {
        name: "Espionaje",
        description:
          "Saca la cabeza del agua para mirar algo que hay por encima. Es un tiburón curioso y con buena vista.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Grand requin blanc",
    behaviors: {
      "swim-glide": {
        name: "Monter en nageant, descendre en planant",
        description:
          "Monte en battant de la queue d’un côté à l’autre, puis cesse de battre et descend en planant. Il dépense ainsi moins d’énergie qu’en nageant à l’horizontale.",
      },
      "spy-hop": {
        name: "Espionnage",
        description:
          "Sort la tête de l’eau pour regarder quelque chose au-dessus de la surface. C’est un requin curieux, doté d’une bonne vue.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Weißer Hai",
    behaviors: {
      "swim-glide": {
        name: "Hochschwimmen und Hinabgleiten",
        description:
          "Schwimmt mit seitlichen Schwanzschlägen nach oben, hält dann den Schwanz still und gleitet hinab. Das kostet ihn weniger Energie als waagerechtes Schwimmen.",
      },
      "spy-hop": {
        name: "Spyhopping",
        description:
          "Hebt den Kopf aus dem Wasser, um etwas über der Oberfläche anzusehen. Er ist ein neugieriger Hai mit guten Augen.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Tubarão-branco",
    behaviors: {
      "swim-glide": {
        name: "Subir nadando e descer planando",
        description:
          "Sobe batendo a cauda de um lado para o outro; depois para de bater e desce planando. Assim gasta menos energia do que nadando na horizontal.",
      },
      "spy-hop": {
        name: "Espiar",
        description:
          "Põe a cabeça para fora da água para olhar algo acima da superfície. É um tubarão curioso e com boa visão.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
