import type { FIDDLER_CRAB_INFO } from "../../crustaceans/fiddler-crab.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const fiddlerCrab: SpeciesTranslations<typeof FIDDLER_CRAB_INFO> = {
  "zh-CN": {
    name: "环纹南方招潮",
    behaviors: {
      wave: {
        name: "挥动大螯",
        description:
          "雄蟹把巨大的螯向侧面挥出，高高举起，再收回到脸前。这是求偶行为：接受求爱的雌蟹会跟着它进入洞穴。",
      },
      feed: {
        name: "进食",
        description: "用小螯一点点夹起泥沙送进嘴里。进食时不使用巨大的螯。",
      },
    },
    morphs: { normal: "原色", blue: "蓝纹", pale: "浅色" },
  },
  ko: {
    name: "농게류",
    behaviors: {
      wave: {
        name: "집게발 흔들기",
        description:
          "수컷은 거대한 집게발을 옆으로 휘둘러 높이 들어 올린 뒤 얼굴 앞으로 되돌린다. 구애 행동으로, 구애를 받아들인 암컷은 수컷을 따라 굴로 들어간다.",
      },
      feed: {
        name: "먹기",
        description:
          "작은 집게발로 진흙과 모래를 조금씩 집어 입으로 가져간다. 거대한 집게발은 먹는 데 쓰지 않는다.",
      },
    },
    morphs: { normal: "노멀", blue: "파란 줄무늬", pale: "옅은 색" },
  },
  es: {
    name: "Cangrejo violinista",
    behaviors: {
      wave: {
        name: "Agitar la pinza",
        description:
          "El macho extiende su pinza gigante hacia un lado, la levanta bien alto y la vuelve a llevar delante de la cara. Es un cortejo: la hembra que lo acepta lo sigue a su madriguera.",
      },
      feed: {
        name: "Comer",
        description:
          "Toma pequeñas cantidades de barro y arena con la pinza pequeña y se las lleva a la boca. No usa la pinza gigante para comer.",
      },
    },
    morphs: { normal: "Normal", blue: "Rayas azules", pale: "Pálido" },
  },
  fr: {
    name: "Crabe violoniste",
    behaviors: {
      wave: {
        name: "Agiter la pince",
        description:
          "Le mâle lance sa pince géante sur le côté, la lève bien haut et la ramène devant sa face. C’est une parade nuptiale : la femelle qui l’accepte le suit dans son terrier.",
      },
      feed: {
        name: "Manger",
        description:
          "Prend de petites quantités de vase et de sable avec sa petite pince et les porte à sa bouche. La pince géante ne sert pas à manger.",
      },
    },
    morphs: { normal: "Normal", blue: "Rayures bleues", pale: "Pâle" },
  },
  de: {
    name: "Winkerkrabbe",
    behaviors: {
      wave: {
        name: "Mit der Schere winken",
        description:
          "Das Männchen schwingt seine riesige Schere zur Seite, hebt sie hoch und führt sie wieder vor das Gesicht. Das ist Balzverhalten: Ein Weibchen, das ihn annimmt, folgt ihm in seinen Bau.",
      },
      feed: {
        name: "Fressen",
        description:
          "Nimmt mit der kleinen Schere etwas Schlamm und Sand auf und führt es zum Mund. Die riesige Schere dient nicht zum Fressen.",
      },
    },
    morphs: { normal: "Normal", blue: "Blau gestreift", pale: "Hell" },
  },
  "pt-BR": {
    name: "Caranguejo-violinista",
    behaviors: {
      wave: {
        name: "Acenar com a pinça",
        description:
          "O macho lança a pinça gigante para o lado, ergue-a bem alto e a traz de volta para a frente do rosto. É um comportamento de corte: a fêmea que o aceita o segue até a toca.",
      },
      feed: {
        name: "Comer",
        description:
          "Pega pequenas quantidades de lama e areia com a pinça pequena e as leva à boca. A pinça gigante não é usada para comer.",
      },
    },
    morphs: { normal: "Normal", blue: "Listras azuis", pale: "Claro" },
  },
};
