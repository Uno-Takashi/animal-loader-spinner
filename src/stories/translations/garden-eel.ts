import type { GARDEN_EEL_INFO } from "../../fishes/garden-eel.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const gardenEel: SpeciesTranslations<typeof GARDEN_EEL_INFO> = {
  "zh-CN": {
    name: "哈氏异康吉鳗（花园鳗）",
    behaviors: {
      retreat: {
        name: "缩进洞穴",
        description: "受惊时尾部先行，迅速缩回沙中的洞穴。危险过去后，再小心翼翼地慢慢探出头来。",
      },
      feed: {
        name: "摇摆觅食",
        description: "身体下部留在洞穴里，成群地随波摇摆，张开嘴扑向漂来的浮游动物。",
      },
      brace: {
        name: "顶住强流",
        description: "水流变强时，身体部分缩入洞穴并弯曲，以减小水的阻力。",
      },
    },
    morphs: { normal: "原色（成鱼）", juvenile: "幼鱼" },
  },
  ko: {
    name: "정원장어",
    behaviors: {
      retreat: {
        name: "굴속으로 숨기",
        description:
          "놀라면 꼬리부터 재빨리 굴속으로 들어간다. 위험이 지나가면 조심스럽게 천천히 머리를 내민다.",
      },
      feed: {
        name: "흔들리며 먹기",
        description:
          "몸 아래쪽을 굴에 넣은 채 무리 지어 흔들리다가, 떠내려오는 동물플랑크톤에 입을 벌리고 달려든다.",
      },
      brace: {
        name: "센 물살 견디기",
        description: "물살이 세지면 굴속으로 조금 들어가 몸을 구부려 물의 저항을 줄인다.",
      },
    },
    morphs: { normal: "노멀(성어)", juvenile: "치어" },
  },
  es: {
    name: "Anguila jardinera moteada",
    behaviors: {
      retreat: {
        name: "Esconderse en la madriguera",
        description:
          "Cuando se asusta, se mete rápidamente en su madriguera, con la cola por delante. Pasado el peligro, vuelve a asomar la cabeza despacio y con cautela.",
      },
      feed: {
        name: "Mecerse y comer",
        description:
          "Se mece en grupo con la parte inferior del cuerpo en la madriguera y se lanza con la boca abierta sobre el zooplancton que pasa a la deriva.",
      },
      brace: {
        name: "Resistir una corriente fuerte",
        description:
          "Cuando la corriente aumenta, se hunde en parte en su madriguera y curva el cuerpo, lo que reduce la resistencia del agua.",
      },
    },
    morphs: { normal: "Normal (adulto)", juvenile: "Juvenil" },
  },
  fr: {
    name: "Hétérocongre tacheté",
    behaviors: {
      retreat: {
        name: "Se retirer dans son terrier",
        description:
          "Alarmé, il se retire rapidement dans son terrier, la queue la première. Le danger passé, il ressort la tête lentement et avec prudence.",
      },
      feed: {
        name: "Onduler et se nourrir",
        description:
          "Ondule en groupe, le bas du corps dans son terrier, et se jette gueule ouverte sur le zooplancton qui passe à la dérive.",
      },
      brace: {
        name: "Résister à un courant fort",
        description:
          "Quand le courant forcit, il s’enfonce en partie dans son terrier et courbe le corps, ce qui réduit la traînée.",
      },
    },
    morphs: { normal: "Normal (adulte)", juvenile: "Juvénile" },
  },
  de: {
    name: "Ohrfleck-Röhrenaal",
    behaviors: {
      retreat: {
        name: "Rückzug in die Röhre",
        description:
          "Bei Gefahr zieht er sich schnell mit dem Schwanz voran in seine Röhre zurück. Ist die Gefahr vorbei, streckt er vorsichtig und langsam wieder den Kopf heraus.",
      },
      feed: {
        name: "Wiegen und Fressen",
        description:
          "Wiegt sich in der Gruppe, den unteren Teil des Körpers in der Röhre, und stößt mit offenem Maul nach vorbeitreibendem Zooplankton.",
      },
      brace: {
        name: "Starker Strömung standhalten",
        description:
          "Bei stärkerer Strömung sinkt er ein Stück in seine Röhre und krümmt den Körper, was den Strömungswiderstand verringert.",
      },
    },
    morphs: { normal: "Normal (ausgewachsen)", juvenile: "Jungfisch" },
  },
  "pt-BR": {
    name: "Enguia-de-jardim-pintada",
    behaviors: {
      retreat: {
        name: "Recolher-se na toca",
        description:
          "Quando se assusta, recolhe-se rapidamente na toca, com a cauda primeiro. Passado o perigo, volta a pôr a cabeça para fora devagar e com cautela.",
      },
      feed: {
        name: "Balançar e comer",
        description:
          "Balança em grupo com a parte de baixo do corpo na toca e avança de boca aberta sobre o zooplâncton que passa à deriva.",
      },
      brace: {
        name: "Resistir à correnteza forte",
        description:
          "Quando a correnteza aumenta, afunda parcialmente na toca e curva o corpo, o que reduz o arrasto.",
      },
    },
    morphs: { normal: "Normal (adulto)", juvenile: "Juvenil" },
  },
};
