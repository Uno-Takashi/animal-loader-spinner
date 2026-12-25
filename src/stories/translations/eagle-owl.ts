import type { EAGLE_OWL_INFO } from "../../birds/eagle-owl.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const eagleOwl: SpeciesTranslations<typeof EAGLE_OWL_INFO> = {
  "zh-CN": {
    name: "雕鸮",
    behaviors: {
      hoot: {
        name: "鼓喉鸣叫",
        description:
          "每叫一声，喉部就鼓起，露出只有鸣叫时才看得见的白色羽毛。叫声和白色的喉部都是领地与求偶的信号。",
      },
      "head-turn": {
        name: "转头",
        description:
          "身体不动，只转动头部，直到露出后脑勺，再沿原路转回。眼球不能转动，所以靠转动脖子环顾四周。",
      },
      blink: { name: "眨眼", description: "用上眼睑闭上眼睛。困倦时，上眼睑会缓慢落下。" },
    },
    morphs: { normal: "欧洲（指名亚种）", siberian: "西伯利亚亚种" },
  },
  ko: {
    name: "수리부엉이",
    behaviors: {
      hoot: {
        name: "목을 부풀려 울기",
        description:
          "울 때마다 목이 부풀어 오르며, 울 때에만 보이는 흰 깃털이 드러난다. 울음소리와 흰 목은 영역과 구애의 신호이다.",
      },
      "head-turn": {
        name: "고개 돌리기",
        description:
          "몸은 그대로 둔 채 머리만 뒤통수가 보일 때까지 돌리고, 같은 길로 되돌아온다. 눈알을 움직일 수 없어 목을 돌려 주위를 살핀다.",
      },
      blink: {
        name: "눈 깜박이기",
        description: "위 눈꺼풀을 내려 눈을 감는다. 졸릴 때는 천천히 내린다.",
      },
    },
    morphs: { normal: "유럽(기준 아종)", siberian: "시베리아 아종" },
  },
  es: {
    name: "Búho real",
    behaviors: {
      hoot: {
        name: "Ulular",
        description:
          "Con cada llamada la garganta se hincha y muestra sus plumas blancas, que solo se ven mientras canta. La voz y la garganta blanca son señales de territorio y de cortejo.",
      },
      "head-turn": {
        name: "Girar la cabeza",
        description:
          "Gira solo la cabeza, hasta que se ve la nuca, y vuelve por el mismo camino. No puede mover los ojos, así que gira el cuello para mirar a su alrededor.",
      },
      blink: {
        name: "Parpadear",
        description:
          "Cierra los ojos con los párpados superiores, que bajan despacio cuando tiene sueño.",
      },
    },
    morphs: { normal: "Europeo (nominal)", siberian: "Siberiano" },
  },
  fr: {
    name: "Grand-duc d’Europe",
    behaviors: {
      hoot: {
        name: "Hululer",
        description:
          "À chaque cri, la gorge se gonfle et montre ses plumes blanches, visibles seulement quand il chante. La voix et la gorge blanche sont des signaux de territoire et de parade.",
      },
      "head-turn": {
        name: "Tourner la tête",
        description:
          "Ne tourne que la tête, jusqu’à montrer sa nuque, puis revient par le même chemin. Ses yeux ne peuvent pas bouger : il tourne le cou pour regarder autour de lui.",
      },
      blink: {
        name: "Cligner des yeux",
        description:
          "Ferme les yeux avec les paupières supérieures, qui descendent lentement quand il somnole.",
      },
    },
    morphs: { normal: "Européen (sous-espèce nominale)", siberian: "Sibérien" },
  },
  de: {
    name: "Uhu",
    behaviors: {
      hoot: {
        name: "Rufen",
        description:
          "Bei jedem Ruf schwillt die Kehle an und zeigt ihre weißen Federn, die nur beim Rufen zu sehen sind. Stimme und weiße Kehle sind Signale für Revier und Balz.",
      },
      "head-turn": {
        name: "Kopf drehen",
        description:
          "Dreht nur den Kopf, bis der Hinterkopf zu sehen ist, und dreht ihn auf demselben Weg zurück. Die Augen lassen sich nicht rollen, darum dreht er den Hals, um sich umzusehen.",
      },
      blink: {
        name: "Blinzeln",
        description:
          "Schließt die Augen mit den oberen Lidern, die sich langsam senken, wenn er schläfrig ist.",
      },
    },
    morphs: { normal: "Europäisch (Nominatform)", siberian: "Sibirisch" },
  },
  "pt-BR": {
    name: "Bufo-real",
    behaviors: {
      hoot: {
        name: "Piar",
        description:
          "A cada chamado, a garganta incha e mostra as penas brancas, visíveis só enquanto ele canta. A voz e a garganta branca são sinais de território e de corte.",
      },
      "head-turn": {
        name: "Girar a cabeça",
        description:
          "Gira só a cabeça, até mostrar a nuca, e volta pelo mesmo caminho. Os olhos não se movem, por isso ele gira o pescoço para olhar em volta.",
      },
      blink: {
        name: "Piscar",
        description:
          "Fecha os olhos com as pálpebras superiores, que descem devagar quando está sonolento.",
      },
    },
    morphs: { normal: "Europeu (nominal)", siberian: "Siberiano" },
  },
};
