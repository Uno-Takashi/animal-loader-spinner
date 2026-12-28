import type { ReactNode } from "react";
import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Common cuttlefish (Sepia officinalis). Spec: specs/114-common-cuttlefish/spec.md
//
// Seen from the side and a little from above, facing right, the head higher than the tail. Two pale fins run along the
// dark back and end at the tail, with a gap between them. `hover` (the default) hangs in the water while the wave runs
// along the fins to the head. In `passing-cloud` it runs to the tail, the first pair of arms is raised, and dark bands
// run from the tail over the back, the head and the arms: slits that show a dark copy of what they pass over. The
// morphs are body patterns that one animal switches between, not breeds.

/** Species metadata. */
export const COMMON_CUTTLEFISH_INFO = {
  id: "common-cuttlefish",
  group: "mollusks",
  nameJa: "ヨーロッパコウイカ",
  nameEn: "Common cuttlefish",
  scientificName: "Sepia officinalis",
  behaviors: [
    {
      id: "hover",
      nameJa: "ホバリング",
      nameEn: "Hover",
      descriptionJa: "体のふちのひれを波打たせ、水中に浮かぶ。",
      descriptionEn: "Hangs in the water while a wave runs along the fins at the edge of its body.",
      cycleSeconds: 4.8,
    },
    {
      id: "passing-cloud",
      nameJa: "流れる暗い帯（passing cloud）",
      nameEn: "Passing cloud",
      descriptionJa: "おもに若い個体が狩りのときに見せる。暗い帯が体の後ろから腕の先へ流れる。",
      descriptionEn:
        "Mostly in young animals on the hunt: dark bands run over the body from the rear to the tips of the arms.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [
    { id: "zebra", nameJa: "ゼブラ模様", nameEn: "Zebra" },
    { id: "mottled", nameJa: "まだら模様", nameEn: "Mottled" },
    { id: "disruptive", nameJa: "分断色", nameEn: "Disruptive" },
  ],
  spec: "114-common-cuttlefish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CommonCuttlefishMorph = (typeof COMMON_CUTTLEFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CommonCuttlefishBehavior = (typeof COMMON_CUTTLEFISH_INFO)["behaviors"][number]["id"];
const MORPHS = ["zebra", "mottled", "disruptive"] as const;
const BEHAVIORS = ["hover", "passing-cloud"] as const;

const PALETTE: Palette<
  | "body"
  | "mark"
  | "skin"
  | "line"
  | "fin"
  | "hem"
  | "eye"
  | "pupil"
  | "cloud"
  | "dusk"
  | "pattern",
  CommonCuttlefishMorph
> = {
  color: {
    body: "#7a4232",
    mark: "#f4e2c8",
    skin: "#b0704f",
    line: "#74402f",
    fin: "#c99b73",
    hem: "#fbe9d0",
    eye: "#ecd9a6",
    pupil: "#2a1a17",
    cloud: "#43251e",
    dusk: "#844d39",
    pattern: "var(--rs-mark)",
  },
  mono: {
    body: "ink",
    mark: "paper",
    skin: "ink",
    line: "paper",
    fin: "paper",
    hem: "ink",
    eye: "paper",
    pupil: "ink",
    cloud: "paper",
    dusk: "ink",
    pattern: "ink",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    mottled: {
      color: {
        body: "#8e6c45",
        mark: "#4f3b20",
        skin: "#a5835a",
        line: "#6b5133",
        fin: "#c0a372",
        cloud: "#38280f",
        dusk: "#775833",
      },
    },
    disruptive: {
      color: {
        body: "#66523f",
        mark: "#f3ead8",
        skin: "#a88f70",
        line: "#5d4936",
        fin: "#bca27f",
        cloud: "#33241b",
        dusk: "#735840",
      },
    },
  },
};

const CSS = `
.rs-cu-body{fill:var(--rs-body)}
.rs-cu-skin{fill:var(--rs-skin)}
.rs-cu-fin{fill:var(--rs-fin);fill-rule:evenodd}
.rs-cu-hem{fill:var(--rs-hem);stroke:var(--rs-hem);stroke-width:6.4;stroke-linejoin:round}
.rs-cu-eye{fill:var(--rs-eye)}
.rs-cu-pupil{fill:var(--rs-pupil)}
.rs-cu-zebra,.rs-cu-line{fill:none;stroke:var(--rs-mark);stroke-width:4.6;stroke-linecap:round}
.rs-cu-line{stroke:var(--rs-line);stroke-width:1.6}
.rs-cu-neck{stroke-width:2.2}
.rs-cu-mottle,.rs-cu-square{fill:var(--rs-mark);display:none}
.rs-cu-m-mottled .rs-cu-zebra,.rs-cu-m-disruptive .rs-cu-zebra{display:none}
.rs-cu-m-mottled .rs-cu-mottle,.rs-cu-m-disruptive .rs-cu-square{display:block}
.rs-cu-slit{display:none}
.rs-cu-cloud{fill:var(--rs-cloud);stroke:var(--rs-cloud)}
.rs-cu-dusk .rs-cu-skin{fill:var(--rs-dusk)}
.rs-cu-tilt{transform:rotate(-15deg)}
.rs-cu-p1{transform:rotate(30deg)}
.rs-cu-p2{transform:rotate(15deg)}
.rs-cu-p4{transform:rotate(-15deg)}
.rs-cu-p5{transform:rotate(-30deg)}
.rs-cu-trough{transform-origin:0px 46px;animation:rs-cu-swell calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-fold{transform-origin:0px 46.5px;animation:rs-cu-arch calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-p1 path,.rs-cu-p5 path{transform:translateY(-3px) scale(.8)}
.rs-cu-p0 path{transform:scale(0)}
.rs-cu-b-hover .rs-cu-turn{animation:rs-cu-run calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cu-b-passing-cloud .rs-cu-turn{animation:rs-cu-back calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cu-tilt .rs-cu-p1,.rs-cu-p1 path{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-cu-tilt .rs-cu-p2,.rs-cu-p2 path{animation-delay:calc(-1.6s / var(--rs-speed))}
.rs-cu-tilt .rs-cu-p3,.rs-cu-p3 path{animation-delay:calc(-2.4s / var(--rs-speed))}
.rs-cu-tilt .rs-cu-p4,.rs-cu-p4 path{animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-cu-tilt .rs-cu-p5,.rs-cu-p5 path{animation-delay:calc(-4s / var(--rs-speed))}
.rs-cu-trunk,.rs-cu-head{transform-origin:22px -5px}
.rs-cu-arms{transform-origin:38px -9px}
.rs-cu-up{transform-origin:44px -8px}
.rs-cu-tip{transform-origin:49.6px -31px}
.rs-cu-trunk{animation:rs-cu-breathe calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-head{animation:rs-cu-nod calc(4.8s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.6s / var(--rs-speed))}
.rs-cu-arms{animation:rs-cu-sway calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-b-hover .rs-cu-tilt{animation:rs-cu-rise calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-b-hover .rs-cu-up{display:none}
.rs-cu-b-passing-cloud .rs-cu-up,.rs-cu-b-passing-cloud .rs-cu-tip{animation:rs-cu-reach calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-b-passing-cloud .rs-cu-tip{animation-delay:calc(-1.9s / var(--rs-speed))}
.rs-cu-b-passing-cloud .rs-cu-far{animation-delay:calc(-.3s / var(--rs-speed))}
.rs-cu-b-passing-cloud .rs-cu-tilt{transform:translateY(8px) rotate(-13deg);animation:rs-cu-stalk calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cu-b-passing-cloud .rs-cu-zebra{stroke:var(--rs-pattern)}
.rs-cu-b-passing-cloud .rs-cu-mottle,.rs-cu-b-passing-cloud .rs-cu-square{fill:var(--rs-pattern)}
.rs-cu-b-passing-cloud .rs-cu-slit{display:block;transform:translateX(78px);animation:rs-cu-pass calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cu-b-passing-cloud .rs-cu-still{transform:translateX(-78px);animation:rs-cu-stay calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cu-b-passing-cloud .rs-cu-d1{transform:translateX(-3px)}
.rs-cu-b-passing-cloud .rs-cu-d1 .rs-cu-still{transform:translateX(3px)}
.rs-cu-b-passing-cloud .rs-cu-d2,.rs-cu-b-passing-cloud .rs-cu-d2 .rs-cu-still{animation-delay:calc(-3.8s / var(--rs-speed))}
.rs-cu-b-passing-cloud .rs-cu-d3,.rs-cu-b-passing-cloud .rs-cu-d3 .rs-cu-still{animation-delay:calc(-2.8s / var(--rs-speed))}
@keyframes rs-cu-run{0%{transform:rotate(45deg)}100%{transform:rotate(-45deg)}}
@keyframes rs-cu-back{0%{transform:rotate(-45deg)}100%{transform:rotate(45deg)}}
@keyframes rs-cu-swell{0%,100%{transform:translateY(-10px) scale(.3)}27%,73%{transform:translateY(0px) scale(1)}}
@keyframes rs-cu-arch{0%,5%,95%,100%{transform:scale(.45,0)}24%,76%{transform:scale(1,1)}}
@keyframes rs-cu-pass{0%{transform:translateX(-42px)}43%,100%{transform:translateX(78px)}}
@keyframes rs-cu-stay{0%{transform:translateX(42px)}43%,100%{transform:translateX(-78px)}}
@keyframes rs-cu-reach{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
@keyframes rs-cu-stalk{0%,100%{transform:translate(-2px,9px) rotate(-12deg)}50%{transform:translate(2px,7px) rotate(-14deg)}}
@keyframes rs-cu-breathe{0%,100%{transform:scale(1)}50%{transform:scale(.985,1.03)}}
@keyframes rs-cu-nod{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(2deg)}}
@keyframes rs-cu-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
@keyframes rs-cu-rise{0%,100%{transform:translateY(2.5px) rotate(-14deg)}50%{transform:translateY(-3px) rotate(-17deg)}}
`;

// The lower and the upper edge of the mantle are arcs of radius 46. The wave of each fin turns around the center of
// its arc, so that a trough or a crest runs along the edge.
const TROUGH = (
  <path className="rs-cu-trough" d="M-13 47.8C-8 49 -6.5 58.5 0 58.5S8 49 13 47.8L9 39H-9Z" />
);
/** A crest of the wave: the fin, folded up over the side of the body. */
const FOLD = <path className="rs-cu-fold" d="M-12 46.5C-7 46.5 -6 39.5 0 39.5S7 46.5 12 46.5Z" />;
/** The two fins between the troughs: an even rim around the mantle, which is left out, with a gap at the tail. */
const RIM = (
  <path
    className="rs-cu-rim"
    d="M34 5.1A49.5 49.5 0 0 1 -25 11.8C-29 9.8 -33 13.6 -38 13C-43.5 12 -43 7.5 -32.5 0C-41.5 -7 -43 -11.5 -38.6 -13.7C-35 -15.4 -32 -13.5 -28 -11.6A49.5 49.5 0 0 1 34 -14.8ZM24 8.5A46 46 0 0 1 -30.5 3.5Q-34.5 0 -30.5 -4A46 46 0 0 1 19 -18.5Q23 -19 24.5 -15.5C28 -7 27.5 1 24 8.5Z"
  />
);
/** Both fins. Painted twice: with a wide stroke for the hem, then with the color of the fin. */
const FINS = (
  <>
    {RIM}
    <g className="rs-cu-beyond" transform="translate(1 28) scale(1 -1)">
      <g className="rs-cu-turn rs-cu-p0">{TROUGH}</g>
      <g className="rs-cu-turn rs-cu-p2">{TROUGH}</g>
      <g className="rs-cu-turn rs-cu-p4">{TROUGH}</g>
    </g>
    <g className="rs-cu-near" transform="translate(0 -30.9)">
      <g className="rs-cu-turn rs-cu-p1">{TROUGH}</g>
      <g className="rs-cu-turn rs-cu-p3">{TROUGH}</g>
      <g className="rs-cu-turn rs-cu-p5">{TROUGH}</g>
    </g>
  </>
);

/** One of the first pair of arms, raised. */
const ARM = (
  <>
    <g className="rs-cu-tip">
      <path
        className="rs-cu-skin"
        d="M47 -31C47 -38 50 -44 56 -44.5C58 -44.5 58 -42.5 56.5 -42C53 -41 52.2 -36 52.2 -31A2.6 2.6 0 0 1 47 -31Z"
      />
    </g>
    <path
      className="rs-cu-skin"
      d="M38 -12C45 -17 46.5 -24 47 -31A2.6 2.6 0 0 1 52.2 -31C52.5 -20 52 -8 44 -1Z"
    />
  </>
);
/** Head and arms, in the color of `rs-cu-skin`. */
const SKIN = (
  <>
    <g transform="translate(-8 2) rotate(-6 44 -8)">
      <g className="rs-cu-up rs-cu-far">{ARM}</g>
    </g>
    <g className="rs-cu-up">{ARM}</g>
    <path
      className="rs-cu-skin rs-cu-arms"
      d="M37 -23.5C48 -19 55 3 54.4 20C54.2 25 55 28 57.5 29.5C53.5 31.5 50 28 49.8 22C49.6 18 49 14 47.8 10.5C49.6 20 49.4 28 46.8 36C43.6 31.5 42.6 25 42.6 19.5C42.4 17 41.8 15 40.6 12.5C42.4 20 42.2 27 39.8 33.5C32.5 27.5 26 18 23 6Z"
    />
    <path
      className="rs-cu-skin rs-cu-crown"
      d="M24 8.5C27.5 1 28 -7 24.5 -15.5Q23 -19 19.5 -18.7C24 -24 32 -27 38 -23.7C44 -20.5 47.5 -9 45 -1C40 5.5 32 9 24 8.5Z"
    />
  </>
);

/** Three slits that run over what they show, which itself stays in place. An inner svg clips what is outside of it. */
function Bands({ children }: { children: ReactNode }) {
  const slit = (
    <svg x="-4" y="-50" width="8" height="90" viewBox="-4 -50 8 90">
      <g transform="skewX(-8)">
        <g className="rs-cu-still">{children}</g>
      </g>
    </svg>
  );
  return (
    <>
      <g className="rs-cu-slit rs-cu-d1">
        <g transform="skewX(8)">{slit}</g>
      </g>
      <g className="rs-cu-slit rs-cu-d2">
        <g transform="skewX(8)">{slit}</g>
      </g>
      <g className="rs-cu-slit rs-cu-d3">
        <g transform="skewX(8)">{slit}</g>
      </g>
    </>
  );
}

const ART = (
  <g transform="translate(42.4 48) scale(.88)">
    <g className="rs-cu-tilt">
      <g className="rs-cu-trunk">
        <g className="rs-cu-hem">{FINS}</g>
        <g className="rs-cu-fin">{FINS}</g>
        <path
          className="rs-cu-body"
          d="M24 8.5A46 46 0 0 1 -30.5 3.5Q-34.5 0 -30.5 -4A46 46 0 0 1 19 -18.5Q23 -19 24.5 -15.5C28 -7 27.5 1 24 8.5Z"
        />
        <path
          className="rs-cu-zebra"
          d="M-17.5 -9.5C-14.5 -6 -16 -2 -15 2M-3 -14C1 -9 -2 -3 0 2M11.5 -14.5C15.5 -9 12.5 -4 14 1.5"
        />
        <path
          className="rs-cu-mottle"
          d="M-26 -2q3 -3 6 -1q0 4 -4 4q-2 -1 -2 -3ZM-17 -9q4 -3 7 0q-2 2 -1 5q-4 2 -5 -1q-2 -2 -1 -4ZM-13 -1q4 -2 7 1q-2 4 -6 2ZM-5 -14q3 -2 5 0q0 3 -4 2ZM-4 -6q4 -3 6 0q4 0 4 4q-5 4 -8 1q-3 -2 -2 -5ZM5 -15q5 -2 9 1q-1 5 -5 4q-4 -1 -4 -5ZM11 -4q4 -3 7 0q1 5 -3 6q-5 -1 -4 -6ZM18 -12q3 -1 4 2q-2 3 -4 1Z"
        />
        <path
          className="rs-cu-square"
          d="M-8 -20Q2 -23 11 -21Q13 -12 10 -4Q1 -1 -8 -3Q-11 -11 -8 -20Z"
        />
        <Bands>
          <path
            className="rs-cu-cloud"
            d="M24 8.5A46 46 0 0 1 -30.5 3.5Q-34.5 0 -30.5 -4A46 46 0 0 1 19 -18.5Q23 -19 24.5 -15.5C28 -7 27.5 1 24 8.5Z"
          />
        </Bands>
        <g className="rs-cu-fin">
          {RIM}
          <g transform="translate(0 -30.9)">
            <g className="rs-cu-turn rs-cu-p0">{FOLD}</g>
            <g className="rs-cu-turn rs-cu-p2">{FOLD}</g>
            <g className="rs-cu-turn rs-cu-p4">{FOLD}</g>
          </g>
        </g>
      </g>
      <g className="rs-cu-head">
        {SKIN}
        <Bands>
          <g className="rs-cu-dusk">{SKIN}</g>
        </Bands>
        <path className="rs-cu-line rs-cu-arms" d="M47.8 10.5Q46.5 6 44 3M40.6 12.5Q38.5 8 35 5" />
        <path className="rs-cu-line rs-cu-neck" d="M24 8.5C27.5 1 28 -7 24.5 -15.5" />
        <path className="rs-cu-eye" d="M28.7 -14.9Q35.4 -17.8 44 -15.1A8.8 8.8 0 1 1 28.7 -14.9Z" />
        <path
          className="rs-cu-pupil"
          transform="translate(36.4 -10.4) rotate(14)"
          d="M-6 -3.4C-4.6 -3.2 -4.2 .5 -2.4 .5S-1 -.7 0 -.7S.6 .5 2.4 .5S4.6 -3.2 6 -3.4C7 2 3.8 5.4 0 5.4S-7 2 -6 -3.4Z"
        />
      </g>
    </g>
  </g>
);

/** Common cuttlefish spinner. See `COMMON_CUTTLEFISH_INFO` for the behaviors and the morphs. */
export function CommonCuttlefishSpinner(
  props: AnimalSpinnerProps<CommonCuttlefishMorph, CommonCuttlefishBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="common-cuttlefish"
      prefix="cu"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
