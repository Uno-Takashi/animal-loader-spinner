import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Humpback whale (Megaptera novaeangliae). Spec: specs/091-humpback-whale/spec.md
//
// At the surface of the sea; what is under water is not drawn.
// Behaviors: fluke-dive (seen from behind: the blow, the back, then the flukes rise dripping, stand and slide under) /
// breach (seen from the side: it leaps out head first, leans over and falls on its back).
// Morphs: three patterns under the flukes, and the white whale.

/** Species metadata. */
export const HUMPBACK_WHALE_INFO = {
  id: "humpback-whale",
  group: "mammals",
  nameJa: "ザトウクジラ",
  nameEn: "Humpback whale",
  scientificName: "Megaptera novaeangliae",
  behaviors: [
    {
      id: "fluke-dive",
      nameJa: "尾びれを上げて潜る",
      nameEn: "Fluking dive",
      descriptionJa:
        "深く潜るとき、背中を丸めてから尾びれをまっすぐ水の上に立てる。尾びれの裏の模様は一頭ずつ違い、見分ける手がかりになる。",
      descriptionEn:
        "For a deep dive it arches its back and raises its tail upright out of the water. The pattern under the flukes differs in every whale and tells them apart.",
      cycleSeconds: 5.6,
    },
    {
      id: "breach",
      nameJa: "ブリーチング",
      nameEn: "Breach",
      descriptionJa:
        "頭から水の上へ飛び出し、背中や体の側面から落ちて水しぶきを上げる。胸びれは体長の約3分の1もある。跳ぶ理由はよくわかっていない。",
      descriptionEn:
        "Leaps out of the water head first and lands on its back or side with a splash. Its flippers are about a third as long as its body. Why it leaps is not well understood.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    {
      id: "black-and-white",
      nameJa: "尾びれの裏が白黒",
      nameEn: "Black and white under the flukes",
    },
    { id: "white-fluke", nameJa: "尾びれの裏が白", nameEn: "White under the flukes" },
    { id: "black-fluke", nameJa: "尾びれの裏が黒", nameEn: "Black under the flukes" },
    { id: "white", nameJa: "全身が白", nameEn: "White" },
  ],
  spec: "091-humpback-whale",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HumpbackWhaleMorph = (typeof HUMPBACK_WHALE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HumpbackWhaleBehavior = (typeof HUMPBACK_WHALE_INFO)["behaviors"][number]["id"];

const MORPHS = ["black-and-white", "white-fluke", "black-fluke", "white"] as const;
const BEHAVIORS = ["fluke-dive", "breach"] as const;

// body: the upper side; edge: the line around it. under, root: the underside of the flukes toward the tips and in the
// middle; the morphs differ in these two. belly, groove: the throat and belly, and the lines on them. jaw: the mouth and
// the knobs under it, which are paper in mono on the dark side of the head. flip: the flippers. sea, ring, mist: the
// water, its lines and rings, and the blow, the drops and the foam.
const PALETTE: Palette<
  | "body"
  | "under"
  | "root"
  | "belly"
  | "groove"
  | "jaw"
  | "flip"
  | "edge"
  | "eye"
  | "sea"
  | "ring"
  | "mist"
> = {
  color: {
    body: "#46566b",
    under: "#f6f9fa",
    root: "var(--rs-body)",
    belly: "#eef3f5",
    groove: "#9aabba",
    jaw: "var(--rs-groove)",
    flip: "#f6f9fa",
    edge: "#66788f",
    eye: "#12161c",
    sea: "#6fb7da",
    ring: "#c4e6f5",
    mist: "#a3cfe6",
  },
  mono: {
    body: "ink",
    under: "paper",
    root: "ink",
    belly: "paper",
    groove: "ink",
    jaw: "paper",
    flip: "paper",
    edge: "ink",
    eye: "paper",
    sea: "ink",
    ring: "ink",
    mist: "ink",
  },
  primary: "body",
  secondary: "under",
  morphs: {
    "white-fluke": {
      color: { body: "#4b5a6b", root: "var(--rs-under)" },
      mono: { root: "paper" },
    },
    "black-fluke": {
      color: { body: "#3d4a5c", under: "var(--rs-body)", belly: "#5d6d82", groove: "#8b9bae" },
      mono: { under: "ink", belly: "ink", groove: "paper" },
    },
    white: {
      color: {
        body: "#eef1ee",
        root: "var(--rs-under)",
        under: "#fbfcfa",
        belly: "#fbfcfa",
        groove: "#a9b8c0",
        eye: "#4a3629",
      },
      mono: { root: "paper" },
    },
  },
};

// Both figures stand on the surface at y 84 and are cut off there by the inner svg.
// dive: the view from behind. Each half of the flukes (half) hangs or stands by a skew from the midline. Its blade turns
// over by a scale; while it is thinner than the flukes are thick, a bar (rim) of the same length takes its place, and
// after it the pattern of the underside (pat) is seen. back: the arched back, which narrows into the tail stock; fin: the
// dorsal fin on it. blow: mist (haze, in color only) and the drops that fly up in it (jet).
// leap: the view from the side, the whale drawn level with its head to the right and turned upright. head: all in front
// of the shoulder at x 34, bent from there by a skew, which leaves the joint closed. arm: a flipper, far: the other one.
// foam and spray: one splash, large after the breach, small where the tips of the flukes went under.
const CSS = `
.rs-hw-body,.rs-hw-flip{fill:var(--rs-body);stroke:var(--rs-edge);stroke-width:1.4;stroke-linejoin:round}
.rs-hw-core{fill:var(--rs-body)}
.rs-hw-under{fill:var(--rs-under)}
.rs-hw-root{fill:var(--rs-root)}
.rs-hw-belly{fill:var(--rs-belly)}
.rs-hw-groove{fill:none;stroke:var(--rs-groove);stroke-width:1.1;stroke-linecap:round}
.rs-hw-flip{fill:var(--rs-flip)}
.rs-hw-eye{fill:var(--rs-eye);stroke:var(--rs-groove);stroke-width:.8}
.rs-hw-jaw{stroke:var(--rs-jaw)}
.rs-hw-chin{stroke-width:1.9}
.rs-hw-sea{fill:var(--rs-sea);display:none}
[data-variant=color] .rs-hw-sea,[data-variant=color] .rs-hw-haze{display:inline}
.rs-hw-line,.rs-hw-ring{fill:none;stroke:var(--rs-ring);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.rs-hw-ring{stroke-width:1.2;transform-origin:50px 84px;transform:scale(.8)}
.rs-hw-puff,.rs-hw-drip,.rs-hw-jet{fill:none;stroke:var(--rs-mist);stroke-width:6;stroke-linecap:round}
[data-variant=color] .rs-hw-puff{stroke-width:18}
[data-variant=color] .rs-hw-blob{stroke-width:9}
.rs-hw-puff.rs-hw-drop{stroke-width:4.4}
.rs-hw-drip{stroke-width:1.1;stroke-dasharray:15 3 9 3 5 3 1 70;stroke-dashoffset:-50}
.rs-hw-haze{fill:var(--rs-mist);opacity:.38;display:none}
.rs-hw-jet{stroke-width:1.9;stroke-dasharray:1 4 4 5 0 5 3 4}
.rs-hw-blow{transform:scale(0)}
.rs-hw-foam,.rs-hw-spray{transform:scale(0)}
.rs-hw-dive,.rs-hw-leap{display:none}
.rs-hw-b-fluke-dive .rs-hw-dive,.rs-hw-b-breach .rs-hw-leap{display:inline}
.rs-hw-back{transform:translate(50px,110px)}
.rs-hw-tail{transform:translate(50px,50px)}
.rs-hw-half{transform:skewY(-20deg)}
.rs-hw-blade{transform:scaleY(-1)}
.rs-hw-rim{opacity:0}
.rs-hw-whale{stroke-linecap:round;transform:translate(33px,82px) rotate(-60deg) translateX(4px)}
.rs-hw-head{transform-origin:34px 0px;transform:skewY(3deg)}
.rs-hw-arm{transform:rotate(-16deg)}
.rs-hw-b-fluke-dive .rs-hw-tail{animation:rs-hw-heave calc(5.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-fluke-dive .rs-hw-half{animation:rs-hw-bend calc(5.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-fluke-dive .rs-hw-blade{animation:rs-hw-flip calc(5.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-fluke-dive .rs-hw-rim{animation:rs-hw-rim calc(5.6s / var(--rs-speed)) linear infinite}
.rs-hw-b-fluke-dive .rs-hw-pat{animation:rs-hw-show calc(5.6s / var(--rs-speed)) linear infinite}
.rs-hw-b-fluke-dive .rs-hw-drip{animation:rs-hw-run calc(5.6s / var(--rs-speed)) ease-in infinite}
.rs-hw-b-fluke-dive .rs-hw-back{animation:rs-hw-roll calc(5.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-fluke-dive .rs-hw-fin{animation:rs-hw-fin calc(5.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-fluke-dive .rs-hw-blow{animation:rs-hw-blow calc(5.6s / var(--rs-speed)) ease-out infinite}
.rs-hw-b-fluke-dive .rs-hw-foam,.rs-hw-b-fluke-dive .rs-hw-spray{animation:rs-hw-tap calc(5.6s / var(--rs-speed)) ease-out infinite}
.rs-hw-b-fluke-dive .rs-hw-ring{animation:rs-hw-ring calc(5.6s / var(--rs-speed)) ease-out infinite}
.rs-hw-b-fluke-dive .rs-hw-r2{animation-delay:calc(-3.4s / var(--rs-speed))}
.rs-hw-b-breach .rs-hw-whale{animation:rs-hw-leap calc(4s / var(--rs-speed)) linear infinite}
.rs-hw-b-breach .rs-hw-head{animation:rs-hw-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-breach .rs-hw-arm{animation:rs-hw-arm calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-breach .rs-hw-far{animation-delay:calc(-3.8s / var(--rs-speed))}
.rs-hw-b-breach .rs-hw-foam{animation:rs-hw-foam calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hw-b-breach .rs-hw-spray{animation:rs-hw-spray calc(4s / var(--rs-speed)) ease-out infinite}
.rs-hw-b-breach .rs-hw-ring{animation:rs-hw-ring calc(4s / var(--rs-speed)) ease-out infinite}
.rs-hw-b-breach .rs-hw-r2{animation-delay:calc(-3.4s / var(--rs-speed))}
@keyframes rs-hw-heave{0%,100%{transform:translate(50px,50px) rotate(1deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}26%{transform:translate(50px,120px) rotate(-1deg);animation-timing-function:steps(1)}56%{transform:translate(50px,98px) rotate(-1deg);animation-timing-function:cubic-bezier(.25,.5,.4,1)}82%{transform:translate(50px,45px) rotate(-1.5deg)}}
@keyframes rs-hw-bend{0%,100%{transform:skewY(-19deg);animation-timing-function:ease-in}26%{transform:skewY(-28deg);animation-timing-function:steps(1)}30%,64%{transform:skewY(20deg)}90%{transform:skewY(-17deg);animation-timing-function:ease-out}}
@keyframes rs-hw-flip{0%,94%,100%{transform:scaleY(-1)}30%{transform:scaleY(-1);animation-timing-function:steps(1)}31%,62%{transform:scaleY(1);animation-timing-function:ease-in}76%{transform:scaleY(.2);opacity:1;animation-timing-function:linear}76.01%{opacity:0}79.5%{transform:scaleY(-.25);opacity:0;animation-timing-function:ease-out}79.51%{opacity:1}}
@keyframes rs-hw-rim{0%,76%{transform:skewY(2.5deg);opacity:0}76.01%{opacity:1}79.5%{transform:skewY(-3.5deg);opacity:1}79.51%,100%{transform:skewY(-3.5deg);opacity:0}}
@keyframes rs-hw-show{0%,30%,78.01%,100%{opacity:1}30.01%,78%{opacity:0}}
@keyframes rs-hw-run{0%,30%,92%,100%{stroke-dashoffset:-50}30.01%,75%{stroke-dashoffset:0}}
@keyframes rs-hw-roll{0%,27%,100%{transform:translate(50px,100px)}42%{transform:translate(50px,84px)}54%{transform:translate(50px,84px) scale(.9,1.2)}66%{transform:translate(50px,90px) scale(.3,1.2)}74%{transform:translate(50px,110px) scale(.3,1)}}
@keyframes rs-hw-fin{0%,38%{transform:translateY(9px)}48%{transform:translateY(0)}60%,100%{transform:translateY(9px)}}
@keyframes rs-hw-blow{0%,100%{transform:scale(0);opacity:0}33%{transform:scale(0);opacity:1}41%{transform:scale(.9)}46%{opacity:1}58%{transform:translateY(-3px) scale(1.04);opacity:0}}
@keyframes rs-hw-tap{0%,23%{transform:scale(0)}27%{transform:scale(1);animation-timing-function:ease-in}33%{transform:scale(1.1,0)}100%{transform:scale(0)}}
@keyframes rs-hw-foam{0%,25%{transform:scale(0)}33%{transform:scale(1)}38%{transform:scale(1.05,.85)}47%{transform:scale(1.1,0)}100%{transform:scale(0)}}
@keyframes rs-hw-spray{0%,25%{transform:scale(0)}35%{transform:scale(1);animation-timing-function:ease-in}48%{transform:translateY(56px) scale(1.1)}48.01%,100%{transform:scale(0)}}
@keyframes rs-hw-ring{0%,20%{transform:scale(.4);opacity:0}24%{opacity:1}60%,100%{transform:scale(1);opacity:0}}
@keyframes rs-hw-leap{0%,100%{transform:translate(33px,82px) rotate(-60deg) translateX(4px);animation-timing-function:cubic-bezier(.5,.05,.8,.6)}27%{transform:translate(28px,91px) rotate(-14deg) translateX(-6px)}34%{transform:translate(29px,98px) rotate(6deg) translateX(-7px)}41%{transform:translate(29px,117px) rotate(12deg) translateX(-7px);animation-timing-function:steps(1)}51%{transform:translate(38px,82px) rotate(-75deg) translateX(-80px);animation-timing-function:cubic-bezier(.3,.55,.6,1)}}
@keyframes rs-hw-nod{0%,100%{transform:skewY(3deg)}26%{transform:skewY(13deg)}40%{transform:skewY(9deg)}60%{transform:skewY(-2deg)}}
@keyframes rs-hw-arm{0%,100%{transform:rotate(-18deg)}16%{transform:rotate(4deg)}34%{transform:rotate(-20deg)}50%,68%{transform:rotate(-34deg)}86%{transform:rotate(-8deg)}}
`;

// The right half of the flukes; the left one is its mirror image.
const HALF = (
  <g className="rs-hw-half">
    <path
      className="rs-hw-drip"
      d="M9 6V56M14.6 1V51M19 9V59M24.6 3V53M30 8V58M33.6 1V51M38 10V60"
    />
    <path className="rs-hw-body rs-hw-rim" d="M0 -1.5C14 -2 30 -1.4 42.6 0C30 1.2 14 1.8 0 1.5Z" />
    <g className="rs-hw-blade">
      <path
        className="rs-hw-body"
        d="M-.5 -2H0C8 -3.8 22 -5.4 32 -3.2C38.4 -1.6 42.4 3.4 42.6 11C41.4 9.4 40 8.4 38.4 8l-1.6 2l-3 -.8l-1.6 2l-3.4 -.8l-1.8 2l-3.2 -.8l-1.8 2l-3.4 -1l-1.8 1.8l-3.2 -1l-1.8 1.6l-3.4 -.8C4.6 14.6 1.6 13 0 9.6H-.5"
      />
      <g className="rs-hw-pat">
        <path
          className="rs-hw-root"
          d="M4 0C10 -1.6 16 -2.4 20 -2.5V11C16 12.6 10 13.4 5.6 12C3.6 9 3.4 4 4 0Z"
        />
        <path
          className="rs-hw-under"
          d="M14 -1.6C22 -3.4 29 -3 33 -1.4C37 .2 39.6 3.4 40.2 6.6C33 6.8 25 9.4 18 12C13.4 12.8 17 9.4 14.6 7C11.6 4.4 16 2 14 -1.6Z"
        />
      </g>
    </g>
  </g>
);

// The shoulder is at 0,0 and the front edge with the knobs on the right.
const FLIPPER = (
  <path
    className="rs-hw-flip"
    d="M-3.4 0C-5 -8 -6.4 -18 -4.4 -27C-3.4 -32 .4 -35.4 3 -33.6q2.2 1 1.2 4q2.2 1 .8 4q2.2 1 .4 4.4q1.8 1.4 0 4.6q1.6 1.4 -.4 5q1.4 1.4 -.6 5L3.6 0A3.5 3.5 0 0 1 -3.4 0Z"
  />
);

const SPLASH = (
  <>
    <path
      className="rs-hw-puff rs-hw-foam"
      d="M-25 1h0M-16 -5h0M-5 -10h0M8 -11h0M19 -6h0M27 1h0M-6 0h0M8 0h0"
    />
    <g className="rs-hw-spray">
      <path className="rs-hw-puff rs-hw-blob" d="M-26 -18h0M-12 -27h0M5 -31h0M21 -24h0M33 -13h0" />
      <path
        className="rs-hw-puff rs-hw-drop"
        d="M-37 -19h0M-30 -33h0M-19 -40h0M-4 -47h0M12 -46h0M26 -38h0M37 -27h0M-6 -36h0M14 -36h0"
      />
    </g>
  </>
);

const ART = (
  <>
    <ellipse className="rs-hw-sea" cx="50" cy="83" rx="47" ry="11.5" />
    <path className="rs-hw-ring" d="M8 84A42 9 0 0 1 92 84" />
    <path className="rs-hw-ring rs-hw-r2" d="M8 84A42 9 0 0 1 92 84" />
    <svg width="100" height="84.4">
      <g className="rs-hw-dive">
        <g transform="translate(50 80)">
          <g className="rs-hw-blow">
            <path
              className="rs-hw-haze"
              d="M-3 -4C-6 -18 -20 -26 -25 -38C-28 -48 -20 -55 -13 -54C-9 -64 4 -67 10 -61C19 -63 27 -56 26 -46C23 -32 7 -20 3 -4Z"
            />
            <path
              className="rs-hw-haze"
              d="M-3 -4C-6 -16 -16 -24 -19 -38C-15 -34 -12 -34 -10 -46C-7 -40 -4 -42 -2 -56C2 -46 4 -44 9 -52C10 -42 13 -38 20 -42C17 -28 6 -18 3 -4Z"
            />
            <path
              className="rs-hw-jet"
              d="M-1 -5Q-6 -32 -28 -46M-1 -12Q-7 -40 -19 -58M0 -7Q-3 -44 -7 -69M0 -13Q2 -44 6 -66M1 -6Q6 -38 19 -62M1 -11Q8 -34 29 -49"
            />
          </g>
        </g>
        <g transform="translate(18 83) scale(.36)">{SPLASH}</g>
        <g transform="translate(82 83) scale(-.36 .36)">{SPLASH}</g>
        <g className="rs-hw-back">
          <path
            className="rs-hw-body rs-hw-fin"
            d="M-3.4 -11C-1.8 -15 -1.4 -20 0 -20C1.4 -20 1.8 -15 3.4 -11Z"
          />
          <path className="rs-hw-body" d="M-27 8C-22 -8 -12 -14.6 0 -14.6C12 -14.6 22 -8 27 8Z" />
        </g>
        <g className="rs-hw-tail">
          <path
            className="rs-hw-body"
            d="M-7.6 .5C-5 2.6 -3.8 7 -4 13C-4.4 22 -7 32 -11 46H11C7 32 4.4 22 4 13C3.8 7 5 2.6 7.6 .5Z"
          />
          <g transform="scale(-1 1)">{HALF}</g>
          {HALF}
          <path className="rs-hw-core" d="M-7 1C-5 2.8 -4 5 -3.4 8H3.4C4 5 5 2.8 7 1L0 -1.2Z" />
        </g>
      </g>
      <g className="rs-hw-leap">
        <g transform="translate(64 82) scale(.82)">{SPLASH}</g>
        <g className="rs-hw-whale">
          <g transform="translate(34 5) scale(1 -1)">
            <g className="rs-hw-arm rs-hw-far">{FLIPPER}</g>
          </g>
          <path
            className="rs-hw-body"
            d="M35.5 13.2C20 16 4 13 -24 9V1C-8 -14 14 -17.4 35.5 -16.9"
          />
          <path className="rs-hw-belly" d="M36 -3.4C20 -4.6 0 -4 -24 2C-8 -13 14 -16.4 36 -15.9Z" />
          <path
            className="rs-hw-groove"
            d="M35 -6.2C18 -7 2 -7 -14 -4.6M35 -9.4C20 -10.2 6 -10.4 -8 -8.4M35 -12.6C24 -13.2 14 -13.2 5 -12.2"
          />
          <g className="rs-hw-head">
            <path
              className="rs-hw-body"
              d="M65.5 3a1.9 1.9 0 0 0 3.8 0M60.6 3.6a1.9 1.9 0 0 0 3.8 0M55.6 4.3a1.9 1.9 0 0 0 3.8 0M50.6 5.4a1.9 1.9 0 0 0 3.8 0"
            />
            <path
              className="rs-hw-body"
              d="M34 -17C50 -16.6 61 -10.6 69.6 -4.6C71.6 -3.4 72.4 -2.4 72 -1C71.5 2 69 3.4 66 3.6C56 4.6 50 6 44 9.4C41 11 38 12.6 34 13.4"
            />
            <path
              className="rs-hw-belly"
              d="M33.4 -16C50 -15.6 60 -10 68.6 -4C56 -3 46 -2.8 33.4 -3.6Z"
            />
            <path
              className="rs-hw-groove"
              d="M62 -5.8C52 -5.2 44 -5.4 34 -6.2M59 -8.6C50 -8.6 44 -8.8 34 -9.4M54 -11.4C48 -11.8 42 -12.2 34 -12.6"
            />
            <path
              className="rs-hw-groove rs-hw-jaw"
              d="M71 -.4C62 .8 54 1.6 48.4 1.4Q45 1 43.4 -1"
            />
            <path className="rs-hw-groove rs-hw-jaw rs-hw-chin" d="M66 -2h0M61 -1.4h0M56 -1h0" />
            <circle className="rs-hw-eye" cx="44" cy="3.6" r="1.7" />
          </g>
          <g transform="translate(34 1)">
            <g className="rs-hw-arm">{FLIPPER}</g>
          </g>
        </g>
      </g>
    </svg>
    <path
      className="rs-hw-sea"
      d="M3 84q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0A47 11.5 0 0 1 3 84Z"
    />
    <path
      className="rs-hw-line"
      d="M3 84q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0q5.9 -1.8 11.75 0"
    />
    <path className="rs-hw-ring" d="M8 84A42 9 0 0 0 92 84" />
    <path className="rs-hw-ring rs-hw-r2" d="M8 84A42 9 0 0 0 92 84" />
  </>
);

/**
 * Humpback whale spinner. You can pick a behavior (fluke-dive / breach) and a morph (three patterns under the flukes /
 * the white whale).
 */
export function HumpbackWhaleSpinner(
  props: AnimalSpinnerProps<HumpbackWhaleMorph, HumpbackWhaleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="humpback-whale"
      prefix="hw"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
