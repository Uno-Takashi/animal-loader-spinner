import type { RED_SQUIRREL_INFO } from "../../mammals/red-squirrel.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redSquirrel: SpeciesTranslations<typeof RED_SQUIRREL_INFO> = {
  "zh-CN": {
    name: "欧亚红松鼠",
    behaviors: {
      "strip-cone": {
        name: "啃松果",
        description:
          "用两只前爪捧着松果，在嘴边一边转动，一边用牙齿剥下鳞片，吃里面的种子。剥下的鳞片掉到地上。",
      },
      bury: {
        name: "埋坚果",
        description:
          "把叼来的坚果埋起来：用前爪挖土，用吻部把坚果顶进土里，再用前爪拨土盖上并压实。它常常在盖土之前又把坚果叼起来，另找地方。",
      },
    },
    morphs: { red: "红色", brown: "棕色", black: "黑色" },
  },
  ko: {
    name: "청설모",
    behaviors: {
      "strip-cone": {
        name: "솔방울 갉기",
        description:
          "두 앞발로 솔방울을 쥐고 입가에서 돌리면서 이빨로 비늘조각을 떼어 내고 속의 씨를 먹는다. 떼어 낸 비늘조각은 땅으로 떨어진다.",
      },
      bury: {
        name: "열매 묻기",
        description:
          "물고 온 열매를 묻는다. 앞발로 땅을 파고 주둥이로 열매를 밀어 넣은 뒤, 앞발로 흙을 덮고 눌러 다진다. 흙을 덮기 전에 열매를 다시 물고 다른 곳을 찾는 일도 많다.",
      },
    },
    morphs: { red: "붉은색", brown: "갈색", black: "검은색" },
  },
  es: {
    name: "Ardilla roja",
    behaviors: {
      "strip-cone": {
        name: "Roer una piña",
        description:
          "Sujeta una piña con las dos patas delanteras, la gira junto a la boca y arranca las escamas con los dientes para comerse los piñones. Las escamas caen al suelo.",
      },
      bury: {
        name: "Enterrar una nuez",
        description:
          "Entierra la nuez que ha traído: cava con las patas delanteras, la empuja hacia dentro con el hocico, la cubre de tierra y apisona el suelo. Muchas veces recoge de nuevo la nuez antes de cubrirla y busca otro sitio.",
      },
    },
    morphs: { red: "Rojo", brown: "Marrón", black: "Negro" },
  },
  fr: {
    name: "Écureuil roux",
    behaviors: {
      "strip-cone": {
        name: "Ronger un cône",
        description:
          "Tient un cône entre ses deux pattes avant, le fait tourner contre sa bouche et en arrache les écailles avec les dents pour manger les graines. Les écailles tombent au sol.",
      },
      bury: {
        name: "Enterrer une noisette",
        description:
          "Enterre la noisette qu’il a apportée : il creuse avec les pattes avant, l’enfonce du museau, la recouvre de terre et tasse le sol. Souvent, il reprend la noisette avant de la recouvrir et cherche un autre endroit.",
      },
    },
    morphs: { red: "Roux", brown: "Brun", black: "Noir" },
  },
  de: {
    name: "Eurasisches Eichhörnchen",
    behaviors: {
      "strip-cone": {
        name: "Zapfen schälen",
        description:
          "Hält einen Zapfen in beiden Vorderpfoten, dreht ihn am Maul und reißt mit den Zähnen die Schuppen ab, um an die Samen zu kommen. Die Schuppen fallen zu Boden.",
      },
      bury: {
        name: "Nuss vergraben",
        description:
          "Vergräbt die mitgebrachte Nuss: Es scharrt mit den Vorderpfoten, stößt die Nuss mit der Schnauze in den Boden, schiebt Erde darüber und drückt sie fest. Oft nimmt es die Nuss vor dem Zudecken wieder auf und sucht eine andere Stelle.",
      },
    },
    morphs: { red: "Rot", brown: "Braun", black: "Schwarz" },
  },
  "pt-BR": {
    name: "Esquilo-vermelho-eurasiático",
    behaviors: {
      "strip-cone": {
        name: "Roer uma pinha",
        description:
          "Segura uma pinha com as duas patas dianteiras, gira-a junto à boca e arranca as escamas com os dentes para comer as sementes. As escamas caem no chão.",
      },
      bury: {
        name: "Enterrar uma noz",
        description:
          "Enterra a noz que trouxe: cava com as patas dianteiras, empurra a noz para dentro com o focinho, cobre com terra e compacta o solo. Muitas vezes, pega a noz de volta antes de cobri-la e procura outro lugar.",
      },
    },
    morphs: { red: "Vermelho", brown: "Marrom", black: "Preto" },
  },
};
