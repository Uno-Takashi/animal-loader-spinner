import type { EARTH_TIGER_INFO } from "../../arachnids/earth-tiger.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const earthTiger: SpeciesTranslations<typeof EARTH_TIGER_INFO> = {
  "zh-CN": {
    name: "泰国金属蓝",
    behaviors: {
      emerge: {
        name: "出洞",
        description:
          "一生大部分时间待在自己挖的洞穴里。察觉到附近有猎物时会从洞中出来，然后再退回洞里。",
      },
      dig: {
        name: "挖洞",
        description: "挖洞时把土团成小球推到洞外，洞口周围有时会散落着几个土球。",
      },
      walk: {
        name: "爬行",
        description: "夜间活跃时，有时会在洞穴附近走动寻找猎物。",
      },
    },
    morphs: { normal: "原色（雌性）", "mature-male": "成年雄性" },
  },
  ko: {
    name: "코발트블루 타란툴라",
    behaviors: {
      emerge: {
        name: "굴에서 나오기",
        description:
          "일생의 대부분을 스스로 판 굴에서 지낸다. 가까이에 먹이가 있는 기척을 느끼면 굴에서 나왔다가 다시 안으로 물러난다.",
      },
      dig: {
        name: "굴 파기",
        description:
          "굴을 팔 때 흙을 공처럼 뭉쳐 밖으로 밀어낸다. 굴 입구 둘레에 흙 뭉치가 몇 개 굴러다니기도 한다.",
      },
      walk: {
        name: "걷기",
        description: "활발해지는 밤에는 굴 근처를 돌아다니며 먹이를 찾기도 한다.",
      },
    },
    morphs: { normal: "노멀(암컷)", "mature-male": "수컷 성체" },
  },
  es: {
    name: "Tarántula azul cobalto",
    behaviors: {
      emerge: {
        name: "Salir de la madriguera",
        description:
          "Pasa la mayor parte de su vida en una madriguera que ella misma ha excavado. Sale cuando percibe una presa cerca y vuelve a retirarse dentro.",
      },
      dig: {
        name: "Excavar",
        description:
          "Al excavar su madriguera, amasa la tierra en bolas y las empuja hacia fuera. A veces quedan algunas alrededor de la entrada.",
      },
      walk: {
        name: "Caminar",
        description:
          "De noche, cuando está activa, a veces deambula cerca de su madriguera en busca de presas.",
      },
    },
    morphs: { normal: "Normal (hembra)", "mature-male": "Macho adulto" },
  },
  fr: {
    name: "Mygale bleu cobalt",
    behaviors: {
      emerge: {
        name: "Sortir du terrier",
        description:
          "Passe la plus grande partie de sa vie dans un terrier qu’elle a creusé elle-même. Elle en sort quand elle perçoit une proie à proximité, puis s’y retire de nouveau.",
      },
      dig: {
        name: "Creuser",
        description:
          "Quand elle creuse son terrier, elle roule la terre en boules et les pousse dehors. Il en reste parfois quelques-unes autour de l’entrée.",
      },
      walk: {
        name: "Marcher",
        description:
          "La nuit, quand elle est active, il lui arrive de rôder près de son terrier à la recherche de proies.",
      },
    },
    morphs: { normal: "Normal (femelle)", "mature-male": "Mâle adulte" },
  },
  de: {
    name: "Kobaltblaue Vogelspinne",
    behaviors: {
      emerge: {
        name: "Hervorkommen",
        description:
          "Verbringt den größten Teil ihres Lebens in einer selbst gegrabenen Wohnröhre. Sie kommt heraus, wenn sie Beute in der Nähe wahrnimmt, und zieht sich wieder in die Röhre zurück.",
      },
      dig: {
        name: "Graben",
        description:
          "Beim Graben ihrer Wohnröhre rollt sie die Erde zu Kugeln und schiebt sie hinaus. Um den Eingang liegen manchmal einige davon.",
      },
      walk: {
        name: "Laufen",
        description:
          "Nachts, wenn sie aktiv ist, streift sie manchmal auf Beutesuche in der Nähe ihrer Wohnröhre umher.",
      },
    },
    morphs: { normal: "Normal (Weibchen)", "mature-male": "Adultes Männchen" },
  },
  "pt-BR": {
    name: "Tarântula-azul-cobalto",
    behaviors: {
      emerge: {
        name: "Sair da toca",
        description:
          "Passa a maior parte da vida em uma toca que ela mesma cavou. Sai quando percebe uma presa por perto e volta a se recolher na toca.",
      },
      dig: {
        name: "Cavar",
        description:
          "Ao cavar a toca, enrola a terra em bolas e as empurra para fora. Às vezes algumas ficam em volta da entrada.",
      },
      walk: {
        name: "Andar",
        description:
          "À noite, quando está ativa, às vezes perambula perto da toca em busca de presas.",
      },
    },
    morphs: { normal: "Normal (fêmea)", "mature-male": "Macho adulto" },
  },
};
