import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Griffon vulture (Gyps fulvus). Spec: specs/053-griffon-vulture/spec.md
//
// Seen from the front, standing on a low rock, the head turned to the viewer's left so that the hooked
// bill shows in the outline. Behaviors: spread-wings (stands tall, opens both wings, holds them, folds
// them) / tuck (the neck sinks into the ruff and the body settles on its legs). One morph.
//
// The artwork is drawn with the wings open. Each wing has three parts that turn around the shoulder, the
// elbow and the wrist, and the feathers turn at their roots; the fold is a rotation of each.

/** Species metadata. */
export const GRIFFON_VULTURE_INFO = {
  id: "griffon-vulture",
  group: "birds",
  nameJa: "シロエリハゲワシ",
  nameEn: "Griffon vulture",
  scientificName: "Gyps fulvus",
  behaviors: [
    {
      id: "spread-wings",
      nameJa: "翼を広げる",
      nameEn: "Spread wings",
      descriptionJa:
        "首を伸ばして立ち、両方の翼を大きく広げてしばらくそのままでいる。暑いときに熱を逃がしたり、水浴びのあとに羽を乾かしたりする姿勢。",
      descriptionEn:
        "Stands tall with its neck stretched, opens both wings wide and holds them. It does so to give off heat when it is hot, and to dry its feathers after a bath.",
      cycleSeconds: 6,
    },
    {
      id: "tuck",
      nameJa: "首をすくめる",
      nameEn: "Tuck in the head",
      descriptionJa:
        "首を襟巻きのような羽毛の中に縮め、翼を体につけて、うずくまるように腰を落とす。寒いときに熱を逃がさないための姿勢。",
      descriptionEn:
        "Draws its neck into the ruff, keeps its wings against the body and settles down on its legs. It does so to save heat when it is cold.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "053-griffon-vulture",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GriffonVultureMorph = (typeof GRIFFON_VULTURE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GriffonVultureBehavior = (typeof GRIFFON_VULTURE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["spread-wings", "tuck"] as const;

const PALETTE: Palette<
  | "body"
  | "flight"
  | "vane"
  | "line"
  | "tip"
  | "hollow"
  | "rim"
  | "head"
  | "ruff"
  | "bill"
  | "horn"
  | "eye"
  | "dark"
  | "rock"
> = {
  color: {
    body: "#b08a5e",
    flight: "#54412f",
    vane: "#6b543f",
    line: "#8a6642",
    tip: "#dcc6a2",
    hollow: "#c4a375",
    rim: "transparent",
    head: "#dcd1c0",
    ruff: "#f1e2c6",
    bill: "#6d6b70",
    horn: "#b9b2a4",
    eye: "#bd7f2e",
    dark: "#33291f",
    rock: "#9a948a",
  },
  mono: {
    body: "ink",
    flight: "ink",
    vane: "ink",
    line: "paper",
    tip: "paper",
    hollow: "paper",
    rim: "paper",
    head: "ink",
    ruff: "ink",
    bill: "ink",
    horn: "ink",
    eye: "paper",
    dark: "paper",
    rock: "ink",
  },
  primary: "body",
  secondary: "flight",
};

const CSS = `
.rs-gv-body,.rs-gv-covert{fill:var(--rs-body)}
.rs-gv-feather{fill:none;stroke:var(--rs-flight);stroke-width:4.6;stroke-linecap:round}
.rs-gv-q{stroke-width:4}
.rs-gv-alt{stroke:var(--rs-vane)}
.rs-gv-streak{fill:none;stroke:var(--rs-line);stroke-width:1.1;stroke-linecap:round}
.rs-gv-tips{fill:none;stroke:var(--rs-tip);stroke-width:4.2;stroke-linecap:round;stroke-dasharray:0 3.6}
.rs-gv-scene{transform-origin:50px 90px;transform:translateY(-4px)}
.rs-gv-crop{fill:var(--rs-vane)}
.rs-gv-head{fill:var(--rs-head)}
.rs-gv-neck{fill:none;stroke:var(--rs-head);stroke-width:8;stroke-linecap:round;transform-origin:50px 52px}
.rs-gv-ruff,.rs-gv-side{fill:var(--rs-ruff)}
.rs-gv-side{stroke:var(--rs-tip);stroke-linejoin:round;transform-origin:60px 48px}
.rs-gv-hollow{fill:var(--rs-hollow)}
.rs-gv-collar{transform-origin:50px 47px}
.rs-gv-bill,.rs-gv-rim{fill:var(--rs-bill)}
.rs-gv-rim{stroke:var(--rs-rim);stroke-width:2.4}
.rs-gv-horn{fill:var(--rs-horn)}
.rs-gv-eye{fill:var(--rs-eye);transform-origin:49.8px 32.6px}
.rs-gv-pupil{fill:var(--rs-dark)}
.rs-gv-top{transform-origin:50px 38px}
.rs-gv-trunk{transform-origin:50px 80px}
.rs-gv-cere{fill:none;stroke:var(--rs-dark);stroke-width:1.2;stroke-linecap:round}
.rs-gv-foot{fill:none;stroke:var(--rs-bill);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.rs-gv-tail{fill:var(--rs-flight)}
.rs-gv-rock{fill:var(--rs-rock)}
.rs-gv-arm{transform-origin:57px 48px}
.rs-gv-fore{transform-origin:67px 50.5px}
.rs-gv-hand{transform-origin:78px 42.5px}
.rs-gv-t{--rs-gv-f:-46deg;stroke-width:5.2}
.rs-gv-s1{--rs-gv-f:72deg;transform-origin:67.4px 50px;stroke-width:5.6}
.rs-gv-s2{--rs-gv-f:62deg;transform-origin:70.3px 48.5px}
.rs-gv-s3{--rs-gv-f:56deg;transform-origin:73px 46.5px}
.rs-gv-s4{--rs-gv-f:52deg;transform-origin:75.5px 45px}
.rs-gv-q1{--rs-gv-f:12deg;transform-origin:78px 44.5px}
.rs-gv-q2{--rs-gv-f:16deg;transform-origin:79px 45px}
.rs-gv-q3{--rs-gv-f:21deg;transform-origin:80.5px 45.5px}
.rs-gv-q4{--rs-gv-f:25deg;transform-origin:81.5px 46px}
.rs-gv-q5{--rs-gv-f:32deg;transform-origin:82.5px 46.5px}
.rs-gv-q6{--rs-gv-f:38deg;transform-origin:83.5px 47px}
.rs-gv-t1{transform-origin:57.8px 50px}
.rs-gv-t2{transform-origin:62.6px 51px}
.rs-gv-b-tuck .rs-gv-arm{transform:rotate(66deg)}
.rs-gv-b-tuck .rs-gv-fore{transform:rotate(-116deg)}
.rs-gv-b-tuck .rs-gv-hand{transform:rotate(45deg)}
.rs-gv-b-tuck .rs-gv-feather{transform:rotate(var(--rs-gv-f)) scaleY(.86)}
.rs-gv-b-tuck .rs-gv-tips{transform:translate(-1px,-3.6px)}
.rs-gv-b-tuck .rs-gv-scene{transform:translateY(4px) scale(1.36)}
.rs-gv-b-spread-wings .rs-gv-arm{animation:rs-gv-arm calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-fore{animation:rs-gv-fore calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-hand{animation:rs-gv-hand calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-feather{animation:rs-gv-fan calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-tips{animation:rs-gv-slide calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-trunk{transform:translateY(-2.5px);animation:rs-gv-rise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-top{transform:translateY(-9px);animation:rs-gv-stretch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-neck{transform:scaleY(1.5625);animation:rs-gv-long calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-spread-wings .rs-gv-eye,.rs-gv-b-tuck .rs-gv-eye{animation:rs-gv-blink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-trunk{transform:translateY(5px);animation:rs-gv-settle calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-top{transform:translateY(7px) rotate(-6deg);animation:rs-gv-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-neck{transform:scaleY(.53);animation:rs-gv-short calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-wings{transform:translateY(-3px);animation:rs-gv-hunch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-collar{transform:scale(1.18);animation:rs-gv-puff calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gv-b-tuck .rs-gv-side{transform:translateX(-3.6px);animation:rs-gv-close calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gv-arm{0%,17%,95%,100%{transform:rotate(66deg)}36%{transform:rotate(-4deg)}44%,80%{transform:rotate(0deg)}60%{transform:rotate(3deg)}}
@keyframes rs-gv-fore{0%,18%,94%,100%{transform:rotate(-116deg)}38%{transform:rotate(3deg)}46%,78%{transform:rotate(0deg)}62%{transform:rotate(-3deg)}}
@keyframes rs-gv-hand{0%,20%,92%,100%{transform:rotate(45deg)}41%,76%{transform:rotate(0deg)}60%{transform:rotate(3deg)}}
@keyframes rs-gv-fan{0%,19%,93%,100%{transform:rotate(var(--rs-gv-f)) scaleY(.86)}42%,77%{transform:rotate(0deg) scaleY(1)}}
@keyframes rs-gv-slide{0%,20%,93%,100%{transform:translate(-1px,-3.6px)}38%,79%{transform:translate(0,0)}}
@keyframes rs-gv-rise{0%,7%,98%,100%{transform:translateY(0)}22%,84%{transform:translateY(-2.5px)}}
@keyframes rs-gv-stretch{0%,6%,99%,100%{transform:translateY(0) rotate(0deg)}22%,40%,82%{transform:translateY(-9px) rotate(0deg)}52%{transform:translateY(-9px) rotate(7deg)}68%{transform:translateY(-9px) rotate(-6deg)}}
@keyframes rs-gv-long{0%,6%,99%,100%{transform:scaleY(1)}22%,82%{transform:scaleY(1.5625)}}
@keyframes rs-gv-settle{0%,12%,95%,100%{transform:translateY(0) scaleX(1)}32%,52%,73%{transform:translateY(5px) scaleX(1)}42%,62%{transform:translateY(5px) scaleX(1.03)}}
@keyframes rs-gv-sink{0%,7%,98%,100%{transform:translateY(0) rotate(0deg)}30%,70%{transform:translateY(7px) rotate(-6deg)}}
@keyframes rs-gv-short{0%,7%,98%,100%{transform:scaleY(1)}30%,70%{transform:scaleY(.53)}}
@keyframes rs-gv-hunch{0%,12%,95%,100%{transform:translateY(0)}32%,73%{transform:translateY(-3px)}}
@keyframes rs-gv-puff{0%,9%,96%,100%{transform:scale(1)}31%,71%{transform:scale(1.18)}}
@keyframes rs-gv-close{0%,9%,96%,100%{transform:translateX(0)}31%,71%{transform:translateX(-3.6px)}}
@keyframes rs-gv-blink{0%,54%,58%,100%{transform:scaleY(1)}56%{transform:scaleY(.12)}}
`;

const WING = (
  <g className="rs-gv-arm">
    <path className="rs-gv-feather rs-gv-t rs-gv-t1" d="M57.8 50L58 71" />
    <path className="rs-gv-feather rs-gv-alt rs-gv-t rs-gv-t2" d="M62.6 51L63 73" />
    <g className="rs-gv-fore">
      <g className="rs-gv-hand">
        <path className="rs-gv-feather rs-gv-q rs-gv-q6" d="M83.5 47L95.3 70" />
        <path className="rs-gv-feather rs-gv-alt rs-gv-q rs-gv-q5" d="M82.5 46.5L92 74.5" />
        <path className="rs-gv-feather rs-gv-q rs-gv-q4" d="M81.5 46L88 77" />
        <path className="rs-gv-feather rs-gv-alt rs-gv-q rs-gv-q3" d="M80.5 45.5L83.9 78" />
        <path className="rs-gv-feather rs-gv-q rs-gv-q2" d="M79 45L79.8 78" />
        <path className="rs-gv-feather rs-gv-alt rs-gv-q rs-gv-q1" d="M78 44.5L76.2 77" />
        <path className="rs-gv-tips" d="M84 54C82 55 79 55 76.5 54.6" />
        <path
          className="rs-gv-covert"
          d="M77.5 38.8C82 38.6 86.5 43 87.5 48C88 51 86.5 53 84.5 53.5C81 54.5 78 54.5 76 54Z"
        />
      </g>
      <path className="rs-gv-feather rs-gv-s4" d="M75.5 45L73.8 76.5" />
      <path className="rs-gv-feather rs-gv-alt rs-gv-s3" d="M73 46.5L71.4 76" />
      <path className="rs-gv-feather rs-gv-s2" d="M70.3 48.5L68.8 75" />
      <path className="rs-gv-feather rs-gv-alt rs-gv-s1" d="M67.4 50L65.8 74" />
      <path className="rs-gv-tips" d="M80 54.4C76 58 70.5 60 65.5 60.2" />
      <path
        className="rs-gv-covert"
        d="M65 46.3C69.5 45.8 72.5 38.8 77.5 38.8C81 38.8 83 41 83 45C83 49 82 52 79.5 54C75 57.5 70 59 65 59.5Z"
      />
    </g>
    <path className="rs-gv-tips" d="M66 60C62.4 60.8 59 60.6 55 59.4" />
    <path
      className="rs-gv-covert"
      d="M55 43.6C60 44 64 45 67 46.5C70 50 69 58.5 66 59.4C62 60.5 58 60 54 58.5Z"
    />
  </g>
);

const SIDE = (
  <path
    className="rs-gv-side"
    d="M62 43.4L61.6 45.4L64 47.4L62.4 49.2L63.8 52L61.4 52.6L61.8 55.6L59.2 55.4L58.6 58.2L56.6 57.2L55 60L53.6 57.4C52.6 54 52.8 49 53.4 45.6C54.4 44.2 55.8 43.3 57.4 42.9"
  />
);

const ART = (
  <g className="rs-gv-scene">
    <g className="rs-gv-trunk">
      <path className="rs-gv-tail" d="M43 66H57L56.4 78L53 79.4L50 78.6L47 79.4L43.6 78Z" />
    </g>
    <path
      className="rs-gv-rock"
      d="M22 90C22 85.5 28 84.5 33 82.5C38 80 60 79.5 66 82C72 83.5 78 85.5 78 90Z"
    />
    <path
      className="rs-gv-foot"
      d="M45.6 72V80M45.6 80L41.4 81.8M45.6 80L45 83.4M45.6 80L48 82.2"
    />
    <path
      className="rs-gv-foot"
      d="M54.4 72V80M54.4 80L58.6 81.8M54.4 80L55 83.4M54.4 80L52 82.2"
    />
    <g className="rs-gv-trunk">
      <g className="rs-gv-wings">
        <g transform="matrix(-1 0 0 1 100 0)">{WING}</g>
        {WING}
      </g>
      <path
        className="rs-gv-body"
        d="M50 43C57 43 60 46 61 52C62.4 60 62 67 59 74C58 76.4 55 77 53.5 75L50 71L46.5 75C45 77 42 76.4 41 74C38 67 37.6 60 39 52C40 46 43 43 50 43Z"
      />
      <path
        className="rs-gv-streak"
        d="M38.8 63C39 66.5 39.8 69.5 41 72M61.2 63C61 66.5 60.2 69.5 59 72M44.5 61V65M55.5 61V65M50 64.5V68M46.8 67.5V71M53.2 67.5V71"
      />
      <g className="rs-gv-collar">
        <path
          className="rs-gv-ruff"
          d="M50 33.4L52.8 31.4L54.6 33.8L58 33L58.8 36.4L62.2 36.8L61.4 40L64 42.4L62 44.8L64 47.6L61 48.4L60 51H40L39 48.4L36 47.6L38 44.8L36 42.4L38.6 40L37.8 36.8L41.2 36.4L42 33L45.4 33.8L47.2 31.4Z"
        />
        <ellipse className="rs-gv-hollow" cx="50" cy="42.4" rx="8.2" ry="7.4" />
      </g>
      <path className="rs-gv-crop" d="M45 52H55C55.6 56 53.4 61 50 62.4C46.6 61 44.4 56 45 52Z" />
      <path className="rs-gv-neck" d="M50 52C51 45 50.5 40 49.5 36" />
      <path
        className="rs-gv-head rs-gv-top"
        d="M49 27C54 26.6 57 29.2 57 33C57 37.5 54 40 50 40C45.5 40 43 37 43 33.5C43 29.5 45.5 27.2 49 27Z"
      />
      <g transform="matrix(-1 0 0 1 100 0)">{SIDE}</g>
      {SIDE}
      <g className="rs-gv-top">
        <path
          className="rs-gv-rim"
          d="M41 31.4C38.6 32.4 37 34.4 37 37C37 39 38 40.5 38.8 40.5C39.3 39 40 38 42 38H45"
        />
        <path
          className="rs-gv-bill"
          d="M45 30.6C40.5 30 37 32.5 37 37C37 39 38 40.5 38.8 40.5C39.3 39 40 38 42 38H46.4V30.8Z"
        />
        <path
          className="rs-gv-horn"
          d="M41.2 31.2C38.6 32.2 37 34.4 37 37C37 39 38 40.5 38.8 40.5C39.3 39 40 38 42 38C42.6 35.6 42.4 33.2 41.2 31.2Z"
        />
        <path className="rs-gv-cere" d="M45.6 30.8C46.4 33 46.4 36 45.6 38.2" />
        <g className="rs-gv-eye">
          <circle cx="49.8" cy="32.6" r="2" />
          <circle className="rs-gv-pupil" cx="49.6" cy="32.6" r="1.25" />
        </g>
      </g>
    </g>
  </g>
);

/**
 * Griffon vulture spinner. You can pick a behavior (spread wings / tuck in the head).
 */
export function GriffonVultureSpinner(
  props: AnimalSpinnerProps<GriffonVultureMorph, GriffonVultureBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="griffon-vulture"
      prefix="gv"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
