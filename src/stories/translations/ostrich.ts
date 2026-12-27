import type { OSTRICH_INFO } from "../../birds/ostrich.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const ostrich: SpeciesTranslations<typeof OSTRICH_INFO> = {
  "zh-CN": {
    name: "非洲鸵鸟",
    behaviors: {
      run: {
        name: "奔跑",
        description:
          "每只脚用两根脚趾蹬地，身体保持水平，脖子直立，大步奔跑。没有别的鸟跑得比它快。突然改变方向时，它会张开翅膀保持平衡。",
      },
      kantling: {
        name: "展翅炫耀（kantling）",
        description:
          "雄鸟以跗关节着地坐下，脖子左右摆动，并轮流抬起张开的翅膀。求偶和保卫领地时都会这样做。即使选择雌鸟，画的也是雄鸟。",
      },
    },
    morphs: { male: "雄鸟", female: "雌鸟" },
  },
  ko: {
    name: "타조",
    behaviors: {
      run: {
        name: "달리기",
        description:
          "한 발에 두 개씩 있는 발가락으로 땅을 차며, 몸은 수평으로, 목은 세운 채 큰 보폭으로 달린다. 이보다 빨리 달리는 새는 없다. 갑자기 방향을 바꿀 때는 날개를 펼쳐 균형을 잡는다.",
      },
      kantling: {
        name: "날개 과시(kantling)",
        description:
          "수컷이 발목 관절을 땅에 대고 앉아 목을 좌우로 흔들며, 펼친 날개를 번갈아 들어 올린다. 구애할 때도, 영역을 지킬 때도 한다. 암컷을 골라도 그려지는 것은 수컷이다.",
      },
    },
    morphs: { male: "수컷", female: "암컷" },
  },
  es: {
    name: "Avestruz común",
    behaviors: {
      run: {
        name: "Correr",
        description:
          "Corre a grandes zancadas sobre dos dedos en cada pata, con el cuerpo nivelado y el cuello erguido. Ninguna otra ave corre más rápido. Cuando cambia de dirección de repente, abre las alas para mantener el equilibrio.",
      },
      kantling: {
        name: "Exhibición de alas (kantling)",
        description:
          "El macho se sienta sobre los talones, balancea el cuello de un lado a otro y levanta por turnos las alas abiertas. Lo hace para cortejar y para defender su territorio. Aunque se elija la hembra, se dibuja el macho.",
      },
    },
    morphs: { male: "Macho", female: "Hembra" },
  },
  fr: {
    name: "Autruche d’Afrique",
    behaviors: {
      run: {
        name: "Courir",
        description:
          "Court à grandes foulées sur deux doigts à chaque pied, le corps à l’horizontale et le cou dressé. Aucun autre oiseau ne court plus vite. Quand elle change brusquement de direction, elle écarte les ailes pour garder l’équilibre.",
      },
      kantling: {
        name: "Parade des ailes (kantling)",
        description:
          "Le mâle s’assoit sur ses talons, balance le cou d’un côté à l’autre et lève tour à tour ses ailes ouvertes. Il le fait pour courtiser et pour défendre son territoire. Même si l’on choisit la femelle, c’est le mâle qui est dessiné.",
      },
    },
    morphs: { male: "Mâle", female: "Femelle" },
  },
  de: {
    name: "Afrikanischer Strauß",
    behaviors: {
      run: {
        name: "Rennen",
        description:
          "Rennt mit großen Schritten auf zwei Zehen je Fuß, der Körper waagerecht, der Hals aufrecht. Kein anderer Vogel läuft schneller. Wenn er plötzlich die Richtung wechselt, breitet er die Flügel aus, um das Gleichgewicht zu halten.",
      },
      kantling: {
        name: "Flügelschau (Kantling)",
        description:
          "Das Männchen setzt sich auf die Fersen, schwingt den Hals von einer Seite zur anderen und hebt abwechselnd die ausgebreiteten Flügel. So wirbt es um Weibchen, und so verteidigt es sein Revier. Auch wenn das Weibchen gewählt ist, wird das Männchen gezeichnet.",
      },
    },
    morphs: { male: "Männchen", female: "Weibchen" },
  },
  "pt-BR": {
    name: "Avestruz",
    behaviors: {
      run: {
        name: "Correr",
        description:
          "Corre a passadas largas sobre dois dedos em cada pé, com o corpo nivelado e o pescoço erguido. Nenhuma outra ave corre mais rápido. Quando muda de direção de repente, abre as asas para manter o equilíbrio.",
      },
      kantling: {
        name: "Exibição das asas (kantling)",
        description:
          "O macho senta-se sobre os calcanhares, balança o pescoço de um lado para o outro e ergue as asas abertas, uma de cada vez. Faz isso para cortejar e para defender o território. Mesmo que se escolha a fêmea, é o macho que aparece no desenho.",
      },
    },
    morphs: { male: "Macho", female: "Fêmea" },
  },
};
