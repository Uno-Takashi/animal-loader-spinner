import type { BALD_EAGLE_INFO } from "../../birds/bald-eagle.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const baldEagle: SpeciesTranslations<typeof BALD_EAGLE_INFO> = {
  "zh-CN": {
    name: "白头海雕",
    behaviors: {
      "arrange-sticks": {
        name: "整理巢枝",
        description:
          "把喙中的树枝放到巢的边缘，松开，抬头，然后再把它叼起来。雌雄双亲都这样不断修整巢，有卵或雏鸟时也不停。巢中已长大的幼鸟也会模仿亲鸟搬动树枝。",
      },
      settle: {
        name: "伏到卵上",
        description:
          "先用喙滚动卵，再叼住巢里的一根树枝作支点，身体左右摇晃，胸部先落下，伏到卵上。雌雄双亲轮流孵卵，伏在卵上的一方每隔一两个小时就这样做一次。",
      },
    },
    morphs: { adult: "成鸟", juvenile: "幼鸟" },
  },
  ko: {
    name: "흰머리수리",
    behaviors: {
      "arrange-sticks": {
        name: "둥지 나뭇가지 정리하기",
        description:
          "부리에 문 나뭇가지를 둥지 가장자리에 내려놓은 뒤, 고개를 들었다가 다시 물어 올린다. 암수 모두 알이나 새끼가 있을 때도 이렇게 계속 둥지를 손질한다. 다 자라 가는 어린 새도 부모를 따라 나뭇가지를 옮긴다.",
      },
      settle: {
        name: "알 위에 앉기",
        description:
          "부리로 알을 굴린 다음 둥지의 나뭇가지를 물어 버팀대로 삼고, 몸을 좌우로 흔들면서 가슴부터 알 위에 앉는다. 암수가 번갈아 알을 품으며, 알을 품고 있는 쪽이 한두 시간마다 되풀이한다.",
      },
    },
    morphs: { adult: "성조", juvenile: "유조" },
  },
  es: {
    name: "Águila calva",
    behaviors: {
      "arrange-sticks": {
        name: "Colocar ramas",
        description:
          "Baja hasta el borde del nido la rama que lleva en el pico, la suelta, levanta la cabeza y luego la recoge de nuevo. Los dos padres siguen arreglando así el nido, incluso cuando tienen huevos o pollos. Los pollos ya crecidos los imitan y también mueven ramas.",
      },
      settle: {
        name: "Echarse sobre los huevos",
        description:
          "Hace rodar un huevo con el pico, luego sujeta con él una rama del nido como apoyo y se balancea de un lado a otro mientras se echa sobre los huevos, primero con el pecho. Los dos padres se turnan para incubar, y el que está sobre los huevos lo repite cada una o dos horas.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
  fr: {
    name: "Pygargue à tête blanche",
    behaviors: {
      "arrange-sticks": {
        name: "Arranger les branches",
        description:
          "Pose sur le bord du nid la branche qu’il tient dans son bec, la lâche, relève la tête, puis la reprend. Les deux parents continuent ainsi d’aménager le nid, même quand ils ont des œufs ou des petits. Les jeunes déjà grands les imitent et déplacent aussi des branches.",
      },
      settle: {
        name: "S’installer sur les œufs",
        description:
          "Fait rouler un œuf du bec, puis saisit dans son bec une branche du nid pour prendre appui et se balance d’un côté à l’autre en s’installant sur les œufs, la poitrine d’abord. Les deux parents couvent à tour de rôle, et celui qui est sur les œufs recommence toutes les heures ou toutes les deux heures.",
      },
    },
    morphs: { adult: "Adulte", juvenile: "Juvénile" },
  },
  de: {
    name: "Weißkopfseeadler",
    behaviors: {
      "arrange-sticks": {
        name: "Äste ordnen",
        description:
          "Legt den Ast in seinem Schnabel auf den Rand des Horstes, lässt ihn los, hebt den Kopf und nimmt den Ast dann wieder auf. So bauen beide Eltern immer weiter am Horst, auch wenn sie Eier oder Junge haben. Große Jungvögel ahmen sie nach und bewegen ebenfalls Äste.",
      },
      settle: {
        name: "Sich auf die Eier setzen",
        description:
          "Rollt mit dem Schnabel ein Ei, packt dann damit einen Ast des Horstes als Stütze und schaukelt von einer Seite zur anderen, während er sich mit der Brust voran auf die Eier setzt. Beide Eltern brüten abwechselnd, und der Vogel auf den Eiern tut das alle ein bis zwei Stunden.",
      },
    },
    morphs: { adult: "Altvogel", juvenile: "Jungvogel" },
  },
  "pt-BR": {
    name: "Águia-careca",
    behaviors: {
      "arrange-sticks": {
        name: "Arrumar os galhos",
        description:
          "Coloca na borda do ninho o galho que traz no bico, solta-o, ergue a cabeça e depois o pega de novo. Os dois pais continuam arrumando o ninho assim, mesmo quando têm ovos ou filhotes. Os filhotes já crescidos os imitam e também mexem nos galhos.",
      },
      settle: {
        name: "Acomodar-se sobre os ovos",
        description:
          "Rola um ovo com o bico, depois segura com ele um galho do ninho como apoio e balança o corpo de um lado para o outro enquanto se acomoda sobre os ovos, primeiro com o peito. Os dois pais se revezam para chocar, e o que está sobre os ovos repete isso a cada uma ou duas horas.",
      },
    },
    morphs: { adult: "Adulto", juvenile: "Juvenil" },
  },
};
