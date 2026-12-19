import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// ヒョウモントカゲモドキ（Eublepharis macularius）。仕様: specs/002-leopard-gecko/spec.md
//
// 真上から見た姿（頭が上）。指は細く描く（趾下薄板を持たないので、指先を広げない）。
// 行動: 尾を振る（尾の波打ち · 尾先の震え）/ 舌でにおいを確かめる（舌の出し入れ）。どちらもまばたきをする
// （ヤモリの仲間では例外的に、可動のまぶたを持つ）。
// モルフ: 配色の差分だけで表す（模様の無いブリザードは、斑を体と同じ色にして消す）。

/** 種のメタデータ。 */
export const LEOPARD_GECKO_INFO = {
  id: "leopard-gecko",
  nameJa: "ヒョウモントカゲモドキ",
  nameEn: "Leopard gecko",
  scientificName: "Eublepharis macularius",
  behaviors: [
    {
      id: "tail-wave",
      nameJa: "尾を振る",
      nameEn: "Tail wave",
      descriptionJa:
        "獲物を狙うときのように尾をゆっくり波打たせ、尾先を小刻みに震わせる。ヤモリの仲間では例外的にまぶたがあり、まばたきをする。",
      descriptionEn:
        "Slowly waves its raised tail, as it does when stalking prey, then rattles the tip. Unlike most geckos it has movable eyelids, so it blinks.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-flick",
      nameJa: "舌でにおいを確かめる",
      nameEn: "Tongue flick",
      descriptionJa:
        "舌を出し入れして、周りのにおいを確かめる（舌で集めたにおいの粒子を、口の中の器官で感じ取る）。尾はゆったり揺らす。",
      descriptionEn:
        "Flicks its tongue to sample scents around it, carrying them to the vomeronasal organ, while the tail sways gently.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（ハイイエロー）", nameEn: "Normal (High Yellow)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "mack-snow", nameJa: "マックスノー", nameEn: "Mack Snow" },
    { id: "blizzard", nameJa: "ブリザード", nameEn: "Blizzard" },
    { id: "tangerine", nameJa: "タンジェリン", nameEn: "Tangerine" },
    { id: "black-night", nameJa: "ブラックナイト", nameEn: "Black Night" },
  ],
  spec: "002-leopard-gecko",
} as const satisfies SpeciesInfo;

/** 選べるモルフ。 */
export type LeopardGeckoMorph = (typeof LEOPARD_GECKO_INFO)["morphs"][number]["id"];
/** 選べる行動。 */
export type LeopardGeckoBehavior = (typeof LEOPARD_GECKO_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。
const MORPHS = ["normal", "albino", "mack-snow", "blizzard", "tangerine", "black-night"] as const;
const BEHAVIORS = ["tail-wave", "tongue-flick"] as const;

const PALETTE: Palette<"body" | "tail" | "spot" | "eye" | "tongue"> = {
  color: { body: "#f0be3c", tail: "#ddd0e3", spot: "#3a2a1c", eye: "#2a1d12", tongue: "#e58a9b" },
  mono: { body: "ink", tail: "ink", spot: "paper", eye: "paper", tongue: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // 黒い色素を作らない。斑は茶色がかり、眼は赤みを帯びる。
    albino: { color: { body: "#f5c98b", tail: "#efcdb8", spot: "#b47c5c", eye: "#a8483f" } },
    // 黄色が抜け、白っぽい地に黒い斑。
    "mack-snow": { color: { body: "#d3cfcb", tail: "#e0dbe2", spot: "#2a2625", eye: "#1c1a19" } },
    // 模様が無い。斑と尾の帯を、体と同じ色にして消す。
    blizzard: {
      color: { body: "#cbc7d6", tail: "#cbc7d6", spot: "#cbc7d6", eye: "#2a2433" },
      mono: { spot: "ink" },
    },
    // 橙色が強く、斑が薄い。尾も橙色（キャロットテール）。
    tangerine: { color: { body: "#f08a2c", tail: "#f3a04a", spot: "#8a4a1c", eye: "#2a1d12" } },
    // 黒い色素が多く、全身が黒に近い。
    "black-night": {
      color: { body: "#3d3638", tail: "#474043", spot: "#1d191a", eye: "#0f0d0e" },
    },
  },
};

// 尾: 節を入れ子にして、同じ揺れを根元から先へ遅らせて重ねる（波が先へ伝わる）。
// まばたき: まぶた（体の色）が眼を覆う。閉じている時間は周期のごく一部。
// CSS には式を埋め込まない（`${…}` があると、利用側のバンドラーが使わない種の CSS を落とせない）。
// 舌: 既定では引っ込めておき（アニメーション無しの絵 = 止まったときの姿勢）、行動「舌でにおいを確かめる」のときだけ出す。
const CSS = `
.rs-lg-body{fill:var(--rs-body)}
.rs-lg-tail{fill:var(--rs-tail)}
.rs-lg-spot{fill:var(--rs-spot)}
.rs-lg-eye{fill:var(--rs-eye)}
.rs-lg-limb{fill:none;stroke:var(--rs-body);stroke-width:4.6;stroke-linecap:round;stroke-linejoin:round}
.rs-lg-toe{fill:none;stroke:var(--rs-body);stroke-width:1.5;stroke-linecap:round}
.rs-lg-s1{transform-origin:50px 61px;--rs-lg-a:7deg}
.rs-lg-s2{transform-origin:50px 68px;--rs-lg-a:10deg}
.rs-lg-s3{transform-origin:50px 75px;--rs-lg-a:12deg}
.rs-lg-s4{transform-origin:50px 81px;--rs-lg-a:13deg}
.rs-lg-s5{transform-origin:50px 86px;--rs-lg-a:13deg}
.rs-lg-rattle{transform-origin:50px 81px}
.rs-lg-tongue{fill:var(--rs-tongue);transform-origin:50px 9px;transform:scaleY(0)}
.rs-lg-lid{transform:scaleX(0);animation:rs-lg-blink calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-lid ellipse{fill:var(--rs-body)}
.rs-lg-lid path{fill:none;stroke:var(--rs-spot);stroke-width:.8;stroke-linecap:round}
.rs-lg-lid-l{transform-origin:41.6px 19.5px}
.rs-lg-lid-r{transform-origin:58.4px 19.5px}
.rs-lg-torso{transform-origin:50px 46px;animation:rs-lg-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tail-wave .rs-lg-seg{animation:rs-lg-wag calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tail-wave .rs-lg-s2{animation-delay:calc(-1.75s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s3{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s4{animation-delay:calc(-1.25s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s5{animation-delay:calc(-1s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-rattle{animation:rs-lg-rattle calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-b-tongue-flick .rs-lg-seg{animation:rs-lg-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tongue-flick .rs-lg-s2{animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s3{animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s4{animation-delay:calc(-2.8s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s5{animation-delay:calc(-2.4s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-tongue{animation:rs-lg-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-b-tongue-flick .rs-lg-head{animation:rs-lg-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-lg-wag{0%,100%{transform:rotate(calc(var(--rs-lg-a) * -1))}50%{transform:rotate(var(--rs-lg-a))}}
@keyframes rs-lg-sway{0%,100%{transform:rotate(calc(var(--rs-lg-a) * -.4))}50%{transform:rotate(calc(var(--rs-lg-a) * .4))}}
@keyframes rs-lg-rattle{0%,78%,94%,100%{transform:rotate(0deg)}80%,84%,88%,92%{transform:rotate(7deg)}82%,86%,90%{transform:rotate(-7deg)}}
@keyframes rs-lg-blink{0%,43%,52%,100%{transform:scaleX(0)}46%,49%{transform:scaleX(1)}}
@keyframes rs-lg-breathe{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.04)}}
@keyframes rs-lg-flick{0%,18%,30%,58%,70%,100%{transform:scaleY(0)}21%,27%,61%,67%{transform:scaleY(1)}24%,64%{transform:scaleY(.7)}}
@keyframes rs-lg-nod{0%,16%,32%,56%,72%,100%{transform:translateY(0)}22%,26%,62%,66%{transform:translateY(-1px)}}
`;

const ART = (
  <>
    {/* 四肢。指は細い線で描く（趾下薄板を持たない） */}
    <path className="rs-lg-limb" d="M43 35L32.5 32.5L29.5 25.5" />
    <path
      className="rs-lg-toe"
      d="M29.5 25.5L25.2 24.6M29.5 25.5L26 21.6M29.5 25.5L28.2 20.4M29.5 25.5L30.8 20.6M29.5 25.5L33 22.4"
    />
    <path className="rs-lg-limb" d="M57 35L67.5 32.5L70.5 25.5" />
    <path
      className="rs-lg-toe"
      d="M70.5 25.5L74.8 24.6M70.5 25.5L74 21.6M70.5 25.5L71.8 20.4M70.5 25.5L69.2 20.6M70.5 25.5L67 22.4"
    />
    <path className="rs-lg-limb" d="M44 57L32 54.5L28.5 61.5" />
    <path
      className="rs-lg-toe"
      d="M28.5 61.5L24.2 60.2M28.5 61.5L23.9 63.4M28.5 61.5L25 66M28.5 61.5L27.6 66.8M28.5 61.5L30.6 66.2"
    />
    <path className="rs-lg-limb" d="M56 57L68 54.5L71.5 61.5" />
    <path
      className="rs-lg-toe"
      d="M71.5 61.5L75.8 60.2M71.5 61.5L76.1 63.4M71.5 61.5L75 66M71.5 61.5L72.4 66.8M71.5 61.5L69.4 66.2"
    />

    {/* 尾。根元が太く、先へ細くなる（栄養を蓄える） */}
    <g className="rs-lg-seg rs-lg-s1">
      <ellipse className="rs-lg-tail" cx="50" cy="65.5" rx="7.4" ry="6.5" />
      <ellipse className="rs-lg-spot" cx="50" cy="67" rx="6" ry="1.5" />
      <g className="rs-lg-seg rs-lg-s2">
        <ellipse className="rs-lg-tail" cx="50" cy="72.5" rx="7.8" ry="6.5" />
        <ellipse className="rs-lg-spot" cx="50" cy="73.5" rx="6.4" ry="1.5" />
        <g className="rs-lg-seg rs-lg-s3">
          <ellipse className="rs-lg-tail" cx="50" cy="79" rx="6.8" ry="6" />
          <ellipse className="rs-lg-spot" cx="50" cy="80" rx="5.4" ry="1.4" />
          <g className="rs-lg-rattle">
            <g className="rs-lg-seg rs-lg-s4">
              <ellipse className="rs-lg-tail" cx="50" cy="84.5" rx="5.2" ry="5.5" />
              <ellipse className="rs-lg-spot" cx="50" cy="85.8" rx="3.8" ry="1.2" />
              <g className="rs-lg-seg rs-lg-s5">
                <path
                  className="rs-lg-tail"
                  d="M45.6 86C46 91.5 48.6 96 50 97C51.4 96 54 91.5 54.4 86Z"
                />
                <ellipse className="rs-lg-spot" cx="50" cy="90.5" rx="2.2" ry="1" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    {/* 胴 */}
    <g className="rs-lg-torso">
      <path
        className="rs-lg-body"
        d="M44 27C41 33 38 40 38.2 47C38.4 54 41.5 58.5 43 62C45 66.5 55 66.5 57 62C58.5 58.5 61.6 54 61.8 47C62 40 59 33 56 27Z"
      />
      <circle className="rs-lg-spot" cx="46" cy="36" r="1.6" />
      <circle className="rs-lg-spot" cx="54.5" cy="38.5" r="1.9" />
      <circle className="rs-lg-spot" cx="49.5" cy="43" r="1.4" />
      <circle className="rs-lg-spot" cx="43.5" cy="45.5" r="1.8" />
      <circle className="rs-lg-spot" cx="56" cy="47" r="1.5" />
      <circle className="rs-lg-spot" cx="50.5" cy="51" r="2" />
      <circle className="rs-lg-spot" cx="45" cy="54.5" r="1.4" />
      <circle className="rs-lg-spot" cx="55" cy="56" r="1.7" />
      <circle className="rs-lg-spot" cx="49.5" cy="59.5" r="1.3" />
    </g>

    {/* 頭。首より幅が広く、両側に眼がある。舌は鼻先の下に引っ込めておく */}
    <g className="rs-lg-head">
      <ellipse className="rs-lg-tongue" cx="50" cy="5.6" rx="1.9" ry="4" />
      <ellipse className="rs-lg-body" cx="41.6" cy="19.5" rx="3.4" ry="4.4" />
      <ellipse className="rs-lg-body" cx="58.4" cy="19.5" rx="3.4" ry="4.4" />
      <path
        className="rs-lg-body"
        d="M50 7C56.5 7 61 13.5 61.3 20.5C61.5 26.5 57 30.5 50 30.5C43 30.5 38.5 26.5 38.7 20.5C39 13.5 43.5 7 50 7Z"
      />
      <circle className="rs-lg-spot" cx="50" cy="14" r="1.3" />
      <circle className="rs-lg-spot" cx="46.5" cy="23" r="1.5" />
      <circle className="rs-lg-spot" cx="53.8" cy="24" r="1.3" />
      <circle className="rs-lg-spot" cx="50.3" cy="19.5" r="1" />

      {/* 眼と、まぶた（まばたきで閉じる） */}
      <ellipse className="rs-lg-eye" cx="41.6" cy="19.5" rx="2.2" ry="3.1" />
      <ellipse className="rs-lg-eye" cx="58.4" cy="19.5" rx="2.2" ry="3.1" />
      <g className="rs-lg-lid rs-lg-lid-l">
        <ellipse cx="41.6" cy="19.5" rx="2.6" ry="3.5" />
        <path d="M41.6 17.2L41.6 21.8" />
      </g>
      <g className="rs-lg-lid rs-lg-lid-r">
        <ellipse cx="58.4" cy="19.5" rx="2.6" ry="3.5" />
        <path d="M58.4 17.2L58.4 21.8" />
      </g>
    </g>
  </>
);

/** ヒョウモントカゲモドキのスピナー。行動（尾を振る / 舌でにおいを確かめる）とモルフを選べる。 */
export function LeopardGeckoSpinner(
  props: ReptileSpinnerProps<LeopardGeckoMorph, LeopardGeckoBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="leopard-gecko"
      prefix="lg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
