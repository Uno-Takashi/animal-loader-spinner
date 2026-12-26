import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Indian peafowl (Pavo cristatus), the male. Spec: specs/073-indian-peafowl/spec.md
//
// Facing the viewer on two legs, the head in profile, the train open as a fan behind it.
// Behaviors: display (the train comes up from behind the bird, opens to a fan, quivers and folds down again) /
// turn (one whole turn on the spot with the fan open, past the side and the back).
// Morphs: the wild color and three color forms of birds that are kept.

/** Species metadata. */
export const INDIAN_PEAFOWL_INFO = {
  id: "indian-peafowl",
  group: "birds",
  nameJa: "インドクジャク",
  nameEn: "Indian peafowl",
  scientificName: "Pavo cristatus",
  behaviors: [
    {
      id: "display",
      nameJa: "飾り羽を広げる",
      nameEn: "Train display",
      descriptionJa:
        "オスが、目玉模様の並ぶ長い飾り羽を立てて扇のように広げ、細かく震わせる。メスへの求愛のディスプレイ。",
      descriptionEn:
        "The male raises his long train of eyespot feathers, spreads it into a fan and makes it quiver: his courtship display to the females.",
      cycleSeconds: 5,
    },
    {
      id: "turn",
      nameJa: "広げたまま回る",
      nameEn: "Turn with the fan open",
      descriptionJa:
        "飾り羽を広げたまま、その場でゆっくりと向きを変える。うしろを向くと白い羽軸と赤茶色の翼が見え、翼を震わせる。",
      descriptionEn:
        "Turns slowly on the spot with the train spread. From behind, the white shafts of the feathers and the red-brown wings are seen, and he shakes the wings.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" },
    { id: "white", nameJa: "ホワイト（白変種）", nameEn: "White" },
    { id: "pied", nameJa: "パイド", nameEn: "Pied" },
    { id: "black-shouldered", nameJa: "ブラックショルダー", nameEn: "Black-shouldered" },
  ],
  spec: "073-indian-peafowl",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type IndianPeafowlMorph = (typeof INDIAN_PEAFOWL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type IndianPeafowlBehavior = (typeof INDIAN_PEAFOWL_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "white", "pied", "black-shouldered"] as const;
const BEHAVIORS = ["display", "turn"] as const;

// bib: the belly. shaft: also the scaly back. copper, ring, heart: an eyespot from outside to inside. seam: the line
// around a feather. halo: the line around the bird. face: also white down and shafts. quill: the red-brown flight feathers.
const PALETTE: Palette<
  | "body"
  | "train"
  | "bib"
  | "shaft"
  | "copper"
  | "ring"
  | "heart"
  | "seam"
  | "halo"
  | "tip"
  | "back"
  | "face"
  | "eye"
  | "wing"
  | "bar"
  | "quill"
  | "rump"
  | "tail"
  | "leg",
  IndianPeafowlMorph
> = {
  color: {
    body: "#2160d4",
    train: "#2f8f5f",
    bib: "#174a8c",
    shaft: "#b3b848",
    copper: "#e0a040",
    ring: "#3cc6c0",
    heart: "#1d2b86",
    seam: "#1f6e4a",
    halo: "#123f94",
    tip: "#56c8e8",
    back: "#6b6a4f",
    face: "#fbfaf5",
    eye: "#17151c",
    wing: "#d8c8a8",
    bar: "#5b4c3e",
    quill: "#c9652f",
    rump: "#4a3b36",
    tail: "#8d8a90",
    leg: "#b09a84",
  },
  mono: {
    body: "ink",
    train: "ink",
    bib: "ink",
    shaft: "ink",
    copper: "paper",
    ring: "paper",
    heart: "ink",
    seam: "paper",
    halo: "paper",
    tip: "ink",
    back: "ink",
    face: "paper",
    eye: "ink",
    wing: "ink",
    bar: "paper",
    quill: "ink",
    rump: "ink",
    tail: "ink",
    leg: "ink",
  },
  primary: "body",
  secondary: "train",
  morphs: {
    white: {
      color: {
        body: "#f3f4f0",
        train: "#eff1ed",
        bib: "#ebeeea",
        shaft: "#e4e8e4",
        copper: "#e9ece8",
        ring: "#e3e7e3",
        heart: "#dde2de",
        seam: "#b9c2bf",
        halo: "#a9b4b1",
        tip: "#f6f7f4",
        back: "#eaede9",
        wing: "#f1f3ef",
        bar: "#c3cbc8",
        quill: "#e8ebe7",
        rump: "#d0d7d3",
        tail: "#e2e6e2",
        leg: "#d9b9a4",
      },
    },
    pied: { color: { bib: "#eef0ea" }, mono: { bib: "paper" } },
    "black-shouldered": { color: { wing: "#25384f", bar: "var(--rs-wing)" } },
  },
};

// The fan is a chain: every feather is turned against the one before it, so that one motion opens them all.
const CSS = `
.rs-pf-body{fill:var(--rs-body)}
.rs-pf-bib{fill:var(--rs-bib)}
.rs-pf-vane{fill:var(--rs-train);stroke:var(--rs-seam);stroke-width:.9}
.rs-pf-shaft{stroke:var(--rs-shaft);stroke-width:.8}
.rs-pf-copper,.rs-pf-ring,.rs-pf-heart{stroke-linecap:round}
.rs-pf-copper{stroke:var(--rs-copper);stroke-width:7.6}
.rs-pf-ring{stroke:var(--rs-ring);stroke-width:5}
.rs-pf-heart{stroke:var(--rs-heart);stroke-width:2.8}
.rs-pf-mantle{fill:var(--rs-shaft);stroke:var(--rs-seam);stroke-width:.9}
.rs-pf-halo{stroke:var(--rs-halo);stroke-width:1.2}
.rs-pf-crest{fill:none;stroke:var(--rs-body);stroke-width:.9;stroke-linecap:round}
.rs-pf-crest.rs-pf-rim{stroke:var(--rs-halo);stroke-width:3.6}
.rs-pf-tips{stroke:var(--rs-tip);stroke-width:2.4;stroke-linecap:round}
.rs-pf-face{fill:var(--rs-face)}
.rs-pf-eye{fill:var(--rs-eye)}
.rs-pf-bill{fill:var(--rs-leg);stroke:var(--rs-halo);stroke-width:.7}
.rs-pf-wing,.rs-pf-quill,.rs-pf-bar{stroke:var(--rs-bar);stroke-width:.8}
.rs-pf-wing{fill:var(--rs-wing)}
.rs-pf-quill{fill:var(--rs-quill)}
.rs-pf-rump{fill:var(--rs-rump)}
.rs-pf-tail{fill:var(--rs-tail)}
.rs-pf-white{fill:none;stroke:var(--rs-face);stroke-width:1;stroke-linecap:round}
.rs-pf-leg,.rs-pf-toes{fill:none;stroke:var(--rs-leg);stroke-width:2.2;stroke-linecap:round}
.rs-pf-m-pied .rs-pf-right .rs-pf-p .rs-pf-vane,.rs-pf-m-pied .rs-pf-left .rs-pf-q .rs-pf-vane{fill:var(--rs-bib);stroke:var(--rs-back)}
.rs-pf-m-pied .rs-pf-right .rs-pf-p .rs-pf-dots,.rs-pf-m-pied .rs-pf-left .rs-pf-q .rs-pf-dots,.rs-pf-off,.rs-pf-late,.rs-pf-under .rs-pf-dots,.rs-pf-back .rs-pf-ring,.rs-pf-back .rs-pf-heart{opacity:0}
.rs-pf-next{transform:rotate(14.4deg) scale(.976)}
.rs-pf-back .rs-pf-vane{fill:var(--rs-back);stroke:var(--rs-bar)}
.rs-pf-back .rs-pf-shaft{stroke:var(--rs-face);stroke-width:1.1}
.rs-pf-back .rs-pf-copper{stroke:var(--rs-rump);stroke-width:4.6}
.rs-pf-m-white .rs-pf-back .rs-pf-dots{opacity:.4}
.rs-pf-under{transform:scale(.5,0)}
.rs-pf-near,.rs-pf-away{transform:translateX(-6px) rotate(10deg) scale(.42,1)}
.rs-pf-far{transform:translateX(-4.9px) scaleX(0)}
.rs-pf-bill{transform:translate(4px,-26.4px) rotate(12deg) scaleX(1)}
.rs-pf-l{transform:translateX(-4.5px)}
.rs-pf-r{transform:translateX(4.5px)}
.rs-pf-b-display .rs-pf-next{animation:rs-pf-open calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-display .rs-pf-train{animation:rs-pf-raise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-display .rs-pf-under{animation:rs-pf-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-display .rs-pf-vane{animation:rs-pf-quiver calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-display .rs-pf-odd{animation-delay:calc(-4.9s / var(--rs-speed))}
.rs-pf-b-display .rs-pf-head{animation:rs-pf-nod calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-display .rs-pf-near,.rs-pf-b-display .rs-pf-away{animation:rs-pf-droop calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-turn .rs-pf-wide{animation:rs-pf-wide calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-hull{animation:rs-pf-hull calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-chest{animation:rs-pf-chest calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-on{animation:rs-pf-on calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-off{animation:rs-pf-off calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-late{animation:rs-pf-late calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-near{animation:rs-pf-near calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-away{animation:rs-pf-away calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-seen{animation:rs-pf-seen calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-far{animation:rs-pf-far calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-bill{animation:rs-pf-bill calc(6s / var(--rs-speed)) linear infinite}
.rs-pf-b-turn .rs-pf-shake{transform-origin:0px -4px;animation:rs-pf-shake calc(.25s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-turn .rs-pf-l{animation:rs-pf-l calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-turn .rs-pf-r{animation:rs-pf-r calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-turn .rs-pf-l .rs-pf-toes{animation:rs-pf-lt calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pf-b-turn .rs-pf-r .rs-pf-toes{animation:rs-pf-rt calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-pf-open{0%,34%,95%,100%{transform:rotate(14.4deg) scale(.976)}46%,76%{transform:rotate(2deg) scale(.976)}}
@keyframes rs-pf-raise{0%,36%,95%,100%{transform:scale(1,1)}45%,78%{transform:scale(.8,1);animation-timing-function:ease-in}52%,68%{transform:scale(.5,0);animation-timing-function:ease-out}}
@keyframes rs-pf-hang{0%,52%,68%,100%{transform:scale(.5,0);animation-timing-function:ease-out}57%,63%{transform:scale(.8,-.48);animation-timing-function:ease-in}}
@keyframes rs-pf-quiver{0%,4%,8%,12%,16%,20%,24%,28%,100%{transform:skewX(-1.6deg)}2%,6%,10%,14%,18%,22%,26%{transform:skewX(1.6deg)}34%,96%{transform:none;stroke:var(--rs-seam)}44%,78%{transform:none;stroke:var(--rs-rump)}}
@keyframes rs-pf-nod{0%,36%,86%,100%{transform:translateY(-1px)}54%,62%{transform:translateY(0)}69%{transform:translateY(2px)}}
@keyframes rs-pf-droop{0%,42%,80%,100%{transform:translateX(-6px) rotate(10deg) scale(.42,1)}56%,62%{transform:translateX(-5px) rotate(0) scale(.36,1)}}
@keyframes rs-pf-wide{0%,8%,42%,58%,92%,100%{transform:scaleX(1);animation-timing-function:cubic-bezier(.36,0,.64,.5)}25%,75%{transform:scaleX(.03);animation-timing-function:cubic-bezier(.36,.5,.64,1)}}
@keyframes rs-pf-hull{0%,8%,42%,58%,92%,100%{transform:translateX(0);animation-timing-function:cubic-bezier(.36,.5,.64,1)}25%{transform:translateX(-6px);animation-timing-function:cubic-bezier(.36,0,.64,.5)}75%{transform:translateX(6px);animation-timing-function:cubic-bezier(.36,0,.64,.5)}}
@keyframes rs-pf-chest{0%,8%,42%,58%,92%,100%{transform:translateX(0);animation-timing-function:cubic-bezier(.36,.5,.64,1)}25%{transform:translateX(11.5px);animation-timing-function:cubic-bezier(.36,0,.64,.5)}75%{transform:translateX(-11.5px);animation-timing-function:cubic-bezier(.36,0,.64,.5)}}
@keyframes rs-pf-on{0%,25%,75.01%,100%{opacity:1}25.01%,75%{opacity:0}}
@keyframes rs-pf-off{0%,25%,75.01%,100%{opacity:0}25.01%,75%{opacity:1}}
@keyframes rs-pf-late{0%,50%,75.01%,100%{opacity:0}50.01%,75%{opacity:1}}
@keyframes rs-pf-near{0%,8%,92%,100%{transform:translateX(-6px) rotate(10deg) scale(.42,1);animation-timing-function:cubic-bezier(.36,.5,.64,1)}25%{transform:translateX(-1.5px) rotate(0) scale(1,1);animation-timing-function:cubic-bezier(.36,0,.64,.5)}42%,58%{transform:translateX(13.5px) rotate(-6deg) scale(.42,1);animation-timing-function:cubic-bezier(.36,0,.64,.5)}75%{transform:translateX(9px) rotate(0) scale(.3,.6)}75.01%{transform:translateX(-8px) rotate(0) scale(.3,.6);animation-timing-function:cubic-bezier(.36,.5,.64,1)}}
@keyframes rs-pf-away{0%,8%,92%,100%{transform:translateX(-6px) rotate(10deg) scale(.42,1);animation-timing-function:cubic-bezier(.36,0,.64,.5)}25%{transform:translateX(-8px) rotate(0) scale(.3,.6)}25.01%{transform:translateX(9px) rotate(0) scale(.3,.6);animation-timing-function:cubic-bezier(.36,.5,.64,1)}42%,58%{transform:translateX(13.5px) rotate(-6deg) scale(.42,1);animation-timing-function:cubic-bezier(.36,.5,.64,1)}75%{transform:translateX(-1.5px) rotate(0) scale(1,1);animation-timing-function:cubic-bezier(.36,0,.64,.5)}}
@keyframes rs-pf-seen{0%,50%,96%,100%{transform:translateX(0) scaleX(1)}50.01%,83%{transform:translateX(-4.9px) scaleX(0)}90%{transform:translateX(-3.7px) scaleX(.5)}}
@keyframes rs-pf-far{0%,50%,97%,100%{transform:translateX(-4.9px) scaleX(0)}50.01%,84%{transform:translateX(0) scaleX(1)}90%{transform:translateX(-3.7px) scaleX(.5)}}
@keyframes rs-pf-bill{0%,50%,97%,100%{transform:translate(4px,-26.4px) rotate(12deg) scaleX(1)}50.01%,83%{transform:translate(-4px,-26.4px) rotate(168deg) scaleX(1)}90%{transform:translate(0,-25.6px) rotate(90deg) scaleX(.7)}}
@keyframes rs-pf-shake{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes rs-pf-l{0%,10%,90%,100%{transform:translate(-4.5px,0)}13%{transform:translate(-2px,-4px)}16%,27%{transform:translate(-2.4px,-1.2px)}31%{transform:translate(2px,-5px)}34%,62%{transform:translate(4.5px,0)}66%{transform:translate(3px,-3px)}69%,82%{transform:translate(2.4px,1.2px)}86%{transform:translate(-2px,-3px)}}
@keyframes rs-pf-r{0%,17%,97%,100%{transform:translate(4.5px,0)}20%{transform:translate(2px,-3px)}23%,35%{transform:translate(2.4px,1.2px)}38%{transform:translate(-2px,-3px)}41%,70%{transform:translate(-4.5px,0)}73%{transform:translate(-3px,-5px)}76%,90%{transform:translate(-2.4px,-1.2px)}93%{transform:translate(2px,-4px)}}
@keyframes rs-pf-lt{0%,10%{transform:rotate(0)}16%,27%{transform:rotate(-90deg)}34%,62%{transform:rotate(-180deg)}69%,82%{transform:rotate(-270deg)}90%,100%{transform:rotate(-360deg)}}
@keyframes rs-pf-rt{0%,17%{transform:rotate(0)}23%,35%{transform:rotate(-90deg)}41%,70%{transform:rotate(-180deg)}76%,90%{transform:rotate(-270deg)}97%,100%{transform:rotate(-360deg)}}
`;

const EVEN = (
  <>
    <path className="rs-pf-vane" d="M0 0L-7.2 -46Q-7.4 -56 0 -56.4Q7.4 -56 7.2 -46Z" />
    <path className="rs-pf-shaft" d="M0 -10V-44" />
    <g className="rs-pf-dots">
      <path className="rs-pf-copper" d="M0 -48.6v1.6M0 -31v1" />
      <path className="rs-pf-ring" d="M0 -48.4v1.2M0 -31v1" />
      <path className="rs-pf-heart" d="M0 -48v.4M0 -30.6v.2" />
    </g>
  </>
);
const ODD = (
  <>
    <path className="rs-pf-vane rs-pf-odd" d="M0 0L-7.2 -46Q-7.4 -56 0 -56.4Q7.4 -56 7.2 -46Z" />
    <path className="rs-pf-shaft" d="M0 -10V-38" />
    <g className="rs-pf-dots">
      <path className="rs-pf-copper" d="M0 -40.6v1.6M0 -23v.6" />
      <path className="rs-pf-ring" d="M0 -40.4v1.2M0 -23v.6" />
      <path className="rs-pf-heart" d="M0 -40v.4M0 -22.8v.2" />
    </g>
  </>
);
// The feathers on one side of the middle one, the outermost first
const HALF = (
  <g className="rs-pf-next">
    <g className="rs-pf-next">
      <g className="rs-pf-next">
        <g className="rs-pf-next">
          <g className="rs-pf-next">
            <g className="rs-pf-next">
              <g className="rs-pf-next">{ODD}</g>
              <g className="rs-pf-q">{EVEN}</g>
            </g>
            <g className="rs-pf-p">{ODD}</g>
          </g>
          <g className="rs-pf-p">{EVEN}</g>
        </g>
        {ODD}
      </g>
      <g className="rs-pf-q">{EVEN}</g>
    </g>
    <g className="rs-pf-p">{ODD}</g>
  </g>
);

// One side of the face: white skin above and below the eye
const EYE = (
  <>
    <path
      className="rs-pf-face"
      d="M-1.8 -28.4Q1.4 -31 4.2 -28.8Q1.6 -28.9 -1.8 -28.4ZM-1.2 -25.4Q1.4 -21.8 4 -25.4Q1.4 -24.6 -1.2 -25.4Z"
    />
    <circle className="rs-pf-eye" cx="1.5" cy="-26.9" r="1.4" />
    <circle className="rs-pf-face" cx="2" cy="-27.3" r=".5" />
  </>
);

// Neck, breast and head
const CHEST = (
  <g className="rs-pf-chest">
    <path
      className="rs-pf-body rs-pf-halo"
      d="M-3 -26C-3 -14 -9.4 -8 -9.8 3C-9.8 12 -5 16 0 16C5 16 9.8 12 9.8 3C9.4 -8 3 -14 3 -26Z"
    />
    <path
      className="rs-pf-bib"
      d="M-9 4Q0 10 9 4C8.7 11.4 4.6 14.7 0 14.7C-4.6 14.7 -8.7 11.4 -9 4Z"
    />
    <g className="rs-pf-head">
      <path
        className="rs-pf-crest rs-pf-rim"
        d="M-.8 -29L-5.9 -35.2M-.4 -29L-3.1 -37.3M0 -29V-38M.4 -29L3.1 -37.3M.8 -29L5.9 -35.2"
      />
      <path
        className="rs-pf-crest"
        d="M-.8 -29L-5.9 -35.2M-.4 -29L-3.1 -37.3M0 -29V-38M.4 -29L3.1 -37.3M.8 -29L5.9 -35.2"
      />
      <path
        className="rs-pf-tips"
        d="M-5.9 -35.2v-.1M-3.1 -37.3v-.1M0 -38v-.1M3.1 -37.3v-.1M5.9 -35.2v-.1"
      />
      <circle className="rs-pf-body rs-pf-halo" r="4.8" cy="-26.6" />
      <path className="rs-pf-body" d="M-2.6 -24H2.6V-18H-2.6Z" />
      <g className="rs-pf-seen">{EYE}</g>
      <g transform="scale(-1 1)">
        <g className="rs-pf-far">{EYE}</g>
      </g>
      <path className="rs-pf-bill" d="M-.8 -2.1Q3 -2.2 5.4 0Q3 2.2 -.8 2.1Z" />
    </g>
  </g>
);

// The bird's right wing from the side, the bird facing right. Narrowed, it is the wing from the front and from behind.
const WING = (
  <>
    <g className="rs-pf-shake">
      <path className="rs-pf-quill" d="M-4 2L-25 6C-26 12 -22 18 -17 20C-10 20 -3 14 2 8Z" />
      <path className="rs-pf-bar" d="M-6 5L-25 10M-5 7L-22 15.6M-3 9L-17 19.6" />
    </g>
    <path className="rs-pf-wing" d="M1 -7C-6 -9.6 -15 -6 -23 2C-17 9 -5 10.4 1 7Q6 0 1 -7Z" />
    <path
      className="rs-pf-bar"
      d="M1 -4.6H-5M-8 -4.2H-14M-2 -1.4H-9M-12 -1H-18M1 1.8H-5M-8 2.2H-15M-2 5H-9"
    />
  </>
);
const NEAR = <g className="rs-pf-near">{WING}</g>;
const AWAY = (
  <g transform="scale(-1 1)">
    <g className="rs-pf-away">{WING}</g>
  </g>
);
const HULL = <ellipse className="rs-pf-rump rs-pf-hull" cy="5" rx="9.6" ry="11.4" />;

const LEG = (
  <>
    <path className="rs-pf-leg" d="M0 8V27" />
    <g transform="translate(0 27) scale(1 .45)">
      <path className="rs-pf-toes" d="M0 -3V6.4M0 0L-4 5M0 0L4 5" />
    </g>
  </>
);

const FAN = (
  <>
    <g className="rs-pf-right">{HALF}</g>
    <g className="rs-pf-left" transform="scale(-1 1)">
      {HALF}
    </g>
    {EVEN}
  </>
);
// Two layers change places while the fan is edge-on: the front (on) and the back (off). Out of sight behind the breast or
// the other wing, a wing passes from one side of the body to the other.
const ART = (
  <g transform="translate(50 64)">
    <g className="rs-pf-off">{CHEST}</g>
    <g className="rs-pf-on">
      {HULL}
      {NEAR}
      {AWAY}
      <g className="rs-pf-back rs-pf-under">{FAN}</g>
      <g className="rs-pf-wide">
        <g className="rs-pf-train">
          {FAN}
          <path className="rs-pf-mantle" d="M-11 4C-12 -12 -9 -22 0 -22C9 -22 12 -12 11 4Z" />
        </g>
      </g>
    </g>
    <g className="rs-pf-l">{LEG}</g>
    <g className="rs-pf-r">{LEG}</g>
    <g className="rs-pf-on">{CHEST}</g>
    <g className="rs-pf-off">
      <g className="rs-pf-wide">
        <g className="rs-pf-back">{FAN}</g>
        <path className="rs-pf-tail" d="M-3 0L-10 -20Q-9 -30 0 -31Q9 -30 10 -20L3 0Z" />
        <path className="rs-pf-white" d="M0 -4V-27M-2 -4L-6 -25M2 -4L6 -25" />
      </g>
      {HULL}
      <g className="rs-pf-wide">
        <ellipse className="rs-pf-face" cy="-4" rx="7" ry="4" />
      </g>
      {AWAY}
      {NEAR}
      <g className="rs-pf-late">{AWAY}</g>
    </g>
  </g>
);

/**
 * Indian peafowl spinner: the peacock with his train. You can pick a behavior (display / turn) and a morph
 * (normal / white / pied / black-shouldered).
 */
export function IndianPeafowlSpinner(
  props: AnimalSpinnerProps<IndianPeafowlMorph, IndianPeafowlBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="indian-peafowl"
      prefix="pf"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
