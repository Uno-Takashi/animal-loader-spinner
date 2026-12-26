import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Orca (Orcinus orca). Spec: specs/072-orca/spec.md
//
// Seen from the side, at the surface of the sea; what is under water is not drawn.
// Behaviors: spy-hop (upright, the head out of the water; it turns to look round and sinks) / surface (comes up to
// breathe: the tip of the fin, the head with the blow, the back, and the fin again as it dives).
// Morphs: the black and white form, and the rare white one.

/** Species metadata. */
export const ORCA_INFO = {
  id: "orca",
  group: "mammals",
  nameJa: "シャチ",
  nameEn: "Orca",
  scientificName: "Orcinus orca",
  behaviors: [
    {
      id: "spy-hop",
      nameJa: "スパイホップ",
      nameEn: "Spy-hop",
      descriptionJa:
        "体を縦にして、両目が水の上に出るまで頭を持ち上げ、また沈む。水の上のようすを見るためと考えられている。",
      descriptionEn:
        "Rises upright until both eyes are out of the water, and sinks again. It is thought to do so to view what is above the surface.",
      cycleSeconds: 5,
    },
    {
      id: "surface",
      nameJa: "息つぎ",
      nameEn: "Surfacing",
      descriptionJa:
        "水面に上がり、頭の上にある一つの噴気孔で息をする。大人の雄の背びれは高さ1.8メートルに達し、クジラの仲間でいちばん高い。",
      descriptionEn:
        "Comes up and breathes through the single blowhole on top of its head. The dorsal fin of an adult male reaches 1.8 m, the tallest of all whales and dolphins.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white", nameJa: "白いシャチ", nameEn: "White" },
  ],
  spec: "072-orca",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type OrcaMorph = (typeof ORCA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type OrcaBehavior = (typeof ORCA_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "white"] as const;
const BEHAVIORS = ["spy-hop", "surface"] as const;

// edge: the line around the body, which keeps the white chin apart from a white page. seam: the line around the near
// flipper and the eye, paper in mono. sea, ring, mist: the water, its lines and the blow.
const PALETTE: Palette<
  "body" | "belly" | "saddle" | "edge" | "seam" | "eye" | "glint" | "sea" | "ring" | "mist"
> = {
  color: {
    body: "#363f4d",
    belly: "#fbfbf8",
    saddle: "#aab4bf",
    edge: "#4b5768",
    seam: "#5f6d80",
    eye: "#12161c",
    glint: "#ffffff",
    sea: "#6fb7da",
    ring: "#c4e6f5",
    mist: "#a3cfe6",
  },
  mono: {
    body: "ink",
    belly: "paper",
    saddle: "paper",
    edge: "ink",
    seam: "paper",
    eye: "paper",
    glint: "ink",
    sea: "ink",
    ring: "ink",
    mist: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    white: {
      color: {
        body: "#efe3c8",
        belly: "#fffdf6",
        saddle: "#cdbf9f",
        edge: "#b9a67f",
        seam: "#c9b88f",
        eye: "#4a3f38",
      },
    },
  },
};

// up: the orca upright, drawn from the front around x 0, its surface at y 0. Its markings turn with the body: a mark at an
// angle to the front moves by the sine of the angle and is narrowed by the cosine; the slant follows the cone. The flippers
// (fl, fr) lie behind the body; a second copy of each (nl, nr) lies over it, on a wide seam, and shows while it is on the
// near side. Between 95% and 96%, under water, everything turns back at once. The delay of a second lets the spinner start
// with the head up.
// line: the edge of the water in mono, where no sea closes the cut body.
// roll: the orca level, around the foot of its fin. core covers the lines where fin, back and head meet.
// puff: the blow, a cloud of drops that vanish from below upward (d1, d2, d3, then the rest); in mono the drops are small.
const CSS = `
.rs-or-body{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:1.6;stroke-linejoin:round}
.rs-or-far{stroke:var(--rs-edge)}
.rs-or-seam{fill:none;stroke:var(--rs-seam);stroke-width:3.8}
.rs-or-nr{opacity:0}
.rs-or-belly{fill:var(--rs-belly)}
.rs-or-saddle{fill:var(--rs-saddle)}
.rs-or-edge{fill:none;stroke:var(--rs-edge);stroke-width:1.6;stroke-linejoin:round}
.rs-or-eye{fill:var(--rs-eye);stroke:var(--rs-seam);stroke-width:.8}
.rs-or-glint{fill:var(--rs-glint)}
.rs-or-sea{fill:var(--rs-sea)}
.rs-or-ring,.rs-or-wave,.rs-or-line{fill:none;stroke:var(--rs-ring);stroke-width:1.8}
.rs-or-drop{fill:var(--rs-mist)}
.rs-or-fine{transform:scale(.36)}
[data-variant=color] .rs-or-fine{transform:scale(1)}
.rs-or-sea{display:none}
[data-variant=color] .rs-or-sea{display:inline}
.rs-or-line{stroke-width:2}
.rs-or-ring{stroke-width:1.2;transform-origin:50px 81px}
[data-variant=color] .rs-or-ring{stroke-width:1.8}
[data-variant=color] .rs-or-line{display:none}
.rs-or-up{transform-origin:0px 0px;transform:translate(50px,81px) rotate(3deg)}
.rs-or-throat{transform:translate(8.95px) skewX(3.05deg) scaleX(.87)}
.rs-or-el{transform:translate(-18.86px) skewX(-6.71deg) scaleX(.67)}
.rs-or-er{transform:translate(24.14px) skewX(8.57deg) scaleX(0)}
.rs-or-fl{transform:translate(-14.14px) scaleX(-.71)}
.rs-or-fr{transform:translate(19.32px) scaleX(.97)}
.rs-or-roll{transform:translate(45px,71px)}
.rs-or-nod{transform-origin:8px 12px}
.rs-or-puff{transform-origin:74px 67px;transform:scale(0)}
.rs-or-roll .rs-or-body{stroke:var(--rs-edge)}
.rs-or-roll .rs-or-core{stroke:none}
.rs-or-b-spy-hop .rs-or-roll,.rs-or-b-spy-hop .rs-or-wave,.rs-or-b-spy-hop .rs-or-puff,.rs-or-b-surface .rs-or-up,.rs-or-b-surface .rs-or-ring,.rs-or-b-surface .rs-or-line,.rs-or-b-surface .rs-or-front{display:none}
.rs-or-b-spy-hop .rs-or-up{animation:rs-or-rise calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-throat{animation:rs-or-throat calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-el{animation:rs-or-el calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-er{animation:rs-or-er calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-fl{animation:rs-or-fl calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-fr{animation:rs-or-fr calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-nl{animation:rs-or-nl calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-nr{animation:rs-or-nr calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-ring{animation:rs-or-ring calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-line{animation:rs-or-line calc(5s / var(--rs-speed)) linear infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-r2{animation-delay:calc(-2s / var(--rs-speed))}
.rs-or-b-spy-hop .rs-or-r3{animation-delay:calc(-4.6s / var(--rs-speed))}
.rs-or-b-surface .rs-or-roll{animation:rs-or-roll calc(5s / var(--rs-speed)) linear infinite}
.rs-or-b-surface .rs-or-nod{animation:rs-or-nod calc(5s / var(--rs-speed)) linear infinite}
.rs-or-b-surface .rs-or-wave{animation:rs-or-flow calc(2.5s / var(--rs-speed)) linear infinite}
.rs-or-b-surface .rs-or-puff{animation:rs-or-puff calc(5s / var(--rs-speed)) linear infinite}
.rs-or-b-surface .rs-or-drop{animation:rs-or-drop calc(5s / var(--rs-speed)) linear infinite}
.rs-or-b-surface .rs-or-d1{animation-delay:calc(-.9s / var(--rs-speed))}
.rs-or-b-surface .rs-or-d2{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-or-b-surface .rs-or-d3{animation-delay:calc(-.3s / var(--rs-speed))}
@keyframes rs-or-rise{0%,3%,93%,100%{transform:translate(50px,156px) rotate(5deg);animation-timing-function:cubic-bezier(.3,.3,.3,1)}22%{transform:translate(50px,80px) rotate(5deg)}36%{transform:translate(50px,82px) rotate(4deg)}48%{transform:translate(50px,80px) rotate(0deg)}60%{transform:translate(50px,81px) rotate(-4deg)}69%{transform:translate(50px,82px) rotate(-5deg);animation-timing-function:cubic-bezier(.5,0,.6,.8)}92.9%{transform:translate(50px,156px) rotate(-5deg)}}
@keyframes rs-or-ring{0%{transform:scale(.54);opacity:0}5%{transform:scale(.6);opacity:1}40%{transform:scale(1);opacity:0}100%{transform:scale(1);opacity:0}}
@keyframes rs-or-line{0%,3%,93%,100%{opacity:0}5%,91%{opacity:1}}
@keyframes rs-or-flow{0%{transform:translate(0px)}100%{transform:translate(-24px)}}
@keyframes rs-or-puff{0%,1%,100%{transform:scale(.1);opacity:0}2%{transform:scale(.2,.3);opacity:1}6%{transform:translate(0px,-1px) scale(.6,.8)}14%,17%{transform:translate(-1px,-3px) scale(1);opacity:1}42%{transform:translate(-12px,-12px) scale(1.3);opacity:0}}
@keyframes rs-or-drop{0%,30%,60%,100%{transform:scale(1)}44%,59.9%{transform:scale(0)}}
@keyframes rs-or-throat{0%,36%,96%,100%{transform:translate(13.71px) skewX(4.44deg) scaleX(.63)}40.32%{transform:translate(11.78px) skewX(3.81deg) scaleX(.73)}43.68%{transform:translate(8.08px) skewX(2.62deg) scaleX(.88)}46.56%{transform:translate(3.48px) skewX(1.13deg) scaleX(.98)}49.44%{transform:translate(-1.71px) skewX(-.56deg) scaleX(.99)}52.32%{transform:translate(-6.47px) skewX(-2.1deg) scaleX(.93)}55.68%{transform:translate(-10.4px) skewX(-3.37deg) scaleX(.79)}60%,95%{transform:translate(-12.33px) skewX(-3.99deg) scaleX(.7)}95%{animation-timing-function:steps(1)}}
@keyframes rs-or-el{0%,36%,96%,100%{transform:translate(-11.13px) skewX(-3.97deg) scaleX(.9)}40.32%{transform:translate(-14.33px) skewX(-5.12deg) scaleX(.83)}43.68%{transform:translate(-19.35px) skewX(-6.89deg) scaleX(.65)}46.56%{transform:translate(-23.23px) skewX(-8.25deg) scaleX(.4)}49.44%{transform:translate(-25.23px) skewX(-8.95deg) scaleX(.11)}52.32%{transform:translate(-24.97px) skewX(-8.86deg) scaleX(0)}55.68%{transform:translate(-22.88px) skewX(-8.13deg) scaleX(0)}60%,95%{transform:translate(-21.04px) skewX(-7.49deg) scaleX(0)}95%{animation-timing-function:steps(1)}}
@keyframes rs-or-er{0%,36%,96%,100%{transform:translate(19.44px) skewX(6.92deg) scaleX(0)}40.32%{transform:translate(21.61px) skewX(7.69deg) scaleX(0)}43.68%{transform:translate(24.36px) skewX(8.64deg) scaleX(0)}46.56%{transform:translate(25.38px) skewX(9.01deg) scaleX(0)}49.44%{transform:translate(24.17px) skewX(8.58deg) scaleX(.31)}52.32%{transform:translate(20.96px) skewX(7.46deg) scaleX(.56)}55.68%{transform:translate(16.45px) skewX(5.86deg) scaleX(.76)}60%,95%{transform:translate(13.45px) skewX(4.8deg) scaleX(.85)}95%{animation-timing-function:steps(1)}}
@keyframes rs-or-fl{0%,36%,96%,100%{transform:translate(-7.81px) scaleX(-.39)}40.32%{transform:translate(-10.41px) scaleX(-.52)}43.68%{transform:translate(-14.55px) scaleX(-.73)}46.56%{transform:translate(-17.86px) scaleX(-.89)}49.44%{transform:translate(-19.74px) scaleX(-.99)}52.32%{transform:translate(-19.84px) scaleX(-.99)}55.68%{transform:translate(-18.46px) scaleX(-.92)}60%,95%{transform:translate(-17.14px) scaleX(-.86)}95%{animation-timing-function:steps(1)}}
@keyframes rs-or-fr{0%,36%,96%,100%{transform:translate(15.97px) scaleX(.8)}40.32%{transform:translate(17.56px) scaleX(.88)}43.68%{transform:translate(19.46px) scaleX(.97)}46.56%{transform:translate(19.97px) scaleX(1)}49.44%{transform:translate(18.7px) scaleX(.93)}52.32%{transform:translate(15.91px) scaleX(.8)}55.68%{transform:translate(12.14px) scaleX(.61)}60%,95%{transform:translate(9.7px) scaleX(.48)}95%{animation-timing-function:steps(1)}}
@keyframes rs-or-nl{0%,51%,95.1%,100%{opacity:1}51.1%,95%{opacity:0}}
@keyframes rs-or-nr{0%,46.02%,95.1%,100%{opacity:0}46.12%,95%{opacity:1}}
@keyframes rs-or-roll{0%,100%{transform:translate(41.8px,76.2px) rotate(-12.1deg)}4%{transform:translate(42.4px,73.3px) rotate(-10.5deg)}8%{transform:translate(42.9px,71.1px) rotate(-8.8deg)}12%{transform:translate(43.4px,69.3px) rotate(-7.1deg)}16%{transform:translate(43.8px,68.3px) rotate(-5.6deg)}20%{transform:translate(44.1px,67.8px) rotate(-4.2deg)}24%{transform:translate(44.5px,67.5px) rotate(-3deg)}28%{transform:translate(44.7px,67.3px) rotate(-1.8deg)}32%{transform:translate(44.9px,67.1px) rotate(-.6deg)}36%{transform:translate(45px,67px) rotate(.8deg)}40%{transform:translate(45px,67.3px) rotate(2.4deg)}44%{transform:translate(44.8px,68.1px) rotate(4.3deg)}48%{transform:translate(44.6px,69.3px) rotate(6.2deg)}52%{transform:translate(44.2px,71.3px) rotate(7.7deg)}56%{transform:translate(43.5px,75.1px) rotate(9.2deg)}60%{transform:translate(42.6px,80.8px) rotate(10deg)}64%{transform:translate(41.5px,89.1px) rotate(9.1deg)}68%{transform:translate(40.4px,99.5px) rotate(7.2deg)}72%{transform:translate(39.5px,110.9px) rotate(2.3deg)}76%{transform:translate(39.1px,116.1px) rotate(-5.9deg)}80%{transform:translate(39.1px,113.6px) rotate(-10.3deg)}84%{transform:translate(39.5px,103.4px) rotate(-13.3deg)}88%{transform:translate(40.1px,93.9px) rotate(-14.6deg)}92%{transform:translate(40.7px,86.4px) rotate(-14.6deg)}96%{transform:translate(41.3px,80.9px) rotate(-13.7deg)}}
@keyframes rs-or-nod{0%,100%{transform:rotate(-3.5deg)}10%{transform:rotate(-1.5deg)}20%{transform:rotate(.6deg)}30%{transform:rotate(2.5deg)}40%{transform:rotate(4.5deg)}50%{transform:rotate(6deg)}60%{transform:rotate(5.6deg)}70%{transform:rotate(1.5deg)}80%{transform:rotate(-3.4deg)}90%{transform:rotate(-4.5deg)}}
`;

const ART = (
  <>
    <ellipse className="rs-or-sea" cx="50" cy="82" rx="47" ry="14" />
    <path className="rs-or-ring" d="M5.5 79.2A45 12.5 0 0 1 94.5 79.2" />
    <path className="rs-or-ring rs-or-r2" d="M5.5 79.2A45 12.5 0 0 1 94.5 79.2" />
    <path className="rs-or-ring rs-or-r3" d="M5.5 79.2A45 12.5 0 0 1 94.5 79.2" />
    <svg width="100" height="84">
      <g className="rs-or-up">
        <path
          className="rs-or-body rs-or-far rs-or-fl"
          d="M.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6"
        />
        <path
          className="rs-or-body rs-or-far rs-or-fr"
          d="M.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6"
        />
        <path
          className="rs-or-body"
          d="M0 -70C6 -70 10 -66 13 -60C17.5 -51 20.5 -40 22.5 -28C24.5 -16 25 -6 25 12H-25C-25 -6 -24.5 -16 -22.5 -28C-20.5 -40 -17.5 -51 -13 -60C-10 -66 -6 -70 0 -70Z"
        />
        <path
          className="rs-or-belly rs-or-throat"
          d="M0 -61C5 -61 8.6 -57 11.4 -51C15.4 -43 17.8 -34 17.8 -26C17.8 -18 13.6 -14 11.6 -8C10 -3 10 4 10.6 12H-10.6C-10 4 -10 -3 -11.6 -8C-13.6 -14 -17.8 -18 -17.8 -26C-17.8 -34 -15.4 -43 -11.4 -51C-8.6 -57 -5 -61 0 -61Z"
        />
        <g className="rs-or-el">
          <path
            className="rs-or-belly"
            d="M2.6 -46C6.4 -45 7 -37.6 5 -30C3.9 -26.4 .6 -22.2 -2.6 -23.2C-6.2 -24.6 -6 -32 -4 -37C-2.6 -42 -.6 -47 2.6 -46Z"
          />
          <circle className="rs-or-eye" cx="4" cy="-50.4" r="2.3" />
          <circle className="rs-or-glint" cx="4.6" cy="-51.2" r=".9" />
        </g>
        <g className="rs-or-er">
          <path
            className="rs-or-belly"
            d="M-2.6 -46C-6.4 -45 -7 -37.6 -5 -30C-3.9 -26.4 -.6 -22.2 2.6 -23.2C6.2 -24.6 6 -32 4 -37C2.6 -42 .6 -47 -2.6 -46Z"
          />
          <circle className="rs-or-eye" cx="-4" cy="-50.4" r="2.3" />
          <circle className="rs-or-glint" cx="-3.4" cy="-51.2" r=".9" />
        </g>
        <path
          className="rs-or-edge"
          d="M0 -70C6 -70 10 -66 13 -60C17.5 -51 20.5 -40 22.5 -28C24.5 -16 25 -6 25 12H-25C-25 -6 -24.5 -16 -22.5 -28C-20.5 -40 -17.5 -51 -13 -60C-10 -66 -6 -70 0 -70Z"
        />
        <g className="rs-or-nl">
          <g className="rs-or-fl">
            <path
              className="rs-or-seam"
              d="M.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6"
            />
            <path
              className="rs-or-body"
              d="M-1 -9.8L.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6H-1"
            />
          </g>
        </g>
        <g className="rs-or-nr">
          <g className="rs-or-fr">
            <path
              className="rs-or-seam"
              d="M.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6"
            />
            <path
              className="rs-or-body"
              d="M-1 -9.8L.5 -9.6C5 -8.6 10 -5.6 14.6 -2.6C18.6 0 22.4 -2.6 21.4 -7C19.6 -14.2 9 -19.6 .5 -20.6H-1"
            />
          </g>
        </g>
      </g>
      <g className="rs-or-roll">
        <path
          className="rs-or-body rs-or-fin"
          d="M10.4 2C6 -8 0 -23 -4 -33C-5 -35.5 -7.6 -35 -7.6 -32.5C-7.2 -22 -7.6 -10 -10 4Z"
        />
        <path className="rs-or-body" d="M6 2C0 -.4 -8 .4 -17 4C-25 7.4 -32 13 -39 22V29H6Z" />
        <g className="rs-or-nod">
          <path
            className="rs-or-body"
            d="M0 0C14 -2 26 -2.5 33 -.5C40 1.5 47 6 47.5 10C48 15 40 19 32 21C22 24 10 26 0 27Z"
          />
          <path
            className="rs-or-belly rs-or-jaw"
            d="M47.5 10.5C42 10 38 13 33 14C27 15 20 20 14 25C22 24 36 21 41.5 18C45.5 16 48 13.5 47.5 10.5Z"
          />
          <path
            className="rs-or-belly"
            d="M31 6.5C31.5 9.5 28 11.5 24 12C20 12.5 16.5 11.5 16.5 9C16.5 6.5 21 4.5 25 4C28.5 3.5 30.7 4.5 31 6.5Z"
          />
          <circle className="rs-or-eye" cx="34.5" cy="9.5" r="1.7" />
          <circle className="rs-or-glint" cx="35" cy="9" r=".6" />
        </g>
        <path className="rs-or-body rs-or-core" d="M-8 -2H6.8L11.4 1.4L14 1.2V27H-12V3.8L-8 1.6Z" />
        <path
          className="rs-or-saddle"
          d="M-9 2.6C-5 3.4 -4 7 -8 9C-13 11.6 -19 10 -25 14C-23.5 8.6 -17 2 -9 2.6Z"
        />
      </g>
    </svg>
    <path
      className="rs-or-sea rs-or-front"
      d="M3.4 80H25Q50 86.5 75 80H96.6Q95 87 82 89H18Q5 87 3.4 80Z"
    />
    <path className="rs-or-line" d="M10 81.8Q50 86.2 90 81.8" />
    <path className="rs-or-ring" d="M5.5 79.2A45 12.5 0 1 0 94.5 79.2" />
    <path className="rs-or-ring rs-or-r2" d="M5.5 79.2A45 12.5 0 1 0 94.5 79.2" />
    <path className="rs-or-ring rs-or-r3" d="M5.5 79.2A45 12.5 0 1 0 94.5 79.2" />
    <svg x="5" y="78" width="90" height="12">
      <path
        className="rs-or-wave"
        d="M0 6q6 -1.6 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"
      />
    </svg>
    <g className="rs-or-puff">
      <g transform="translate(74 66.4)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d1" r="2.4" />
        </g>
      </g>
      <g transform="translate(73.4 62.4)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d1" r="4" />
        </g>
      </g>
      <g transform="translate(69 57)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d2" r="5.6" />
        </g>
      </g>
      <g transform="translate(76.6 56.6)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d2" r="5.2" />
        </g>
      </g>
      <g transform="translate(61.4 49.8)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d3" r="6.2" />
        </g>
      </g>
      <g transform="translate(71 47.6)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d3" r="8" />
        </g>
      </g>
      <g transform="translate(81 47.8)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop rs-or-d3" r="5.8" />
        </g>
      </g>
      <g transform="translate(59.4 41.4)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop" r="5.8" />
        </g>
      </g>
      <g transform="translate(67 36.4)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop" r="7.6" />
        </g>
      </g>
      <g transform="translate(77 38.2)">
        <g className="rs-or-fine">
          <circle className="rs-or-drop" r="6.4" />
        </g>
      </g>
    </g>
  </>
);

/** Orca spinner. You can pick a behavior (spy-hop / surface) and a morph (normal / white). */
export function OrcaSpinner(props: AnimalSpinnerProps<OrcaMorph, OrcaBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="orca"
      prefix="or"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
