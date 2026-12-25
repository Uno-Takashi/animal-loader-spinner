import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Tiger (Panthera tigris). Spec: specs/067-tiger/spec.md
//
// The body from the side, going to the right, the face turned halfway to the viewer; the view follows the animal.
// Behaviors: stalk (low to the ground, one paw at a time, the shoulder blades rising in turn over the back, the
// head still) / swim (head, shoulders and back above the water).
// Morphs: the three colors of the coat, orange, white and golden. The outline is the same for all.

/** Species metadata. */
export const TIGER_INFO = {
  id: "tiger",
  group: "mammals",
  nameJa: "トラ",
  nameEn: "Tiger",
  scientificName: "Panthera tigris",
  behaviors: [
    {
      id: "stalk",
      nameJa: "忍び寄る",
      nameEn: "Stalk",
      descriptionJa:
        "体を低くし、頭を下げて、一歩ずつ慎重に足を運ぶ。獲物に見つからないように近づくときの歩き方。",
      descriptionEn:
        "Keeps low to the ground with its head down and takes one cautious step after another. This is how it closes in on prey without being seen or heard.",
      cycleSeconds: 4,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa: "水面から頭と背中を出して泳ぐ。泳ぎが得意で、大きな川も渡る。",
      descriptionEn:
        "Swims with its head and back above the water. Tigers are powerful swimmers and cross wide rivers.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white", nameJa: "ホワイトタイガー", nameEn: "White" },
    { id: "golden", nameJa: "ゴールデンタイガー", nameEn: "Golden" },
  ],
  spec: "067-tiger",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type TigerMorph = (typeof TIGER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type TigerBehavior = (typeof TIGER_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "white", "golden"] as const;
const BEHAVIORS = ["stalk", "swim"] as const;

// far: legs and shoulder blade of the far side. light: belly, cheeks, brows, muzzle. dark: ears, tip of the tail
// and pupils, which stay ink in mono, where the stripes are paper. line: the edges of near leg, shoulder and head.
const PALETTE: Palette<
  "body" | "stripe" | "far" | "light" | "dark" | "line" | "iris" | "nose" | "ground" | "water"
> = {
  color: {
    body: "#ec8a2f",
    stripe: "#3a2822",
    far: "#bf6420",
    light: "#fbeedd",
    dark: "#3a2822",
    line: "#c0651d",
    iris: "#f5c93b",
    nose: "#e58d80",
    ground: "#b9a77c",
    water: "#4f9fc4",
  },
  mono: {
    body: "ink",
    stripe: "paper",
    far: "ink",
    light: "ink",
    dark: "ink",
    line: "paper",
    iris: "paper",
    nose: "paper",
    ground: "ink",
    water: "ink",
  },
  primary: "body",
  secondary: "stripe",
  morphs: {
    white: {
      color: {
        body: "#e8e2d7",
        stripe: "#5b4a42",
        far: "#c4bbad",
        light: "#fdfbf6",
        dark: "#5b4a42",
        line: "#aaa092",
        iris: "#7db7de",
      },
    },
    golden: {
      color: {
        body: "#efc07a",
        stripe: "#b4622a",
        far: "#cc9550",
        light: "#fdf3e2",
        dark: "#5c3a2a",
        line: "#c98f4a",
        iris: "#c9bb63",
      },
    },
  },
};

// The parts of a leg, from the ground up: r the paw, m the metatarsus (hind leg only), s the lower leg, h the upper leg;
// f before the letter is a foreleg, b a hind leg. q marks what moves with a foreleg, z what moves with a hind leg: the
// ground slows down at every quarter of the cycle, so one set of keyframes and a delay serves all four paws.
// s, s2 and s3 are near shoulder, far shoulder and back in the water, moved from the water line up.
const CSS = `
.rs-ti-f{fill:var(--rs-body)}
.rs-ti-far .rs-ti-f{fill:var(--rs-far)}
.rs-ti-far .rs-ti-ln{display:none}
.rs-ti-li{fill:var(--rs-light)}
.rs-ti-st{fill:var(--rs-stripe)}
.rs-ti-dk{fill:var(--rs-dark)}
.rs-ti-ir{fill:var(--rs-iris)}
.rs-ti-no{fill:var(--rs-nose)}
.rs-ti-ln,.rs-ti-ta,.rs-ti-ri,.rs-ti-gr,.rs-ti-wa{fill:none;stroke-linecap:round}
.rs-ti-ln{stroke:var(--rs-line);stroke-width:1.2}
.rs-ti-ri{stroke:var(--rs-stripe);stroke-width:2.2;stroke-linecap:butt}
.rs-ti-ta{stroke:var(--rs-body);stroke-width:5.6}
.rs-ti-ti{stroke:var(--rs-dark);stroke-width:4}
.rs-ti-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:5 3 1 3}
.rs-ti-wa{stroke:var(--rs-water);stroke-width:2.2}
.rs-ti-w2{stroke-dasharray:16 9 5 10}
.rs-ti-fr{transform-origin:71px 80px;transform:translate(3px,0px)}
.rs-ti-fs{transform-origin:61.5px 74.5px;transform:rotate(-3deg)}
.rs-ti-fh{transform-origin:55.5px 63px;transform:rotate(-8deg)}
.rs-ti-br{transform-origin:32px 80px;transform:translate(3px,0px)}
.rs-ti-bm{transform-origin:27px 78px}
.rs-ti-bs{transform-origin:20.5px 71.5px;transform:rotate(-9deg)}
.rs-ti-bh{transform-origin:32px 63px;transform:rotate(-4deg)}
.rs-ti-bl{transform-origin:62px 54px}
.rs-ti-t0{transform-origin:20px 46px}
.rs-ti-t2{transform-origin:11px 67px}
.rs-ti-t3{transform-origin:9px 72.5px}
.rs-ti-mo{fill:none;stroke:var(--rs-stripe);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-ti-k{transform-origin:62px 60px}
.rs-ti-hd{transform-origin:70px 62px}
.rs-ti-w,.rs-ti-b-swim .rs-ti-gr,.rs-ti-b-swim .rs-ti-land{display:none}
.rs-ti-b-swim .rs-ti-w{display:inline}
.rs-ti-b-swim .rs-ti-hd{transform:translate(-2px,-3.4px)}
.rs-ti-s{transform-origin:50px 69px}
.rs-ti-b-stalk .rs-ti-fr{animation:rs-ti-fr calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-fs{animation:rs-ti-fs calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-fh{animation:rs-ti-fh calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-br{animation:rs-ti-br calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-bm{animation:rs-ti-bm calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-bs{animation:rs-ti-bs calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-bh{animation:rs-ti-bh calc(4s / var(--rs-speed)) linear infinite}
.rs-ti-b-stalk .rs-ti-bl{animation:rs-ti-blade calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-stalk .rs-ti-near .rs-ti-q{animation-delay:calc(-3s / var(--rs-speed))}
.rs-ti-b-stalk .rs-ti-far .rs-ti-q{animation-delay:calc(-1s / var(--rs-speed))}
.rs-ti-b-stalk .rs-ti-far .rs-ti-z{animation-delay:calc(-2s / var(--rs-speed))}
.rs-ti-b-stalk .rs-ti-gr{animation:rs-ti-pass calc(2s / var(--rs-speed)) cubic-bezier(.35,.1,.65,.9) infinite}
.rs-ti-b-stalk .rs-ti-t0{animation:rs-ti-tail calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-stalk .rs-ti-t2{animation:rs-ti-flick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-stalk .rs-ti-t3{animation:rs-ti-flick calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3.9s / var(--rs-speed))}
.rs-ti-b-stalk .rs-ti-k{animation:rs-ti-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-swim .rs-ti-hd{animation:rs-ti-bob calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-swim .rs-ti-s{animation:rs-ti-roll calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ti-b-swim .rs-ti-s2{animation-delay:calc(-.75s / var(--rs-speed))}
.rs-ti-b-swim .rs-ti-s3{animation-delay:calc(-1.1s / var(--rs-speed))}
.rs-ti-b-swim .rs-ti-w1{animation:rs-ti-drift calc(1.5s / var(--rs-speed)) linear infinite}
.rs-ti-b-swim .rs-ti-w3{animation:rs-ti-wake calc(1.5s / var(--rs-speed)) linear infinite}
.rs-ti-b-swim .rs-ti-w4 .rs-ti-w3{animation-delay:calc(-.75s / var(--rs-speed))}
.rs-ti-b-swim .rs-ti-w2{animation:rs-ti-flow calc(3s / var(--rs-speed)) linear infinite}
@keyframes rs-ti-sway{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}
@keyframes rs-ti-bob{0%,100%{transform:translate(-2.6px,-3px) rotate(1.2deg)}50%{transform:translate(-1.4px,-4.2px) rotate(-1.2deg)}}
@keyframes rs-ti-roll{0%,100%{transform:translateX(-1px) skewX(9deg) scaleY(.96)}25%{transform:translateX(0) skewX(0) scaleY(1.08)}50%{transform:translateX(1px) skewX(-9deg) scaleY(.96)}75%{transform:translateX(0) skewX(0) scaleY(.84)}}
@keyframes rs-ti-drift{0%{transform:translateX(0)}100%{transform:translateX(-12px)}}
@keyframes rs-ti-wake{0%{transform:translateX(3px);opacity:0}25%,55%{opacity:1}100%{transform:translateX(-40px);opacity:0}}
@keyframes rs-ti-flow{0%{stroke-dashoffset:0}100%{stroke-dashoffset:40}}
@keyframes rs-ti-fr{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:translate(9px,0px) rotate(0deg)}25%{transform:translate(3px,0px) rotate(0deg)}50%{transform:translate(-3px,0px) rotate(0deg)}75%{transform:translate(-9px,0px) rotate(10deg)}79%{transform:translate(-8.1px,-2px) rotate(42deg)}84%{transform:translate(-3.2px,-5.4px) rotate(58deg)}89%{transform:translate(2.9px,-6.4px) rotate(36deg)}94%{transform:translate(7.9px,-3.4px) rotate(3deg)}}
@keyframes rs-ti-fs{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:rotate(-23deg)}25%{transform:rotate(-3deg)}50%{transform:rotate(14deg)}75%{transform:rotate(11deg)}79%{transform:rotate(-52deg)}84%{transform:rotate(-119deg)}89%{transform:rotate(-102deg)}94%{transform:rotate(-39deg)}}
@keyframes rs-ti-fh{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:rotate(1deg)}25%{transform:rotate(-8deg)}50%{transform:rotate(-18deg)}75%{transform:rotate(-3deg)}79%{transform:rotate(46deg)}84%{transform:rotate(67deg)}89%{transform:rotate(66deg)}94%{transform:rotate(30deg)}}
@keyframes rs-ti-br{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:translate(9px,0px) rotate(0deg)}25%{transform:translate(3px,0px) rotate(0deg)}50%{transform:translate(-3px,0px) rotate(0deg)}75%{transform:translate(-9px,0px) rotate(0deg)}79%{transform:translate(-8.1px,-1.6px) rotate(26deg)}84%{transform:translate(-3.2px,-3.6px) rotate(36deg)}89%{transform:translate(2.9px,-4px) rotate(20deg)}94%{transform:translate(7.9px,-1.8px) rotate(-3deg)}}
@keyframes rs-ti-bm{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:rotate(-8deg)}25%{transform:rotate(0deg)}50%{transform:rotate(8deg)}75%{transform:rotate(22deg)}79%{transform:rotate(6deg)}84%{transform:rotate(-14deg)}89%{transform:rotate(-18deg)}94%{transform:rotate(-9deg)}}
@keyframes rs-ti-bs{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:rotate(-21deg)}25%{transform:rotate(-9deg)}50%{transform:rotate(0deg)}75%{transform:rotate(-3deg)}79%{transform:rotate(-6deg)}84%{transform:rotate(-12deg)}89%{transform:rotate(-7deg)}94%{transform:rotate(-10deg)}}
@keyframes rs-ti-bh{0%,25%,50%{animation-timing-function:cubic-bezier(.35,.1,.65,.9)}0%,100%{transform:rotate(5deg)}25%{transform:rotate(-4deg)}50%{transform:rotate(-1deg)}75%{transform:rotate(6deg)}79%{transform:rotate(-28deg)}84%{transform:rotate(-48deg)}89%{transform:rotate(-38deg)}94%{transform:rotate(-3deg)}}
@keyframes rs-ti-pass{0%{stroke-dashoffset:0}50%{stroke-dashoffset:6}100%{stroke-dashoffset:12}}
@keyframes rs-ti-blade{0%,100%{transform:translateY(2px) rotate(5deg)}36%{transform:translateY(-4.4px) rotate(0)}75%{transform:translateY(1px) rotate(-6deg)}}
@keyframes rs-ti-tail{0%,100%{transform:rotate(3deg)}50%{transform:rotate(0)}}
@keyframes rs-ti-flick{0%,30%,64%,100%{transform:rotate(0)}40%{transform:rotate(34deg)}49%{transform:rotate(6deg)}56%{transform:rotate(22deg)}}
`;

const PAW = (
  <path
    className="rs-ti-f"
    d="M58 75.6C57.6 71.6 62 71 65 72.6C69 73 72.6 74.8 72.6 78Q72.6 80 70.6 80H61C59 80 58.2 78 58 75.6Z"
  />
);

const TOES = <path className="rs-ti-ln" d="M67.6 79.4V77.8M70 79.4V78" />;

const FORE = (
  <g className="rs-ti-fr rs-ti-q">
    {PAW}
    {TOES}
    <g className="rs-ti-fs rs-ti-q">
      <path
        className="rs-ti-f"
        d="M58 75.4L50.8 64.8A5 5 0 0 1 59.8 60.6L65 73.6A3.6 3.6 0 0 1 58 75.4Z"
      />
      <path className="rs-ti-st" d="M56 72.4L54.6 70.4L59.6 68.8Z" />
      <g className="rs-ti-fh rs-ti-q">
        <path
          className="rs-ti-f"
          d="M50.6 62.4L56.4 52A8 8 0 0 1 72 57C70 61.6 65 65.6 58.6 66.8A5 5 0 0 1 50.6 62.4Z"
        />
      </g>
    </g>
  </g>
);

const HIND = (
  <g className="rs-ti-br rs-ti-z">
    <g transform="translate(-28.2 6.4) scale(.86 .92)">{PAW}</g>
    <g className="rs-ti-bm rs-ti-z">
      <path className="rs-ti-f" d="M24.6 79L18.7 73.5A2.7 2.7 0 0 1 22.3 69.5L29 75Z" />
      <g className="rs-ti-bs rs-ti-z">
        <path
          className="rs-ti-f"
          d="M18.4 69.8C21 65 24.6 61.6 28 58.8A5.4 5.4 0 0 1 35.4 67.2C31 69.6 26 71.4 22.2 73.6A2.7 2.7 0 0 1 18.4 69.8Z"
        />
        <path className="rs-ti-st" d="M20.2 66.6L22.2 64.6L24.6 67.6Z" />
        <g className="rs-ti-bh rs-ti-z">
          <path
            className="rs-ti-f"
            d="M36.6 60.2C38 65 34 69 30 68C22 66 16.4 62 16.4 55C16.4 48 21 46 26 46.4C34 47 34.6 54.4 36.6 60.2Z"
          />
          <path
            className="rs-ti-st"
            d="M17.4 51L19 49L27 53ZM16.4 56.6V54L26 58.4ZM18.4 62L17 59.4L27 63Z"
          />
        </g>
      </g>
    </g>
    <g transform="translate(-28.2 6.4) scale(.86 .92)">{TOES}</g>
  </g>
);

const BLADE = (
  <g className="rs-ti-bl rs-ti-q">
    <path className="rs-ti-f" d="M52.4 56C52 48 55 41.4 60.4 41.2C66 41 70 46 70 56Z" />
    <path className="rs-ti-ln" d="M54.4 53C54.4 48.4 56 45 58.6 43.2" />
  </g>
);

const EAR = (
  <g>
    <circle className="rs-ti-f" r="4.7" />
    <circle className="rs-ti-dk" cy=".4" r="3.7" />
    <circle className="rs-ti-li" cy="1.1" r="2.3" />
  </g>
);

const WAKE = <path className="rs-ti-wa rs-ti-w3" d="M93 71.4Q90 75.6 76 75.4" />;

const ART = (
  <g transform="translate(1.4 -8)">
    <path className="rs-ti-gr" d="M-6 81H106" />
    <g className="rs-ti-land">
      <g className="rs-ti-far" transform="translate(6 -1)">
        {HIND}
        {FORE}
      </g>
      <g className="rs-ti-far" transform="translate(4 3)">
        {BLADE}
      </g>
      <g transform="translate(0 3)">
        <g className="rs-ti-k">
          <g className="rs-ti-t0">
            <path className="rs-ti-ta" d="M21 46C15 47.6 12 54 11.6 60C11.4 63 11.6 65 11 67" />
            <path
              className="rs-ti-ri"
              d="M15.6 46L17.2 49.6M10.4 53L13.8 54.5M8.8 61.6L12.8 61.9"
            />
            <g className="rs-ti-t2">
              <path className="rs-ti-ta" d="M11 67Q10.6 70 9 72.5" />
              <path className="rs-ti-ri" d="M8 67.6L11.8 68.6" />
              <g className="rs-ti-t3">
                <path className="rs-ti-ta" d="M9 72.5Q7.6 74 5 73.6" />
                <path className="rs-ti-ta rs-ti-ti" d="M9 72.5Q7.6 74 5 73.6" />
              </g>
            </g>
          </g>
          <path
            className="rs-ti-f"
            d="M17 50C17 43 22 40 28 40.6C38 41.6 46 45 55 44C60 43 64 42 70 44L74 62C68 67 62 68 57 67.4C48 66.6 42 65 36 64C26 64 17 60 17 50Z"
          />
          <path
            className="rs-ti-li"
            d="M34 64C42 60 50 61 58 63.4C64 65 70 64 75 60V62C68 67 62 68 57 67.4C48 66.6 42 65 34 64Z"
          />
          <path
            className="rs-ti-st"
            d="M30 40.6L33 41Q33 45 35 49Q30 46 30 40.6ZM36 41.6L39.4 42.4Q39 52 44 60Q35 52 36 41.6ZM43 43.2L46 43.7Q45 50 48 55Q42 51 43 43.2ZM49 44L52 44.2Q51 52 53 58Q48 52 49 44ZM37 64.5Q39 61 37 57Q42 61 40 65ZM43 65.6Q45 63 43 59Q48 63 46 66ZM49 66.5Q51 64 49 60Q54 64 52 67Z"
          />
          <g className="rs-ti-near">{BLADE}</g>
        </g>
      </g>
      <g className="rs-ti-near">
        {HIND}
        {FORE}
      </g>
    </g>
    <g className="rs-ti-w">
      <g className="rs-ti-far rs-ti-s rs-ti-s2">
        <path className="rs-ti-f" d="M54 69.4C54 54 58 46.4 63 46.4C69 46.4 74 56 77 69.4Z" />
      </g>
      <g className="rs-ti-s rs-ti-s3">
        <path className="rs-ti-f" d="M8 69.4C14 62.4 24 59.6 35 60.4C44 61 51 60 60 55.6V69.4Z" />
        <path
          className="rs-ti-st"
          d="M17 63L20.4 61.6Q20 65 22 68Q17 66 17 63ZM26 60.2L29.4 60Q29 64 31 68Q26 66 26 60.2ZM35 60.2L38.2 60.4Q38 65 40 68Q35 66 35 60.2ZM43 60.4L46.2 60Q46 65 48 68Q43 66 43 60.4Z"
        />
      </g>
      <g className="rs-ti-s">
        <path className="rs-ti-f" d="M46 69.4C47 56 53 47 60 47C68 47 75 56 78 69.4Z" />
        <path className="rs-ti-ln" d="M50 63C51 57 53.2 52.4 56.2 49.8" />
      </g>
    </g>
    <g className="rs-ti-hd">
      <g transform="translate(78 59)">
        <g transform="translate(-9.4 -11)">{EAR}</g>
        <g transform="translate(10 -11.3)">{EAR}</g>
        <path
          className="rs-ti-f"
          d="M1 -13.5C8.5 -13.5 13.5 -9 13.6 -3C15 0 15.6 4 14.2 6.5C12 10.5 8.5 13.6 2.5 13.6C-5 13.6 -11 11 -14.5 7.5C-15.6 4 -15 0 -13.2 -3C-13 -9 -7 -13.5 1 -13.5Z"
        />
        <path
          className="rs-ti-li"
          d="M-14 1C-9 -1 -6 2 -5 6C-5 10 -7 12 -9 11.6C-11 11 -13 9 -14.5 7.5C-15 5 -15 3 -14 1ZM14.4 1C11 0 10 3 10 6C10 9 10 11 11 11C13 9.6 13.6 8 14.2 6.5C15 5 15 3 14.4 1ZM3 3.5C6 3 9 5 9 8C9 11 6 13.4 3 13.4C-1 13.4 -3 11 -3 8C-3 5 0 3 3 3.5Z"
        />
        <ellipse className="rs-ti-li" cx="-3.6" cy="-5.4" rx="3.4" ry="2.2" />
        <ellipse className="rs-ti-li" cx="8.2" cy="-5.4" rx="2.8" ry="2.2" />
        <path
          className="rs-ti-st"
          d="M0 -13.5H3.4L2.4 -7.4ZM-6 -11.6L-3 -13L0 -8.4ZM6 -13L9 -11.6L5 -8.4ZM-13.4 -3.4L-13 -6.4L-8 -3.4ZM-14.3 1L-13.6 -1.6L-8 1.6ZM-14.8 6.4L-15 4L-8 6ZM13.2 -6L13.6 -3.4L11 -3.4ZM14 -1.6L14.7 1L11 1.6ZM15 4L14.6 6L11 6Z"
        />
        <path
          className="rs-ti-dk"
          d="M-7 -2.4C-5 -5 -1.6 -5 0 -.6C-1 2.2 -5 2.6 -6 .4ZM11 -2.4C10 -5 6 -5 4.6 -.6C5 2.2 9 2.6 10 .4Z"
        />
        <circle className="rs-ti-ir" cx="-3.4" cy="-1" r="2.3" />
        <circle className="rs-ti-dk" cx="-3" cy="-1" r="1.3" />
        <circle className="rs-ti-ir" cx="7.8" cy="-1" r="2.2" />
        <circle className="rs-ti-dk" cx="8.2" cy="-1" r="1.3" />
        <path className="rs-ti-no" d="M1 3.6H5.4C6.4 4 5.2 6.6 3.2 6.8C1.2 6.6 0 4 1 3.6Z" />
        <path
          className="rs-ti-mo"
          d="M3.2 6.6V8.4C2.4 10 .4 10 -.4 8.8M3.2 8.4C4 10 5.8 10 6.6 8.8"
        />
      </g>
    </g>
    <g className="rs-ti-w">
      <path
        className="rs-ti-wa rs-ti-w1"
        d="M-13 69.6q3 -1.6 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0"
      />
      {WAKE}
      <g className="rs-ti-w4">{WAKE}</g>
      <path className="rs-ti-wa rs-ti-w2" d="M-24 80H142M-44 85.6H142" />
    </g>
  </g>
);

/** Tiger spinner. You can pick a behavior (stalk / swim) and a morph (normal / white / golden). */
export function TigerSpinner(props: AnimalSpinnerProps<TigerMorph, TigerBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="tiger"
      prefix="ti"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
