import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// ヘルマンリクガメ（Testudo hermanni）。仕様: specs/006-hermann-tortoise/spec.md
//
// 真上から見た姿（頭が上）。甲羅は楕円で、椎甲板 5 枚 · 肋甲板 4 対 · 縁の輪（項甲板 1 枚 + 縁甲板 12 対 = 25 枚）を
// 継ぎ目で描く。尾の真上に継ぎ目があるのは、最後の 1 対（臀甲板）が 2 枚に分かれるため（近縁のギリシャリクガメは分かれない）。
// 肢は太く短いこん棒の形で、爪だけが出る。水かき · 腿の突起を描かない。
// 行動: 甲羅に引き込んで、頭からおそるおそる出す / 歩く（後肢の次に同じ側の前肢が着き、対角の 2 本がほぼ同時に着く）。
// 甲羅は硬いので、どの行動でも形を変えない（伸び縮みさせない）。

/** 種のメタデータ。 */
export const HERMANN_TORTOISE_INFO = {
  id: "hermann-tortoise",
  nameJa: "ヘルマンリクガメ",
  nameEn: "Hermann's tortoise",
  scientificName: "Testudo hermanni",
  behaviors: [
    {
      id: "retreat",
      nameJa: "甲羅に引き込む",
      nameEn: "Retreat into the shell",
      descriptionJa:
        "頭 · 四肢 · 尾を甲羅の中へ引き込んで身を守る（おとなは、この守りのおかげで天敵が少ない）。首は横に折りたたまず、まっすぐ後ろへ引く。",
      descriptionEn:
        "Tucks its head, limbs and tail into the shell, which leaves adults with few predators. It pulls its head straight back rather than folding the neck sideways.",
      cycleSeconds: 6,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa:
        "後肢の次に同じ側の前肢を着き、対角の前肢と後肢をほぼ同時に着きながら、ゆっくり歩く。肢が地面に着いている時間が長い。",
      descriptionEn:
        "Walks slowly in a lateral-sequence, diagonally coupled gait: diagonal limbs land almost together and each foot stays on the ground for most of the stride.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "006-hermann-tortoise",
} as const satisfies SpeciesInfo;

/** 選べるモルフ。 */
export type HermannTortoiseMorph = (typeof HERMANN_TORTOISE_INFO)["morphs"][number]["id"];
/** 選べる行動。 */
export type HermannTortoiseBehavior = (typeof HERMANN_TORTOISE_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["retreat", "walk"] as const;

const PALETTE: Palette<"shell" | "mark" | "seam" | "skin" | "eye"> = {
  color: { shell: "#e2b23a", mark: "#33271b", seam: "#8f6a1f", skin: "#a8975c", eye: "#2a2116" },
  mono: { shell: "ink", mark: "ink", seam: "paper", skin: "ink", eye: "paper" },
  primary: "shell",
  secondary: "mark",
};

// 引き込む: 頭 · 四肢 · 尾を、甲羅の下へ平行移動して隠す（甲羅は上に重ねて描く。透けない）。出すのは遅く、引くのは一瞬。
// 歩く: 肢を付け根で前後に回す。着いている間（周期の 75 %）は後ろへ等速で、浮いている間（25 %）に前へ戻す。
//       着く順は 左後 → 左前 → 右後 → 右前。対角の 2 本（左前と右後 · 右前と左後）は 0.3 秒差でほぼ同時。
// 速さの倍率（var(--rs-speed)）は、定数を差し込まずに CSS へ直接書く。テンプレートリテラルに `${…}` があると、
// 利用側のバンドラー（esbuild）が「使わない種の CSS」を消せず、ほかの種だけを取り込んだ配布物にこの CSS が残る。
const CSS = `
.rs-ht-shell{fill:var(--rs-shell)}
.rs-ht-mark{fill:var(--rs-mark)}
.rs-ht-skin{fill:var(--rs-skin)}
.rs-ht-eye{fill:var(--rs-eye)}
.rs-ht-seam{fill:none;stroke:var(--rs-seam);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-ht-rim{fill:none;stroke:var(--rs-seam);stroke-width:5.5;stroke-dasharray:1 5.869;stroke-dashoffset:5.652}
.rs-ht-leg{fill:none;stroke:var(--rs-skin);stroke-width:10.5;stroke-linecap:round}
.rs-ht-claw{fill:none;stroke:var(--rs-skin);stroke-width:2;stroke-linecap:round}
.rs-ht-all{transform-origin:50px 53px}
.rs-ht-head{transform-origin:50px 22px}
.rs-ht-fl{transform-origin:39px 35px;--rs-ht-x:15px;--rs-ht-y:15px;--rs-ht-f:18deg;--rs-ht-r:-20deg}
.rs-ht-fr{transform-origin:61px 35px;--rs-ht-x:-15px;--rs-ht-y:15px;--rs-ht-f:-18deg;--rs-ht-r:20deg}
.rs-ht-hl{transform-origin:39px 73px;--rs-ht-x:13px;--rs-ht-y:-13px;--rs-ht-f:20deg;--rs-ht-r:-18deg}
.rs-ht-hr{transform-origin:61px 73px;--rs-ht-x:-13px;--rs-ht-y:-13px;--rs-ht-f:-20deg;--rs-ht-r:18deg}
.rs-ht-tail{--rs-ht-x:0px;--rs-ht-y:-10px}
.rs-ht-b-retreat .rs-ht-neck{animation:rs-ht-peek calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-retreat .rs-ht-head{animation:rs-ht-look calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-retreat .rs-ht-part{animation:rs-ht-tuck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-walk .rs-ht-limb{animation:rs-ht-step calc(3s / var(--rs-speed)) linear infinite}
.rs-ht-b-walk .rs-ht-hr{animation-delay:calc(-2.7s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-fr{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-hl{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-all{animation:rs-ht-yaw calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-walk .rs-ht-head{animation:rs-ht-steady calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ht-peek{0%,6%,96%,100%{transform:translateY(17px)}16%,26%{transform:translateY(7px)}38%,92%{transform:translateY(0)}}
@keyframes rs-ht-look{0%,56%,86%,100%{transform:rotate(0deg)}64%{transform:rotate(-16deg)}76%{transform:rotate(16deg)}}
@keyframes rs-ht-tuck{0%,40%,96%,100%{transform:translate(var(--rs-ht-x),var(--rs-ht-y))}54%,92%{transform:translate(0,0)}}
@keyframes rs-ht-step{0%,100%{transform:rotate(var(--rs-ht-f))}75%{transform:rotate(var(--rs-ht-r))}}
@keyframes rs-ht-yaw{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-ht-steady{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
`;

const ART = (
  <g className="rs-ht-all">
    {/* 尾。短く、先がとがる（先端に角質の鱗がある） */}
    <path className="rs-ht-skin rs-ht-part rs-ht-tail" d="M45.5 83L50 93.5L54.5 83Z" />

    {/* 四肢。太く短いこん棒の形。指は分かれず、短い爪だけが出る（前 5 本 · 後 4 本。水かきは無い） */}
    <g className="rs-ht-part rs-ht-limb rs-ht-fl">
      <path className="rs-ht-leg" d="M39 35L25.5 23.5" />
      <path
        className="rs-ht-claw"
        d="M21.1 23.8L18.9 23.9M21.3 22.1L19.2 21.4M22.2 20.6L20.5 19.2M23.5 19.6L22.5 17.6M25.1 19.1L24.9 16.9"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-fr">
      <path className="rs-ht-leg" d="M61 35L74.5 23.5" />
      <path
        className="rs-ht-claw"
        d="M74.9 19.1L75.1 16.9M76.5 19.6L77.5 17.6M77.8 20.6L79.5 19.2M78.7 22.1L80.8 21.4M78.9 23.8L81.1 23.9"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-hl">
      <path className="rs-ht-leg" d="M39 73L27 82" />
      <path
        className="rs-ht-claw"
        d="M25.7 86.2L25.1 88.3M24.1 85.3L22.7 87M23 83.8L21 84.8M22.6 82.1L20.4 82.1"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-hr">
      <path className="rs-ht-leg" d="M61 73L73 82" />
      <path
        className="rs-ht-claw"
        d="M77.4 82.1L79.6 82.1M77 83.8L79 84.8M75.9 85.3L77.3 87M74.3 86.2L74.9 88.3"
      />
    </g>

    {/* 頭と首。首は前後にまっすぐ出入りする（潜頸類。横に折りたたまない） */}
    <g className="rs-ht-neck">
      <g className="rs-ht-head">
        <path
          className="rs-ht-skin"
          d="M50 5.5C54.6 5.5 56.2 9.4 56.2 12.6C56.2 16 54.2 17.6 54 20V34H46V20C45.8 17.6 43.8 16 43.8 12.6C43.8 9.4 45.4 5.5 50 5.5Z"
        />
        <circle className="rs-ht-eye" cx="45.7" cy="11.4" r="1.3" />
        <circle className="rs-ht-eye" cx="54.3" cy="11.4" r="1.3" />
      </g>
    </g>

    {/* 甲羅。上に重ねて描く（中身は透けない）。形は変えない */}
    <ellipse className="rs-ht-shell" cx="50" cy="53" rx="27" ry="33" />
    {/* 黒い模様（甲板ごと） */}
    <ellipse className="rs-ht-mark" cx="50" cy="31.5" rx="4.3" ry="3" />
    <ellipse className="rs-ht-mark" cx="50" cy="42" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="53" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="64" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="74.5" rx="4.3" ry="3" />
    <ellipse className="rs-ht-mark" cx="39.3" cy="35.2" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="36" cy="46.8" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="36" cy="59.2" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="39.3" cy="70.8" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="60.7" cy="35.2" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="64" cy="46.8" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="64" cy="59.2" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="60.7" cy="70.8" rx="3.3" ry="3.6" />
    {/* 縁の輪の継ぎ目（25 枚。頭の真上は項甲板の中央、尾の真上は 2 枚に分かれた臀甲板の継ぎ目）と、その内側の継ぎ目 */}
    <ellipse className="rs-ht-rim" cx="50" cy="53" rx="24.25" ry="30.25" />
    <ellipse className="rs-ht-seam" cx="50" cy="53" rx="21.5" ry="27.5" />
    {/* 椎甲板 5 枚（中央の列）と、肋甲板 4 対（その両側）の継ぎ目 */}
    <path
      className="rs-ht-seam"
      d="M44 26.2L44.5 36.5L41 42L44.5 47.5L41 53L44.5 58.5L41 64L44.5 69.5L44 79.8M56 26.2L55.5 36.5L59 42L55.5 47.5L59 53L55.5 58.5L59 64L55.5 69.5L56 79.8M44.5 36.5H55.5M44.5 47.5H55.5M44.5 58.5H55.5M44.5 69.5H55.5M41 42L30.9 39.5M41 53H28.5M41 64L30.9 66.5M59 42L69.1 39.5M59 53H71.5M59 64L69.1 66.5"
    />
  </g>
);

/** ヘルマンリクガメのスピナー。行動（甲羅に引き込む / 歩く）を選べる。モルフは野生型だけ。 */
export function HermannTortoiseSpinner(
  props: ReptileSpinnerProps<HermannTortoiseMorph, HermannTortoiseBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="hermann-tortoise"
      prefix="ht"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
