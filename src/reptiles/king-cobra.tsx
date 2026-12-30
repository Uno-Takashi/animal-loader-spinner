import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// King cobra (Ophiophagus hannah: the northern king cobra since the genus was split in four in 2024).
// Spec: specs/128-king-cobra/spec.md
//
// Seen from behind its side: the hood shows its back with the chevrons, the head its profile. The rest of the
// body lies in an open loop on the ground, or in turns side by side on the nest. The raised part is a chain of
// joints, each in the one before it.
// Behaviors: hood (raised, the narrow hood spread; it sways and keeps the head level) / build-nest (the female on
// her mound of leaves; she lays a loop of the body round a pile and draws it in, the hood folded).
// It has no eyelids, so it does not blink. No spectacle mark: that is on the hood of other cobras.
// Morphs: palette overrides only.

/** Species metadata. */
export const KING_COBRA_INFO = {
  id: "king-cobra",
  group: "reptiles",
  nameJa: "キングコブラ",
  nameEn: "King cobra",
  scientificName: "Ophiophagus hannah",
  behaviors: [
    {
      id: "hood",
      nameJa: "フードを広げて立つ",
      nameEn: "Spread the hood",
      descriptionJa:
        "体の前の部分を、最大で全長の3分の1ほどまで持ち上げ、細長いフードを広げる。刺激されたときの威嚇の姿勢で、頭を水平に保ったまま相手の動きを追う。",
      descriptionEn:
        "Raises up to a third of its body and spreads its long, narrow hood. It does this as a warning when it is disturbed, and follows what it is watching with its head held level.",
      cycleSeconds: 5,
    },
    {
      id: "build-nest",
      nameJa: "落ち葉で巣を作る",
      nameEn: "Build a nest",
      descriptionJa:
        "地上に巣を作ることが知られている唯一のヘビ。成体のメスが体の前の部分をかぎ状に曲げて落ち葉をかき寄せ、積み上げた山の上でとぐろを巻く。",
      descriptionEn:
        "The only snake known to build a nest on the surface of the ground. The adult female draws dead leaves in with a loop of the front of her body, and lies coiled on top of the pile.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（成蛇）", nameEn: "Normal (adult)" },
    { id: "black", nameJa: "黒（成蛇）", nameEn: "Black (adult)" },
    { id: "juvenile", nameJa: "幼蛇", nameEn: "Juvenile" },
  ],
  spec: "128-king-cobra",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type KingCobraMorph = (typeof KING_COBRA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type KingCobraBehavior = (typeof KING_COBRA_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "black", "juvenile"] as const;
const BEHAVIORS = ["hood", "build-nest"] as const;

// edge = the dark borders of the bands and the tail, seam = the line between two turns of the body and the mouth
// (paper in mono), plate = the lines between the large scales of the head, bar = the juvenile's marks on the head
// (the color of the head in adults), dry = the paler leaves, vein = the outline of the leaves
const PALETTE: Palette<
  | "body"
  | "band"
  | "edge"
  | "seam"
  | "head"
  | "plate"
  | "chin"
  | "bar"
  | "tongue"
  | "throat"
  | "eye"
  | "pupil"
  | "leaf"
  | "dry"
  | "vein",
  KingCobraMorph
> = {
  color: {
    body: "#80613a",
    band: "#f3d694",
    edge: "#4a3522",
    seam: "#4a3522",
    head: "#a07c4b",
    plate: "#4a3522",
    chin: "var(--rs-band)",
    bar: "var(--rs-head)",
    tongue: "#7f6a64",
    throat: "#f2bd4a",
    eye: "#b5602f",
    pupil: "#1f1710",
    leaf: "#d99a4e",
    dry: "#ecc27e",
    vein: "#9a6433",
  },
  mono: {
    body: "ink",
    band: "paper",
    edge: "ink",
    seam: "paper",
    head: "ink",
    plate: "ink",
    chin: "ink",
    bar: "ink",
    tongue: "ink",
    throat: "ink",
    eye: "paper",
    pupil: "ink",
    leaf: "paper",
    dry: "paper",
    vein: "ink",
  },
  primary: "body",
  secondary: "band",
  morphs: {
    black: {
      color: {
        body: "#4a484d",
        band: "#a89c86",
        edge: "#333136",
        seam: "#333136",
        head: "#66625f",
        plate: "#29272b",
        throat: "#ee9a3c",
      },
    },
    juvenile: {
      color: {
        body: "#403e47",
        band: "#f4ecc4",
        edge: "#2d2b32",
        seam: "#2d2b32",
        head: "var(--rs-body)",
        plate: "#2d2b32",
        bar: "var(--rs-band)",
        throat: "#f2cf6e",
        eye: "#8a5a30",
      },
    },
  },
};

const CSS = `
.rs-kc-l{fill:none;stroke:var(--rs-body);stroke-width:12;stroke-linecap:round;stroke-linejoin:round}
.rs-kc-j1 .rs-kc-l{stroke-linecap:butt}
.rs-kc-j2 .rs-kc-l{stroke-linecap:round}
.rs-kc-k{fill:none;stroke:var(--rs-edge);stroke-width:4.4}
.rs-kc-a{fill:none;stroke:var(--rs-band);stroke-width:2.6}
.rs-kc-ck{fill:none;stroke:var(--rs-edge);stroke-width:12;stroke-dasharray:4.8 7.2}
.rs-kc-ca{fill:none;stroke:var(--rs-band);stroke-width:12;stroke-dasharray:0 1.1 2.6 8.3}
.rs-kc-lo{stroke-dashoffset:-7px}
.rs-kc-he{fill:none;stroke:var(--rs-seam);stroke-width:15}
.rs-kc-se{fill:none;stroke:var(--rs-seam);stroke-width:1.5;stroke-linecap:round}
.rs-kc-f{fill:var(--rs-body)}
.rs-kc-e{fill:var(--rs-edge)}
.rs-kc-p{fill:var(--rs-band)}
.rs-kc-y{fill:var(--rs-throat)}
.rs-kc-yl{fill:none;stroke:var(--rs-throat);stroke-width:3.4;stroke-linecap:round}
.rs-kc-q{fill:var(--rs-chin)}
.rs-kc-ba{fill:var(--rs-bar)}
.rs-kc-h{fill:var(--rs-head)}
.rs-kc-pl{fill:none;stroke:var(--rs-plate);stroke-width:.9;stroke-linecap:round;stroke-linejoin:round}
.rs-kc-mt{stroke:var(--rs-seam)}
.rs-kc-i{fill:var(--rs-eye)}
.rs-kc-u{fill:var(--rs-pupil)}
.rs-kc-t{fill:none;stroke:var(--rs-tongue);stroke-width:1.2;stroke-linecap:round;transform-origin:17px .4px;transform:scaleX(0)}
.rs-kc-v{fill:var(--rs-leaf);stroke:var(--rs-vein);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.rs-kc-d{fill:var(--rs-dry)}
.rs-kc-b-hood .rs-kc-n,.rs-kc-b-hood .rs-kc-he,.rs-kc-b-hood .rs-kc-x,.rs-kc-b-hood .rs-kc-a,.rs-kc-b-hood .rs-kc-k,.rs-kc-b-build-nest .rs-kc-w{display:none}
.rs-kc-b-build-nest .rs-kc-s{transform:translate(-4.7px,10.2px) scale(.72)}
.rs-kc-j0{transform:translate(53.6px,105.7px) scale(.95)}
.rs-kc-j4{transform:rotate(15deg)}
.rs-kc-j5{transform:rotate(-29deg)}
.rs-kc-j6{transform:rotate(-6deg)}
.rs-kc-j7{transform:rotate(5deg)}
.rs-kc-j8,.rs-kc-j9{transform:rotate(7deg)}
.rs-kc-j10{transform:rotate(6deg)}
.rs-kc-j11{transform:rotate(3deg)}
.rs-kc-j12{transform:rotate(2deg)}
.rs-kc-hd{transform:rotate(-10deg)}
.rs-kc-b-build-nest .rs-kc-j0{transform:translate(44px,80px);animation:rs-kc-n-j0 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j1{transform:rotate(90deg);animation:rs-kc-n-j1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j2{transform:rotate(-4deg);animation:rs-kc-n-j2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j3{transform:rotate(25deg);animation:rs-kc-n-j3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j4{transform:rotate(23deg);animation:rs-kc-n-j4 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j5{transform:rotate(7deg);animation:rs-kc-n-j5 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j6{transform:rotate(0deg);animation:rs-kc-n-j6 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j7{transform:rotate(-2deg);animation:rs-kc-n-j7 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j8{transform:rotate(-19deg);animation:rs-kc-n-j8 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j9{transform:rotate(-19deg);animation:rs-kc-n-j9 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j10{transform:rotate(-30deg);animation:rs-kc-n-j10 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j11{transform:rotate(-30deg);animation:rs-kc-n-j11 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-j12{transform:rotate(-23deg);animation:rs-kc-n-j12 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-hd{transform:rotate(-17deg);animation:rs-kc-n-hd calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-kc-n-j0{0%,86%,100%{transform:translate(49px,80px)}18%,32%{transform:translate(29px,77px)}43%{transform:translate(44px,80px)}61%{transform:translate(25px,74px)}}
@keyframes rs-kc-n-j1{0%,86%,100%{transform:rotate(87deg)}18%{transform:rotate(106deg)}32%{transform:rotate(107deg)}43%{transform:rotate(90deg)}61%{transform:rotate(118deg)}}
@keyframes rs-kc-n-j2{0%,86%,100%{transform:rotate(-14deg)}18%,32%{transform:rotate(-12deg)}43%{transform:rotate(-4deg)}61%{transform:rotate(-18deg)}}
@keyframes rs-kc-n-j3{0%,86%,100%{transform:rotate(-33deg)}18%{transform:rotate(-8deg)}32%,61%{transform:rotate(-7deg)}43%{transform:rotate(25deg)}}
@keyframes rs-kc-n-j4{0%,86%,100%{transform:rotate(-28deg)}18%{transform:rotate(-9deg)}32%{transform:rotate(1deg)}43%{transform:rotate(23deg)}61%{transform:rotate(20deg)}}
@keyframes rs-kc-n-j5{0%,86%,100%{transform:rotate(-21deg)}18%{transform:rotate(-32deg)}32%{transform:rotate(29deg)}43%{transform:rotate(7deg)}61%{transform:rotate(23deg)}}
@keyframes rs-kc-n-j6{0%,86%,100%{transform:rotate(-11deg)}18%{transform:rotate(-7deg)}32%{transform:rotate(15deg)}43%{transform:rotate(0deg)}61%{transform:rotate(23deg)}}
@keyframes rs-kc-n-j7{0%,86%,100%{transform:rotate(3deg)}18%{transform:rotate(10deg)}32%{transform:rotate(6deg)}43%{transform:rotate(-2deg)}61%{transform:rotate(-3deg)}}
@keyframes rs-kc-n-j8{0%,86%,100%{transform:rotate(3deg)}18%{transform:rotate(12deg)}32%{transform:rotate(-2deg)}43%{transform:rotate(-19deg)}61%{transform:rotate(-15deg)}}
@keyframes rs-kc-n-j9{0%,86%,100%{transform:rotate(13deg)}18%{transform:rotate(26deg)}32%{transform:rotate(-3deg)}43%{transform:rotate(-19deg)}61%{transform:rotate(-32deg)}}
@keyframes rs-kc-n-j10{0%,86%,100%{transform:rotate(13deg)}18%{transform:rotate(35deg)}32%{transform:rotate(-12deg)}43%{transform:rotate(-30deg)}61%{transform:rotate(-36deg)}}
@keyframes rs-kc-n-j11{0%,86%,100%{transform:rotate(8deg)}18%{transform:rotate(33deg)}32%{transform:rotate(-18deg)}43%{transform:rotate(-30deg)}61%{transform:rotate(-32deg)}}
@keyframes rs-kc-n-j12{0%,86%,100%{transform:rotate(6deg)}18%{transform:rotate(9deg)}32%{transform:rotate(-18deg)}43%{transform:rotate(-23deg)}61%{transform:rotate(-29deg)}}
@keyframes rs-kc-n-hd{0%,86%,100%{transform:rotate(-25deg)}18%{transform:rotate(-123deg)}32%{transform:rotate(-82deg)}43%{transform:rotate(-17deg)}61%{transform:rotate(-12deg)}}
.rs-kc-b-hood .rs-kc-j5{animation:rs-kc-h-a calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-hood .rs-kc-j6{animation:rs-kc-h-b calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-hood .rs-kc-j7{animation:rs-kc-h-c calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-hood .rs-kc-hd{animation:rs-kc-h-d calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-hood .rs-kc-z{animation:rs-kc-h-w calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-hood .rs-kc-t{animation:rs-kc-h-t calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-kc-h-a{0%,100%{transform:rotate(-29deg)}22%{transform:rotate(-33deg)}66%{transform:rotate(-24deg)}}
@keyframes rs-kc-h-b{0%,100%{transform:rotate(-5deg)}26%{transform:rotate(-8deg)}70%{transform:rotate(-1deg)}}
@keyframes rs-kc-h-c{0%,100%{transform:rotate(6deg)}30%{transform:rotate(3deg)}74%{transform:rotate(8deg)}}
@keyframes rs-kc-h-d{0%,100%{transform:rotate(-12deg)}28%{transform:rotate(-2deg)}72%{transform:rotate(-23deg)}}
@keyframes rs-kc-h-w{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}
@keyframes rs-kc-h-t{0%,8%,18%,58%,68%,100%{transform:scaleX(0)}11%,61%{transform:rotate(-6deg) scaleX(1)}15%,65%{transform:rotate(8deg) scaleX(1)}}
.rs-kc-b-build-nest .rs-kc-c{animation:rs-kc-n-c calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kc-b-build-nest .rs-kc-g .rs-kc-v{animation:rs-kc-n-g calc(6s / var(--rs-speed)) linear infinite;animation-delay:calc(-1.7s / var(--rs-speed))}
.rs-kc-b-build-nest .rs-kc-g .rs-kc-v2{animation-delay:calc(-1.45s / var(--rs-speed))}
.rs-kc-b-build-nest .rs-kc-g .rs-kc-v3{animation-delay:calc(-1.2s / var(--rs-speed))}
@keyframes rs-kc-n-c{0%,43%,99.01%,100%{transform:translate(0,0)}61%,99%{transform:translate(-24px,0)}}
@keyframes rs-kc-n-g{0%,60.01%,100%{transform:translate(-9px,-136px) rotate(-170deg)}10%{transform:translate(8px,-58px) rotate(-40deg)}18%,60%{transform:translate(0,0) rotate(0)}}
`;

// The body on the ground, from the front round the right side to the tail and from the neck round the left side to
// the front. The coil on the nest is one line: from the front, where the raised part lies on it, round the left side
// and the back into the inner turn
const BACK = "M50 91C78 91 90 88 90 79C90 71 74 66 54 64";
const LOOP = "M55.8 70.8C53 77 44 73 30 73C16 73 10 76 10 82C10 89 24 91 51 91";
const COIL = "M50 80.4C32 81 22 76 22 66C22 48 74 47 74 59C74 66 62 66 35 66";

/** A dead leaf. */
function Leaf({ at, as = "rs-kc-v" }: { at: string; as?: string }) {
  return (
    <g transform={at}>
      <path
        className={as}
        d="M-14.8 4.2L-11.2 2C-9.2 -6.2 2 -9 12.6 -2C5.6 7.6 -5.6 8.7 -11.2 2Q-1.4 -1.7 6.4 -1.1"
      />
    </g>
  );
}

/**
 * The leaves she draws in. They are there three times: at rest on the mound, where the drawn ones come to lie, so
 * that these can go back unseen; as the drawn ones; and as the new ones, which fall onto the place of the old.
 */
const PILE = (
  <>
    <Leaf at="translate(104 94) rotate(19)" />
    <Leaf at="translate(114 101) rotate(4) scale(-1 1)" as="rs-kc-v rs-kc-d rs-kc-v2" />
    <Leaf at="translate(95 103) rotate(12)" as="rs-kc-v rs-kc-v3" />
  </>
);

const TAIL = (
  <>
    <path className="rs-kc-e" d="M54 58C28 55.6 14 59 4 66C14 66 22 69 54 70Z" />
    <path className="rs-kc-p" d="M41 57.3H42.6V69H41ZM32 57.5H33.4V69H32ZM22 58.8H23.2V67.8H22Z" />
  </>
);

const SEGMENT = (
  <>
    <path className="rs-kc-he" d="M0 2V-11.5" />
    <path className="rs-kc-l" d="M0 0V-9.6" />
    <path className="rs-kc-k" d="M-6 -1.4H6" />
    <path className="rs-kc-a" d="M-6 -1.4H6" />
  </>
);

const HEAD = (
  <g className="rs-kc-hd">
    <g transform="scale(1.21)">
      <path className="rs-kc-t" d="M17 .4H24L26.6 -1.6M24 .4L26.6 2.4" />
      <path
        className="rs-kc-h"
        d="M-6.6 4C-8 -2 -5 -7.6 1 -8.6C7 -9.6 13 -8.8 17 -5.8C19.6 -3.8 20.2 -1 18.6 1C12 3 6 4.6 2 7Z"
      />
      <path
        className="rs-kc-q"
        d="M18.6 1C19 2.4 17.6 3.6 15 4.2C9 5.2 5 6.6 1.2 7.8C4.4 4.2 11 2 18.6 1Z"
      />
      <path
        className="rs-kc-ba"
        d="M14.6 -7.4L17 -5.8C19.6 -3.8 20.2 -1 18.6 1L14.6 2.2ZM6.4 -8.8H8.6L7.4 3.4L4.6 4.2ZM-1.6 -7.6L.6 -8.4L-1.4 5.4H-4Z"
      />
      <path className="rs-kc-pl" d="M-4 -5.4L-.6 -1.6L4.6 -3.4L5 -8.4M-.6 -1.6L-2.4 2.4" />
      <path className="rs-kc-pl rs-kc-mt" d="M17.8 1.1C13 1.6 8 3.2 4.6 3.7Q2.4 4 1.4 2.4" />
      <circle className="rs-kc-i" cx="11.4" cy="-3" r="2.3" />
      <circle className="rs-kc-u" cx="11.7" cy="-3" r="1.6" />
      <circle className="rs-kc-p" cx="12.3" cy="-3.6" r=".5" />
    </g>
  </g>
);

const HOOD = (
  <g className="rs-kc-w rs-kc-z">
    <path className="rs-kc-se" d="M14.3 16.5L13.6 30M-4 14.5L-1.4 28" />
    <path
      className="rs-kc-f"
      d="M1.7 -45C-8.2 -41.3 -14.5 -32.1 -15.6 -20.8C-17 -5.8 -3.4 6.2 -1.5 26.8L13 28.8C12.4 15 12.4 3.6 14.9 -8.7C17 -17.2 18 -27.2 14 -34.2L13.6 -43Z"
    />
    <path
      className="rs-kc-e"
      d="M-14.5 -27L-0.5 -35.5L13 -25L13 -17.5L-1.5 -27L-15.7 -19.6ZM-14.8 -11.8L-0.5 -19.5L13 -9L13 -1.5L-1.5 -11L-11.9 -3.8ZM-8.2 4.3L3.5 -1.5L13 7.5L13 14.5L2.5 6.5L-4.8 12.4Z"
    />
    <path
      className="rs-kc-p"
      d="M-14.8 -25.7L-0.5 -34L13 -23.5L13 -19L-1.5 -28.5L-15.6 -21ZM-14.4 -10.4L-0.5 -18L13 -7.5L13 -3L-1.5 -12.5L-12.6 -5.3ZM-7.6 5.8L3.5 0L13 8.5L13 13L2.5 5L-5.4 10.9Z"
    />
    <path
      className="rs-kc-y"
      d="M15.7 -34.2C20.3 -27.2 19.4 -17.2 16.9 -8.7C13.9 3.6 13.9 15 13 26.3L12 13.5L11.4 -4L12 -20.8L11.5 -28.4L6.6 -38L9.8 -42.6L14.8 -42Z"
    />
    <path className="rs-kc-e" d="M11.4 -11L18 -13.5L16.4 -6L11.2 -5Z" />
  </g>
);

const JOINTS = [
  "rs-kc-j1",
  "rs-kc-j2",
  "rs-kc-j3",
  "rs-kc-j4",
  "rs-kc-j5",
  "rs-kc-j6",
  "rs-kc-j7",
  "rs-kc-j8",
  "rs-kc-j9",
  "rs-kc-j10",
  "rs-kc-j11",
  "rs-kc-j12",
];

/**
 * The raised part from the first of these joints on. In `hood` it rises from the fifth joint, and from the eighth
 * on the hood takes the place of the body. Near the head the yellow of the throat shows at the front edge.
 */
function Chain({ joints: [joint, ...rest] }: { joints: string[] }) {
  const left = rest.length;
  return (
    <g className={joint}>
      <g className={left > 7 || left < 5 ? "rs-kc-x" : undefined}>
        {SEGMENT}
        {left < 4 && <path className="rs-kc-yl" d="M4.3 4V-9.6" />}
      </g>
      {left === 4 && HOOD}
      <g transform="translate(0 -9.6) scale(.975)">{left ? <Chain joints={rest} /> : HEAD}</g>
    </g>
  );
}

const ART = (
  <g className="rs-kc-s">
    <g className="rs-kc-w rs-kc-lo">
      <path className="rs-kc-l" d={BACK} />
      <path className="rs-kc-ck" d={BACK} />
      <path className="rs-kc-ca" d={BACK} />
      {TAIL}
      <path className="rs-kc-l" d={LOOP} />
      <path className="rs-kc-ck" d={LOOP} />
      <path className="rs-kc-ca" d={LOOP} />
      <path className="rs-kc-se" d="M52 68.8C47 67.4 40 67 30 67C21 67 15 68 11 70" />
    </g>
    <g className="rs-kc-n">
      <g className="rs-kc-m">
        <path className="rs-kc-v" d="M20 114L18 88L32 74H54L66 92L88 114Z" />
        <Leaf at="translate(23 93) rotate(-58)" />
        <Leaf at="translate(38 91) rotate(-150)" />
        <Leaf at="translate(57 93) rotate(-14)" />
        <Leaf at="translate(22 106) rotate(-24)" />
        <Leaf at="translate(50 103) rotate(172)" as="rs-kc-v rs-kc-d" />
        <Leaf at="translate(66 105) rotate(-28)" as="rs-kc-v rs-kc-d" />
        <Leaf at="translate(27 116) rotate(10)" />
        <Leaf at="translate(61 115) rotate(164)" as="rs-kc-v rs-kc-d" />
        <Leaf at="translate(41 114) rotate(-12)" />
        <Leaf at="translate(80 115) rotate(6)" />
        <g transform="translate(-24 0)">{PILE}</g>
      </g>
      <g className="rs-kc-c">{PILE}</g>
      <g className="rs-kc-g">{PILE}</g>
      <g transform="translate(-35 76) rotate(-50) scale(.85)">{TAIL}</g>
      <path className="rs-kc-he" d={COIL} />
      <path className="rs-kc-l" d={COIL} />
      <path className="rs-kc-ck" d={COIL} />
      <path className="rs-kc-ca" d={COIL} />
    </g>
    <g className="rs-kc-j0">
      <Chain joints={JOINTS} />
    </g>
  </g>
);

/**
 * King cobra spinner. You can pick a behavior (hood / build-nest) and a morph (normal / black / juvenile).
 */
export function KingCobraSpinner(props: AnimalSpinnerProps<KingCobraMorph, KingCobraBehavior>) {
  // Only adults nest. Without the juvenile's colors the palette is the normal adult's
  const palette =
    props.behavior === "build-nest"
      ? { ...PALETTE, morphs: { black: PALETTE.morphs?.black } }
      : PALETTE;
  return (
    <SpinnerFrame
      {...props}
      species="king-cobra"
      prefix="kc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={palette}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
