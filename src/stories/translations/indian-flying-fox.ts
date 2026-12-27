import type { INDIAN_FLYING_FOX_INFO } from "../../mammals/indian-flying-fox.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const indianFlyingFox: SpeciesTranslations<typeof INDIAN_FLYING_FOX_INFO> = {
  "zh-CN": {
    name: "印度狐蝠",
    behaviors: {
      "wing-spread": {
        name: "展开双翼",
        description: "倒挂在树枝上，张开双翼给自己扇风。随后用翼裹住身体，闭上眼睛，再重新展开。",
      },
      fan: {
        name: "用一侧的翼扇风",
        description: "一侧的翼收拢不动，另一侧横在腹部前，翼尖上下扇动。炎热的下午这样给身体降温。",
      },
      rest: {
        name: "裹在翼中休息",
        description: "用双翼裹住身体倒挂着，只露出脸。看看旁边，动动耳朵，然后闭着眼睛打哈欠。",
      },
    },
    morphs: { normal: "原色" },
  },
  ko: {
    name: "인도날여우박쥐",
    behaviors: {
      "wing-spread": {
        name: "날개 펼치기",
        description:
          "나뭇가지에 거꾸로 매달려 두 날개를 펴고 몸에 부채질한다. 날개로 몸을 감싸고 눈을 감았다가 다시 펼친다.",
      },
      fan: {
        name: "한쪽 날개로 부채질하기",
        description:
          "한쪽 날개는 접어 둔 채 다른 쪽을 배 앞에 펴고 끝을 위아래로 흔들어 부채질한다. 더운 오후에 몸을 식힌다.",
      },
      rest: {
        name: "날개로 몸을 감싸고 쉬기",
        description:
          "두 날개로 몸을 감싸고 얼굴만 내민 채 매달려 있다. 옆을 보며 귀를 움직이고, 눈을 감고 하품한다.",
      },
    },
    morphs: { normal: "노멀" },
  },
  es: {
    name: "Zorro volador de la India",
    behaviors: {
      "wing-spread": {
        name: "Desplegar las alas",
        description:
          "Cuelga boca abajo de una rama, abre las dos alas y se abanica con ellas. Luego se envuelve en ellas, cierra los ojos y las despliega de nuevo.",
      },
      fan: {
        name: "Abanicarse con un ala",
        description:
          "Mantiene un ala plegada y se abanica con la otra, extendida ante el vientre, moviendo la punta arriba y abajo. Así se refresca en las tardes calurosas.",
      },
      rest: {
        name: "Descansar envuelto en las alas",
        description:
          "Cuelga envuelto en las dos alas, solo con la cara fuera. Mira a un lado, mueve las orejas y bosteza con los ojos cerrados.",
      },
    },
    morphs: { normal: "Normal" },
  },
  fr: {
    name: "Renard volant d’Inde",
    behaviors: {
      "wing-spread": {
        name: "Déployer les ailes",
        description:
          "Suspendu à une branche, la tête en bas, il ouvre les deux ailes et s’évente avec elles. Il s’en enveloppe, ferme les yeux, puis les déploie à nouveau.",
      },
      fan: {
        name: "S’éventer d’une aile",
        description:
          "Garde une aile repliée et s’évente avec l’autre, tendue devant le ventre, dont la pointe monte et descend. Il se rafraîchit ainsi les après-midi de chaleur.",
      },
      rest: {
        name: "Se reposer enveloppé dans ses ailes",
        description:
          "Suspendu, enveloppé dans ses deux ailes, il ne laisse dépasser que la face. Il regarde de côté, remue les oreilles et bâille les yeux fermés.",
      },
    },
    morphs: { normal: "Normal" },
  },
  de: {
    name: "Indischer Riesenflughund",
    behaviors: {
      "wing-spread": {
        name: "Flügel ausbreiten",
        description:
          "Hängt kopfüber an einem Ast, öffnet beide Flügel und fächelt sich damit Luft zu. Er hüllt sich in sie ein, schließt die Augen und breitet sie wieder aus.",
      },
      fan: {
        name: "Mit einem Flügel fächeln",
        description:
          "Hält einen Flügel angelegt und fächelt sich mit dem anderen Luft zu: Er liegt quer vor dem Bauch, die Spitze schwingt auf und ab. So kühlt er sich an heißen Nachmittagen.",
      },
      rest: {
        name: "In die Flügel gehüllt ruhen",
        description:
          "Hängt in beide Flügel gehüllt, sodass nur das Gesicht herausschaut. Er blickt zur Seite, bewegt die Ohren und gähnt mit geschlossenen Augen.",
      },
    },
    morphs: { normal: "Normal" },
  },
  "pt-BR": {
    name: "Raposa-voadora-indiana",
    behaviors: {
      "wing-spread": {
        name: "Abrir as asas",
        description:
          "Pendurada de cabeça para baixo em um galho, abre as duas asas e se abana com elas. Depois envolve o corpo nelas, fecha os olhos e as abre de novo.",
      },
      fan: {
        name: "Abanar-se com uma asa",
        description:
          "Mantém uma asa dobrada e se abana com a outra, estendida diante da barriga, com a ponta subindo e descendo. Assim se refresca nas tardes quentes.",
      },
      rest: {
        name: "Descansar envolta nas asas",
        description:
          "Fica pendurada, envolta nas duas asas, só com o rosto para fora. Olha para o lado, mexe as orelhas e boceja de olhos fechados.",
      },
    },
    morphs: { normal: "Normal" },
  },
};
