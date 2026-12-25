import type { UROMASTYX_INFO } from "../../reptiles/uromastyx.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const uromastyx: SpeciesTranslations<typeof UROMASTYX_INFO> = {
  "zh-CN": {
    name: "尼日王者蜥",
    behaviors: {
      "tail-lash": {
        name: "甩尾",
        description:
          "像驱赶来犯者时那样，一阵阵地左右猛甩粗壮带刺的尾巴。甩动从尾根传向尾尖，如同挥鞭。",
      },
      bask: {
        name: "晒太阳",
        description: "静静趴着晒太阳。体温低时体色暗淡，随着身体变暖，体色逐渐变得明亮鲜艳。",
      },
    },
    morphs: { red: "红色", yellow: "黄色", tan: "棕褐色" },
  },
  ko: {
    name: "유로매스틱스",
    behaviors: {
      "tail-lash": {
        name: "꼬리 휘두르기",
        description:
          "공격자를 쫓아낼 때처럼, 가시가 돋은 굵은 꼬리를 좌우로 거세게 휘두르기를 되풀이한다. 꼬리는 밑동에서 끝으로 채찍처럼 휘어진다.",
      },
      bask: {
        name: "일광욕하기",
        description:
          "가만히 엎드려 햇볕을 쬔다. 몸이 차가울 때는 칙칙하고 어두운 색이지만, 따뜻해지면서 밝고 선명한 색으로 바뀐다.",
      },
    },
    morphs: { red: "레드", yellow: "옐로", tan: "탄" },
  },
  es: {
    name: "Lagarto de cola espinosa del Sahara",
    behaviors: {
      "tail-lash": {
        name: "Dar coletazos",
        description:
          "Sacude a ráfagas, de un lado a otro, la cola gruesa y espinosa, como cuando ahuyenta a un atacante. El movimiento recorre la cola como un látigo.",
      },
      bask: {
        name: "Tomar el sol",
        description:
          "Se queda quieto y toma el sol. Mientras está frío es apagado y oscuro; al calentarse, sus colores se vuelven claros y vivos.",
      },
    },
    morphs: { red: "Rojo", yellow: "Amarillo", tan: "Marrón claro" },
  },
  fr: {
    name: "Fouette-queue du Sahara",
    behaviors: {
      "tail-lash": {
        name: "Fouetter de la queue",
        description:
          "Fouette l’air par à-coups de sa queue épaisse et épineuse, d’un côté à l’autre, comme pour repousser un agresseur. Le mouvement parcourt la queue comme un fouet.",
      },
      bask: {
        name: "Se chauffer au soleil",
        description:
          "Reste immobile et se chauffe au soleil. Ternes et sombres tant qu’il a froid, ses couleurs deviennent claires et vives à mesure qu’il se réchauffe.",
      },
    },
    morphs: { red: "Rouge", yellow: "Jaune", tan: "Beige" },
  },
  de: {
    name: "Geyrs Dornschwanzagame",
    behaviors: {
      "tail-lash": {
        name: "Mit dem Schwanz schlagen",
        description:
          "Schlägt den dicken, stacheligen Schwanz in Schüben hin und her, wie zur Abwehr eines Angreifers. Die Bewegung läuft wie bei einer Peitsche den Schwanz entlang.",
      },
      bask: {
        name: "Sich sonnen",
        description:
          "Liegt still und sonnt sich. Solange sie kühl ist, sind ihre Farben matt und dunkel; mit zunehmender Wärme werden sie hell und leuchtend.",
      },
    },
    morphs: { red: "Rot", yellow: "Gelb", tan: "Sandfarben" },
  },
  "pt-BR": {
    name: "Lagarto-de-cauda-espinhosa-do-saara",
    behaviors: {
      "tail-lash": {
        name: "Chicotear com a cauda",
        description:
          "Agita em rajadas, de um lado para o outro, a cauda grossa e espinhosa, como faz para afugentar um agressor. O movimento percorre a cauda da base à ponta, como em um chicote.",
      },
      bask: {
        name: "Tomar sol",
        description:
          "Fica parado, tomando sol. Opacas e escuras enquanto o corpo está frio, suas cores ficam claras e vivas à medida que ele se aquece.",
      },
    },
    morphs: { red: "Vermelho", yellow: "Amarelo", tan: "Castanho-claro" },
  },
};
