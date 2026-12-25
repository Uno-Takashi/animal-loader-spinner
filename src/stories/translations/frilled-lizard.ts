import type { FRILLED_LIZARD_INFO } from "../../reptiles/frilled-lizard.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const frilledLizard: SpeciesTranslations<typeof FRILLED_LIZARD_INFO> = {
  "zh-CN": {
    name: "伞蜥",
    behaviors: {
      "frill-display": {
        name: "张开颈伞",
        description:
          "张大嘴时，颈部的伞状皮褶随下颌一起展开，围在头部四周，同时甩动尾巴。这种行为用来惊吓捕食者，雄性之间对峙时也会使用。",
      },
      "bipedal-run": {
        name: "双足奔跑",
        description:
          "抬起前半身，仅用后肢奔跑。逃跑时如此，从树上下来冲向猎物时也是如此。颈伞保持收拢。",
      },
      freeze: {
        name: "伏低不动",
        description:
          "收拢颈伞，压低身体，静止不动，依靠不起眼的灰褐色体色隐蔽自己。这与张伞威吓正好相反。",
      },
    },
    morphs: { normal: "原色（野生型）" },
  },
  ko: {
    name: "목도리도마뱀",
    behaviors: {
      "frill-display": {
        name: "목도리 펼치기",
        description:
          "입을 크게 벌리면 턱의 움직임을 따라 목둘레의 주름 막이 머리 둘레로 활짝 펼쳐지며, 그동안 꼬리를 휘두른다. 포식자를 놀라게 하는 과시 행동으로, 수컷끼리 겨룰 때도 쓴다.",
      },
      "bipedal-run": {
        name: "두 발로 달리기",
        description:
          "몸 앞쪽을 일으키고 뒷다리로 달린다. 도망칠 때뿐 아니라 나무에서 내려와 먹이에게 달려들 때도 이렇게 달린다. 목도리는 접은 채로 둔다.",
      },
      freeze: {
        name: "몸 낮추고 멈추기",
        description:
          "목도리를 접은 채 몸을 낮추고, 눈에 잘 띄지 않는 회갈색 몸 색에 의지해 꼼짝하지 않는다. 목도리를 펼치는 과시와는 정반대의 반응이다.",
      },
    },
    morphs: { normal: "노멀(야생형)" },
  },
  es: {
    name: "Clamidosaurio de King",
    behaviors: {
      "frill-display": {
        name: "Desplegar la gorguera",
        description:
          "Abre mucho la boca y, con el movimiento de la mandíbula, la gorguera del cuello se despliega alrededor de la cabeza mientras la cola da latigazos: una exhibición para sobresaltar a los depredadores, que también usan los machos rivales entre sí.",
      },
      "bipedal-run": {
        name: "Correr sobre dos patas",
        description:
          "Levanta la parte delantera del cuerpo y corre sobre las patas traseras, tanto al huir como al bajar de un árbol y lanzarse hacia una presa. La gorguera permanece plegada.",
      },
      freeze: {
        name: "Agacharse y quedarse inmóvil",
        description:
          "Mantiene la gorguera plegada, se agacha y se queda inmóvil, confiando en el camuflaje de sus tonos pardo grisáceos: lo contrario de la exhibición.",
      },
    },
    morphs: { normal: "Normal (tipo silvestre)" },
  },
  fr: {
    name: "Lézard à collerette",
    behaviors: {
      "frill-display": {
        name: "Déployer la collerette",
        description:
          "Ouvre grand la gueule ; la collerette de son cou se déploie avec la mâchoire tout autour de la tête, tandis que la queue fouette l’air : une parade pour surprendre les prédateurs, également utilisée entre mâles rivaux.",
      },
      "bipedal-run": {
        name: "Courir sur deux pattes",
        description:
          "Redresse l’avant du corps et court sur ses pattes arrière, aussi bien pour fuir que pour descendre d’un arbre et se précipiter sur une proie. La collerette reste repliée.",
      },
      freeze: {
        name: "Se figer",
        description:
          "Garde la collerette repliée, se tapit et reste immobile, en se fiant à ses couleurs gris-brun qui le camouflent : tout le contraire de la parade.",
      },
    },
    morphs: { normal: "Normal (type sauvage)" },
  },
  de: {
    name: "Kragenechse",
    behaviors: {
      "frill-display": {
        name: "Kragen aufstellen",
        description:
          "Reißt das Maul weit auf; mit der Kieferbewegung spreizt sich der Kragen rund um den Kopf, während der Schwanz peitscht. Das Verhalten erschreckt Fressfeinde und kommt auch zwischen rivalisierenden Männchen vor.",
      },
      "bipedal-run": {
        name: "Auf zwei Beinen rennen",
        description:
          "Richtet den Vorderkörper auf und rennt auf den Hinterbeinen, sowohl auf der Flucht als auch, wenn sie vom Baum herab auf Beute zustürzt. Der Kragen bleibt angelegt.",
      },
      freeze: {
        name: "Regungslos verharren",
        description:
          "Lässt den Kragen angelegt, duckt sich und bleibt reglos, im Vertrauen auf ihre graubraune Tarnfärbung: das Gegenteil des Drohens.",
      },
    },
    morphs: { normal: "Normal (Wildform)" },
  },
  "pt-BR": {
    name: "Lagarto-de-gola",
    behaviors: {
      "frill-display": {
        name: "Abrir a gola",
        description:
          "Escancara a boca e, junto com a mandíbula, a gola do pescoço se abre em volta da cabeça enquanto a cauda chicoteia: uma exibição para assustar predadores, também usada entre machos rivais.",
      },
      "bipedal-run": {
        name: "Correr em duas patas",
        description:
          "Ergue a parte da frente do corpo e corre sobre as patas traseiras, tanto ao fugir quanto ao descer de uma árvore e avançar sobre uma presa. A gola fica fechada.",
      },
      freeze: {
        name: "Ficar imóvel",
        description:
          "Mantém a gola fechada, abaixa-se e não se mexe, confiando na camuflagem de seus tons marrom-acinzentados: o oposto da exibição.",
      },
    },
    morphs: { normal: "Normal (tipo selvagem)" },
  },
};
