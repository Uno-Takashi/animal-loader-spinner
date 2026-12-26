import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Peacock spider (Maratus volans), a male. Spec: specs/090-peacock-spider/spec.md
//
// Seen from the front, as the female sees him: the four forward eyes, the pale palps under them, three pairs of
// legs on the ground, and behind the head the fan of the raised abdomen and the third pair of legs.
// Behaviors: fan-dance (the third legs wave and the fan swings while he steps sideways, out and back) /
// fan-raise (the fan flutters, folds and goes down, and is raised again) / jump (off the third legs, the front ones
// stretched ahead, fan folded).

/** Species metadata. */
export const PEACOCK_SPIDER_INFO = {
  id: "peacock-spider",
  group: "arachnids",
  nameJa: "ピーコックスパイダー",
  nameEn: "Peacock spider",
  scientificName: "Maratus volans",
  behaviors: [
    {
      id: "fan-dance",
      nameJa: "扇のダンス",
      nameEn: "Fan dance",
      descriptionJa:
        "オスの求愛ダンス。色鮮やかな扇を立てて左右に振りながら、3番目の脚を上げ下げし、横へ足を運ぶ。",
      descriptionEn:
        "The courtship dance of the male. He holds up his colorful fan and swings it from side to side while he waves his third pair of legs and steps sideways.",
      cycleSeconds: 2.8,
    },
    {
      id: "fan-raise",
      nameJa: "扇を広げる",
      nameEn: "Fan raise",
      descriptionJa:
        "オスが腹部を持ち上げ、両わきのひだを開いて扇にする。扇をゆっくり開け閉めすることもある。求愛していないときは、ひだを腹部に巻きつけている。",
      descriptionEn:
        "The male lifts his abdomen and unfolds the flaps at its sides into a fan, which he sometimes flutters slowly. When he is not displaying, the flaps are wrapped around the abdomen.",
      cycleSeconds: 5,
    },
    {
      id: "jump",
      nameJa: "ジャンプ",
      nameEn: "Jump",
      descriptionJa: "おもに長い3番目の脚で地面をけって跳び上がる。扇はたたんだまま。",
      descriptionEn:
        "Leaps off the ground, pushing mainly with the long third pair of legs. The fan stays folded.",
      cycleSeconds: 2.8,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（オス）", nameEn: "Normal (male)" }],
  spec: "090-peacock-spider",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PeacockSpiderMorph = (typeof PEACOCK_SPIDER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PeacockSpiderBehavior = (typeof PEACOCK_SPIDER_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["fan-dance", "fan-raise", "jump"] as const;

// flap, plate: the sides and the middle of the fan; core: the green on the plate and in the eyes; arc, red: its
// lines; fringe: its hairs. band: the rings on the legs, and the hind legs, which stand behind. brush, tip: the dark
// and the white hair at the end of the third legs; brush is also the top of the head, tip also the rings and glints of
// the eyes. stripe: the red on the head and the plate, left out in mono: small, it would turn the fan into a face.
// eye, pupil: one dark disc in color; in mono the large eyes are paper with a pupil, the strongest mark of the head.
// edge: only for mono, the lines that part head, plate, flaps and legs.
const PALETTE: Palette<
  | "flap"
  | "plate"
  | "core"
  | "arc"
  | "red"
  | "fringe"
  | "leg"
  | "band"
  | "brush"
  | "tip"
  | "face"
  | "stripe"
  | "palp"
  | "eye"
  | "pupil"
  | "edge"
> = {
  color: {
    flap: "#f7a823",
    plate: "#23b5b2",
    core: "#2f7d4f",
    arc: "#6f7fe0",
    red: "#dd3a22",
    fringe: "#9cc7ee",
    leg: "#a39689",
    band: "#6a5e58",
    brush: "#514859",
    tip: "#fbf8f2",
    face: "#93a7b4",
    stripe: "var(--rs-red)",
    palp: "#e0d0bc",
    eye: "#0f2f33",
    pupil: "var(--rs-eye)",
    edge: "transparent",
  },
  mono: {
    flap: "ink",
    plate: "ink",
    core: "ink",
    arc: "paper",
    red: "paper",
    fringe: "ink",
    leg: "ink",
    band: "ink",
    brush: "ink",
    tip: "paper",
    face: "ink",
    stripe: "ink",
    palp: "ink",
    eye: "paper",
    pupil: "ink",
    edge: "paper",
  },
  primary: "flap",
  secondary: "plate",
};

// Drawn around x = 0. One side is drawn, and the other is the same mirrored (o); in the dance it is half a cycle
// behind, which makes the way back the mirror image of the way out.
// The body (y) moves by itself. A leg on the ground (g1, g2, g4) turns, by a skew, on its foot instead: the foot
// stays where it is, and the hip, which the head hides, follows the body. In the dance the first and fourth legs of
// one side step together with the second of the other. In the jump the first two (reach) turn at the hip, off the
// ground.
// The third leg turns at the body (u) and at the knee (l). It goes out and then up, beside the fan, not behind it.
// For the jump both angles were worked out from the height of the body, so that its foot stays on the ground until
// it leaves it, last of all.
// The fan turns at its foot, behind the head (fan), and gets lower when it points away from the viewer; the flaps (f)
// get narrower and droop, by a skew, when they fold round the abdomen.
const CSS = `
.rs-ps-flap{fill:var(--rs-flap);stroke:var(--rs-edge);stroke-width:5.4;paint-order:stroke}
.rs-ps-fringe{fill:none;stroke:var(--rs-fringe);stroke-width:2.4;stroke-linecap:round}
.rs-ps-dot{fill:var(--rs-fringe)}
.rs-ps-plate{fill:var(--rs-plate)}
.rs-ps-core{fill:var(--rs-core)}
.rs-ps-arc,.rs-ps-bar,.rs-ps-edge,.rs-ps-curl{fill:none;stroke:var(--rs-arc);stroke-width:1.7;stroke-linecap:round}
.rs-ps-bar{stroke:var(--rs-red);stroke-width:2.2}
.rs-ps-mid{stroke:var(--rs-stripe)}
.rs-ps-edge{stroke:var(--rs-edge);stroke-width:3}
.rs-ps-line{stroke-width:5}
.rs-ps-rim{stroke-width:7.4;stroke-linejoin:round}
.rs-ps-curl{stroke:var(--rs-leg);stroke-width:1}
.rs-ps-leg,.rs-ps-band{fill:none;stroke:var(--rs-leg);stroke-width:4.6;stroke-linecap:round;stroke-linejoin:round}
.rs-ps-g4{stroke:var(--rs-band);stroke-width:4}
.rs-ps-band{stroke:var(--rs-band);stroke-linecap:butt;stroke-dasharray:2.4 3.2;stroke-dashoffset:-2}
.rs-ps-brush{fill:var(--rs-brush)}
.rs-ps-tip{fill:var(--rs-tip);stroke:var(--rs-brush);stroke-width:1.2;stroke-linejoin:round}
.rs-ps-ring{fill:var(--rs-tip)}
.rs-ps-face{fill:var(--rs-face)}
.rs-ps-stripe{fill:var(--rs-stripe)}
.rs-ps-palp{fill:var(--rs-palp)}
.rs-ps-eye{fill:var(--rs-eye)}
.rs-ps-pupil{fill:var(--rs-pupil)}
.rs-ps-u{transform-origin:13px 68px;transform:rotate(38deg)}
.rs-ps-l{transform-origin:13px 43px;transform:rotate(-22deg)}
.rs-ps-fan{transform-origin:0px 56px}
.rs-ps-f{transform-origin:5.5px 41px}
.rs-ps-g1{transform-origin:14.6px 92px}
.rs-ps-g2{transform-origin:27px 90px}
.rs-ps-g4{transform-origin:35px 83px}
.rs-ps-b-fan-dance .rs-ps-y{animation:rs-ps-side calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-fan-dance .rs-ps-fan{animation:rs-ps-swing calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-dance .rs-ps-u{animation:rs-ps-wave calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-dance .rs-ps-l{animation:rs-ps-flex calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-dance .rs-ps-g1,.rs-ps-b-fan-dance .rs-ps-g4{animation:rs-ps-step calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-fan-dance .rs-ps-g2{animation:rs-ps-step-b calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-fan-dance .rs-ps-o .rs-ps-u,.rs-ps-b-fan-dance .rs-ps-o .rs-ps-l,.rs-ps-b-fan-dance .rs-ps-o .rs-ps-g1,.rs-ps-b-fan-dance .rs-ps-o .rs-ps-g2,.rs-ps-b-fan-dance .rs-ps-o .rs-ps-g4{animation-delay:calc(-1.4s / var(--rs-speed))}
.rs-ps-b-fan-raise .rs-ps-y{animation:rs-ps-rise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-raise .rs-ps-fan{animation:rs-ps-lift calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-raise .rs-ps-f{animation:rs-ps-open calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-raise .rs-ps-u{animation:rs-ps-arms calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-fan-raise .rs-ps-p{animation:rs-ps-flick calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ps-b-jump .rs-ps-fan{transform:scaleY(.36)}
.rs-ps-b-jump .rs-ps-f{transform:skewY(36deg) scaleX(.42)}
.rs-ps-b-jump .rs-ps-y{animation:rs-ps-leap calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-jump .rs-ps-u{transform:rotate(62.1deg);animation:rs-ps-thigh calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-jump .rs-ps-l{transform:rotate(101.7deg);animation:rs-ps-shin calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-jump .rs-ps-g1{transform-origin:8px 77px;animation:rs-ps-reach calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-jump .rs-ps-g2{transform-origin:10px 74px;animation:rs-ps-reach calc(2.8s / var(--rs-speed)) linear infinite}
.rs-ps-b-jump .rs-ps-g4{animation:rs-ps-land calc(2.8s / var(--rs-speed)) linear infinite}
@keyframes rs-ps-side{0%,93.8%,100%{transform:translateX(-4.4px)}3%{transform:translateX(-4.4px);animation-timing-function:ease-in}11%,86%{transform:translate(-2.2px,1.4px);animation-timing-function:ease-out}18.8%,68.8%{transform:translateX(0)}28%,78%{transform:translateX(0);animation-timing-function:ease-in}36%,61%{transform:translate(2.2px,1.4px);animation-timing-function:ease-out}43.8%{transform:translateX(4.4px)}53%{transform:translateX(4.4px);animation-timing-function:ease-in}}
@keyframes rs-ps-step{0%,3%,93.8%,100%{transform:translate(-4.4px,0) skewX(0)}7%,90%{transform:translate(-2.2px,-3.6px) skewX(5.2deg)}11%,86%{transform:translate(0,0) skewX(7.4deg)}18.8%,28%,68.8%,78%{transform:translate(0,0) skewX(0)}32%,65%{transform:translate(2.2px,-3.6px) skewX(5.2deg)}36%,61%{transform:translate(4.4px,0) skewX(7.4deg)}43.8%,53%{transform:translate(4.4px,0) skewX(0)}}
@keyframes rs-ps-step-b{0%,3%,93.8%,100%{transform:translate(-4.4px,0) skewX(0)}11%,86%{transform:translate(-4.4px,0) skewX(-7.4deg)}15%,82%{transform:translate(-2.2px,-3.6px) skewX(-5.2deg)}18.8%,28%,68.8%,78%{transform:translate(0,0) skewX(0)}36%,61%{transform:translate(0,0) skewX(-7.4deg)}40%,57%{transform:translate(2.2px,-3.6px) skewX(-5.2deg)}43.8%,53%{transform:translate(4.4px,0) skewX(0)}}
@keyframes rs-ps-swing{0%,9.5%,34.5%,100%{transform:rotate(5deg)}17.5%,42.5%{transform:rotate(-14deg)}50%,59.5%,84.5%{transform:rotate(-5deg)}67.5%,92.5%{transform:rotate(14deg)}}
@keyframes rs-ps-wave{0%,50%,100%{transform:rotate(38deg)}9.5%,34.5%{transform:rotate(41deg)}17.5%,42.5%{transform:rotate(34deg)}25%,75%{transform:rotate(36deg)}59.5%,84.5%{transform:rotate(47deg)}68%,93%{transform:rotate(30deg)}}
@keyframes rs-ps-flex{0%,50%,75%,100%{transform:rotate(-22deg)}59.5%,84.5%{transform:rotate(-20deg)}63.5%,88.5%{transform:rotate(-10deg)}70%,95%{transform:rotate(-28deg)}}
@keyframes rs-ps-flick{0%,46%,58%,70%,100%{transform:translateY(0)}52%,64%{transform:translateY(-2px)}}
@keyframes rs-ps-rise{0%,38%,84%,100%{transform:translateY(0)}47%,66%{transform:translateY(1.8px)}78%{transform:translateY(-1px)}}
@keyframes rs-ps-lift{0%,40%,86%,100%{transform:scaleY(1)}47%,73%{transform:scaleY(.36)}81%{transform:scaleY(1.05)}}
@keyframes rs-ps-open{0%,5%,16%,28%,35%,95%,100%{transform:skewY(0) scaleX(1)}10%,22%{transform:skewY(8deg) scaleX(.5)}41%,80%{transform:skewY(34deg) scaleX(.36)}89%{transform:skewY(0) scaleX(1.05)}}
@keyframes rs-ps-arms{0%,36%,82%,100%{transform:rotate(38deg)}46%,64%{transform:rotate(52deg)}73%{transform:rotate(31deg)}}
@keyframes rs-ps-leap{0%,8%,92%,100%{transform:translateY(0)}14%{transform:translateY(1.5px)}20%{transform:translateY(4.4px)}26%{transform:translateY(6px)}31%{transform:translateY(5.4px)}35%{transform:translateY(1.6px)}38%,66%{transform:translateY(-5px)}42%,62%{transform:translateY(-19.2px)}47%,57%{transform:translateY(-30.3px)}52%{transform:translateY(-34px)}70%{transform:translateY(3.6px)}74%{transform:translateY(5.6px)}79%{transform:translateY(3.4px)}86%{transform:translateY(.6px)}}
@keyframes rs-ps-thigh{0%,8%,92%,100%{transform:rotate(62.1deg)}14%{transform:rotate(58.7deg)}20%{transform:rotate(52.2deg)}26%{transform:rotate(48.6deg)}31%{transform:rotate(49.9deg)}35%{transform:rotate(58.5deg)}38%,66%{transform:rotate(73.3deg)}40%{transform:rotate(89.3deg)}42%{transform:rotate(106.3deg)}47%{transform:rotate(98.9deg)}52%{transform:rotate(89.1deg)}57%{transform:rotate(82.3deg)}62%{transform:rotate(75.8deg)}70%{transform:rotate(54deg)}74%{transform:rotate(49.5deg)}79%{transform:rotate(54.4deg)}86%{transform:rotate(60.8deg)}}
@keyframes rs-ps-shin{0%,8%,92%,100%{transform:rotate(101.7deg)}14%{transform:rotate(103.9deg)}20%{transform:rotate(107.7deg)}26%{transform:rotate(109.6deg)}31%{transform:rotate(108.9deg)}35%{transform:rotate(104deg)}38%,66%{transform:rotate(93.6deg)}40%{transform:rotate(79.4deg)}42%{transform:rotate(60.7deg)}47%{transform:rotate(71.7deg)}52%{transform:rotate(84.4deg)}57%{transform:rotate(90.9deg)}62%{transform:rotate(94.9deg)}70%{transform:rotate(106.7deg)}74%{transform:rotate(109.1deg)}79%{transform:rotate(106.4deg)}86%{transform:rotate(102.6deg)}}
@keyframes rs-ps-reach{0%,8%,92%,100%{transform:translateY(0) rotate(0) scaleY(1)}14%{transform:translateY(1.5px) rotate(-30deg) scaleY(1)}18%{transform:translateY(3.4px) rotate(-50deg) scaleY(1)}20%{transform:translateY(4.4px) rotate(-50deg) scaleY(1)}26%{transform:translateY(6px) rotate(-50deg) scaleY(1)}31%{transform:translateY(5.4px) rotate(-50deg) scaleY(1)}35%{transform:translateY(1.6px) rotate(-50deg) scaleY(1)}38%{transform:translateY(-5px) rotate(-50deg) scaleY(1)}42%{transform:translateY(-19.2px) rotate(-50deg) scaleY(1)}47%,57%{transform:translateY(-30.3px) rotate(-50deg) scaleY(1)}52%{transform:translateY(-34px) rotate(-50deg) scaleY(1)}62%{transform:translateY(-19.2px) rotate(-25deg) scaleY(1.1)}66%{transform:translateY(-5px) rotate(0) scaleY(1.32)}70%{transform:translateY(3.6px) rotate(0) scaleY(.77)}74%{transform:translateY(5.6px) rotate(0) scaleY(.64)}79%{transform:translateY(3.4px) rotate(0) scaleY(.78)}86%{transform:translateY(.6px) rotate(0) scaleY(.96)}}
@keyframes rs-ps-land{0%,8%,92%,100%{transform:translateY(0) scaleY(1)}14%,35%{transform:translateY(0) scaleY(.91)}20%{transform:translateY(0) scaleY(.74)}26%{transform:translateY(0) scaleY(.65)}31%{transform:translateY(0) scaleY(.68)}36%{transform:translateY(0) scaleY(1.04)}38%{transform:translateY(-2.6px) scaleY(1.14)}42%{transform:translateY(-15.8px) scaleY(1.2)}47%,57%{transform:translateY(-27.8px) scaleY(1.15)}52%{transform:translateY(-31.5px) scaleY(1.15)}62%{transform:translateY(-16.7px) scaleY(1.15)}66%{transform:translateY(0) scaleY(1.29)}70%{transform:translateY(0) scaleY(.79)}74%{transform:translateY(0) scaleY(.67)}79%{transform:translateY(0) scaleY(.8)}86%{transform:translateY(0) scaleY(.96)}}
`;

const HIND = <path className="rs-ps-leg rs-ps-g4" d="M9 70Q23 60 29 70L35 83" />;

const UP = (
  <g className="rs-ps-u">
    <path className="rs-ps-leg" d="M13 68V43" />
    <g className="rs-ps-l">
      <path className="rs-ps-leg" d="M13 43V24" />
      <path className="rs-ps-brush" d="M10.8 27Q8 21 10 16H16Q18 21 15.2 27Z" />
      <path className="rs-ps-tip" d="M10.4 16.4Q9 10 13 7.4Q17 10 15.6 16.4Z" />
    </g>
  </g>
);

const FLAP = (
  <g className="rs-ps-f">
    <path
      className="rs-ps-flap"
      d="M4.6 24.7C16.6 23.8 25.4 29.3 25.4 38.5C25.4 48.6 17.5 57.5 4.6 58.4Z"
    />
    <path
      className="rs-ps-fringe"
      d="M6.4 24.9C16.6 23.8 25.4 29.3 25.4 38.5C25.4 48.6 17.5 57.5 7.4 58.2"
    />
    <path
      className="rs-ps-arc"
      d="M7.4 30.2C15.1 29.9 20.8 35.2 19 44M7.4 35.8C12.3 35.4 15.1 40 12.9 48.1"
    />
    <path
      className="rs-ps-bar"
      d="M7.4 30.1C9.9 29.9 12.5 30.4 14.5 31.7M7.4 35.6C9 35.4 10.5 35.9 11.6 37"
    />
  </g>
);

const LEGS = (
  <>
    <g className="rs-ps-g2">
      <path className="rs-ps-edge rs-ps-rim" d="M10 74Q19 64 23.4 73L27 90" />
      <path className="rs-ps-leg" d="M10 74Q19 64 23.4 73L27 90" />
      <path className="rs-ps-band" d="M10 74Q19 64 23.4 73L27 90" />
    </g>
    <g className="rs-ps-g1">
      <path className="rs-ps-edge rs-ps-rim" d="M8 77Q13.6 70 15.8 78L14.6 92" />
      <path className="rs-ps-leg" d="M8 77Q13.6 70 15.8 78L14.6 92" />
      <path className="rs-ps-band" d="M8 77Q13.6 70 15.8 78L14.6 92" />
    </g>
  </>
);

const PALP = (
  <g className="rs-ps-p">
    <path
      className="rs-ps-palp"
      d="M-.2 74H11.6A2 2 0 0 1 12.8 77.6A2 2 0 0 1 12.6 81.2A2 2 0 0 1 10.4 84.2A2 2 0 0 1 7.2 86A2 2 0 0 1 3.8 85.4A2 2 0 0 1 1 83A2 2 0 0 1 .4 79.6Z"
    />
    <path className="rs-ps-curl" d="M3.6 81.4Q4.8 82.8 6.2 81.6M6.8 78.8Q8 80.2 9.4 79" />
  </g>
);

const ART = (
  <g transform="translate(50 4) scale(.94)">
    {HIND}
    <g className="rs-ps-o" transform="scale(-1 1)">
      {HIND}
    </g>
    <g className="rs-ps-y">
      {UP}
      <g className="rs-ps-o" transform="scale(-1 1)">
        {UP}
      </g>
      <g className="rs-ps-fan">
        {FLAP}
        <g transform="scale(-1 1)">{FLAP}</g>
        <path className="rs-ps-edge" d="M-8.6 28.4L-6.8 56.9M8.6 28.4L6.8 56.9" />
        <path
          className="rs-ps-plate"
          d="M-8.1 28.4Q-7.9 23.8 0 23.8Q7.9 23.8 8.1 28.4L6.4 56.9H-6.4Z"
        />
        <path
          className="rs-ps-core"
          d="M0 26.2C7.4 26.2 7.4 31 0 31C-7.4 31 -7.4 26.2 0 26.2ZM-5.2 33.9H5.2L2.4 51.4H-2.4Z"
        />
        <path className="rs-ps-fringe" d="M-5.9 24.9Q0 23.4 5.9 24.9" />
        <path className="rs-ps-bar rs-ps-mid" d="M-5 37.6L-3.5 50.5M5 37.6L3.5 50.5M0 43.1V50.5" />
        <circle className="rs-ps-dot" cx="1.8" cy="38.2" r="1.1" />
        <circle className="rs-ps-dot" cx="-1.8" cy="38.2" r="1.1" />
      </g>
    </g>
    {LEGS}
    <g className="rs-ps-o" transform="scale(-1 1)">
      {LEGS}
    </g>
    <g className="rs-ps-y">
      {PALP}
      <g transform="scale(-1 1)">{PALP}</g>
      <path
        className="rs-ps-edge rs-ps-line"
        d="M-14.5 66C-15 56 -11 51.6 0 51.6C11 51.6 15 56 14.5 66"
      />
      <path
        className="rs-ps-face"
        d="M-14.5 66C-15 56 -11 51.6 0 51.6C11 51.6 15 56 14.5 66C14 74 9 77 0 77C-9 77 -14 74 -14.5 66Z"
      />
      <path
        className="rs-ps-brush"
        d="M-13 57.6C-11 53 -7 51.6 0 51.6C7 51.6 11 53 13 57.6Q0 53.6 -13 57.6Z"
      />
      <path
        className="rs-ps-stripe"
        d="M-7.6 55.4L-3.2 54.9L-2.8 66H-8.2ZM7.6 55.4L3.2 54.9L2.8 66H8.2Z"
      />
      <circle className="rs-ps-ring" cx="6" cy="68" r="6.4" />
      <circle className="rs-ps-ring" cx="-6" cy="68" r="6.4" />
      <circle className="rs-ps-ring" cx="13.6" cy="64.6" r="3.6" />
      <circle className="rs-ps-ring" cx="-13.6" cy="64.6" r="3.6" />
      <circle className="rs-ps-eye" cx="6" cy="68" r="5.3" />
      <circle className="rs-ps-eye" cx="-6" cy="68" r="5.3" />
      <circle className="rs-ps-pupil" cx="13.6" cy="64.6" r="2.7" />
      <circle className="rs-ps-pupil" cx="-13.6" cy="64.6" r="2.7" />
      <circle className="rs-ps-pupil" cx="6" cy="68" r="4" />
      <circle className="rs-ps-pupil" cx="-6" cy="68" r="4" />
      <path
        className="rs-ps-core"
        d="M2.6 69.6A3.8 3.8 0 0 0 9.4 69.6Q6 72 2.6 69.6ZM-2.6 69.6A3.8 3.8 0 0 1 -9.4 69.6Q-6 72 -2.6 69.6Z"
      />
      <circle className="rs-ps-ring" cx="7.2" cy="66.4" r="1.6" />
      <circle className="rs-ps-ring" cx="-4.8" cy="66.4" r="1.6" />
    </g>
  </g>
);

/** Peacock spider spinner. You can pick a behavior (fan dance / fan raise / jump). */
export function PeacockSpiderSpinner(
  props: AnimalSpinnerProps<PeacockSpiderMorph, PeacockSpiderBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="peacock-spider"
      prefix="ps"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
