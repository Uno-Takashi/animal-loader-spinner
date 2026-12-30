import type { GREAT_WHITE_PELICAN_INFO } from "../../birds/great-white-pelican.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const greatWhitePelican: SpeciesTranslations<typeof GREAT_WHITE_PELICAN_INFO> = {
  "zh-CN": {
    name: "白鹈鹕",
    behaviors: {
      scoop: {
        name: "用喉囊捞鱼",
        description:
          "捕鱼的动作：伸长脖子把喙探进水里，下喙下面的喉囊像渔网一样鼓起来。抬起头时，喉囊收缩，水随之流出；最后喙向上一扬，把留下的鱼咽下去。",
      },
      yawn: {
        name: "打哈欠",
        description:
          "把头缩到背上，喙张得大大的，喉囊翻过来，露出粉红色的内侧。接着伸长脖子，再一次张开喙，喉囊垂在下面。",
      },
    },
    morphs: { adult: "成鸟", breeding: "繁殖期成鸟", juvenile: "幼鸟" },
  },
  ko: {
    name: "큰사다새",
    behaviors: {
      scoop: {
        name: "주머니로 물고기 잡기",
        description:
          "물고기를 잡는 동작. 목을 뻗어 부리를 물속에 넣으면 아랫부리에 달린 주머니가 그물처럼 부풀어 오른다. 머리를 들면 주머니가 줄어들면서 물이 흘러나오고, 마지막에 부리를 치켜들어 남은 물고기를 삼킨다.",
      },
      yawn: {
        name: "하품",
        description:
          "머리를 등 위로 당기고 부리를 크게 벌려, 주머니를 뒤집어 분홍빛 안쪽을 드러낸다. 이어서 목을 뻗고, 주머니를 늘어뜨린 채 부리를 한 번 더 벌린다.",
      },
    },
    morphs: { adult: "성조", breeding: "번식기 성조", juvenile: "유조" },
  },
  es: {
    name: "Pelícano común",
    behaviors: {
      scoop: {
        name: "Pescar con la bolsa",
        description:
          "Así pesca: estira el cuello y mete el pico en el agua, donde la bolsa de la mandíbula inferior se hincha como una red. Al levantar la cabeza, la bolsa se encoge y el agua sale; luego alza el pico para tragar el pez.",
      },
      yawn: {
        name: "Bostezo",
        description:
          "Recoge la cabeza sobre el dorso, abre mucho el pico y vuelve la bolsa del revés, mostrando su interior rosado. Después estira el cuello y abre el pico otra vez, con la bolsa colgando.",
      },
    },
    morphs: { adult: "Adulto", breeding: "Adulto en época de cría", juvenile: "Juvenil" },
  },
  fr: {
    name: "Pélican blanc",
    behaviors: {
      scoop: {
        name: "Pêcher avec la poche",
        description:
          "C’est ainsi qu’il pêche : il tend le cou et plonge le bec dans l’eau, où la poche de la mandibule inférieure se gonfle comme un filet. Quand la tête remonte, la poche se rétracte et l’eau s’écoule ; puis il lève le bec pour avaler le poisson.",
      },
      yawn: {
        name: "Bâillement",
        description:
          "Ramène la tête sur le dos, ouvre grand le bec et retourne la poche, montrant son intérieur rose. Puis il tend le cou et ouvre le bec encore une fois, la poche pendante.",
      },
    },
    morphs: { adult: "Adulte", breeding: "Adulte nuptial", juvenile: "Juvénile" },
  },
  de: {
    name: "Rosapelikan",
    behaviors: {
      scoop: {
        name: "Mit dem Kehlsack fischen",
        description:
          "So fischt er: Er streckt den Hals und taucht den Schnabel ins Wasser, wo sich der Kehlsack am Unterschnabel wie ein Netz füllt. Hebt sich der Kopf, zieht sich der Kehlsack zusammen und das Wasser läuft ab; dann hebt er den Schnabel und schluckt den Fisch.",
      },
      yawn: {
        name: "Gähnen",
        description:
          "Zieht den Kopf auf den Rücken zurück, öffnet den Schnabel weit und stülpt den Kehlsack um, sodass die rosa Innenseite zu sehen ist. Dann streckt er den Hals und öffnet den Schnabel noch einmal, mit herabhängendem Kehlsack.",
      },
    },
    morphs: { adult: "Altvogel", breeding: "Altvogel in der Brutzeit", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Pelicano-branco",
    behaviors: {
      scoop: {
        name: "Pescar com a bolsa",
        description:
          "É assim que pesca: estica o pescoço e mergulha o bico na água, onde a bolsa da mandíbula inferior incha como uma rede. Quando a cabeça sobe, a bolsa encolhe e a água escorre; depois ergue o bico para engolir o peixe.",
      },
      yawn: {
        name: "Bocejo",
        description:
          "Puxa a cabeça para cima do dorso, abre bem o bico e vira a bolsa do avesso, mostrando o interior rosado. Depois estica o pescoço e abre o bico mais uma vez, com a bolsa pendurada.",
      },
    },
    morphs: { adult: "Adulto", breeding: "Adulto em época reprodutiva", juvenile: "Juvenil" },
  },
};
