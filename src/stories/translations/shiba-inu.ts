import type { SHIBA_INU_INFO } from "../../mammals/shiba-inu.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const shibaInu: SpeciesTranslations<typeof SHIBA_INU_INFO> = {
  "zh-CN": {
    name: "狗（柴犬）",
    behaviors: {
      "play-bow": {
        name: "邀玩鞠躬",
        description: "压低前半身，直到肘部贴地，臀部仍然抬高：玩耍时的鞠躬，幼犬和成犬都会做。",
      },
      "shake-off": {
        name: "甩水",
        description: "左右扭转身体，把水甩掉。扭动从头部开始，向尾巴方向传递。",
      },
      "sniff-trail": { name: "循味追踪", description: "鼻子贴近地面，边走边嗅所追踪的脚印。" },
    },
    morphs: { red: "赤色", "black-tan": "黑色（带棕褐色斑）", sesame: "胡麻色", white: "白色" },
  },
  ko: {
    name: "개(시바견)",
    behaviors: {
      "play-bow": {
        name: "놀이 인사",
        description:
          "앞몸을 낮춰 팔꿈치를 땅에 대고 엉덩이는 높이 든다. 놀 때 하는 인사로, 강아지도 다 자란 개도 한다.",
      },
      "shake-off": {
        name: "몸 털기",
        description:
          "몸을 좌우로 비틀어 물을 털어 낸다. 비틀림은 머리에서 시작해 꼬리 쪽으로 전해진다.",
      },
      "sniff-trail": {
        name: "냄새 따라가기",
        description: "코를 땅에 닿을 듯이 낮추고, 발자국의 냄새를 맡으며 따라 걷는다.",
      },
    },
    morphs: { red: "적색", "black-tan": "흑색(블랙탄)", sesame: "호마색(참깨)", white: "백색" },
  },
  es: {
    name: "Perro (Shiba inu)",
    behaviors: {
      "play-bow": {
        name: "Reverencia de juego",
        description:
          "Baja la parte delantera hasta apoyar los codos en el suelo y mantiene la grupa en alto: una reverencia propia del juego, tanto en cachorros como en adultos.",
      },
      "shake-off": {
        name: "Sacudirse",
        description:
          "Gira el cuerpo de un lado a otro para despedir el agua. El giro empieza en la cabeza y avanza hacia la cola.",
      },
      "sniff-trail": {
        name: "Seguir un rastro",
        description: "Camina con la nariz cerca del suelo, olfateando las huellas que sigue.",
      },
    },
    morphs: { red: "Rojo", "black-tan": "Negro y fuego", sesame: "Sésamo", white: "Blanco" },
  },
  fr: {
    name: "Chien (Shiba Inu)",
    behaviors: {
      "play-bow": {
        name: "Appel au jeu",
        description:
          "Abaisse l’avant du corps jusqu’à poser les coudes au sol en gardant l’arrière-train relevé : une révérence faite pendant le jeu, par les chiots comme par les adultes.",
      },
      "shake-off": {
        name: "Ébrouement",
        description:
          "Tourne le corps d’un côté à l’autre pour projeter l’eau. Le mouvement part de la tête et gagne la queue.",
      },
      "sniff-trail": {
        name: "Suivre une piste",
        description: "Marche la truffe près du sol en flairant les empreintes qu’il suit.",
      },
    },
    morphs: { red: "Rouge", "black-tan": "Noir et feu", sesame: "Sésame", white: "Blanc" },
  },
  de: {
    name: "Haushund (Shiba)",
    behaviors: {
      "play-bow": {
        name: "Vorderkörpertiefstellung",
        description:
          "Senkt den Vorderkörper, bis die Ellbogen den Boden berühren, während das Hinterteil oben bleibt: eine Verbeugung im Spiel, bei Welpen wie bei erwachsenen Hunden.",
      },
      "shake-off": {
        name: "Schütteln",
        description:
          "Dreht den Körper hin und her, um Wasser abzuschütteln. Die Drehung beginnt am Kopf und wandert zum Schwanz.",
      },
      "sniff-trail": {
        name: "Fährtensuche",
        description:
          "Geht mit der Nase dicht am Boden und beschnuppert die Fußspuren, denen er folgt.",
      },
    },
    morphs: { red: "Rot", "black-tan": "Schwarzloh", sesame: "Sesam", white: "Weiß" },
  },
  "pt-BR": {
    name: "Cachorro (Shiba Inu)",
    behaviors: {
      "play-bow": {
        name: "Reverência de brincadeira",
        description:
          "Abaixa a parte da frente até apoiar os cotovelos no chão e mantém o traseiro erguido: uma reverência feita ao brincar, por filhotes e adultos.",
      },
      "shake-off": {
        name: "Sacudir-se",
        description:
          "Gira o corpo de um lado para o outro para expulsar a água. O giro começa na cabeça e segue em direção à cauda.",
      },
      "sniff-trail": {
        name: "Seguir um rastro",
        description: "Anda com o focinho perto do chão, farejando as pegadas que segue.",
      },
    },
    morphs: { red: "Vermelho", "black-tan": "Preto e castanho", sesame: "Sésamo", white: "Branco" },
  },
};
