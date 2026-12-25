import type { VEILED_CHAMELEON_INFO } from "../../reptiles/veiled-chameleon.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const veiledChameleon: SpeciesTranslations<typeof VEILED_CHAMELEON_INFO> = {
  "zh-CN": {
    name: "高冠变色龙",
    behaviors: {
      "look-around": {
        name: "环视四周",
        description:
          "头部不动，转动炮塔状的眼睛观察周围。卷曲的尾巴时而松开，时而重新卷起，身体在树枝上摇晃。",
      },
      "tongue-strike": {
        name: "弹舌捕食",
        description:
          "像捕捉猎物时那样，目光锁定前方，身体前倾，瞬间弹出舌头。收回舌头的速度比弹出时慢。",
      },
      display: {
        name: "体色炫耀",
        description:
          "像雄性向对手炫耀时那样，让条纹变亮，侧向压扁身体以显得更高大，紧紧卷起尾巴并摇晃身体。",
      },
    },
    morphs: { normal: "原色", translucent: "半透明" },
  },
  ko: {
    name: "베일드카멜레온",
    behaviors: {
      "look-around": {
        name: "주위 살피기",
        description:
          "머리는 움직이지 않고 포탑처럼 튀어나온 눈만 돌려 주위를 살핀다. 말린 꼬리를 풀었다가 다시 감고, 나뭇가지 위에서 몸을 앞뒤로 흔든다.",
      },
      "tongue-strike": {
        name: "혀 쏘기",
        description:
          "먹이를 잡을 때처럼 눈을 앞쪽에 고정한 채 몸을 내밀고 순식간에 혀를 쏜다. 혀를 거두어들이는 속도는 쏠 때보다 느리다.",
      },
      display: {
        name: "몸 색으로 과시하기",
        description:
          "수컷이 경쟁 상대에게 과시할 때처럼 줄무늬 색을 밝게 하고, 몸을 양옆으로 납작하게 만들어 더 커 보이게 하며, 꼬리를 단단히 말고 몸을 흔든다.",
      },
    },
    morphs: { normal: "노멀", translucent: "트랜스루센트" },
  },
  es: {
    name: "Camaleón velado",
    behaviors: {
      "look-around": {
        name: "Mirar alrededor",
        description:
          "Observa su entorno girando el ojo en forma de torreta sin mover la cabeza. La cola enrollada se afloja y se vuelve a enrollar, y el cuerpo se mece en la rama.",
      },
      "tongue-strike": {
        name: "Disparar la lengua",
        description:
          "Se inclina con el ojo fijo hacia delante, como cuando captura una presa, y dispara la lengua en un instante. Recogerla es más lento que dispararla.",
      },
      display: {
        name: "Exhibir los colores",
        description:
          "Aviva sus franjas, aplana el cuerpo para parecer más alto, enrolla con fuerza la cola y se balancea, como hacen los machos al exhibirse ante un rival.",
      },
    },
    morphs: { normal: "Normal", translucent: "Translúcido" },
  },
  fr: {
    name: "Caméléon casqué",
    behaviors: {
      "look-around": {
        name: "Regarder autour de soi",
        description:
          "Scrute les alentours en faisant pivoter son œil en tourelle, la tête immobile. Sa queue enroulée se desserre puis s’enroule de nouveau, et son corps se balance sur la branche.",
      },
      "tongue-strike": {
        name: "Projeter la langue",
        description:
          "Se penche, l’œil braqué vers l’avant, comme pour attraper une proie, et projette sa langue en un instant. Elle revient plus lentement qu’elle n’est partie.",
      },
      display: {
        name: "Parader en couleurs",
        description:
          "Avive ses bandes, aplatit son corps pour paraître plus haut, enroule fermement la queue et se balance, comme le font les mâles qui paradent face à un rival.",
      },
    },
    morphs: { normal: "Normal", translucent: "Translucide" },
  },
  de: {
    name: "Jemenchamäleon",
    behaviors: {
      "look-around": {
        name: "Umherschauen",
        description:
          "Sucht die Umgebung ab, indem es das kegelförmige Auge schwenkt, während der Kopf still bleibt. Der eingerollte Schwanz lockert sich und rollt sich wieder ein, und der Körper wippt auf dem Ast.",
      },
      "tongue-strike": {
        name: "Zunge herausschießen",
        description:
          "Beugt sich wie beim Beutefang mit nach vorn gerichtetem Auge vor und schießt die Zunge blitzschnell heraus. Das Zurückziehen dauert länger als der Schuss.",
      },
      display: {
        name: "Mit Farben imponieren",
        description:
          "Hellt die Streifen auf, flacht den Körper seitlich ab, um höher zu wirken, rollt den Schwanz fest ein und wippt, so wie Männchen einem Rivalen imponieren.",
      },
    },
    morphs: { normal: "Normal", translucent: "Translucent" },
  },
  "pt-BR": {
    name: "Camaleão-do-iêmen",
    behaviors: {
      "look-around": {
        name: "Observar ao redor",
        description:
          "Observa os arredores girando o olho em forma de torreta, sem mover a cabeça. A cauda enrolada se afrouxa e volta a se enrolar, e o corpo balança no galho.",
      },
      "tongue-strike": {
        name: "Disparar a língua",
        description:
          "Inclina-se com o olho fixo para a frente, como ao capturar uma presa, e dispara a língua em um instante. O recolhimento é mais lento que o disparo.",
      },
      display: {
        name: "Exibir as cores",
        description:
          "Aviva as listras, achata o corpo para parecer mais alto, enrola bem a cauda e balança, como fazem os machos ao se exibir para um rival.",
      },
    },
    morphs: { normal: "Normal", translucent: "Translúcido" },
  },
};
