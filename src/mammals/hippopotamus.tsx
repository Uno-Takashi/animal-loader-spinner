import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Hippopotamus (Hippopotamus amphibius). Spec: specs/087-hippopotamus/spec.md
//
// Seen from the side and a little from the front, facing right, in the water: what is under the surface is
// not drawn.
// Behaviors: gape (the jaws part, the head tilts back until the mouth stands wide open with its tusks, and it snaps
// shut) / surface (only eyes, ears and nostrils are out; the head comes up, breath bursts from the nostrils, the ears
// wag, it sinks again).
// Morphs: normal and pink (leucistic).

/** Species metadata. */
export const HIPPOPOTAMUS_INFO = {
  id: "hippopotamus",
  group: "mammals",
  nameJa: "カバ",
  nameEn: "Hippopotamus",
  scientificName: "Hippopotamus amphibius",
  behaviors: [
    {
      id: "gape",
      nameJa: "大口を開ける",
      nameEn: "Wide gape",
      descriptionJa:
        "あごを大きく開き、長い牙を見せる。あくびのように見えるが、相手を威嚇するときにも行う。",
      descriptionEn:
        "Opens its jaws enormously wide and shows its long tusks. It looks like a yawn, but it is also a threat display.",
      cycleSeconds: 5,
    },
    {
      id: "surface",
      nameJa: "水面に顔を出す",
      nameEn: "Coming up for air",
      descriptionJa:
        "目と耳と鼻だけを水の上に出している。水から頭を出すと、勢いよく息を吐き、耳をはげしく振って水を払う。",
      descriptionEn:
        "Lies in the water with only its eyes, ears and nostrils out. When it comes up, it blows out its breath in a burst and wags its ears hard to clear them of water.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" },
    { id: "pink", nameJa: "ピンク（白変種）", nameEn: "Pink (leucistic)" },
  ],
  spec: "087-hippopotamus",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HippopotamusMorph = (typeof HIPPOPOTAMUS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HippopotamusBehavior = (typeof HIPPOPOTAMUS_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "pink"] as const;
const BEHAVIORS = ["gape", "surface"] as const;

// spot: the freckles of the pink morph, the color of the body in the other. far: the ear and the brow of the far side.
const PALETTE: Palette<
  | "body"
  | "jaw"
  | "far"
  | "line"
  | "spot"
  | "mouth"
  | "throat"
  | "tusk"
  | "eye"
  | "glint"
  | "water"
  | "foam"
> = {
  color: {
    body: "#87748a",
    jaw: "#c99a9d",
    far: "#6a586e",
    line: "#54445a",
    spot: "var(--rs-body)",
    mouth: "#ee9f9f",
    throat: "#bf5a68",
    tusk: "#fbf0d2",
    eye: "#2b2030",
    glint: "#ffffff",
    water: "#7fbccb",
    foam: "#cfeaf0",
  },
  mono: {
    body: "ink",
    jaw: "ink",
    far: "ink",
    line: "paper",
    spot: "ink",
    mouth: "paper",
    throat: "paper",
    tusk: "ink",
    eye: "paper",
    glint: "ink",
    water: "ink",
    foam: "ink",
  },
  primary: "body",
  secondary: "jaw",
  morphs: {
    pink: {
      color: {
        body: "#e8a9a4",
        jaw: "#f3cbc2",
        far: "#cf8886",
        line: "#a86068",
        spot: "#8d7381",
        mouth: "#d9707c",
        throat: "#a83f55",
      },
      mono: { spot: "paper" },
    },
  },
};

// Both jaws turn around the same joint, (46, 58). Between the lips the skin of the cheek opens like a fan (rs-hi-w),
// and behind it the throat and the inside of the far cheek. Its upper half is drawn once more, over the end of the lip.
// Closed, the head covers the lower gum and teeth; the palate with the upper teeth lies behind the lip (rs-hi-s) and
// comes into view as the head tilts back, and skin rises into the dip behind the nostril (rs-hi-dp). Both make the raised
// jaw one block: without them it looks like a beak on a neck. For the same reason the palate is ink in mono, without
// teeth. The inner svg cuts the animal off at the water. The transforms under rs-hi-b-gape are its pose under reduced
// motion.
const CSS = `
.rs-hi-f{fill:var(--rs-body)}
.rs-hi-fa{fill:var(--rs-far)}
.rs-hi-jw{fill:var(--rs-jaw)}
.rs-hi-pk{fill:var(--rs-mouth)}
.rs-hi-th{fill:var(--rs-throat)}
.rs-hi-tk{fill:var(--rs-tusk)}
.rs-hi-dk{fill:var(--rs-line)}
.rs-hi-ln{fill:none;stroke:var(--rs-line);stroke-width:1.4;stroke-linecap:round}
.rs-hi-lp{stroke-width:2.8}
.rs-hi-sp{fill:none;stroke:var(--rs-spot);stroke-width:2.2;stroke-linecap:round}
.rs-hi-sm{stroke-width:1.4}
.rs-hi-ey{fill:var(--rs-eye)}
.rs-hi-gl{fill:var(--rs-glint)}
.rs-hi-pool{fill:var(--rs-water);opacity:0}
[data-variant=color] .rs-hi-pool{opacity:1}
.rs-hi-pa{fill:var(--rs-body)}
.rs-hi-ut{fill:none}
[data-variant=color] .rs-hi-pa{fill:var(--rs-mouth)}
[data-variant=color] .rs-hi-ut{fill:var(--rs-tusk)}
.rs-hi-rp{fill:none;stroke:var(--rs-foam);stroke-width:1.8;stroke-linecap:round}
.rs-hi-br{fill:none;stroke:var(--rs-water);stroke-width:2.2;stroke-linecap:round;transform-origin:86px 34px;transform:scale(0)}
.rs-hi-h,.rs-hi-u,.rs-hi-l,.rs-hi-w{transform-origin:46px 58px}
.rs-hi-w{transform:rotate(-14deg) scale(1,.12)}
.rs-hi-s{transform-origin:80px 50px;transform:translate(-4px,-10px) scale(.8)}
.rs-hi-dp{transform:translateY(9px)}
.rs-hi-e1{transform-origin:40px 36px}
.rs-hi-e2{transform-origin:49px 31px}
.rs-hi-rg{transform-origin:50px 80px}
.rs-hi-ld{opacity:0}
.rs-hi-b-gape .rs-hi-h{transform:translateY(-4px);animation:rs-hi-lift calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-u{transform:rotate(-66deg);animation:rs-hi-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-l{transform:rotate(20deg);animation:rs-hi-down calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-w{transform:rotate(-23deg) scale(1,.8);animation:rs-hi-fan calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-dp{transform:none;animation:rs-hi-fill calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-s{transform:none;animation:rs-hi-slide calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-er{transform:rotate(40deg);animation:rs-hi-prick calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-tr{transform:translateY(5px);animation:rs-hi-heave calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-ld{animation:rs-hi-blink calc(5s / var(--rs-speed)) linear infinite}
.rs-hi-b-gape .rs-hi-rg{animation:rs-hi-ring calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-gape .rs-hi-a{animation:rs-hi-breath calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-surface .rs-hi-a{animation:rs-hi-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-surface .rs-hi-h{animation:rs-hi-nod calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-surface .rs-hi-er{animation:rs-hi-wag calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hi-b-surface .rs-hi-ld{animation:rs-hi-wink calc(6s / var(--rs-speed)) linear infinite}
.rs-hi-b-surface .rs-hi-br{animation:rs-hi-puff calc(6s / var(--rs-speed)) ease-out infinite}
.rs-hi-b-surface .rs-hi-rg{animation:rs-hi-ring calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hi-breath{0%,100%{transform:translateY(0)}50%{transform:translateY(.8px)}}
@keyframes rs-hi-lift{0%,22%{transform:translateY(0)}48%,68%{transform:translateY(-4px)}83%{transform:translateY(1px)}92%,100%{transform:translateY(0)}}
@keyframes rs-hi-up{0%,8%{transform:rotate(0deg);animation-timing-function:ease-in}26%{transform:rotate(-26deg);animation-timing-function:ease-out}48%{transform:rotate(-63deg)}68%{transform:rotate(-68deg);animation-timing-function:ease-in}82%,100%{transform:rotate(0deg)}}
@keyframes rs-hi-down{0%,8%{transform:rotate(0deg);animation-timing-function:ease-in}26%{transform:rotate(16deg);animation-timing-function:ease-out}48%{transform:rotate(19deg)}68%{transform:rotate(20deg);animation-timing-function:ease-in}82%,100%{transform:rotate(0deg)}}
@keyframes rs-hi-fan{0%,8%{transform:rotate(-14deg) scale(1,.12);animation-timing-function:ease-in}26%{transform:rotate(-5deg) scale(1,.34);animation-timing-function:ease-out}48%{transform:rotate(-21.5deg) scale(1,.76)}68%{transform:rotate(-24deg) scale(1,.82);animation-timing-function:ease-in}82%,100%{transform:rotate(-14deg) scale(1,.12)}}
@keyframes rs-hi-slide{0%,15%{transform:translate(-4px,-10px) scale(.8)}38%,68%{transform:translate(0,0) scale(1);animation-timing-function:ease-in}81%,100%{transform:translate(-4px,-10px) scale(.8)}}
@keyframes rs-hi-fill{0%,15%{transform:translateY(9px)}40%,68%{transform:translateY(0);animation-timing-function:ease-in}80%,100%{transform:translateY(9px)}}
@keyframes rs-hi-heave{0%,20%{transform:translateY(0)}50%,68%{transform:translateY(5px)}84%,100%{transform:translateY(0)}}
@keyframes rs-hi-prick{0%,24%{transform:rotate(0deg)}50%,69%{transform:rotate(40deg)}82%{transform:rotate(-16deg)}89%{transform:rotate(8deg)}95%,100%{transform:rotate(0deg)}}
@keyframes rs-hi-blink{0%,83.9%{opacity:0}84%,88%{opacity:1}88.01%,100%{opacity:0}}
@keyframes rs-hi-sink{0%,22%{transform:translateY(0)}42%,66%{transform:translateY(38px)}73%{transform:translateY(46px)}84%{transform:translateY(-3px)}92%,100%{transform:translateY(0)}}
@keyframes rs-hi-nod{0%,24%{transform:rotate(0deg)}34%{transform:rotate(3deg)}44%,72%{transform:rotate(0deg)}80%{transform:rotate(-9deg)}91%,100%{transform:rotate(0deg)}}
@keyframes rs-hi-wag{0%,50%{transform:rotate(0deg)}53%{transform:rotate(-26deg)}56%,66%{transform:rotate(0deg)}73%{transform:rotate(-40deg)}80%{transform:rotate(10deg)}82.5%{transform:rotate(-42deg)}85%{transform:rotate(16deg)}87.5%{transform:rotate(-42deg)}90%{transform:rotate(16deg)}92.5%{transform:rotate(-34deg)}95%{transform:rotate(10deg)}98%,100%{transform:rotate(0deg)}}
@keyframes rs-hi-wink{0%,57.9%{opacity:0}58%,60.5%{opacity:1}60.51%,70.9%{opacity:0}71%,78%{opacity:1}78.01%,100%{opacity:0}}
@keyframes rs-hi-puff{0%,75.9%,93.1%,100%{transform:scale(0);opacity:0}76%{transform:scale(0);opacity:1}86%{transform:scale(1);opacity:1}93%{transform:scale(1.1);opacity:0}}
@keyframes rs-hi-ring{0%,20%,100%{transform:scaleX(1)}46%,72%{transform:scaleX(.8)}86%{transform:scaleX(1.08)}}
`;

const ART = (
  <>
    <ellipse className="rs-hi-pool" cx="50" cy="79" rx="48" ry="13" />
    <svg width="100" height="78">
      <g className="rs-hi-a">
        <g className="rs-hi-tr">
          <path
            className="rs-hi-f"
            d="M4 92C1 69 13 59 27 58C36 57 41 52 46 46L58 64L70 68C82 69 89 74 89 92Z"
          />
          <path className="rs-hi-sp" d="M11 72h.1M27 64h.1M35 66h.1M28 71h.1" />
          <path
            className="rs-hi-ln"
            d="M24 62C21 66 20 70 21 76M17.5 65C15.4 68.5 15 71.5 15.5 75"
          />
        </g>
        <g className="rs-hi-h">
          <g className="rs-hi-u">
            <path
              className="rs-hi-fa rs-hi-er rs-hi-e2"
              d="M46 32C42 26 44 20.5 48.5 21C53 21.5 54 27 51 32Z"
            />
            <path className="rs-hi-fa" d="M54 34C55 28.5 61.5 28.5 63 36Z" />
          </g>
          <g className="rs-hi-w">
            <path className="rs-hi-pk" d="M46 58L74 20Q57 58 74 96Z" />
            <path className="rs-hi-th" d="M46 58L68 30Q54 58 68 86Z" />
            <path className="rs-hi-f" d="M46 58L62 35Q59.5 58 62 81Z" />
          </g>
          <g className="rs-hi-l">
            <path className="rs-hi-pk" d="M70 60C72 52 80 48.5 88 49L94.5 52L91 62L72 66Z" />
            <path
              className="rs-hi-tk"
              d="M75 60C75 53 73.5 45 75 40C75.5 38.5 77 38.5 78 40C82 45 83 52 82.5 60ZM83.5 58C83.5 52 83 47 84.5 43C88 46 89 52 88.5 58ZM88.5 58C89.5 54 92 51 96 49.5C96.5 53 95 56.5 92 59Z"
            />
            <path
              className="rs-hi-jw"
              d="M44 62L66 57.5C74 55.5 82 53.5 88 54C95 55 98 61 96.5 68C94.5 77 86 81 75 80C64 79 54 78 46 70Z"
            />
          </g>
          <g className="rs-hi-u">
            <path
              className="rs-hi-ln rs-hi-lp"
              d="M93 63C87 66 82 61 75.5 58.5C70 56.5 65 57 61 58.6"
            />
            <g className="rs-hi-s">
              <path
                className="rs-hi-f"
                d="M57 54L58.4 59.2C66 63.2 76 65.2 86 67.5C94 71 100.2 67 99.2 58C98.7 53 98 49 96.6 44.5L88 44Z"
              />
              <path
                className="rs-hi-pa"
                d="M66 55C63.6 57 63.6 59.6 64.4 61.8C72 65 79 66.2 86 67.8C90.5 69.2 93.4 66.4 93 62L91 55Z"
              />
              <path
                className="rs-hi-ut"
                d="M71.5 62.5L77 63.8L76.6 68C76.2 70.4 73 69.8 72.4 67.6ZM81 64.8L85.4 65.8L85 69.6C84.6 71.6 82 71 81.6 69.2Z"
              />
            </g>
          </g>
          <path className="rs-hi-f rs-hi-w" d="M46 58L62 35Q60.75 46.5 60.75 58Z" />
          <g className="rs-hi-u">
            <path className="rs-hi-f rs-hi-dp" d="M49 28.4C57 28.4 66 31.2 75 30.3L78 32V46H49Z" />
            <path
              className="rs-hi-f"
              d="M31 60C27 48 31 37 40 34C42 28 47 25.5 52 27C57 28.5 59 32.5 64 33.5C69 34 72 32 76 30C81 27.5 85 29.5 88 32C94 35 96.5 40 97 46C97.5 55 97.5 60.5 93 63C87 66 82 61 75.5 58.5C70 56.5 65 57 59.5 59C59 66 53 71.5 46 71.5C38 71.5 32 68 31 60Z"
            />
            <path className="rs-hi-sp" d="M44 39h.1M40 46h.1M62 39h.1M70 37h.1M56 45h.1M48 53h.1" />
            <path
              className="rs-hi-sp rs-hi-sm"
              d="M46 44h.1M41 52h.1M66 41h.1M75 34h.1M77 41h.1M62 48h.1M38 58h.1"
            />
            <g className="rs-hi-er rs-hi-e1">
              <path className="rs-hi-f" d="M36 38C29.5 32 31 24 36.5 24C42 24 45 30 43 36Z" />
              <path
                className="rs-hi-jw"
                d="M37.4 34C34 30.5 34.6 27.2 37 27.2C39.6 27.2 41 30.4 40.4 33.4Z"
              />
            </g>
            <ellipse className="rs-hi-jw" cx="51.5" cy="34" rx="5" ry="4.4" />
            <circle className="rs-hi-ey" cx="52" cy="33.6" r="3" />
            <circle className="rs-hi-gl" cx="53" cy="32.6" r="1" />
            <g className="rs-hi-ld">
              <ellipse className="rs-hi-jw" cx="51.5" cy="34" rx="5" ry="4.4" />
              <path className="rs-hi-ln" d="M48.5 34.5Q52 37 55 34" />
            </g>
            <ellipse className="rs-hi-dk" cx="85" cy="34.6" rx="2.8" ry="1.7" />
            <path
              className="rs-hi-dk"
              d="M84 48a.9 .9 0 1 0 .1 0ZM89 46a.9 .9 0 1 0 .1 0ZM88 52a.9 .9 0 1 0 .1 0Z"
            />
          </g>
          <path
            className="rs-hi-br"
            d="M87.5 30L89 21M90 31.5L95.5 25.5M84.5 23h.1M92.5 19.5h.1M87 15h.1M96.5 18h.1M92 12.5h.1"
          />
        </g>
      </g>
    </svg>
    <path className="rs-hi-rp" d="M4 78.4H96" />
    <path className="rs-hi-rp rs-hi-rg" d="M14 83H34M42 86.4H70M76 82.6H88" />
  </>
);

/** Hippopotamus spinner. You can pick a behavior (wide gape / coming up for air). */
export function HippopotamusSpinner(
  props: AnimalSpinnerProps<HippopotamusMorph, HippopotamusBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="hippopotamus"
      prefix="hi"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
