import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Raccoon (Procyon lotor). Spec: specs/116-raccoon/spec.md
//
// Seen from the front. Behaviors: feel (sits at the edge of water, looks ahead and works with both forepaws under the
// surface: three rubs with a find between them, the fingers drawn in a little, then the hands part, spread and come
// together again) / descend (goes down a tree head first, one paw after the other; the bark passes at the speed of the
// paws that hold on, so that none of them slides). Morphs: gray, dark, blond, albino. The outline is the same for all.

/** Species metadata. */
export const RACCOON_INFO = {
  id: "raccoon",
  group: "mammals",
  nameJa: "アライグマ",
  nameEn: "Raccoon",
  scientificName: "Procyon lotor",
  behaviors: [
    {
      id: "feel",
      nameJa: "水の中の食べ物を手探りで探す",
      nameEn: "Feeling for food under water",
      descriptionJa:
        "水辺で、前足を使って水の中の食べ物を手探りで探す。見つけたものは両方の前足でこすって確かめる。",
      descriptionEn:
        "Feels for food under water near the shore with its forepaws, and rubs what it finds between them to examine it.",
      cycleSeconds: 4,
    },
    {
      id: "descend",
      nameJa: "頭から木を下りる",
      nameEn: "Climbing down head first",
      descriptionJa: "後ろ足を後ろ向きに回せるので、頭を下にして木を下りることもできる。",
      descriptionEn:
        "Can turn its hind feet backward, and so can also climb down a tree head first.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "gray", nameJa: "ノーマル（灰色）", nameEn: "Normal (gray)" },
    { id: "dark", nameJa: "暗色の個体", nameEn: "Dark" },
    { id: "blond", nameJa: "ブロンド", nameEn: "Blond" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "116-raccoon",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RaccoonMorph = (typeof RACCOON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RaccoonBehavior = (typeof RACCOON_INFO)["behaviors"][number]["id"];

const MORPHS = ["gray", "dark", "blond", "albino"] as const;
const BEHAVIORS = ["feel", "descend"] as const;

// ring, band: the dark and the buff rings of the tail; the dark ones paler than the mask, so that the tip is seen on a dark
// page. edge: the line around limbs and feet, and the ticks in the fur; in mono the paper line that parts ink from ink.
// wet: a hand under water, with rim around it. crack: the marks in the bark and the lines of the find.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "pale"
  | "mask"
  | "ring"
  | "band"
  | "ear"
  | "paw"
  | "wet"
  | "iris"
  | "pupil"
  | "nose"
  | "edge"
  | "shell"
  | "water"
  | "ripple"
  | "rim"
  | "bark"
  | "crack"
> = {
  color: {
    body: "#8b8683",
    belly: "#bdb4a8",
    pale: "#f1ece2",
    mask: "#2f2b2d",
    ring: "#4a4345",
    band: "#cbb998",
    ear: "#57504f",
    paw: "#cfc6ba",
    wet: "#cabfb1",
    iris: "#7a5336",
    pupil: "#1c1819",
    nose: "#1c1819",
    edge: "#6b6664",
    shell: "#c98645",
    water: "#4a90b2",
    ripple: "#c9e6ee",
    rim: "#35789a",
    bark: "#835a3c",
    crack: "#5c3d29",
  },
  mono: {
    body: "ink",
    belly: "ink",
    pale: "paper",
    mask: "ink",
    ring: "ink",
    band: "paper",
    ear: "ink",
    paw: "ink",
    wet: "ink",
    iris: "paper",
    pupil: "ink",
    nose: "ink",
    edge: "paper",
    shell: "paper",
    water: "ink",
    ripple: "ink",
    rim: "paper",
    bark: "ink",
    crack: "ink",
  },
  primary: "body",
  secondary: "pale",
  morphs: {
    dark: {
      color: {
        body: "#4d484b",
        belly: "#76706f",
        edge: "#383436",
        mask: "#1d1a1c",
        ring: "#3b3537",
        band: "#bdb3a4",
        ear: "#2f2a2c",
        paw: "#b9b0aa",
        wet: "#b3aaa4",
      },
    },
    blond: {
      color: {
        body: "#dcc49f",
        belly: "#ecdfc9",
        edge: "#b1956c",
        mask: "#a57f56",
        ring: "#a57f56",
        band: "#efe3cc",
        ear: "#c39d78",
        paw: "#eddcc4",
        wet: "#e4d2b6",
        nose: "#c4827b",
      },
    },
    albino: {
      color: {
        body: "#f0e7da",
        belly: "#faf5ec",
        pale: "#fcf9f3",
        edge: "#c9b69f",
        mask: "#e4d5c0",
        ring: "#e4d5c0",
        band: "#fcf9f3",
        ear: "#f0b9b0",
        nose: "#e29a95",
        iris: "#e27a86",
        pupil: "#b03a4c",
        paw: "#f0d2c8",
        wet: "#ebc9be",
      },
    },
  },
};

const CSS = `
.rs-rc-f{fill:var(--rs-body)}
.rs-rc-be{fill:var(--rs-belly)}
.rs-rc-pa{fill:var(--rs-pale)}
.rs-rc-mk{fill:var(--rs-mask)}
.rs-rc-tl{fill:var(--rs-ring)}
.rs-rc-bn{fill:var(--rs-band)}
.rs-rc-er{fill:var(--rs-ear)}
.rs-rc-pw{fill:var(--rs-paw);stroke:var(--rs-paw)}
.rs-rc-wt .rs-rc-pw{fill:var(--rs-wet);stroke:var(--rs-wet)}
.rs-rc-ir{fill:var(--rs-iris)}
.rs-rc-pu{fill:var(--rs-pupil)}
.rs-rc-no{fill:var(--rs-nose)}
.rs-rc-ln,.rs-rc-fi,.rs-rc-wa,.rs-rc-tr{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-rc-fi{stroke-width:2.1}
.rs-rc-ri{stroke:var(--rs-rim);stroke-width:4}
.rs-rc-down .rs-rc-ri{stroke:var(--rs-edge);stroke-width:4.4}
.rs-rc-sh{fill:var(--rs-shell);stroke:var(--rs-crack);stroke-width:1.2;transform:translate(-2px,-4px);transform-origin:44px 92px}
.rs-rc-wt .rs-rc-gr{transform:scale(.84,.94);transform-origin:0px 1px}
.rs-rc-mo{stroke:var(--rs-nose);stroke-width:1.2}
.rs-rc-hem{stroke:var(--rs-edge);stroke-width:1.2}
.rs-rc-down .rs-rc-sk{fill:var(--rs-pale);stroke:var(--rs-body);stroke-width:1.8}
[data-variant=color] .rs-rc-down .rs-rc-sk{fill:var(--rs-body);stroke:var(--rs-edge)}
.rs-rc-ws,.rs-rc-bk,.rs-rc-ti{display:none}
[data-variant=color] .rs-rc-ws,[data-variant=color] .rs-rc-bk,[data-variant=color] .rs-rc-ti{display:inline}
.rs-rc-li{stroke:var(--rs-pale);stroke-width:1.5;opacity:0}
.rs-rc-rp{stroke:var(--rs-ripple);stroke-width:2.4;transform:scale(.9);transform-origin:42px 87.4px}
.rs-rc-r2{transform:translateY(-3px) scale(.5)}
.rs-rc-ws{stroke:var(--rs-ripple);stroke-width:1.6}
.rs-rc-tr{stroke:var(--rs-bark);stroke-width:1.6}
.rs-rc-bk{stroke:var(--rs-crack);stroke-width:1.5;stroke-dasharray:8 9 4 11}
[data-variant=color] .rs-rc-wa{fill:var(--rs-water)}
[data-variant=color] .rs-rc-tr{fill:var(--rs-bark)}
.rs-rc-b-feel .rs-rc-down,.rs-rc-b-descend .rs-rc-sit{display:none}
.rs-rc-t{transform:rotate(-19deg);animation:rs-rc-sway calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3s / var(--rs-speed))}
.rs-rc-arm{transform:rotate(8deg);transform-origin:33px 50px}
.rs-rc-bo{transform-origin:44px 76px}
.rs-rc-h{transform-origin:0px 14px}
.rs-rc-e2{transform-origin:-15px -10px}
.rs-rc-b-feel .rs-rc-arm{animation:rs-rc-rub calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-feel .rs-rc-gr{animation:rs-rc-grip calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-feel .rs-rc-ro,.rs-rc-b-feel .rs-rc-ro .rs-rc-gr{animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-rc-b-feel .rs-rc-sh{animation:rs-rc-roll calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-feel .rs-rc-bo{animation:rs-rc-give calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-h{animation:rs-rc-tilt calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-feel .rs-rc-rp{animation:rs-rc-ring calc(2s / var(--rs-speed)) linear infinite}
.rs-rc-b-feel .rs-rc-r2{animation-delay:calc(-1s / var(--rs-speed))}
.rs-rc-ey{animation:rs-rc-look calc(4s / var(--rs-speed)) linear infinite}
.rs-rc-li{animation:rs-rc-lid calc(4s / var(--rs-speed)) linear infinite}
.rs-rc-e2{animation:rs-rc-ear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-bd{transform-origin:50px 48px}
.rs-rc-hu{transform-origin:50px 62px}
.rs-rc-m{transform-origin:30px 54px}
.rs-rc-b-descend .rs-rc-bd{animation:rs-rc-rock calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-descend .rs-rc-bk{animation:rs-rc-pass calc(4s / var(--rs-speed)) linear infinite}
.rs-rc-b-descend .rs-rc-hu{animation:rs-rc-hunch calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-rc-b-descend .rs-rc-m{animation:rs-rc-step calc(2s / var(--rs-speed)) linear infinite}
.rs-rc-b-descend .rs-rc-fo{animation:rs-rc-fore calc(2s / var(--rs-speed)) linear infinite}
.rs-rc-b-descend .rs-rc-hi{animation:rs-rc-hind calc(2s / var(--rs-speed)) linear infinite}
.rs-rc-b-descend .rs-rc-s2 .rs-rc-m{animation-delay:calc(-1s / var(--rs-speed))}
.rs-rc-b-descend .rs-rc-s3 .rs-rc-m{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-rc-b-descend .rs-rc-s4 .rs-rc-m{animation-delay:calc(-1.5s / var(--rs-speed))}
@keyframes rs-rc-rub{0%,20%,40%,60%,100%{transform:translateY(-4.4px) rotate(7deg)}10%,30%,50%{transform:translateY(2.4px) rotate(1deg)}70%{transform:translateY(.4px) rotate(16deg)}78%{transform:translateY(-2.6px) rotate(21deg)}86%{transform:translateY(.4px) rotate(14deg)}}
@keyframes rs-rc-grip{0%,54%,94%,100%{transform:scale(.82,.94)}68%,84%{transform:none}76%{transform:scale(.92,.97)}}
@keyframes rs-rc-roll{0%,20%,40%,60%,100%{transform:translate(-4px,-4px) rotate(-14deg)}10%,30%,50%{transform:translate(0,-3px) rotate(14deg)}72%,90%{transform:none}}
@keyframes rs-rc-give{0%,20%,40%,60%,100%{transform:rotate(-1.2deg)}10%,30%,50%,78%{transform:rotate(1.2deg)}}
@keyframes rs-rc-tilt{0%,100%{transform:rotate(-4deg)}50%,60%{transform:translateY(-1px) rotate(4deg)}}
@keyframes rs-rc-look{0%,42%,100%{transform:translate(-.7px,0);opacity:1}42.1%{transform:translate(.7px,0);opacity:0}46.9%{opacity:0}47%{opacity:1}92%{transform:translate(.7px,0)}}
@keyframes rs-rc-lid{0%,42%,47%,100%{opacity:0}42.1%,46.9%{opacity:1}}
@keyframes rs-rc-ear{0%,66%,78%,100%{transform:none}69%,75%{transform:rotate(-12deg)}72%{transform:rotate(3deg)}}
@keyframes rs-rc-ring{0%{transform:translate(-3px,-5px) scale(.24);opacity:0}15%,75%{opacity:1}100%{transform:none;opacity:0}}
@keyframes rs-rc-sway{0%,100%{transform:rotate(-21deg)}50%{transform:rotate(-17deg)}}
@keyframes rs-rc-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:32}}
@keyframes rs-rc-step{0%,100%{transform:translateY(3px)}75%{transform:translateY(-3px);animation-timing-function:ease-in}87.5%{transform:translate(1.2px,0) scale(.95);animation-timing-function:ease-out}}
@keyframes rs-rc-fore{0%,100%{transform:scaleY(1.11)}75%{transform:scaleY(.89);animation-timing-function:ease-in-out}}
@keyframes rs-rc-hind{0%,100%{transform:scaleY(.89)}75%{transform:scaleY(1.11);animation-timing-function:ease-in-out}}
@keyframes rs-rc-hunch{0%,100%{transform:none}50%{transform:scaleY(.94)}}
@keyframes rs-rc-rock{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
`;

const EAR = (
  <g transform="rotate(-24 -15.4 -16.4)">
    <ellipse className="rs-rc-f rs-rc-sk" cx="-15.4" cy="-16.4" rx="7.4" ry="8.6" />
    <ellipse className="rs-rc-pa" cx="-15.2" cy="-16" rx="6" ry="7.2" />
    <ellipse className="rs-rc-er" cx="-15" cy="-14.6" rx="3.8" ry="5.2" />
  </g>
);

const HEAD = (
  <>
    {EAR}
    <g transform="scale(-1 1)">
      <g className="rs-rc-e2">{EAR}</g>
    </g>
    <path
      className="rs-rc-f rs-rc-sk"
      d="M0 -18.4C9 -18.4 16 -15 19 -9C20.6 -5.6 22 -2 25.4 3L22.4 4.4L24.4 9L20.4 9.4L20.8 13.4C15 14.4 10 18.4 0 18.4C-10 18.4 -15 14.4 -20.8 13.4L-20.4 9.4L-24.4 9L-22.4 4.4L-25.4 3C-22 -2 -20.6 -5.6 -19 -9C-16 -15 -9 -18.4 0 -18.4Z"
    />
    <path
      className="rs-rc-pa"
      d="M0 -6C2 -13 8 -14.8 13 -12.4C18.6 -9.6 21 -3 23 3.4C20.6 10.4 13 11.6 10 13.6C6.6 17.8 -6.6 17.8 -10 13.6C-13 11.6 -20.6 10.4 -23 3.4C-21 -3 -18.6 -9.6 -13 -12.4C-8 -14.8 -2 -13 0 -6Z"
    />
    <path
      className="rs-rc-mk"
      d="M-1.7 -17L0 -18.4L1.7 -17L1.9 -4C5 -7.4 10 -7.6 13.4 -5C16.8 -2.4 18.6 1.6 19.6 5.4C15.4 8.8 8.4 8.6 4.6 5L2.4 5H-2.4L-4.6 5C-8.4 8.6 -15.4 8.8 -19.6 5.4C-18.6 1.6 -16.8 -2.4 -13.4 -5C-10 -7.6 -5 -7.4 -1.9 -4Z"
    />
    <path
      className="rs-rc-pa"
      d="M-2 1C-6.4 3.4 -10 7 -9.4 11C-8.6 15.4 -4 16.8 0 16.8C4 16.8 8.6 15.4 9.4 11C10 7 6.4 3.4 2 1L1.4 5H-1.4Z"
    />
    <g className="rs-rc-ey">
      <circle className="rs-rc-ir" cx="-9" cy="0" r="3.2" />
      <circle className="rs-rc-ir" cx="9" cy="0" r="3.2" />
      <circle className="rs-rc-pu" cx="-9" cy="0" r="2.6" />
      <circle className="rs-rc-pu" cx="9" cy="0" r="2.6" />
      <circle className="rs-rc-pa" cx="-8.2" cy="-1.5" r="1.1" />
      <circle className="rs-rc-pa" cx="9.8" cy="-1.5" r="1.1" />
    </g>
    <path className="rs-rc-ln rs-rc-li" d="M-12.4 0Q-9 3 -5.6 0M5.6 0Q9 3 12.4 0" />
    <path
      className="rs-rc-no"
      d="M-3.8 6.6C-3.8 4.4 3.8 4.4 3.8 6.6C3.8 8.8 1.4 10.4 0 10.4C-1.4 10.4 -3.8 8.8 -3.8 6.6Z"
    />
    <path
      className="rs-rc-ln rs-rc-mo"
      d="M0 10V12.4M-3.6 12.6Q-1.6 14.4 0 12.4Q1.6 14.4 3.6 12.6"
    />
  </>
);

const FINGERS = "M-2 2L-6.2 6M-1.5 4L-3.7 11M0 5V12.4M1.5 4L3.7 11.4M2 2L6.2 7.4";
const HAND = (
  <>
    <g className="rs-rc-gr">
      <path className="rs-rc-ln rs-rc-ri" d={FINGERS} />
      <path className="rs-rc-pw rs-rc-fi" d={FINGERS} />
    </g>
    <path className="rs-rc-pw" d="M-2.4 -2.4Q0 -4.4 2.4 -2.4L2.8 3C2.8 5.6 -2.8 5.6 -2.8 3Z" />
  </>
);

const LINK = "M0 -6.4A6.4 6.4 0 0 0 0 6.4H8A6.4 6.4 0 0 0 8 -6.4Z";
const BAND = "M1 -6.6Q2.4 0 1 6.6H5Q6.4 0 5 -6.6Z";
/** The tail from one ring to the tip. It bends to one side only: `descend` mirrors it. */
function Tail({ rings }: { rings: number }) {
  if (!rings)
    return (
      <path
        className="rs-rc-tl"
        d="M0 -6.4A6.4 6.4 0 0 0 0 6.4C5 6.4 9 3 9 0C9 -3 5 -6.4 0 -6.4Z"
      />
    );
  return (
    <>
      <path className="rs-rc-tl" d={LINK} />
      <g transform="translate(7.6) scale(.985)">
        <g className="rs-rc-t">
          <Tail rings={rings - 1} />
        </g>
      </g>
      <path className="rs-rc-bn" d={BAND} />
    </>
  );
}

const ARM = (
  <>
    <g className="rs-rc-wt" transform="translate(41 78.6) rotate(-10) scale(1.36)">
      {HAND}
    </g>
    <path
      className="rs-rc-f rs-rc-hem"
      d="M27 50C27 40 39 40 39.4 50C40 60 43 69 44.4 80Q41 83.4 37.4 81C35.6 70 28 61 27 50Z"
    />
    <path className="rs-rc-ln rs-rc-ws" d="M35.6 81Q41 85.6 46.4 80" />
  </>
);

const FOOT = (
  <>
    <path
      className="rs-rc-pw rs-rc-hem"
      d="M34 71C34 67 26 67 20 71C15 74 15 79 20 79C27 79.6 34 78 34 71Z"
    />
    <path
      className="rs-rc-ln rs-rc-hem"
      d="M18.6 78.4L20 75.4M21.6 78.9L22.6 76M24.6 79L25.4 76.2M27.6 79L28 76.4"
    />
  </>
);

// A leg on the tree goes half the way of its paw, in the outer group, and makes up for the rest by stretching and bending;
// the paw goes the same half once more in a group of its own.
const FORE = (
  <g className="rs-rc-m">
    <g className="rs-rc-m">
      <g transform="translate(30.7 79.2)">{HAND}</g>
    </g>
    <path
      className="rs-rc-f rs-rc-hem rs-rc-m rs-rc-fo"
      d="M38 45C26 44 18 52 19.6 61C20.6 69 25 73 26.8 82Q30.8 78 34.6 82C34.8 74 34 70 36 66Z"
    />
  </g>
);

const HIND = (
  <g className="rs-rc-m">
    <g className="rs-rc-m">
      <g transform="translate(28.6 28) rotate(180) scale(.95 1.1)">
        {HAND}
        <ellipse className="rs-rc-pw" cy="2.4" rx="3.4" ry="6" />
      </g>
    </g>
    <path
      className="rs-rc-f rs-rc-hem rs-rc-m rs-rc-hi"
      d="M44 46C40 40 35 40 31.6 42L33 26Q29 30 25 26C22 34 18 40 19 46C20 53 34 55 42 50Z"
    />
  </g>
);

const ART = (
  <>
    <g className="rs-rc-sit">
      <ellipse className="rs-rc-wa" cx="47" cy="87" rx="44" ry="12.4" />
      <ellipse className="rs-rc-ln rs-rc-rp" cx="42" cy="87.4" rx="38" ry="10.6" />
      <g transform="matrix(-1 0 0 1 90 0)">
        <ellipse className="rs-rc-ln rs-rc-rp rs-rc-r2" cx="42" cy="87.4" rx="38" ry="10.6" />
      </g>
      <g transform="translate(60.4 68)">
        <Tail rings={6} />
      </g>
      <g className="rs-rc-bo">
        <path
          className="rs-rc-f"
          d="M30 42C20 50 14 60 16 69C18 77 30 77 44 77C58 77 70 77 72 69C74 60 68 50 58 42Z"
        />
        <path className="rs-rc-be" d="M44 48C54 50 60 60 58 75H30C28 60 34 50 44 48Z" />
        <path
          className="rs-rc-ln rs-rc-hem"
          d="M23.6 56L22 59.4M20.8 62L20 65.6M26 62L24.8 65.4M64.4 56L66 59.4M67.2 62L68 65.6M62 62L63.2 65.4"
        />
      </g>
      {FOOT}
      <g transform="matrix(-1 0 0 1 88 0)">{FOOT}</g>
      <g className="rs-rc-bo">
        <g className="rs-rc-arm">{ARM}</g>
        <path
          className="rs-rc-sh"
          d="M37.4 92.4C39 87.6 46 86.8 50.8 91.6C48 96 40 96 37.4 92.4ZM40 91.6Q44 88.6 48 92.6M41.6 93Q44 91.4 46 93.6"
        />
        <g transform="matrix(-1 0 0 1 88 0)">
          <g className="rs-rc-arm rs-rc-ro">{ARM}</g>
        </g>
        <g transform="translate(44 32.6) scale(1.06)">
          <g className="rs-rc-h">{HEAD}</g>
        </g>
      </g>
    </g>
    <g className="rs-rc-down">
      <path className="rs-rc-tr" d="M27 -4H73V104H27Z" />
      <path className="rs-rc-ln rs-rc-bk" d="M41 -4V104M59 -16V104" />
      <g className="rs-rc-hu">
        <g transform="translate(48 37) rotate(-123) scale(.76 -.76)">
          <Tail rings={6} />
        </g>
      </g>
      <g className="rs-rc-s3">{HIND}</g>
      <g className="rs-rc-s4" transform="matrix(-1 0 0 1 100 0)">
        {HIND}
      </g>
      {FORE}
      <g className="rs-rc-s2" transform="matrix(-1 0 0 1 100 0)">
        {FORE}
      </g>
      <g className="rs-rc-bd">
        <path
          className="rs-rc-f rs-rc-hem rs-rc-hu"
          d="M50 28C62 28 70 34 70 45C70 55 66 62 62 66H38C34 62 30 55 30 45C30 34 38 28 50 28Z"
        />
        <path className="rs-rc-ln rs-rc-hem rs-rc-ti" d="M44 33V36.6M50 32V35.6M56 33V36.6" />
        <g transform="translate(50 60.4) scale(1.02)">
          <g className="rs-rc-h">{HEAD}</g>
        </g>
      </g>
    </g>
  </>
);

/** Raccoon spinner. */
export function RaccoonSpinner(props: AnimalSpinnerProps<RaccoonMorph, RaccoonBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="raccoon"
      prefix="rc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
