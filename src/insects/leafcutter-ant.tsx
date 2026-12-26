import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Leafcutter ant (Atta cephalotes). Spec: specs/079-leafcutter-ant/spec.md
//
// A forager from the side, facing right, with a piece of leaf in its jaws; the view follows it and the ground
// passes below. Behaviors: leaf carry / leaf rider (the same walk, with a tiny sister on the rim of the leaf
// that rears up at a fly).

/** Species metadata. */
export const LEAFCUTTER_ANT_INFO = {
  id: "leafcutter-ant",
  group: "insects",
  nameJa: "ハキリアリ",
  nameEn: "Leafcutter ant",
  scientificName: "Atta cephalotes",
  behaviors: [
    {
      id: "leaf-carry",
      nameJa: "葉を運ぶ",
      nameEn: "Carrying a leaf",
      descriptionJa:
        "切り取った葉を大あごでくわえ、アリの道を歩いて巣へ運ぶ。葉はキノコの仲間を育てるのに使う。",
      descriptionEn:
        "Carries a piece of leaf in its jaws along the trail to the nest, where the colony grows a fungus on it.",
      cycleSeconds: 2,
    },
    {
      id: "leaf-rider",
      nameJa: "葉に乗る小さな仲間",
      nameEn: "Rider on the leaf",
      descriptionJa:
        "運ばれる葉の上に小さな働きアリが乗り、運び手に卵を産みつけようとする寄生バエを防ぐ。",
      descriptionEn:
        "A tiny worker rides on the leaf that is being carried and keeps off the parasitic flies that try to lay an egg on the carrier.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "079-leafcutter-ant",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type LeafcutterAntMorph = (typeof LEAFCUTTER_ANT_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type LeafcutterAntBehavior = (typeof LEAFCUTTER_ANT_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["leaf-carry", "leaf-rider"] as const;

// leg, far: the legs and antennae of the near and the far side, each darker than what is in front of it; the
// jaws are as dark as the far side. glint: the light in the eye, which is the pupil in mono.
// edge: only for mono, the line that parts head and near antenna from the leaf behind them.
// wing, red: wings and eye of the fly.
const PALETTE: Palette<
  | "body"
  | "leg"
  | "far"
  | "eye"
  | "glint"
  | "leaf"
  | "vein"
  | "edge"
  | "fly"
  | "wing"
  | "red"
  | "ground"
> = {
  color: {
    body: "#c2582f",
    leg: "#a34526",
    far: "#7a301c",
    eye: "#2a1410",
    glint: "#ffffff",
    leaf: "#5fa63f",
    vein: "#a5d47f",
    edge: "transparent",
    fly: "#6b7785",
    wing: "#d3e0ea",
    red: "#b8261c",
    ground: "#b79f7c",
  },
  mono: {
    body: "ink",
    leg: "ink",
    far: "ink",
    eye: "paper",
    glint: "ink",
    leaf: "ink",
    vein: "paper",
    edge: "paper",
    fly: "ink",
    wing: "paper",
    red: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "leaf",
};

// A leg is built from the ground up: the foot (s) is placed, the shank (f1, m1, h1) turns on the ankle and the
// thigh (f2, m2, h2) on the knee, so a foot that carries weight has exactly the speed of the ground (16 units
// a second) and what is rounded ends at the hip, inside the body. Legs in a group q are half a stride later.
// Without motion the far legs stand a little ahead, so that all six are seen.
// The rim of the leaf is an arc around (50, 50): the rider (wk) walks on it by turning around that point.
const CSS = `
.rs-la-bd{fill:var(--rs-body)}
.rs-la-lg{fill:none;stroke:var(--rs-leg);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.rs-la-far .rs-la-lg{stroke:var(--rs-far)}
.rs-la-ti{stroke-width:2.4}
.rs-la-ta{stroke-width:2.1}
.rs-la-an{stroke-width:2}
.rs-la-sm{stroke-width:1.3}
.rs-la-lf{fill:var(--rs-leaf)}
.rs-la-ve{fill:none;stroke:var(--rs-vein);stroke-width:1.5;stroke-linecap:round}
.rs-la-jw{fill:var(--rs-far)}
.rs-la-ed{fill:none;stroke:var(--rs-edge);stroke-width:3.6}
.rs-la-ey{fill:var(--rs-eye)}
.rs-la-fl{fill:var(--rs-fly);stroke:var(--rs-fly);stroke-linecap:round;stroke-linejoin:round}
.rs-la-wi{fill:var(--rs-wing);stroke-width:.9;transform-origin:87px 14px}
.rs-la-rd{fill:var(--rs-red);stroke:none}
.rs-la-gl{fill:var(--rs-glint)}
.rs-la-gr{fill:none;stroke:var(--rs-ground);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:11 6 3 12;animation:rs-la-pass calc(2s / var(--rs-speed)) linear infinite}
.rs-la-s{animation:rs-la-step calc(1s / var(--rs-speed)) linear infinite}
.rs-la-far .rs-la-s{transform:translate(5px,0)}
.rs-la-f1{transform-origin:73px 88.5px;animation:rs-la-ft calc(1s / var(--rs-speed)) linear infinite}
.rs-la-f2{transform-origin:71.7px 74px;animation:rs-la-ff calc(1s / var(--rs-speed)) linear infinite}
.rs-la-m1{transform-origin:44px 88.5px;animation:rs-la-mt calc(1s / var(--rs-speed)) linear infinite}
.rs-la-m2{transform-origin:41px 75.8px;animation:rs-la-mf calc(1s / var(--rs-speed)) linear infinite}
.rs-la-h1{transform-origin:23.5px 88.5px;animation:rs-la-ht calc(1s / var(--rs-speed)) linear infinite}
.rs-la-h2{transform-origin:27.1px 73.3px;animation:rs-la-hf calc(1s / var(--rs-speed)) linear infinite}
.rs-la-q .rs-la-l{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-la-b{animation:rs-la-bob calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-la-hd{transform-origin:62px 61px}
.rs-la-b-leaf-carry .rs-la-hd{animation:rs-la-rock calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-la-b-leaf-rider .rs-la-hd{animation:rs-la-nod calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-la-ga{transform-origin:33px 60px;animation:rs-la-nod calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-la-a{transform-origin:74.5px 56.5px;animation:rs-la-feel calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-la-far .rs-la-a{animation-delay:calc(-.4s / var(--rs-speed))}
.rs-la-b-leaf-carry .rs-la-r{display:none}
.rs-la-wk{transform-origin:50px 50px;transform:rotate(8deg)}
.rs-la-pt{transform-origin:0px -4px}
.rs-la-re{transform-origin:-2.4px -4.4px}
.rs-la-b-leaf-rider .rs-la-wk{animation:rs-la-walk calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-la-b-leaf-rider .rs-la-pt{animation:rs-la-pat calc(4s / var(--rs-speed)) linear infinite}
.rs-la-b-leaf-rider .rs-la-re{animation:rs-la-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-la-b-leaf-rider .rs-la-wi{animation:rs-la-flap calc(.2s / var(--rs-speed)) ease-in-out infinite}
.rs-la-b-leaf-rider .rs-la-fl{animation:rs-la-fly calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-la-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:32}}
@keyframes rs-la-bob{0%,100%{transform:translateY(.5px)}50%{transform:translateY(-.5px)}}
@keyframes rs-la-nod{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
@keyframes rs-la-rock{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}
@keyframes rs-la-feel{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(7deg)}}
@keyframes rs-la-walk{0%,4%,100%{transform:rotate(0)}28%,66%{transform:rotate(20deg)}}
@keyframes rs-la-pat{0%,4%,28%,66%,94%,100%{transform:rotate(0)}8%,16%,24%,70%,78%,86%{transform:rotate(13deg)}12%,20%,74%,82%,90%{transform:rotate(-13deg)}}
@keyframes rs-la-rear{0%,28%,64%,100%{transform:rotate(0)}36%,43%,54%{transform:rotate(-42deg)}39.5%,47%{transform:rotate(-30deg)}}
@keyframes rs-la-fly{0%,100%{transform:translate(1px,0)}14%{transform:translate(0,5px)}32%{transform:translate(3px,11px)}42%{transform:translate(4px,0)}56%{transform:translate(4px,-1px)}80%{transform:translate(1px,4px)}}
@keyframes rs-la-flap{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(-56deg)}}
@keyframes rs-la-step{0%,100%{transform:translate(4.96px,0)}62%{transform:translate(-4.96px,0)}69%{transform:translate(-4.2px,-2.2px)}76%{transform:translate(-2px,-3.7px)}82%{transform:translate(.4px,-4px)}88%{transform:translate(2.7px,-3.3px)}94%{transform:translate(4.4px,-1.9px)}}
@keyframes rs-la-ft{0%,100%{transform:rotate(-26.6deg)}15.5%{transform:rotate(-11.1deg)}31%{transform:rotate(0)}46.5%{transform:rotate(9.7deg)}62%{transform:rotate(18.7deg)}69%{transform:rotate(19.9deg)}76%{transform:rotate(13.8deg)}82%{transform:rotate(4.9deg)}88%{transform:rotate(-5.2deg)}94%{transform:rotate(-15.4deg)}}
@keyframes rs-la-ff{0%,100%{transform:rotate(35.2deg)}15.5%{transform:rotate(13.2deg)}31%{transform:rotate(0)}46.5%{transform:rotate(-9.8deg)}62%{transform:rotate(-17.3deg)}69%{transform:rotate(-26.5deg)}76%{transform:rotate(-26.9deg)}82%{transform:rotate(-19.7deg)}88%{transform:rotate(-6.6deg)}94%{transform:rotate(11.3deg)}}
@keyframes rs-la-mt{0%,100%{transform:rotate(-16.3deg)}15.5%{transform:rotate(-8.6deg)}31%{transform:rotate(0)}46.5%{transform:rotate(9.7deg)}62%{transform:rotate(21.1deg)}69%{transform:rotate(9.7deg)}76%{transform:rotate(-2.5deg)}82%{transform:rotate(-12.6deg)}88%{transform:rotate(-19.7deg)}94%{transform:rotate(-21.1deg)}}
@keyframes rs-la-mf{0%,100%{transform:rotate(8deg)}15.5%{transform:rotate(5.1deg)}31%{transform:rotate(0)}46.5%{transform:rotate(-7.9deg)}62%{transform:rotate(-19.8deg)}69%{transform:rotate(3.3deg)}76%{transform:rotate(20.3deg)}82%{transform:rotate(28.2deg)}88%{transform:rotate(28.3deg)}94%{transform:rotate(21deg)}}
@keyframes rs-la-ht{0%,100%{transform:rotate(-18.9deg)}15.5%{transform:rotate(-9.8deg)}31%{transform:rotate(0)}46.5%{transform:rotate(11.5deg)}62%{transform:rotate(30deg)}69%{transform:rotate(15.3deg)}76%{transform:rotate(3.4deg)}82%{transform:rotate(-6.3deg)}88%{transform:rotate(-14.4deg)}94%{transform:rotate(-19.1deg)}}
@keyframes rs-la-hf{0%,100%{transform:rotate(19.9deg)}15.5%{transform:rotate(11deg)}31%{transform:rotate(0)}46.5%{transform:rotate(-14.7deg)}62%{transform:rotate(-42.6deg)}69%{transform:rotate(-13.1deg)}76%{transform:rotate(6.9deg)}82%{transform:rotate(19.1deg)}88%{transform:rotate(25.7deg)}94%{transform:rotate(25.9deg)}}
`;

const FORE = (
  <g className="rs-la-l rs-la-s">
    <path className="rs-la-lg rs-la-ta" d="M73 88.5L76.4 89.6" />
    <g className="rs-la-l rs-la-f1">
      <path className="rs-la-lg rs-la-ti" d="M73 88.5L71.7 74" />
      <path className="rs-la-l rs-la-lg rs-la-f2" d="M71.7 74L57 65.5" />
    </g>
  </g>
);

const MID = (
  <g className="rs-la-l rs-la-s">
    <path className="rs-la-lg rs-la-ta" d="M44 88.5L40.6 89.6" />
    <g className="rs-la-l rs-la-m1">
      <path className="rs-la-lg rs-la-ti" d="M44 88.5L41 75.8" />
      <path className="rs-la-l rs-la-lg rs-la-m2" d="M41 75.8L51 66" />
    </g>
  </g>
);

const HIND = (
  <g className="rs-la-l rs-la-s">
    <path className="rs-la-lg rs-la-ta" d="M23.5 88.5L20.1 89.6" />
    <g className="rs-la-l rs-la-h1">
      <path className="rs-la-lg rs-la-ti" d="M23.5 88.5L27.1 73.3" />
      <path className="rs-la-l rs-la-lg rs-la-h2" d="M27.1 73.3L45.5 65.5" />
    </g>
  </g>
);

const ART = (
  <>
    <path className="rs-la-gr" d="M-4 94.6H104" />
    <g transform="translate(-2 3)">
      <g className="rs-la-far" transform="translate(3 -1)">
        <g className="rs-la-q">{HIND}</g>
        {MID}
        <g className="rs-la-q">{FORE}</g>
      </g>
      <g className="rs-la-b">
        <path
          className="rs-la-bd rs-la-ga"
          d="M33.4 59.4C32.6 63.6 28 66 22.6 65.4C16 64.8 12 61 12.6 56.6C13.2 52 18.4 49 24.4 49.6C30 50.2 34.2 54.2 33.4 59.4Z"
        />
        <path
          className="rs-la-bd rs-la-th"
          d="M32.4 58.6A3 3 0 0 1 37.4 58A2.8 2.8 0 0 1 42.6 59.2C44 57.6 44.4 55.6 45.4 52L48.2 55.4L50.8 54.8L52.6 51L54.6 54.4L56.8 54.2L58.8 51.4L59.8 56.4C61 57.4 63 58 64 59V64C61 65 59 65.6 56.6 66.4C52 67.6 47.6 67 45 65.6C43.8 64.6 43 63.4 42 62.4A3 3 0 0 1 37.2 62.8A3 3 0 0 1 32.4 62Z"
        />
      </g>
      {HIND}
      <g className="rs-la-q">{MID}</g>
      {FORE}
      <g className="rs-la-b">
        <g className="rs-la-hd">
          <g className="rs-la-far">
            <path className="rs-la-lg rs-la-an rs-la-a" d="M74 56L93 46L98.5 52" />
          </g>
          <path
            className="rs-la-lf"
            d="M84 68.5C88 59 90 48 87.6 37.8A39.5 39.5 0 0 0 50 10.5C44 10.4 38 11 33 13.4C38 21 36 31 26 37C36 42 52 45 67 46.8C76 48 81 57 82.4 67.6Z"
          />
          <path
            className="rs-la-ve"
            d="M81.4 48.6C76 36 60 24.6 43 18M81.4 48.6C84 44 84.6 39 83 34.4M74 37C76 32 75.4 27 72.4 22.6M74 37C66 41 55 40.6 45 37.4M61.6 26.6C54 30.6 48 30.6 41.6 28.6"
          />
          <g className="rs-la-r rs-la-wk">
            <g transform="translate(50 10.7)">
              <g className="rs-la-pt">
                <path className="rs-la-lg rs-la-sm" d="M-2 -4L-5.8 0M-.6 -4L2 0" />
              </g>
              <g transform="scale(-1 1)">
                <g className="rs-la-pt">
                  <path className="rs-la-lg rs-la-sm" d="M2.2 -4L4 0M1 -4L.4 0" />
                </g>
              </g>
              <path
                className="rs-la-bd rs-la-rg"
                d="M-10.6 -5.4A4.1 3 0 1 1 -2.4 -4.4A4.1 3 0 0 1 -10.6 -5.4Z"
              />
              <g className="rs-la-re">
                <path className="rs-la-lg rs-la-sm rs-la-fo" d="M2.6 -4.4L5 0M3 -4.6L8 -.8" />
                <path
                  className="rs-la-lg rs-la-sm"
                  d="M9.6 -5L12.6 -5.6M8.6 -4L11 -2.4M8.6 -8.6L12 -8.8L14.4 -6.6"
                />
                <path
                  className="rs-la-bd"
                  d="M-3.4 -4.6C-2.4 -6.2 -1.4 -5.4 -1 -5.6C.6 -7 2.8 -6.8 4 -5.8C4.8 -10.2 11.6 -9.6 11 -5.4C10.6 -1.6 5.2 -1.8 4.2 -4C2.6 -2.6 0 -2.8 -1.2 -3.8C-2 -3.4 -3 -3.4 -3.4 -4.6Z"
                />
                <circle className="rs-la-ey" cx="8.4" cy="-6.4" r=".9" />
              </g>
            </g>
          </g>
          <path className="rs-la-ed rs-la-a" d="M74.5 56.5L88 51.7" />
          <path className="rs-la-ed" d="M75.6 54.4C79 58 79 64 77.6 67" />
          <path
            className="rs-la-jw"
            d="M73 65.5C78 63 84 63.6 86 68.4C82.6 66.6 81 67.4 80.4 69L78.6 68.4L77.6 70.4L74 71Z"
          />
          <path
            className="rs-la-bd rs-la-he"
            d="M61.4 59.6C61.6 54 66.6 51.6 71.4 52.6C76.4 53.8 79 58.4 78.4 63.2C77.8 68 74.2 71.2 69.6 70.6C64.4 70 61 65.6 61.4 59.6Z"
          />
          <circle className="rs-la-ey" cx="73.2" cy="60.6" r="2.4" />
          <circle className="rs-la-gl" cx="74" cy="59.8" r=".8" />
          <path className="rs-la-lg rs-la-an rs-la-a" d="M74.5 56.5L91.5 50.5L98 60" />
        </g>
      </g>
    </g>
    <g className="rs-la-r rs-la-fl">
      <path
        className="rs-la-wi rs-la-wf"
        d="M87 14C84.6 8.6 86.6 3.6 89.6 3.2C92.4 4.4 91.4 10.4 87 14Z"
      />
      <path className="rs-la-fe" d="M85 18L83.4 21.8M87.2 18.4L87 22.4M89 18L90.8 21.8" />
      <path d="M83.4 16.2C84 12.6 88.4 12.4 89.6 15C92 14.6 94 16.4 94.2 18C92.8 20 90.4 20 88.6 18.8C86 20 83.4 19 83.4 16.2Z" />
      <circle cx="82" cy="16.6" r="2.6" />
      <circle className="rs-la-rd" cx="81.3" cy="16.2" r="1.9" />
      <circle className="rs-la-rd rs-la-gl" cx="80.8" cy="15.6" r=".6" />
      <path className="rs-la-wi" d="M87 14C88.2 9.4 92.6 6.8 95.4 8.2C96.2 10.6 92 14 87 14Z" />
    </g>
  </>
);

/** Leafcutter ant spinner. You can pick a behavior (carrying a leaf / rider on the leaf). */
export function LeafcutterAntSpinner(
  props: AnimalSpinnerProps<LeafcutterAntMorph, LeafcutterAntBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="leafcutter-ant"
      prefix="la"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
