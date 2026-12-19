import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// ニホンヤモリ（Gekko japonicus）。仕様: specs/007-japanese-gecko/spec.md
//
// 壁に貼り付いた姿を、背中側から見る。指先は扇形に広げ（趾下薄板）、尾は細く、眼は頭の両側に大きく張り出す。
// まぶたが無いので、まぶたの要素も、まばたきの動きも持たない。
// 行動: 壁を歩く（円を 1 周。対角の肢 · 体のくねり）/ 舌で眼を舐める / 明かりに集まる虫を待ち伏せる。
// モルフ: 野生型だけ（品種として流通していない）。

/** 種のメタデータ。 */
export const JAPANESE_GECKO_INFO = {
  id: "japanese-gecko",
  nameJa: "ニホンヤモリ",
  nameEn: "Schlegel's Japanese gecko",
  scientificName: "Gekko japonicus",
  behaviors: [
    {
      id: "wall-walk",
      nameJa: "壁を歩く",
      nameEn: "Wall walk",
      descriptionJa:
        "指の裏のひだ（趾下薄板）の細かい毛で壁に貼り付き、対角の肢をそろえて出しながら、体と尾を左右にくねらせて歩く。まぶたが無いので、まばたきをしない。",
      descriptionEn:
        "Clings to the wall with the fine hairs on its toe pads and walks by moving diagonal limbs together while its trunk and tail bend from side to side. It has no eyelids, so it never blinks.",
      cycleSeconds: 4,
    },
    {
      id: "eye-lick",
      nameJa: "舌で眼を舐める",
      nameEn: "Eye lick",
      descriptionJa:
        "まぶたが無く、眼は透明な鱗に覆われている。まばたきの代わりに、舌を伸ばして眼の表面を舐め、汚れを拭う。",
      descriptionEn:
        "Its eyes are covered by a clear scale instead of eyelids. Rather than blinking, it reaches out its tongue and wipes each eye clean.",
      cycleSeconds: 4,
    },
    {
      id: "ambush",
      nameJa: "虫を待ち伏せる",
      nameEn: "Ambush",
      descriptionJa:
        "夜、明かりのそばの壁でじっと動かずに待ち、明かりに集まる虫が近づくと、一気に飛びついて捕らえる。",
      descriptionEn:
        "At night it sits motionless on a wall near a light, then lunges at an insect drawn to the light once it comes close.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "007-japanese-gecko",
} as const satisfies SpeciesInfo;

/** 選べるモルフ。 */
export type JapaneseGeckoMorph = (typeof JAPANESE_GECKO_INFO)["morphs"][number]["id"];
/** 選べる行動。 */
export type JapaneseGeckoBehavior = (typeof JAPANESE_GECKO_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["wall-walk", "eye-lick", "ambush"] as const;

const PALETTE: Palette<"body" | "spot" | "eye" | "tongue" | "prey"> = {
  color: { body: "#a09382", spot: "#7d7162", eye: "#2a2622", tongue: "#e58a9b", prey: "#b59a63" },
  mono: { body: "ink", spot: "paper", eye: "paper", tongue: "ink", prey: "ink" },
  primary: "body",
  secondary: "spot",
};

// 体は、中心（50, 50）· 半径 28 の円に沿って曲げて描く。歩くときは、この円を 1 周する（rs-jg-orbit）。
// 歩み: 前半身と前肢、後半身と後肢を、逆向きに振る（rs-jg-step。振れ幅と向きは --rs-jg-a）。こうすると、
//   対角の肢がそろって前後し、胴が左右にくねる。尾の節は、先ほど遅らせる（波が先へ伝わる）。
// 舌と獲物は、既定では隠しておき（アニメーション無しの絵 = 止まったときの姿勢）、その行動のときだけ出す。
// 眼を舐めるときは、首から先だけを舐める側へ向ける（rs-jg-turn）。肢は壁に付けたままで、動かさない。
// 歩かない行動では、体を枠の中央へ寄せて大きく見せる（rs-jg-stage。動きではなく、置き場所）。
// 歩く行動では、体を 1.15 倍にして円の内側へ寄せる（rs-jg-pose。小さい表示でも輪郭が残るように。枠の 91 % を使う）。
// 飛びつき（rs-jg-pounce）は、体を円に沿って 22° 進める。ガは、その鼻先が届く所へ寄ってから消える。
const CSS = `
.rs-jg-body{fill:var(--rs-body)}
.rs-jg-eye{fill:var(--rs-eye)}
.rs-jg-leg{fill:none;stroke:var(--rs-body);stroke-width:3.1;stroke-linecap:round;stroke-linejoin:round}
.rs-jg-pad{fill:none;stroke:var(--rs-body);stroke-width:2.2;stroke-linecap:round}
.rs-jg-band{fill:none;stroke:var(--rs-spot);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.rs-jg-ring{fill:none;stroke:var(--rs-spot);stroke-width:1.5;stroke-linecap:round}
.rs-jg-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:2.3;stroke-linecap:round;transform:scale(0)}
.rs-jg-tongue-l{transform-origin:24.8px 34px}
.rs-jg-tongue-r{transform-origin:27.9px 36px}
.rs-jg-moth{opacity:0}
.rs-jg-wing{fill:var(--rs-prey);transform-origin:33.5px 23px}
.rs-jg-stage,.rs-jg-orbit{transform-origin:50px 50px}
.rs-jg-front{transform-origin:23.9px 60.1px;--rs-jg-a:3deg}
.rs-jg-rear{transform-origin:23.9px 60.1px;--rs-jg-a:-3deg}
.rs-jg-head{transform-origin:22.2px 46.4px;--rs-jg-a:-2deg}
.rs-jg-fl{transform-origin:17.8px 50.4px;--rs-jg-a:15deg}
.rs-jg-fr{transform-origin:26.2px 50.3px;--rs-jg-a:15deg}
.rs-jg-hl{transform-origin:27px 72px;--rs-jg-a:-15deg}
.rs-jg-hr{transform-origin:32.5px 66.7px;--rs-jg-a:-15deg}
.rs-jg-t1{transform-origin:32px 71.4px;--rs-jg-a:-5deg}
.rs-jg-t2{transform-origin:40.6px 76.4px;--rs-jg-a:-7deg}
.rs-jg-t3{transform-origin:50.4px 78px;--rs-jg-a:-8deg}
.rs-jg-b-wall-walk .rs-jg-pose{transform:translate(.9px,-10.5px) scale(1.15)}
.rs-jg-b-wall-walk .rs-jg-orbit{animation:rs-jg-lap calc(4s / var(--rs-speed)) linear infinite}
.rs-jg-b-wall-walk .rs-jg-sw{animation:rs-jg-step calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-jg-b-wall-walk .rs-jg-t1{animation-delay:calc(-.85s / var(--rs-speed))}
.rs-jg-b-wall-walk .rs-jg-t2{animation-delay:calc(-.7s / var(--rs-speed))}
.rs-jg-b-wall-walk .rs-jg-t3{animation-delay:calc(-.55s / var(--rs-speed))}
.rs-jg-b-eye-lick .rs-jg-stage{transform:translate(19.7px,-11.2px) scale(1.35)}
.rs-jg-b-eye-lick .rs-jg-tongue{animation:rs-jg-lick calc(4s / var(--rs-speed)) linear infinite}
.rs-jg-b-eye-lick .rs-jg-tongue-l{animation-delay:calc(-2s / var(--rs-speed))}
.rs-jg-b-eye-lick .rs-jg-head{animation:rs-jg-turn calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-jg-b-ambush .rs-jg-stage{transform:translate(18.5px,-3px) scale(1.3)}
.rs-jg-b-ambush .rs-jg-orbit{animation:rs-jg-pounce calc(4s / var(--rs-speed)) linear infinite}
.rs-jg-b-ambush .rs-jg-moth{animation:rs-jg-flit calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-jg-b-ambush .rs-jg-wing{animation:rs-jg-flap calc(.25s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-jg-lap{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes rs-jg-step{0%,100%{transform:rotate(calc(var(--rs-jg-a) * -1))}50%{transform:rotate(var(--rs-jg-a))}}
@keyframes rs-jg-lick{0%,12%,34%,100%{transform:scale(0)}17%,29%{transform:scale(1) rotate(-8deg)}23%{transform:scale(1) rotate(8deg)}}
@keyframes rs-jg-turn{0%,6%,40%,56%,90%,100%{transform:rotate(0deg)}14%,32%{transform:rotate(6deg)}64%,82%{transform:rotate(-6deg)}}
@keyframes rs-jg-pounce{0%,72%,96%,100%{transform:rotate(0deg)}76%,80%{transform:rotate(22deg)}}
@keyframes rs-jg-flit{0%,100%{opacity:1;transform:translate(0px,0px)}25%{opacity:1;transform:translate(3px,-2px)}50%{opacity:1;transform:translate(-2px,1px)}74%{opacity:1;transform:translate(-1px,4px)}76%,90%{opacity:0;transform:translate(-1px,4px)}}
@keyframes rs-jg-flap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.6)}}
`;

const ART = (
  <g className="rs-jg-stage">
    <g className="rs-jg-orbit">
      <g className="rs-jg-pose">
        {/* 後半身: 後肢 · 尾 · 腰。尾は細く、先へ細くなる */}
        <g className="rs-jg-sw rs-jg-rear">
          <g className="rs-jg-sw rs-jg-hl">
            <path className="rs-jg-leg" d="M27 72L20.5 73.5L21.8 80.1" />
            <path
              className="rs-jg-pad"
              d="M23.5 80.1L25.8 80M23.1 81.2L24.9 82.6M22.1 81.8L22.5 84M20.9 81.6L19.8 83.6M20.2 80.7L18 81.5"
            />
          </g>
          <g className="rs-jg-sw rs-jg-hr">
            <path className="rs-jg-leg" d="M32.5 66.7L34.4 60.3L40.8 61.8" />
            <path
              className="rs-jg-pad"
              d="M41.5 60.3L42.4 58.2M42.4 61.1L44.4 60M42.5 62.2L44.7 62.8M41.8 63.2L43.2 65M40.7 63.5L40.6 65.8"
            />
          </g>
          <g className="rs-jg-sw rs-jg-t1">
            <path
              className="rs-jg-body"
              d="M30.8 70.4C30 71.2 28.5 72.5 29.2 73.7S33 76.3 35 77.2S40 79.4 41.4 79.4S43 78 43.3 77.2S43.7 75.3 42.8 74.4S39.5 72.8 38 71.8S35 68.6 33.8 68.4S31.5 69.5 30.8 70.4Z"
            />
            <path className="rs-jg-ring" d="M36.3 75.9L37.5 73.6" />
            <g className="rs-jg-sw rs-jg-t2">
              <path
                className="rs-jg-body"
                d="M38.9 75.7C38.6 76.6 37.7 78 38.8 78.7S43.3 79.8 45.6 80S51.1 80.1 52.3 79.7S53.2 78.4 53.2 77.8S53.2 76.5 52.1 76.1S48.1 75.9 46.3 75.4S42.1 73.4 40.9 73.5S39.3 74.8 38.9 75.7Z"
              />
              <path className="rs-jg-ring" d="M43.5 78.1L43.9 76.4M48.4 78.6L48.4 77.4" />
              <g className="rs-jg-sw rs-jg-t3">
                <path
                  className="rs-jg-body"
                  d="M48.8 78C48.8 78.6 48.6 79.9 49.8 80S54.2 79.5 56.2 78.8S60.2 77.3 61.9 76.3S66.4 73 66.3 72.8S63 74.2 61.2 74.7S57.4 75.7 55.5 75.9S50.9 75.7 49.8 76S48.8 77.3 48.8 78Z"
                />
                <path className="rs-jg-ring" d="M53.6 78.2L53.5 77.4M58.3 76.8L58.2 76.7" />
              </g>
            </g>
          </g>
          <path
            className="rs-jg-body"
            d="M22.5 55.2C21 55.5 19.2 56 18.4 57.1S17.5 60.2 17.8 61.9S19.3 65.7 20.5 67.3S23.5 70.5 24.9 71.6S27.8 73.4 29 74S31.5 75.3 32.5 75.2S34.5 74.4 35 73.7S35.7 71.7 35.6 70.8S34.6 69.1 34.1 68.2S33.1 66.1 32.6 64.9S31.7 62.3 31.2 61.1S30.3 58.5 29.6 57.5S28.2 55.6 27 55.2S23.9 54.8 22.5 55.2Z"
          />
          <path className="rs-jg-band" d="M25.7 69L27 66L30.1 65.5M30.2 72.2L30.5 70.1L32.5 69.6" />
        </g>

        {/* 前半身: 前肢 · 胸 · 頭。指先は扇形に広げる（趾下薄板） */}
        <g className="rs-jg-sw rs-jg-front">
          <g className="rs-jg-sw rs-jg-fl">
            <path className="rs-jg-leg" d="M17.8 50.4L12.2 52.1L9.4 47" />
            <path
              className="rs-jg-pad"
              d="M7.7 47.5L5.6 48.3M7.8 46.4L5.6 45.5M8.5 45.5L7.4 43.5M9.7 45.3L10.1 43M10.7 45.9L12.5 44.4"
            />
          </g>
          <g className="rs-jg-sw rs-jg-fr">
            <path className="rs-jg-leg" d="M26.2 50.3L31.8 51.8L34.6 46.6" />
            <path
              className="rs-jg-pad"
              d="M33.2 45.6L31.4 44.2M34.2 45L33.7 42.7M35.3 45.1L36.4 43.1M36.1 46L38.2 45.1M36.2 47.1L38.4 47.8"
            />
          </g>
          <path
            className="rs-jg-body"
            d="M22.7 43.8C21.6 43.6 20 43.6 19.2 44.2S18.6 46.3 18.2 47.6S16.8 50.5 16.6 52.3S16.4 56.4 16.7 58.3S17.9 62.8 18.7 64.1S20.6 66 21.9 66.1S25 65.5 26.2 64.8S28.9 62.7 29.5 61.7S30.3 60 30.2 58.9S29.4 56.5 29 55.3S28 52.7 27.6 51.5S26.3 49.2 26 48.2S26.3 46.1 25.7 45.4S23.8 44 22.7 43.8Z"
          />
          <path
            className="rs-jg-band"
            d="M19.9 51.1L22 49.4L24.1 50.9M19.6 57.6L22.5 55.1L26 56M21.9 63.7L24.1 60.6L27.8 60.8"
          />

          {/* 頭。首より幅が広く、両側に大きな眼が張り出す。まぶたは無い */}
          <g className="rs-jg-sw rs-jg-head">
            <circle className="rs-jg-body" cx="19.2" cy="38.5" r="2.7" />
            <circle className="rs-jg-body" cx="28.4" cy="41.9" r="2.7" />
            <path
              className="rs-jg-body"
              d="M26.8 34.3C26 33.9 25 33.5 24 33.7S21.8 34.4 20.8 35.3S18.1 37.8 17.6 39.2S17.1 42.2 17.2 43.6S17.7 46.4 18.5 47.3S20.8 48.9 22 49S24.7 48.5 25.7 47.9S27.2 46.5 27.8 45.7S29.1 44.1 29.3 43.1S29.3 40.6 29.2 39.6S29 37.4 28.6 36.5S27.5 34.8 26.8 34.3Z"
            />
            <path className="rs-jg-band" d="M21.1 44.2L22.8 43.2L24 44.8" />
            <circle className="rs-jg-eye" cx="19.2" cy="38.5" r="1.9" />
            <circle className="rs-jg-eye" cx="28.4" cy="41.9" r="1.9" />
            {/* 舌。口の先から出て、眼の上へ届く（行動「舌で眼を舐める」のときだけ出す） */}
            <path className="rs-jg-tongue rs-jg-tongue-l" d="M24.8 34Q21.7 30 18.9 37.9" />
            <path className="rs-jg-tongue rs-jg-tongue-r" d="M27.9 36Q32.5 37.7 28.9 41.8" />
          </g>
        </g>
      </g>
    </g>

    {/* 獲物（明かりに集まる小さなガ）。行動「虫を待ち伏せる」のときだけ出す */}
    <g className="rs-jg-moth">
      <path
        className="rs-jg-wing"
        d="M33.5 23.4L30.6 25.6L28.4 19.8ZM33.5 23.4L38.6 19.8L36.4 25.6ZM33.5 20.6L34.5 23L33.5 26.2L32.5 23Z"
      />
    </g>
  </g>
);

/** ニホンヤモリのスピナー。行動（壁を歩く / 舌で眼を舐める / 虫を待ち伏せる）を選べる。 */
export function JapaneseGeckoSpinner(
  props: ReptileSpinnerProps<JapaneseGeckoMorph, JapaneseGeckoBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-gecko"
      prefix="jg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
