import type { BALL_PYTHON_INFO } from "../../reptiles/ball-python.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const ballPython: SpeciesTranslations<typeof BALL_PYTHON_INFO> = {
  "zh-CN": {
    name: "球蟒",
    behaviors: {
      ball: {
        name: "蜷成球",
        description:
          "感到威胁时并不咬人，而是把头颈藏进盘绕的身体中央，紧紧蜷成一个球。球蟒正是因这种防御姿势而得名。感到安全后，它会慢慢把头探出来。",
      },
      "tongue-flick": {
        name: "吐信",
        description:
          "盘着身体休息，头露在外面，快速吞吐分叉的舌头，收集气味颗粒。它靠气味分辨猎物。",
      },
    },
    morphs: {
      normal: "原色",
      albino: "白化",
      pastel: "蜡笔",
      piebald: "派（花斑）",
      banana: "香蕉",
      mojave: "莫哈维",
    },
  },
  ko: {
    name: "볼파이톤",
    behaviors: {
      ball: {
        name: "공처럼 몸 말기",
        description:
          "위협을 느끼면 물지 않고, 머리와 목을 똬리 한가운데에 숨긴 채 몸을 단단히 말아 공처럼 된다. 이름의 유래가 된 방어 자세다. 안전하다고 느끼면 천천히 머리를 다시 내민다.",
      },
      "tongue-flick": {
        name: "혀 날름거리기",
        description:
          "똬리를 튼 채 머리를 내밀고, 두 갈래로 갈라진 혀를 날름거려 냄새 입자를 모은다. 냄새로 먹이를 구별한다.",
      },
    },
    morphs: {
      normal: "노멀",
      albino: "알비노",
      pastel: "파스텔",
      piebald: "파이볼드(파이드)",
      banana: "바나나",
      mojave: "모하비",
    },
  },
  es: {
    name: "Pitón bola",
    behaviors: {
      ball: {
        name: "Hacerse una bola",
        description:
          "Cuando se siente amenazada no muerde: esconde la cabeza y el cuello en el centro de sus anillos y se enrolla en una bola apretada, la postura defensiva que da nombre a la especie. Cuando se siente segura, vuelve a sacar la cabeza poco a poco.",
      },
      "tongue-flick": {
        name: "Olfatear con la lengua",
        description:
          "Enroscada en reposo y con la cabeza fuera, saca y mete la lengua bífida para recoger partículas de olor. Distingue a sus presas por el olor.",
      },
    },
    morphs: {
      normal: "Normal",
      albino: "Albino",
      pastel: "Pastel",
      piebald: "Piebald (Pied)",
      banana: "Banana",
      mojave: "Mojave",
    },
  },
  fr: {
    name: "Python royal",
    behaviors: {
      ball: {
        name: "Se rouler en boule",
        description:
          "Lorsqu’il se sent menacé, il ne mord pas : il cache sa tête et son cou au milieu de ses anneaux et s’enroule en une boule serrée, la posture défensive à laquelle l’espèce doit son nom anglais de « ball python ». Une fois rassuré, il ressort lentement la tête.",
      },
      "tongue-flick": {
        name: "Darder la langue",
        description:
          "Au repos dans ses anneaux, la tête sortie, il darde sa langue fourchue pour capter des particules odorantes. Il distingue ses proies à l’odeur.",
      },
    },
    morphs: {
      normal: "Normal",
      albino: "Albinos",
      pastel: "Pastel",
      piebald: "Piebald (Pied)",
      banana: "Banana",
      mojave: "Mojave",
    },
  },
  de: {
    name: "Königspython",
    behaviors: {
      ball: {
        name: "Sich zur Kugel einrollen",
        description:
          "Beißt nicht, wenn er sich bedroht fühlt, sondern verbirgt Kopf und Hals in der Mitte seiner Schlingen und rollt sich zu einer festen Kugel zusammen. Dieser Abwehrhaltung verdankt die Art ihren englischen Namen „ball python“. Sobald er sich sicher fühlt, streckt er den Kopf langsam wieder heraus.",
      },
      "tongue-flick": {
        name: "Züngeln",
        description:
          "Ruht zusammengerollt mit freiem Kopf und lässt die gespaltene Zunge vor- und zurückschnellen, um Duftpartikel aufzunehmen. Beutetiere unterscheidet er am Geruch.",
      },
    },
    morphs: {
      normal: "Normal",
      albino: "Albino",
      pastel: "Pastel",
      piebald: "Piebald (Pied)",
      banana: "Banana",
      mojave: "Mojave",
    },
  },
  "pt-BR": {
    name: "Píton-bola",
    behaviors: {
      ball: {
        name: "Enrolar-se como uma bola",
        description:
          "Quando se sente ameaçada, não morde: esconde a cabeça e o pescoço no meio das voltas do corpo e se enrola em uma bola apertada, a postura defensiva que deu nome à espécie. Quando se sente segura, põe a cabeça para fora devagar.",
      },
      "tongue-flick": {
        name: "Dardejar a língua",
        description:
          "Enrolada em repouso, com a cabeça para fora, projeta e recolhe a língua bifurcada para captar partículas de cheiro. É pelo cheiro que distingue suas presas.",
      },
    },
    morphs: {
      normal: "Normal",
      albino: "Albino",
      pastel: "Pastel",
      piebald: "Piebald (Pied)",
      banana: "Banana",
      mojave: "Mojave",
    },
  },
};
