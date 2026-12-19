import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// フトアゴヒゲトカゲ（Pogona vitticeps）。仕様: specs/003-bearded-dragon/spec.md
//
// 真横から見た姿（頭が右）。喉の下の「ひげ」· 下あごの後ろと体側のトゲ · 幅の広い三角形の頭を、輪郭に出す。
// 行動: アームウェービング（服従の合図）/ ヘッドボビング（優位の誇示。ひげを膨らませて黒くする）/
// 口を開けて体温調節（ひげは膨らませない）。意味が逆の合図を、1 つの行動の中で混ぜない。
// モルフ: 配色の差分だけで表す（模様の無いゼロは、背の模様を体と同じ色にして消す）。

/** 種のメタデータ。 */
export const BEARDED_DRAGON_INFO = {
  id: "bearded-dragon",
  nameJa: "フトアゴヒゲトカゲ",
  nameEn: "Central bearded dragon",
  scientificName: "Pogona vitticeps",
  behaviors: [
    {
      id: "arm-wave",
      nameJa: "アームウェービング",
      nameEn: "Arm wave",
      descriptionJa:
        "3 本の肢で立ち、片方の前肢を持ち上げてゆっくり円を描いて回す。敵意が無いことを示す服従の合図。回し終えると、頭をゆっくり下げる。",
      descriptionEn:
        "Stands on three legs and slowly circles one forelimb, a submissive signal that defuses confrontation, then gives a slow bow.",
      cycleSeconds: 4,
    },
    {
      id: "head-bob",
      nameJa: "ヘッドボビング",
      nameEn: "Head bob",
      descriptionJa:
        "喉の「ひげ」を膨らませて黒くし、頭を素早く上下に振る。オスが優位を誇示する合図で、アームウェービングとは逆の意味。",
      descriptionEn:
        "Bobs its head quickly with the beard inflated and blackened: a male's dominance display, the opposite of the arm wave.",
      cycleSeconds: 4,
    },
    {
      id: "gaping",
      nameJa: "口を開けて体温調節",
      nameEn: "Gaping",
      descriptionJa:
        "日光浴で体が温まると、口を開けたままにして、蒸発で熱を逃がす。威嚇ではないので、「ひげ」は膨らませない。",
      descriptionEn:
        "Holds its mouth open while basking to shed heat by evaporation. It is not a threat display, so the beard stays relaxed.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "hypo", nameJa: "ハイポ", nameEn: "Hypo" },
    { id: "red", nameJa: "レッド", nameEn: "Red" },
    { id: "citrus", nameJa: "シトラス", nameEn: "Citrus" },
    { id: "zero", nameJa: "ゼロ", nameEn: "Zero" },
  ],
  spec: "003-bearded-dragon",
} as const satisfies SpeciesInfo;

/** 選べるモルフ。 */
export type BeardedDragonMorph = (typeof BEARDED_DRAGON_INFO)["morphs"][number]["id"];
/** 選べる行動。 */
export type BeardedDragonBehavior = (typeof BEARDED_DRAGON_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。
const MORPHS = ["normal", "hypo", "red", "citrus", "zero"] as const;
const BEHAVIORS = ["arm-wave", "head-bob", "gaping"] as const;

// spot: 背の模様と、重なる部位の縁（回す前肢 · 口の線）。flare: 誇示のときの黒い「ひげ」。
const PALETTE: Palette<"body" | "spot" | "beard" | "flare" | "eye" | "mouth"> = {
  color: {
    body: "#c9a063",
    spot: "#8f6a3e",
    beard: "#dfc38c",
    flare: "#453d3a",
    eye: "#2a1d12",
    mouth: "#f2cf5b",
  },
  mono: { body: "ink", spot: "paper", beard: "ink", flare: "ink", eye: "paper", mouth: "paper" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // 黒い色素が少ない。全体が明るく、模様も薄い。
    hypo: { color: { body: "#e9c98a", spot: "#c79d5e", beard: "#f2dca6" } },
    // 赤から赤橙色（選別交配の色の系統）。
    red: { color: { body: "#cf5a3a", spot: "#96321f", beard: "#eab590" } },
    // 鮮やかな黄色（選別交配の色の系統）。
    citrus: { color: { body: "#ecc531", spot: "#bd8b1f", beard: "#f3df94" } },
    // 模様が無い。銀色がかった灰色（背の模様は、CSS で体と同じ色にして消す）。
    zero: { color: { body: "#bdbbb8", spot: "#8f8d8b", beard: "#d3d1ce" } },
  },
};

const T = "var(--rs-speed)";

// 前肢: 肩を中心に、肢ごと 1 回転させる（手先が円を描く）。上を通るあいだは、ひじを曲げる。
// 下に太い線を敷いて、胴と重なっても見分けられる縁にする（上腕と前腕の縁を先に、肢を後に描く）。
// ひげ: 既定では淡い色でしぼんでいる（アニメーション無しの絵 = 止まったときの姿勢）。ヘッドボビングのときだけ膨らんで黒くなる。
// 口: 下あごを蝶番で回して開ける。口の中は、閉じているあいだ上あごと下あごの陰に隠れる。
const CSS = `
.rs-bd-body{fill:var(--rs-body)}
.rs-bd-pat{fill:var(--rs-spot)}
.rs-bd-m-zero .rs-bd-pat{fill:var(--rs-body)}
.rs-bd-eye{fill:var(--rs-eye)}
.rs-bd-mouth{fill:var(--rs-mouth)}
.rs-bd-lip{fill:none;stroke:var(--rs-spot);stroke-width:1;stroke-linecap:round}
.rs-bd-limb{fill:none;stroke:var(--rs-body);stroke-width:5.6;stroke-linecap:round;stroke-linejoin:round}
.rs-bd-rim{fill:none;stroke:var(--rs-spot);stroke-width:7.8;stroke-linecap:round;stroke-linejoin:round}
.rs-bd-beard{fill:var(--rs-beard);transform-origin:81px 45px}
.rs-bd-arm{transform-origin:62px 62px}
.rs-bd-fore{transform-origin:59.5px 71px}
.rs-bd-head{transform-origin:70px 45px}
.rs-bd-jaw{transform-origin:70.5px 44px}
.rs-bd-torso{transform-origin:48px 76px;animation:rs-bd-breathe calc(2s / ${T}) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(4s / ${T}) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-fore{animation:rs-bd-flex calc(4s / ${T}) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-head{animation:rs-bd-bow calc(4s / ${T}) ease-in-out infinite}
.rs-bd-b-head-bob .rs-bd-head{animation:rs-bd-bob calc(4s / ${T}) ease-in-out infinite}
.rs-bd-b-head-bob .rs-bd-beard{animation:rs-bd-flare calc(2s / ${T}) ease-in-out infinite}
.rs-bd-b-gaping .rs-bd-jaw{animation:rs-bd-gape calc(4s / ${T}) ease-in-out infinite}
@keyframes rs-bd-wave{0%{transform:rotate(0deg)}32%{transform:rotate(360deg)}64%,100%{transform:rotate(720deg)}}
@keyframes rs-bd-flex{0%,32%,64%,100%{transform:rotate(0deg)}16%,48%{transform:rotate(-40deg)}}
@keyframes rs-bd-bow{0%,68%,100%{transform:rotate(0deg)}80%,86%{transform:rotate(10deg)}}
@keyframes rs-bd-bob{0%,36%,50%,86%,100%{transform:rotate(0deg)}6%,18%,30%,56%,68%,80%{transform:rotate(9deg)}12%,24%,62%,74%{transform:rotate(-5deg)}}
@keyframes rs-bd-flare{0%,100%{fill:var(--rs-flare);transform:scale(1.15,1.45)}50%{fill:var(--rs-flare);transform:scale(1.2,1.6)}}
@keyframes rs-bd-gape{0%,8%,84%,100%{transform:rotate(0deg)}24%,68%{transform:rotate(27deg)}}
@keyframes rs-bd-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}
`;

const ART = (
  <>
    {/* 奥の肢（地面につけたまま） */}
    <path className="rs-bd-limb" d="M33 71L28.5 75.5L27 79.4L32.5 79.5" />
    <path className="rs-bd-limb" d="M67 62L66.5 71L69.5 79.4L75 79.5" />

    {/* 尾 */}
    <path className="rs-bd-body" d="M38 60C28 62 14 72 4 80.5C14 82 28 80 38 75Z" />
    <ellipse
      className="rs-bd-pat"
      cx="28"
      cy="70.5"
      rx="1.6"
      ry="3.2"
      transform="rotate(-62 28 70.5)"
    />
    <ellipse
      className="rs-bd-pat"
      cx="21"
      cy="74"
      rx="1.4"
      ry="2.6"
      transform="rotate(-60 21 74)"
    />
    <ellipse
      className="rs-bd-pat"
      cx="14"
      cy="77"
      rx="1.1"
      ry="1.9"
      transform="rotate(-58 14 77)"
    />

    {/* 胴。低く幅が広い。体側にトゲの列 */}
    <g className="rs-bd-torso">
      <path
        className="rs-bd-body"
        d="M37 73.6L39 78.4L41.5 74.4L44 78.6L46.5 74.2L49 78L51.5 73.4L54 77L56.5 72L59 75L61 70L63.5 72.4L65 66.6Z"
      />
      <path
        className="rs-bd-body"
        d="M31 63C39 57 50 52 60 48L71 42C74 50 73 60 67 66C59 74 44 77 32 74Z"
      />
      <ellipse
        className="rs-bd-pat"
        cx="38"
        cy="62.5"
        rx="3"
        ry="1.9"
        transform="rotate(-30 38 62.5)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="45"
        cy="58.5"
        rx="3"
        ry="1.9"
        transform="rotate(-28 45 58.5)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="52.5"
        cy="55"
        rx="3"
        ry="1.9"
        transform="rotate(-25 52.5 55)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="60"
        cy="51.8"
        rx="2.6"
        ry="1.7"
        transform="rotate(-24 60 51.8)"
      />
    </g>

    {/* 手前の後肢。太い線の縁を下に敷く（胴と重なっても見分けられる） */}
    <path className="rs-bd-rim" d="M37.5 67.5L44 73L38.5 79.4L44 79.5" />
    <path className="rs-bd-limb" d="M37.5 67.5L44 73L38.5 79.4L44 79.5" />

    {/* 頭。幅の広い三角形。喉の下に「ひげ」、下あごの後ろにトゲ */}
    <g className="rs-bd-head">
      <path className="rs-bd-mouth" d="M70.5 44L93.5 40.5L92.4 43.6Z" />
      <g className="rs-bd-jaw">
        <path className="rs-bd-mouth" d="M70.5 44L88 33.5L94.6 39.8Z" />
        <path
          className="rs-bd-beard"
          d="M70.5 45L91 43.5L89.4 47.4L90.2 50.8L86.8 49.4L86.8 53.6L83.4 51.2L82.6 55.6L79.6 52L78.2 56.4L76 52L73.6 56L72.4 51.2L68.6 53.6L70 48.6Z"
        />
        <path
          className="rs-bd-body"
          d="M69.5 43.5L94.6 39.8C95.2 42 94 43.8 92.4 44.3L74 50C71 50 69.5 47 69.5 43.5Z"
        />
      </g>
      <path className="rs-bd-body" d="M68.5 32L63 32.8L67 35.6L62 38L67 39.8L63.2 43.6L70 43.5Z" />
      <path
        className="rs-bd-body"
        d="M66 37C67 29 73 25 80 26C87 27 93 31 96 36C97 37.8 96.3 39.8 94.6 40.4L71.5 44.5Z"
      />
      <circle className="rs-bd-eye" cx="82" cy="32.6" r="2.3" />
      <path className="rs-bd-lip" d="M75 43.9L94 40.5" />
    </g>

    {/* 手前の前肢（アームウェービングで回す）。上腕と、ひじから先。太い線の縁を下に敷く */}
    <g className="rs-bd-arm">
      <path className="rs-bd-rim" d="M62 62L59.5 71" />
      <g className="rs-bd-fore">
        <path className="rs-bd-rim" d="M59.5 71L62 79.4L67.5 79.5" />
      </g>
      <path className="rs-bd-limb" d="M62 62L59.5 71" />
      <g className="rs-bd-fore">
        <path className="rs-bd-limb" d="M59.5 71L62 79.4L67.5 79.5" />
      </g>
    </g>
  </>
);

/** フトアゴヒゲトカゲのスピナー。行動（アームウェービング / ヘッドボビング / 口を開けて体温調節）とモルフを選べる。 */
export function BeardedDragonSpinner(
  props: ReptileSpinnerProps<BeardedDragonMorph, BeardedDragonBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="bearded-dragon"
      prefix="bd"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
