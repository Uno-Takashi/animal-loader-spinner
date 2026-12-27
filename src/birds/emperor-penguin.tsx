import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Emperor penguin (Aptenodytes forsteri). Spec: specs/106-emperor-penguin/spec.md
//
// Seen from the side, facing right, in two figures that share the head.
// Behaviors: feed-chick (a parent upright on heels and tail, the chick on its feet under a fold of the belly; the chick
// begs, the parent bends over and opens its bill, the chick reaches into it twice) / toboggan (flat on the belly, pushed by
// the feet in turn; the flipper sweeps back while the foot of its side comes forward).

/** Species metadata. */
export const EMPEROR_PENGUIN_INFO = {
  id: "emperor-penguin",
  group: "birds",
  nameJa: "コウテイペンギン",
  nameEn: "Emperor penguin",
  scientificName: "Aptenodytes forsteri",
  behaviors: [
    {
      id: "feed-chick",
      nameJa: "足の上のヒナに餌をやる",
      nameEn: "Feeding the chick on its feet",
      descriptionJa:
        "ヒナは親の足の上に座り、腹の皮のひだの下で頭を上下に振って餌をねだる。親が体をかがめてくちばしを開くと、ヒナはくちばしを差し入れ、吐き戻された餌を食べる。はじめはオスが、のちには両親が与える。",
      descriptionEn:
        "The chick sits on its parent's feet under a fold of belly skin and waves its head up and down, begging. The parent bends over and opens its bill, and the chick reaches in for the food it brings up. The male feeds first, later both parents.",
      cycleSeconds: 6,
    },
    {
      id: "toboggan",
      nameJa: "腹ばいで滑る（トボガン）",
      nameEn: "Tobogganing",
      descriptionJa:
        "腹ばいになり、左右の足で交互に雪を蹴り、フリッパーも後ろへかいて進む。雪や氷の上では、歩く代わりにこうして移動することがある。",
      descriptionEn:
        "Lies on its belly, pushes against the snow with one foot after the other and sweeps its flippers back. On snow and ice it sometimes travels this way instead of walking.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "106-emperor-penguin",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type EmperorPenguinMorph = (typeof EMPEROR_PENGUIN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EmperorPenguinBehavior = (typeof EMPEROR_PENGUIN_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["feed-chick", "toboggan"] as const;

// head: the black of the head, the feet and the band along the shoulder, on the chick the cap. fade: the yellow of the
// neck where it runs out into the white breast. down: the chick. edge: the pale hind edge of the flipper, which parts it
// from the back. rim: the outline of the whole bird, for a white page and a dark one. gap: the outline of what moves over
// parts of the same ink, paper in mono.
const PALETTE: Palette<
  "body" | "head" | "belly" | "patch" | "fade" | "stripe" | "down" | "edge" | "rim" | "gap" | "snow"
> = {
  color: {
    body: "#5b6880",
    head: "#272c39",
    belly: "#fbf8ee",
    patch: "#f8a51f",
    fade: "#fde59a",
    stripe: "#f08a68",
    down: "#b3b9c6",
    edge: "#c5cede",
    rim: "#8b97ac",
    gap: "#8b97ac",
    snow: "#9db1c9",
  },
  mono: {
    body: "ink",
    head: "ink",
    belly: "paper",
    patch: "paper",
    fade: "paper",
    stripe: "ink",
    down: "paper",
    edge: "paper",
    rim: "ink",
    gap: "paper",
    snow: "ink",
  },
  primary: "body",
  secondary: "belly",
};

// "feed-chick": the upper trunk (u), the neck (n) and the head (h) turn in the same direction and add up to a right angle;
// b is the breast, which flattens while the trunk is bent, j the lower bill, f the flipper. Of the chick, c is the body,
// d the neck and head, q the head and k the lower bill.
// "toboggan": t the feet, w the flipper, g the head. The foot's first five keyframes were solved for toes that lie on the snow
// and move at its speed: change the hip, the length, a period, the speed or the surge, and they have to be solved again.
// Without motion the bills meet, and the sliding bird has just set down its near foot.
const CSS = `
.rs-ep-body{fill:var(--rs-body)}
.rs-ep-head{fill:var(--rs-head)}
.rs-ep-belly{fill:var(--rs-belly)}
.rs-ep-patch{fill:var(--rs-patch)}
.rs-ep-fade{fill:var(--rs-fade)}
.rs-ep-stripe{fill:var(--rs-stripe)}
.rs-ep-down{fill:var(--rs-down)}
.rs-ep-line{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke:var(--rs-rim);stroke-width:1.1}
.rs-ep-band{stroke:var(--rs-head);stroke-width:2.4}
.rs-ep-edge{stroke:var(--rs-edge);stroke-width:1.2}
.rs-ep-snow{stroke:var(--rs-snow);stroke-width:1.6}
.rs-ep-hem path,.rs-ep-hem circle,.rs-ep-gap path{stroke:var(--rs-rim);stroke-width:2.2;stroke-linejoin:round}
.rs-ep-hem .rs-ep-b path{stroke-width:2.8}
.rs-ep-gap path{stroke:var(--rs-gap)}
.rs-ep-b-feed-chick .rs-ep-prone,.rs-ep-b-toboggan .rs-ep-stand{display:none}
.rs-ep-eye{animation:rs-ep-eye calc(3s / var(--rs-speed)) linear infinite}
@keyframes rs-ep-eye{0%,93%,98%,100%{opacity:1}93.01%,97.99%{opacity:0}}
.rs-ep-u{transform-origin:41px 58px;transform:rotate(41deg)}
.rs-ep-b{transform-origin:46px 58px;transform:scaleX(.6)}
.rs-ep-n{transform-origin:46px 28px;transform:rotate(43deg)}
.rs-ep-h{transform-origin:50px 15px;transform:rotate(7deg)}
.rs-ep-j{transform-origin:5px 2.4px;transform:rotate(30deg)}
.rs-ep-f{transform-origin:36px 31px;transform:rotate(-24deg)}
.rs-ep-c{transform-origin:61px 90px;transform:skewX(-11deg) scaleY(1.5)}
.rs-ep-d{transform:translate(6px,-9.8px)}
.rs-ep-q{transform-origin:62px 74px;transform:rotate(-46deg)}
.rs-ep-k{transform-origin:67px 71px;transform:rotate(24deg)}
.rs-ep-b-feed-chick .rs-ep-u{animation:rs-ep-u calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-b{animation:rs-ep-b calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-n{animation:rs-ep-n calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-h{animation:rs-ep-h calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-j{animation:rs-ep-j calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-f{animation:rs-ep-f calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-c{animation:rs-ep-c calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-d{animation:rs-ep-d calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-q{animation:rs-ep-q calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-feed-chick .rs-ep-k{animation:rs-ep-k calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ep-u{0%,16%,90%,100%{transform:rotate(0)}38%,50%,62%{transform:rotate(39deg)}45%,56%{transform:rotate(41deg)}}
@keyframes rs-ep-b{0%,16%,90%,100%{transform:scaleX(1)}38%,62%{transform:scaleX(.6)}}
@keyframes rs-ep-n{0%,18%,90%,100%{transform:rotate(0)}40%,50%,62%{transform:rotate(38deg)}45%,56%{transform:rotate(43deg)}}
@keyframes rs-ep-h{0%,90%,100%{transform:rotate(0)}8%,18%{transform:rotate(14deg)}40%,62%{transform:rotate(7deg)}}
@keyframes rs-ep-j{0%,30%,76%,100%{transform:rotate(0)}40%,66%{transform:rotate(30deg)}}
@keyframes rs-ep-f{0%,16%,90%,100%{transform:rotate(0)}38%,62%{transform:rotate(-24deg)}}
@keyframes rs-ep-c{0%,84%,100%{transform:skewX(0) scaleY(1)}10%,20%,30%{transform:skewX(-1deg) scaleY(1.15)}15%,25%{transform:skewX(0) scaleY(1.05)}40%,50%,62%{transform:skewX(-7deg) scaleY(1.2)}45%,56%{transform:skewX(-11deg) scaleY(1.5)}}
@keyframes rs-ep-d{0%,84%,100%{transform:translate(0,0)}10%,20%,30%{transform:translate(.6px,-3px)}15%,25%{transform:translate(.4px,-1px)}40%,50%,62%{transform:translate(3.6px,-4px)}45%,56%{transform:translate(6px,-9.8px)}}
@keyframes rs-ep-q{0%,84%,100%{transform:rotate(0)}10%,20%,30%{transform:rotate(-38deg)}15%,25%{transform:rotate(-12deg)}40%,62%{transform:rotate(-46deg)}}
@keyframes rs-ep-k{0%,4%,72%,100%{transform:rotate(0)}10%,62%{transform:rotate(24deg)}}
.rs-ep-run{stroke-dasharray:26 6 7 5 10 6}
.rs-ep-lump{stroke-width:3.4;stroke-dasharray:0 37 0 23}
.rs-ep-kick{stroke-width:2;transform-origin:14px 72px;opacity:0}
.rs-ep-prone .rs-ep-j{transform:rotate(0)}
.rs-ep-t{transform-origin:18px 60px;transform:translateY(2.2px) rotate(-50deg)}
.rs-ep-far .rs-ep-t{transform:translateY(2.2px) rotate(56deg)}
.rs-ep-w{transform-origin:64px 57px;transform:rotate(58deg)}
.rs-ep-g{transform-origin:80px 47px}
.rs-ep-surge{transform-origin:50px 71px}
.rs-ep-b-toboggan .rs-ep-run{animation:rs-ep-run calc(1s / var(--rs-speed)) linear infinite}
.rs-ep-b-toboggan .rs-ep-t{animation:rs-ep-t calc(1s / var(--rs-speed)) linear infinite}
.rs-ep-b-toboggan .rs-ep-far .rs-ep-t{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-ep-b-toboggan .rs-ep-w{animation:rs-ep-w calc(1s / var(--rs-speed)) linear infinite}
.rs-ep-b-toboggan .rs-ep-surge{animation:rs-ep-surge calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-toboggan .rs-ep-g{animation:rs-ep-g calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ep-b-toboggan .rs-ep-kick{animation:rs-ep-kick calc(1s / var(--rs-speed)) linear infinite}
@keyframes rs-ep-run{0%{stroke-dashoffset:0}100%{stroke-dashoffset:60}}
@keyframes rs-ep-t{0%,100%{transform:translateY(1.3px) rotate(-50deg) scaleY(1.09)}7%{transform:translateY(.5px) rotate(-28.3deg) scaleY(.99)}14%{transform:translateY(-.4px) rotate(-2.6deg) scaleY(.94)}21%{transform:translateY(-1.2px) rotate(23.1deg) scaleY(.97)}28%{transform:translateY(-.9px) rotate(44.4deg) scaleY(1.06)}38%{transform:translateY(.4px) rotate(54deg) scaleY(1.1)}50%{transform:translateY(1.4px) rotate(56deg) scaleY(1.1)}62%{transform:translateY(1.3px) rotate(58deg) scaleY(1.1)}68%{transform:translateY(-.6px) rotate(36deg) scaleY(.9)}78%{transform:translateY(0) rotate(-2deg) scaleY(.82)}90%{transform:translateY(.8px) rotate(-45deg) scaleY(1)}}
@keyframes rs-ep-w{0%,100%{transform:rotate(60deg) scaleY(1)}28%{transform:rotate(16deg) scaleY(.52)}46%{transform:rotate(-2deg) scaleY(.6)}70%{transform:rotate(28deg) scaleY(.7)}94%{transform:rotate(57deg) scaleY(1)}}
@keyframes rs-ep-surge{0%,100%{transform:translateX(-1.6px) rotate(.6deg)}56%{transform:translateX(1.6px) rotate(-1deg)}}
@keyframes rs-ep-g{0%,100%{transform:rotate(3deg)}56%{transform:rotate(-3deg)}}
@keyframes rs-ep-kick{0%,20%{transform:translate(0,0) scale(.3);opacity:0}20.01%{opacity:1}30%{transform:translate(-6px,-4px) scale(.9)}40%{transform:translate(-12px,-4px) scale(1.1);opacity:1}48%,100%{transform:translate(-16.8px,-1px) scale(1.2);opacity:0}}
`;

// The head, bill level; 0 0 is its middle. The line of the closed lid lies under the open eye.
const HEAD = (
  <>
    <g className="rs-ep-j">
      <path className="rs-ep-head" d="M1 4.8C6 4 12.6 3.4 19 2.3C14 1 8 .6 2 1Z" />
      <path
        className="rs-ep-stripe"
        d="M7.4 3.6C11 3.4 14.6 2.9 17.6 2.3C14 1.4 10.6 1.3 7.4 1.6Z"
      />
    </g>
    <path
      className="rs-ep-head"
      d="M-8.6 -1.4C-7.8 -5 -4.6 -6.8 -.8 -6.8C2.8 -6.8 5.4 -4.6 8.4 -3.3C13 -2.4 18.6 -1.8 22 2.6C18 1.4 13 .8 7.6 1.2C7.2 5 5.6 9 2.4 9.8C-.6 10.2 -2.6 9 -3.2 6.2C-3.6 3.6 -2.8 1 -4.6 -.4C-5.6 -1.2 -7.4 -1.4 -8.6 -1.4Z"
    />
    <path className="rs-ep-line rs-ep-edge" d="M2.2 -1.4H3.8" />
    <g className="rs-ep-eye">
      <circle className="rs-ep-belly" cx="3" cy="-1.7" r="1.5" />
      <circle className="rs-ep-head" cx="3.3" cy="-1.6" r=".9" />
    </g>
  </>
);

const FLIPPER = (
  <g className="rs-ep-f">
    <path
      className="rs-ep-body"
      d="M31 32C31.6 26.6 37.6 26.6 39.4 32C41.8 41 41.8 54 39 64C37.6 69 35 74.4 32.6 74.6C29.8 74 29.4 65 29.6 56C29.2 47 29.8 39 31 32Z"
    />
    <path className="rs-ep-line rs-ep-edge" d="M30.4 44C29.8 54 29.8 68 32.4 73.4" />
  </g>
);

const FOOT = (
  <path
    className="rs-ep-head rs-ep-foot"
    d="M44 86C52 84.8 60 85.8 64.4 87.6C67 87 68.4 88.4 68.6 89.6C71 89.4 72.8 91.2 72.4 93.6H46Z"
  />
);

const PARENT = (
  <>
    <g transform="translate(3.6 -1.4)">{FOOT}</g>
    {FOOT}
    <path
      className="rs-ep-body rs-ep-tail"
      d="M22.4 58C22 69 24 77 26 83C24 87 20 89 15 90.4Q13.6 93 17 93.2H46L59.6 58Z"
    />
    <circle className="rs-ep-body" cx="41" cy="58" r="18.6" />
    <path
      className="rs-ep-belly"
      d="M42 58C42 68 37.6 72 36.6 80C36 86 36.4 91.4 39 93.4H52L62.4 73L61 64Z"
    />
    <g className="rs-ep-u">
      <path
        className="rs-ep-body"
        d="M22.4 58C22.6 42 27.4 30.9 34.9 20.3A13.5 13.5 0 0 1 52.8 16.3L50 58Z"
      />
      <g className="rs-ep-b">
        <path
          className="rs-ep-belly"
          d="M48 24C46.6 33 42 38 42 50V59L46 66C50 71 58 72 64.6 67C65.4 64 66 61 66.4 58C69.4 42 63 23 56 18Z"
        />
        <path
          className="rs-ep-fade"
          opacity=".5"
          d="M45.6 30C43 38 42.8 40 42.4 43C49 48 60 48 67 45C66.7 41.9 66.2 38.9 65.5 36Z"
        />
        <path
          className="rs-ep-fade"
          d="M48 24C47 29 45.6 33 44.4 36C50 40 59 40 65.7 37C63.8 28.2 60 20.8 56 18Z"
        />
      </g>
      <g className="rs-ep-n">
        <path
          className="rs-ep-body"
          d="M34.9 20.3C38 15.9 42.6 7.4 50 7.4A7.6 7.6 0 0 1 57.6 15L50 27Z"
        />
        <path
          className="rs-ep-fade"
          d="M44.6 12C41.6 16 41 21 43.4 25C45 29.4 49 31.6 53 30C56 28.6 57.4 23 56 16Z"
        />
        <path
          className="rs-ep-patch"
          d="M44.4 12C42.6 16.4 43.6 21.2 47.2 24C50 20.4 50.6 16 49 11Z"
        />
        <g className="rs-ep-h">
          <g transform="translate(51 14.4)">{HEAD}</g>
        </g>
      </g>
      {FLIPPER}
      <path className="rs-ep-line rs-ep-band" d="M46.4 27.6C46.6 32 43.4 37 41.6 44" />
    </g>
  </>
);

const DOWN = (
  <path
    className="rs-ep-down rs-ep-c"
    d="M56 90C53.6 86 54 79.6 57.6 76.6C58 73.6 60 72.4 62.6 72.4C66 72.4 67.6 74.6 68 77C70.6 80.4 70.8 87 66.6 90Z"
  />
);

const FACE = (
  <>
    <circle className="rs-ep-belly rs-ep-face" cx="62.6" cy="70.6" r="6.4" />
    <path
      className="rs-ep-head rs-ep-cap"
      d="M56.3 73.2C54.8 67.4 58 63.4 62.6 63.4C66 63.4 68.4 65.4 69.2 68.6L68 70.4C67.2 69.4 66.2 68.2 64.6 67.6C61.6 66.8 60 69 59.6 71.2C59.2 72.8 58 73.6 56.3 73.2Z"
    />
  </>
);

const BEAK = (
  <>
    <g className="rs-ep-k">
      <path className="rs-ep-head" d="M67 70.8L72.8 71.4Q70.6 73.4 67.4 73Z" />
    </g>
    <path className="rs-ep-head rs-ep-nib" d="M67 68Q71 68.6 74 71L67 71.4Z" />
  </>
);

const LEG = (
  <g className="rs-ep-t">
    <path
      className="rs-ep-head"
      d="M15 59C15 55 21 55 21 59C21 62 21 64 22 67C23 70 23 72 21 72.6C20 72.8 19.6 71.4 19 71C18.6 72.4 18 73 17 72.6C16 72 16 71.4 15.8 70.6C15 71.6 14 71.6 13.8 70C13.6 66 15 62 15 59Z"
    />
  </g>
);

const BELLY_DOWN = (
  <>
    <g className="rs-ep-far">{LEG}</g>
    <path
      className="rs-ep-belly"
      d="M16 53C13.6 58 15.4 65 21 68.4C27 71 40 71 58 71C74 71 83.6 66 86.4 57C87.6 52.6 87 48 85 45L74 47Z"
    />
    <path
      className="rs-ep-fade"
      opacity=".5"
      d="M72 60C74 66.4 81 65.6 84.2 61.2C86 59 86.4 57 86.8 55Z"
    />
    <path className="rs-ep-fade" d="M74 47V60.4C80 62.6 85 60 86.6 56C87.4 52 87 48 85 45Z" />
    <path
      className="rs-ep-body"
      d="M6 54.4C11 50 17 46.6 25 44.6C36 42 50 42.4 60 44.4C66 45.6 69.4 46.2 71.8 45.2C74.6 44 74 40.6 76.4 38.6C77.8 37.4 79.6 36.9 81.8 36.9L84 42C82 46 79 48 78.6 52C78.6 58 74 63 67 62.4C62 61.8 58 61 52 61C45 61 38 62 33.6 60.4C30.4 58.8 30 54.6 25 53.8C18 53 11 56.6 6 54.4Z"
    />
    <path className="rs-ep-line rs-ep-band" d="M79 50C80 56 75 61.6 63 61.4" />
    <path className="rs-ep-fade" d="M76.4 41C74 45.6 75 50 80 54C82.6 49.6 82.8 44.6 81 40Z" />
    <path className="rs-ep-patch" d="M78 40.6C76.8 45 77.6 49 80.4 51.6C82.6 49 82.8 44.6 81 40Z" />
    <g className="rs-ep-g">
      <g transform="translate(82.4 41.6) scale(.72)">{HEAD}</g>
    </g>
  </>
);

const ART = (
  <>
    <g className="rs-ep-stand">
      <path className="rs-ep-line rs-ep-snow" d="M8 95H92" />
      <g className="rs-ep-hem">{PARENT}</g>
      {PARENT}
      <g className="rs-ep-hem">{DOWN}</g>
      {DOWN}
      <path
        className="rs-ep-belly rs-ep-fold"
        d="M64 65C64 69 64 71 62.4 73C60 76.4 61 84 58.6 88C57 90.6 55.4 92.6 53 93.4H46L52 68Z"
      />
      <path
        className="rs-ep-line"
        d="M64 65C64 69 64 71 62.4 73C60 76.4 61 84 58.6 88C57 90.6 55.4 92.6 53 93.4"
      />
      <g className="rs-ep-d">
        <g className="rs-ep-q">
          <g className="rs-ep-hem">{FACE}</g>
          <g className="rs-ep-gap">{BEAK}</g>
          {FACE}
          {BEAK}
          <circle className="rs-ep-head" cx="64.8" cy="71" r="1.3" />
        </g>
      </g>
    </g>
    <g className="rs-ep-prone" transform="translate(-2 -6)">
      <path className="rs-ep-line rs-ep-snow rs-ep-run" d="M-30 72.4H140" />
      <path className="rs-ep-line rs-ep-snow rs-ep-run rs-ep-lump" d="M-20 71.8H140" />
      <path
        className="rs-ep-line rs-ep-snow rs-ep-kick"
        d="M10 72V72.1M12 69V69.1M15.4 67.6V67.7M15 71.6V71.7"
      />
      <g className="rs-ep-surge">
        <g className="rs-ep-hem">{BELLY_DOWN}</g>
        {BELLY_DOWN}
        <g className="rs-ep-gap">{LEG}</g>
        {LEG}
        <path
          className="rs-ep-belly"
          d="M14.4 57.6C15 53 20 52 24.4 53.8C27.4 56.4 26 62 21.6 62.8C17 63.4 14 61.4 14.4 57.6Z"
        />
        <g className="rs-ep-w">
          <path
            className="rs-ep-body rs-ep-blade"
            d="M60.6 57.6C61 53.6 66 53 67.4 57C69 63 68.6 72 66.6 78C65.6 81 63.6 82.4 62.4 81.4C60.4 79 60 74 60 70C59.6 65.6 60 61 60.6 57.6Z"
          />
          <path className="rs-ep-line rs-ep-edge" d="M61 60C60 67 60 76 62.4 81" />
        </g>
      </g>
    </g>
  </>
);

/** Emperor penguin spinner. */
export function EmperorPenguinSpinner(
  props: AnimalSpinnerProps<EmperorPenguinMorph, EmperorPenguinBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="emperor-penguin"
      prefix="ep"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
