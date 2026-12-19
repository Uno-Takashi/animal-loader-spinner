import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// コーンスネーク（Pantherophis guttatus）。仕様: specs/005-corn-snake/spec.md
//
// 真上から見た姿。体は、左右にくねった閉じた道筋の上の「線」で描く（体のどこも、頭が通った道筋をなぞる）。
// 行動: 蛇行して進む（道筋を 1 周 · 舌の出し入れ）/ 尾を震わせて威嚇する（その場で尾の先を震わせ、頭を短く突き出す）。
// まぶたが無いので、まばたきをしない。尾の先にガラガラ（発音器）は無い。
// モルフ: 配色の差分だけで表す（アメラニスティックは、斑の縁が黒ではなく白）。

/** 種のメタデータ。 */
export const CORN_SNAKE_INFO = {
  id: "corn-snake",
  nameJa: "コーンスネーク",
  nameEn: "Corn snake",
  scientificName: "Pantherophis guttatus",
  behaviors: [
    {
      id: "slither",
      nameJa: "蛇行して進む",
      nameEn: "Slither",
      descriptionJa:
        "体を左右にくねらせる蛇行運動で進む。体のどこも、頭が通った道筋をなぞる。二叉の舌を出し入れして、においを確かめる。",
      descriptionEn:
        "Moves by lateral undulation: every point of the body follows the path the head took. It flicks its forked tongue to sample scents.",
      cycleSeconds: 4,
    },
    {
      id: "tail-rattle",
      nameJa: "尾を震わせて威嚇する",
      nameEn: "Tail rattle",
      descriptionJa:
        "追い詰められると、体を S 字に構えて尾の先を細かく震わせ、相手へ頭を突き出す。ガラガラ（発音器）は無く、尾が落ち葉に当たると音が出る。",
      descriptionEn:
        "When cornered it holds an S-shaped posture, rapidly vibrates the tip of its tail and strikes out. It has no rattle: the tail only buzzes against leaf litter.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "amelanistic", nameJa: "アメラニスティック（アルビノ）", nameEn: "Amelanistic" },
    { id: "anerythristic", nameJa: "アネリスリスティック", nameEn: "Anerythristic" },
    { id: "caramel", nameJa: "キャラメル", nameEn: "Caramel" },
    { id: "lavender", nameJa: "ラベンダー", nameEn: "Lavender" },
  ],
  spec: "005-corn-snake",
} as const satisfies SpeciesInfo;

/** 選べるモルフ。 */
export type CornSnakeMorph = (typeof CORN_SNAKE_INFO)["morphs"][number]["id"];
/** 選べる行動。 */
export type CornSnakeBehavior = (typeof CORN_SNAKE_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。
const MORPHS = ["normal", "amelanistic", "anerythristic", "caramel", "lavender"] as const;
const BEHAVIORS = ["slither", "tail-rattle"] as const;

const PALETTE: Palette<"body" | "blotch" | "edge" | "eye" | "tongue"> = {
  color: { body: "#e8872b", blotch: "#b3361c", edge: "#3a1c14", eye: "#2a1610", tongue: "#b5304a" },
  mono: { body: "ink", blotch: "paper", edge: "ink", eye: "paper", tongue: "ink" },
  primary: "body",
  secondary: "blotch",
  morphs: {
    // 黒い色素（メラニン）を作らない。斑の縁は黒ではなく白く、眼は赤い。
    amelanistic: {
      color: {
        body: "#f5a65b",
        blotch: "#e04a26",
        edge: "#fff1e2",
        eye: "#d6455c",
        tongue: "#e2708b",
      },
    },
    // 赤 · 橙の色素を欠く。灰色の地に、黒く縁取られた暗い灰褐色の斑。
    anerythristic: {
      color: {
        body: "#aaa49d",
        blotch: "#5c5550",
        edge: "#27211f",
        eye: "#1d1a19",
        tongue: "#6b5a5e",
      },
    },
    // 赤みが抜け、黄色〜黄褐色の地に、キャラメル色の斑。
    caramel: {
      color: {
        body: "#dcb264",
        blotch: "#a36b31",
        edge: "#5a3a1e",
        eye: "#2a1d12",
        tongue: "#a2524c",
      },
    },
    // 桃色の地に、紫がかった灰色の斑。眼はルビー色。
    lavender: {
      color: {
        body: "#e0b2be",
        blotch: "#9c88a6",
        edge: "#77648a",
        eye: "#7a2238",
        tongue: "#b0607a",
      },
    },
  },
};

// 道筋: 4 つの山を持つ、左右にくねった閉じた輪（時計回り）。長さは pathLength で 100 に正規化する。
// CSS の offset-path にも同じ道筋を、式の埋め込みではなく文字として書く（埋め込むと、利用側のバンドラーが
// 使わない種の CSS を配布物から落とせない）。道筋を変えるときは、両方を変える（テストが一致を確かめる）。
const TRACK =
  "M43.2 11.6C55.3 9.5 60.2 25.4 64.9 28.7S86.3 31.2 88.4 43.2S74.6 60.2 71.3 64.9S68.8 86.3 56.8 88.4S39.8 74.6 35.1 71.3S13.7 68.8 11.6 56.8S25.4 39.8 28.7 35.1S31.2 13.7 43.2 11.6Z";

// 体: 同じ道筋に、太さと長さの違う線を重ねる（尾へ向かって細くなる）。線の位置は --rs-cs-o（破線のずれ）で決まり、
// 「蛇行して進む」では、すべての線のずれを同じ速さで 100 だけ進める（頭と尾の先は offset-path で同じ道筋を進む）。
// 斑: 同じ道筋に、短い破線（縁 → 斑）を重ねる。体と一緒に進む。
// 舌: 既定では引っ込めておく（アニメーション無しの絵 = 止まったときの姿勢）。出すのは、頭が輪の内側へ向かう間だけ
// （外側へ向かう間に出すと、舌先が枠の端に寄る）。
// 首（rs-cs-nk）: ふだんは体の下に重なっていて、「尾を震わせて威嚇する」で頭を突き出すときだけ前へ伸びる。
// 尾: 「尾を震わせて威嚇する」では体が進まないので、止まった位置の尾を 1 つの形（rs-cs-rt）に差し替えて、根元から震わせる
// （線で描いた尾 rs-cs-a と同じ位置 · 同じ形。動きを止めても、姿は変わらない）。
const CSS = `
.rs-cs-ln{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-dasharray:var(--rs-cs-o) calc(100px - var(--rs-cs-o));stroke-dashoffset:var(--rs-cs-o)}
.rs-cs-t0{stroke-width:1.4;--rs-cs-o:62px}
.rs-cs-t1{stroke-width:1.8;--rs-cs-o:61px}
.rs-cs-t2{stroke-width:2.1;--rs-cs-o:60px}
.rs-cs-t3{stroke-width:2.5;--rs-cs-o:59px}
.rs-cs-t4{stroke-width:2.9;--rs-cs-o:58px}
.rs-cs-t5{stroke-width:3.2;--rs-cs-o:57px}
.rs-cs-t6{stroke-width:3.6;--rs-cs-o:56px}
.rs-cs-t7{stroke-width:4;--rs-cs-o:55px}
.rs-cs-t8{stroke-width:4.5;--rs-cs-o:53.5px}
.rs-cs-t9{stroke-width:5.1;--rs-cs-o:52px}
.rs-cs-t10{stroke-width:5.6;--rs-cs-o:50.5px}
.rs-cs-t11{stroke-width:6.2;--rs-cs-o:49px}
.rs-cs-t12{stroke-width:6.7;--rs-cs-o:47.5px}
.rs-cs-t13{stroke-width:7.3;--rs-cs-o:46px}
.rs-cs-t14{stroke-width:7.8;--rs-cs-o:44.5px}
.rs-cs-t15{stroke-width:8.4;--rs-cs-o:43px}
.rs-cs-nk{stroke-width:8.4;--rs-cs-o:6px}
.rs-cs-mk{stroke-linecap:butt}
.rs-cs-e{stroke:var(--rs-edge);stroke-width:6.8;stroke-dasharray:2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 62;--rs-cs-o:42.5px}
.rs-cs-s{stroke:var(--rs-blotch);stroke-width:5.2;stroke-dasharray:1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 62.7;--rs-cs-o:42.15px}
.rs-cs-s2{stroke:var(--rs-blotch);stroke-width:3.2;stroke-dasharray:1.2 2.8 1.2 2.8 1.2 90.8;--rs-cs-o:54.5px}
.rs-cs-on{offset-path:path("M43.2 11.6C55.3 9.5 60.2 25.4 64.9 28.7S86.3 31.2 88.4 43.2S74.6 60.2 71.3 64.9S68.8 86.3 56.8 88.4S39.8 74.6 35.1 71.3S13.7 68.8 11.6 56.8S25.4 39.8 28.7 35.1S31.2 13.7 43.2 11.6Z");offset-rotate:auto}
.rs-cs-head{offset-distance:0%}
.rs-cs-tail{offset-distance:38%}
.rs-cs-body{fill:var(--rs-body)}
.rs-cs-blotch{fill:var(--rs-blotch)}
.rs-cs-eye{fill:var(--rs-eye)}
.rs-cs-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;transform-origin:8px 0px;transform:scaleX(0)}
.rs-cs-rt{opacity:0;transform-origin:65.7px 81.5px}
.rs-cs-b-slither .rs-cs-ln{animation:rs-cs-go calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-slither .rs-cs-on{animation:rs-cs-lead calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-slither .rs-cs-tail{animation-delay:calc(-1.52s / var(--rs-speed))}
.rs-cs-b-slither .rs-cs-tongue{animation:rs-cs-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-tail-rattle .rs-cs-a{opacity:0}
.rs-cs-b-tail-rattle .rs-cs-rt{opacity:1;animation:rs-cs-rattle calc(.16s / var(--rs-speed)) ease-in-out infinite}
.rs-cs-b-tail-rattle .rs-cs-head{animation:rs-cs-strike calc(4s / var(--rs-speed)) ease-out infinite}
.rs-cs-b-tail-rattle .rs-cs-nk{animation:rs-cs-reach calc(4s / var(--rs-speed)) ease-out infinite}
@keyframes rs-cs-go{0%{stroke-dashoffset:var(--rs-cs-o)}100%{stroke-dashoffset:calc(var(--rs-cs-o) - 100px)}}
@keyframes rs-cs-lead{0%{offset-distance:0%}100%{offset-distance:100%}}
@keyframes rs-cs-flick{0%,27%,39%,77%,89%,100%{transform:scaleX(0)}30%,36%,80%,86%{transform:scaleX(1)}33%,83%{transform:scaleX(.6)}}
@keyframes rs-cs-rattle{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(11deg)}}
@keyframes rs-cs-strike{0%,50%,82%,100%{offset-distance:0%}56%{offset-distance:4.5%}}
@keyframes rs-cs-reach{0%,50%,82%,100%{stroke-dashoffset:6px}56%{stroke-dashoffset:1.5px}}
`;

const ART = (
  <>
    {/* 尾の先。細く尖る。ガラガラ（発音器）は無い */}
    <g className="rs-cs-on rs-cs-tail rs-cs-a">
      <path className="rs-cs-body" d="M.7 -.7L-4 0L.7 .7Z" />
    </g>
    <path
      className="rs-cs-body rs-cs-rt"
      d="M63.9 80.6L65.5 77.7L66.7 74.6L67.9 71.2L69 67.9L70.1 65.6L72.4 62.3L71.4 66.2L70.8 68.4L70.1 71.8L69.5 75.4L68.7 78.9L67.5 82.4Z"
    />

    {/* 体。尾へ向かって細くなる（細い線から順に重ねる。尾の先の 7 本は、震わせる尾と差し替わる） */}
    <path className="rs-cs-ln rs-cs-t0 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t1 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t2 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t3 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t4 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t5 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t6 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t7" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t8" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t9" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t10" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t11" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t12" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t13" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t14" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-nk" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t15" d={TRACK} pathLength={100} />

    {/* 背の斑。暗色の縁の中に、赤褐色の斑 */}
    <path className="rs-cs-ln rs-cs-mk rs-cs-e" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-mk rs-cs-s" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-mk rs-cs-s2" d={TRACK} pathLength={100} />

    {/* 頭（進む向きが +x）。首よりわずかに広い。丸い眼が両側にあり、まぶたは無い。頭の上に、槍の穂先の形の斑 */}
    <g className="rs-cs-on rs-cs-head">
      <path className="rs-cs-tongue" d="M8 0L13.5 0L16.3 -1.9M13.5 0L16.3 1.9" />
      <path
        className="rs-cs-body"
        d="M-8 0C-8 -4.4 -3.5 -5.7 .5 -5.5C6 -5.1 9.5 -3 9.5 0C9.5 3 6 5.1 .5 5.5C-3.5 5.7 -8 4.4 -8 0Z"
      />
      <path className="rs-cs-blotch" d="M-6.5 -2.6L2 0L-6.5 2.6L-4 0Z" />
      <circle className="rs-cs-eye" cx="4.2" cy="-3.7" r="1.3" />
      <circle className="rs-cs-eye" cx="4.2" cy="3.7" r="1.3" />
    </g>
  </>
);

/** コーンスネークのスピナー。行動（蛇行して進む / 尾を震わせて威嚇する）とモルフを選べる。 */
export function CornSnakeSpinner(props: ReptileSpinnerProps<CornSnakeMorph, CornSnakeBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="corn-snake"
      prefix="cs"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
