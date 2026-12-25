import type { AMERICAN_FLAMINGO_INFO } from "../../birds/american-flamingo.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const americanFlamingo: SpeciesTranslations<typeof AMERICAN_FLAMINGO_INFO> = {
  "zh-CN": {
    name: "美洲红鹳",
    behaviors: {
      "filter-feed": {
        name: "滤食",
        description:
          "头部倒置，把喙伸进浅水中来回摆动，从水里滤出食物。它在原地踏步，把泥里的猎物赶出来。",
      },
      "head-flag": {
        name: "伸颈摆头",
        description: "把脖子笔直向上伸展，头部有节奏地左右转动。这是鸟群一起进行的求偶展示之一。",
      },
      "one-leg": {
        name: "单腿站立",
        description: "把一条腿折起来收到身体下面，只靠另一条长腿站立。它并不固定用哪条腿站立。",
      },
    },
    morphs: { adult: "成鸟", juvenile: "幼鸟" },
  },
  ko: {
    name: "쿠바홍학",
    behaviors: {
      "filter-feed": {
        name: "물 걸러 먹기",
        description:
          "머리를 거꾸로 해서 부리를 얕은 물에 담그고 이리저리 움직이며 물에서 먹이를 걸러 낸다. 제자리에서 발을 굴러 진흙 속 먹이를 몰아낸다.",
      },
      "head-flag": {
        name: "고개 좌우로 돌리기",
        description:
          "목을 위로 곧게 뻗고 머리를 일정한 리듬으로 좌우로 돌린다. 무리가 함께하는 구애 행동 가운데 하나이다.",
      },
      "one-leg": {
        name: "한 발로 서기",
        description:
          "한쪽 다리를 접어 몸 아래에 넣고 다른 쪽 긴 다리로만 선다. 어느 다리로 설지는 정해져 있지 않다.",
      },
    },
    morphs: { adult: "성조", juvenile: "유조" },
  },
  es: {
    name: "Flamenco americano",
    behaviors: {
      "filter-feed": {
        name: "Filtrar el alimento",
        description:
          "Mete el pico en aguas poco profundas con la cabeza boca abajo, lo mueve de un lado a otro y filtra el alimento del agua. Pisotea sin moverse del sitio, lo que hace salir a las presas del barro.",
      },
      "head-flag": {
        name: "Girar la cabeza en cortejo",
        description:
          "Estira el cuello hacia arriba y gira la cabeza a izquierda y derecha con un ritmo constante. Es una de las exhibiciones de cortejo que las aves realizan en grupo.",
      },
      "one-leg": {
        name: "Sobre una pata",
        description:
          "Pliega una pata bajo el cuerpo y se sostiene solo sobre la otra. No tiene una pata preferida.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Flamant des Caraïbes",
    behaviors: {
      "filter-feed": {
        name: "Filtrer sa nourriture",
        description:
          "Tient la tête à l’envers dans l’eau peu profonde, balance le bec d’un côté à l’autre et filtre sa nourriture. Il piétine sur place, ce qui fait sortir les proies de la vase.",
      },
      "head-flag": {
        name: "Parade de la tête",
        description:
          "Étire le cou à la verticale et tourne la tête à gauche et à droite à un rythme régulier. C’est l’une des parades nuptiales que les oiseaux exécutent en groupe.",
      },
      "one-leg": {
        name: "Sur une patte",
        description:
          "Replie une patte sous le corps et se tient uniquement sur l’autre, longue et fine. Il n’a pas de patte préférée.",
      },
    },
    morphs: { adult: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Kubaflamingo",
    behaviors: {
      "filter-feed": {
        name: "Nahrung filtern",
        description:
          "Hält den Kopf verkehrt herum ins flache Wasser, schwenkt den Schnabel hin und her und seiht seine Nahrung aus dem Wasser. Er stampft auf der Stelle und scheucht so Beute aus dem Schlamm.",
      },
      "head-flag": {
        name: "Kopfwenden bei der Balz",
        description:
          "Streckt den Hals senkrecht nach oben und dreht den Kopf in gleichmäßigem Rhythmus nach links und rechts. Es ist eine der Balzhandlungen, die die Vögel in Gruppen zeigen.",
      },
      "one-leg": {
        name: "Auf einem Bein",
        description:
          "Zieht ein Bein angewinkelt unter den Körper und steht allein auf dem anderen langen Bein. Ein bevorzugtes Standbein hat er nicht.",
      },
    },
    morphs: { adult: "Altvogel", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Flamingo-americano",
    behaviors: {
      "filter-feed": {
        name: "Filtrar o alimento",
        description:
          "Mantém a cabeça invertida na água rasa, move o bico de um lado para o outro e filtra o alimento da água. Pisoteia no lugar, o que espanta as presas para fora da lama.",
      },
      "head-flag": {
        name: "Virar a cabeça na corte",
        description:
          "Estica o pescoço para cima e vira a cabeça para a esquerda e para a direita em ritmo constante. É uma das exibições de corte que as aves fazem em grupo.",
      },
      "one-leg": {
        name: "Sobre uma perna",
        description:
          "Dobra uma perna sob o corpo e se apoia só na outra. Não tem uma perna preferida para ficar de pé.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
};
