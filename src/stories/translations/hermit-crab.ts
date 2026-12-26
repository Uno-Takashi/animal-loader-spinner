import type { HERMIT_CRAB_INFO } from "../../crustaceans/hermit-crab.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const hermitCrab: SpeciesTranslations<typeof HERMIT_CRAB_INFO> = {
  "zh-CN": {
    name: "盾螯陆寄居蟹",
    behaviors: {
      hide: {
        name: "躲进壳里",
        description: "察觉危险时把身体缩进壳里，用紫色的大螯堵住壳口。过一会儿再爬出来。",
      },
      walk: { name: "行走", description: "背着壳在陆地上行走。夏天，雌蟹会前往海边释放卵。" },
    },
    morphs: { adult: "成蟹", juvenile: "幼蟹" },
  },
  ko: {
    name: "캐리비안뭍집게",
    behaviors: {
      hide: {
        name: "껍데기 속으로 숨기",
        description:
          "위험을 느끼면 몸을 껍데기 속으로 집어넣고 커다란 보라색 집게발로 입구를 막는다. 잠시 뒤 다시 밖으로 나온다.",
      },
      walk: {
        name: "걷기",
        description:
          "껍데기를 등에 지고 땅 위를 걷는다. 여름에는 암컷이 알을 풀어놓으러 바다까지 이동한다.",
      },
    },
    morphs: { adult: "성체", juvenile: "유체" },
  },
  es: {
    name: "Cangrejo ermitaño caribeño",
    behaviors: {
      hide: {
        name: "Esconderse en la concha",
        description:
          "Cuando percibe un peligro, mete el cuerpo en la concha y cierra la entrada con su gran pinza morada. Al cabo de un rato vuelve a salir.",
      },
      walk: {
        name: "Caminar",
        description:
          "Camina por tierra con la concha a cuestas. En verano, las hembras viajan hasta el mar para soltar los huevos.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Bernard-l’hermite terrestre des Caraïbes",
    behaviors: {
      hide: {
        name: "Se cacher dans sa coquille",
        description:
          "Lorsqu’il perçoit un danger, il rentre le corps dans sa coquille et en ferme l’entrée avec sa grosse pince violette. Il ressort au bout d’un moment.",
      },
      walk: {
        name: "Marcher",
        description:
          "Marche sur la terre ferme, sa coquille sur le dos. En été, les femelles rejoignent la mer pour y libérer leurs œufs.",
      },
    },
    morphs: { adult: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Karibik-Landeinsiedlerkrebs",
    behaviors: {
      hide: {
        name: "Sich ins Schneckenhaus zurückziehen",
        description:
          "Bei Gefahr zieht er den Körper ins Schneckenhaus zurück und verschließt den Eingang mit seiner großen violetten Schere. Nach einer Weile kommt er wieder heraus.",
      },
      walk: {
        name: "Gehen",
        description:
          "Geht mit dem Schneckenhaus auf dem Rücken über Land. Im Sommer wandern die Weibchen zum Meer, um dort ihre Eier freizusetzen.",
      },
    },
    morphs: { adult: "Ausgewachsen", juvenile: "Jungtier" },
  },
  "pt-BR": {
    name: "Caranguejo-eremita-do-caribe",
    behaviors: {
      hide: {
        name: "Esconder-se na concha",
        description:
          "Ao perceber perigo, recolhe o corpo na concha e fecha a entrada com sua grande pinça roxa. Depois de um tempo, sai de novo.",
      },
      walk: {
        name: "Andar",
        description:
          "Anda em terra firme com a concha nas costas. No verão, as fêmeas viajam até o mar para liberar os ovos.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
};
