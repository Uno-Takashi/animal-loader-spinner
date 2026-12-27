import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Brown bear (Ursus arctos). Spec: specs/102-brown-bear/spec.md
//
// Seen from the side, facing right: only there do the hump, the dished face and the bending knees read.
// Behaviors: rub (rubs its back on a trunk, on its hind legs) / fish (stands above a waterfall while a salmon leaps).
// Morphs: three natural coats. The outline is the same for all.

/** Species metadata. */
export const BROWN_BEAR_INFO = {
  id: "brown-bear",
  group: "mammals",
  nameJa: "ヒグマ",
  nameEn: "Brown bear",
  scientificName: "Ursus arctos",
  behaviors: [
    {
      id: "rub",
      nameJa: "木に背中をこすりつける",
      nameEn: "Tree rubbing",
      descriptionJa:
        "後ろ足で立ち、木の幹に背中を押しあててこする。ひざを曲げてずるずると下がり、また体を押し上げる。木に残したにおいで、ほかのヒグマに存在を知らせる。",
      descriptionEn:
        "Stands on its hind legs and rubs its back against a trunk. It bends its knees, slides down and pushes itself up again. The scent it leaves tells other bears that it was there.",
      cycleSeconds: 5,
    },
    {
      id: "fish",
      nameJa: "滝の上でサケを待つ",
      nameEn: "Waiting for salmon",
      descriptionJa:
        "滝の落ち口に立ち、流れをさかのぼるサケが跳んでくるのをじっと待つ。1匹が目の前を跳びあがるが、また水に落ちて逃げていく。",
      descriptionEn:
        "Stands still at the top of a waterfall and waits for salmon to leap on their way upstream. One leaps past, falls back into the water and gets away.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "brown", nameJa: "茶色", nameEn: "Brown" },
    { id: "blond", nameJa: "ブロンド", nameEn: "Blond" },
    { id: "dark", nameJa: "こげ茶", nameEn: "Dark brown" },
  ],
  spec: "102-brown-bear",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BrownBearMorph = (typeof BROWN_BEAR_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BrownBearBehavior = (typeof BROWN_BEAR_INFO)["behaviors"][number]["id"];

const MORPHS = ["brown", "blond", "dark"] as const;
const BEHAVIORS = ["rub", "fish"] as const;

// face: muzzle and inside of the ears. far: the limbs of the far side. rim: a line around the whole animal; it or the
// coat holds on a white and on a dark page. edge: lines within the animal, paper and wider in mono. eye: also the mouth
// and the hind claws. glint: the light in the eye, in mono its pupil. line: bark lines and ground.
// In mono the trunk and the water are lines only, so that the bear stays apart from them.
const PALETTE: Palette<
  | "body"
  | "leg"
  | "far"
  | "face"
  | "rim"
  | "edge"
  | "dark"
  | "eye"
  | "claw"
  | "glint"
  | "bark"
  | "line"
  | "water"
  | "foam"
  | "salmon"
> = {
  color: {
    body: "#96602f",
    leg: "#744829",
    far: "#5d3a22",
    face: "#c89a63",
    rim: "#4f2f1a",
    edge: "var(--rs-rim)",
    dark: "#2a1b16",
    eye: "#2a1b16",
    claw: "#f3e6c8",
    glint: "#f3e6c8",
    bark: "#b3aaa0",
    line: "#81766c",
    water: "#5aa3c4",
    foam: "#e6f4f9",
    salmon: "#6f8798",
  },
  mono: {
    body: "ink",
    leg: "ink",
    far: "ink",
    face: "ink",
    rim: "ink",
    edge: "paper",
    dark: "ink",
    eye: "paper",
    claw: "paper",
    glint: "ink",
    bark: "paper",
    line: "ink",
    water: "ink",
    foam: "ink",
    salmon: "ink",
  },
  primary: "body",
  secondary: "face",
  morphs: {
    blond: {
      color: { body: "#dcb679", leg: "#7a5534", far: "#5f4029", face: "#c79f69", rim: "#8a6238" },
    },
    dark: {
      color: {
        body: "#583d31",
        leg: "#3b2922",
        far: "#2e1f1b",
        face: "#99775a",
        rim: "#8f7768",
        eye: "#180f0d",
      },
    },
  },
};

// What shows in the outline is drawn twice, first with a stroke in the color of the rim.
// b carries trunk, neck, head and arms, and tips them upright for the rub. The soles are never moved: shank (s) and
// thigh (t) are turned so that the hip follows the trunk. Neck q, head h, upper arm u, forearm e. The fur of the back
// leans about its roots: x on the hump, with v lower down. y the open eye, k the line of the closed lid.
// The salmon: j its way up and down, z its turn at the top. An inner svg cuts it off at the surface.
// w: only in the rub. r: only in the river.
const CSS = `
.rs-bb-f{fill:var(--rs-body)}
.rs-bb-l{fill:var(--rs-leg)}
.rs-bb-far{--rs-body:var(--rs-far);--rs-leg:var(--rs-far)}
.rs-bb-rim{--rs-body:var(--rs-rim);--rs-leg:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2.6;stroke-linejoin:round}
.rs-bb-c,.rs-bb-ln,.rs-bb-n,.rs-bb-tree,.rs-bb-top,.rs-bb-foam{fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.rs-bb-ln{stroke:var(--rs-edge);stroke-width:2.8}
.rs-bb-c{stroke:var(--rs-claw)}
.rs-bb-rc .rs-bb-c{stroke:var(--rs-rim);stroke-width:3.4}
.rs-bb-m{fill:var(--rs-face)}
.rs-bb-d{fill:var(--rs-dark)}
.rs-bb-o{fill:var(--rs-eye)}
.rs-bb-n{stroke:var(--rs-eye)}
.rs-bb-g{fill:var(--rs-glint)}
.rs-bb-tree{stroke:var(--rs-line)}
.rs-bb-top{stroke:var(--rs-water)}
.rs-bb-foam{stroke:var(--rs-foam);stroke-dasharray:9 6}
.rs-bb-sal{fill:var(--rs-salmon)}
.rs-bb-wood,.rs-bb-wat{fill:none}
[data-variant=color] .rs-bb-ln{stroke-width:1.4}
[data-variant=color] .rs-bb-wood{fill:var(--rs-bark)}
[data-variant=color] .rs-bb-wat{fill:var(--rs-water)}
.rs-bb-far .rs-bb-ln,.rs-bb-rim .rs-bb-ln,.rs-bb-b-rub .rs-bb-r,.rs-bb-b-fish .rs-bb-w{display:none}
.rs-bb-b-fish .rs-bb-k{opacity:0}
.rs-bb-b{transform-origin:22px 52px;transform:translate(21px,11.6px) rotate(-76deg) scale(.77)}
.rs-bb-s{transform-origin:49px 87px;transform:rotate(9deg)}
.rs-bb-t{transform-origin:49px 75px;transform:rotate(-44deg)}
.rs-bb-q{transform-origin:58px 42px;transform:rotate(3deg)}
.rs-bb-h{transform-origin:72px 42px;transform:rotate(18deg)}
.rs-bb-u{transform-origin:57px 50px;transform:rotate(64deg)}
.rs-bb-e{transform-origin:57px 66px;transform:rotate(-60deg)}
.rs-bb-fa .rs-bb-u{transform:rotate(54deg)}
.rs-bb-fa .rs-bb-e{transform:rotate(-66deg)}
.rs-bb-x{transform-origin:0px 23px;transform:skewX(30deg)}
.rs-bb-v{transform-origin:0px 32px}
.rs-bb-j{transform:translate(89.4px,10px)}
.rs-bb-z{transform:rotate(4deg)}
.rs-bb-dr{transform-origin:92px 91px;transform:scale(0)}
.rs-bb-b-fish .rs-bb-b{transform:translate(-6px,-6px) rotate(-1deg) scale(.79)}
.rs-bb-b-fish .rs-bb-q{transform:rotate(-3deg)}
.rs-bb-b-fish .rs-bb-h{transform:rotate(-22deg)}
.rs-bb-b-rub .rs-bb-b{animation:rs-bb-b calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-s{animation:rs-bb-s calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-t{animation:rs-bb-t calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-h{animation:rs-bb-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-u{animation:rs-bb-u calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-e{animation:rs-bb-e calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-x{animation:rs-bb-x calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-rub .rs-bb-fa .rs-bb-u,.rs-bb-b-rub .rs-bb-fa .rs-bb-e{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-bb-b-fish .rs-bb-q{animation:rs-bb-neck calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-fish .rs-bb-h{animation:rs-bb-head calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bb-b-fish .rs-bb-y{animation:rs-bb-open calc(5s / var(--rs-speed)) linear infinite}
.rs-bb-b-fish .rs-bb-k{animation:rs-bb-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-bb-b-fish .rs-bb-j{animation:rs-bb-leap calc(5s / var(--rs-speed)) linear infinite}
.rs-bb-b-fish .rs-bb-z{animation:rs-bb-turn calc(5s / var(--rs-speed)) linear infinite}
.rs-bb-b-fish .rs-bb-dr{animation:rs-bb-drop calc(5s / var(--rs-speed)) ease-out infinite}
.rs-bb-b-fish .rs-bb-foam{animation:rs-bb-flow calc(1.25s / var(--rs-speed)) linear infinite}
@keyframes rs-bb-b{0%,20%,93%,100%{transform:translate(21px,11.6px) rotate(-76deg) scale(.77)}10%,30%{transform:translate(21px,17.6px) rotate(-74deg) scale(.75,.79)}39%{transform:translate(21px,11.6px) rotate(-76deg) scale(.77);animation-timing-function:ease-in}48%,85%{transform:translate(21px,21.6px) rotate(-75deg) scale(.79,.75);animation-timing-function:ease-out}57%,71%{transform:translate(21px,31px) rotate(-71deg) scale(.75,.79)}64%,79%{transform:translate(21px,31px) rotate(-78deg) scale(.75,.79);animation-timing-function:ease-in}}
@keyframes rs-bb-s{0%,20%,93%,100%{transform:rotate(9deg)}10%,30%{transform:rotate(30deg)}39%{transform:rotate(9deg);animation-timing-function:ease-in}48%,85%{transform:rotate(38deg);animation-timing-function:ease-out}57%,79%{transform:rotate(34deg);animation-timing-function:ease-in}}
@keyframes rs-bb-t{0%,20%,93%,100%{transform:rotate(-44deg)}10%,30%{transform:rotate(-90deg)}39%{transform:rotate(-44deg);animation-timing-function:ease-in}48%,85%{transform:rotate(-112deg);animation-timing-function:ease-out}57%,79%{transform:rotate(-149deg);animation-timing-function:ease-in}}
@keyframes rs-bb-h{0%,20%,39%,93%,100%{transform:rotate(18deg)}10%,30%{transform:rotate(11deg)}57%,71%{transform:rotate(7deg)}64%,79%{transform:rotate(16deg)}}
@keyframes rs-bb-u{0%,20%,39%,93%,100%{transform:rotate(64deg)}10%,30%{transform:rotate(54deg)}57%,71%{transform:rotate(48deg)}64%,79%{transform:rotate(61deg)}}
@keyframes rs-bb-e{0%,20%,39%,93%,100%{transform:rotate(-60deg)}10%,30%{transform:rotate(-66deg)}57%,71%{transform:rotate(-76deg)}64%,79%{transform:rotate(-64deg)}}
@keyframes rs-bb-x{0%,20%,39%,64%,79%,85%,93%,100%{transform:skewX(30deg)}10%,30%,48%,57%,71%{transform:skewX(-30deg)}}
@keyframes rs-bb-neck{0%,35%,100%{transform:translate(8px,6px) rotate(33deg)}18%{transform:translate(8px,5px) rotate(37deg)}47%{transform:rotate(-3deg);animation-timing-function:ease-in}60%{transform:translate(8px,6px) rotate(35deg)}}
@keyframes rs-bb-head{0%,34%,100%{transform:rotate(10deg)}20%{transform:rotate(5deg)}47%{transform:rotate(-22deg);animation-timing-function:ease-in}59%{transform:rotate(16deg)}}
@keyframes rs-bb-open{0%,14%,17.01%,82%,85.01%,100%{opacity:1}14.01%,17%,82.01%,85%{opacity:0}}
@keyframes rs-bb-shut{0%,14%,17.01%,82%,85.01%,100%{opacity:0}14.01%,17%,82.01%,85%{opacity:1}}
@keyframes rs-bb-leap{0%,33%,100%{transform:translate(94px,106px);animation-timing-function:ease-out}47%{transform:translate(89.4px,10px);animation-timing-function:ease-in}61%{transform:translate(93px,106px)}}
@keyframes rs-bb-turn{0%,41%,100%{transform:rotate(86deg)}53%,61%{transform:rotate(-78deg)}}
@keyframes rs-bb-drop{0%,34%,46%,59%,70%,100%{transform:scale(0)}39%,64%{transform:scale(1)}}
@keyframes rs-bb-flow{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-30px}}
`;

// A hind leg on the ground: foot, shank and thigh.
const LEG = (
  <>
    <path
      className="rs-bb-l"
      d="M43.8 87C43.6 82.6 47.6 81.4 52 83C57 85.2 61 86.4 64.4 87.8Q67.4 89.6 66.6 94H46.6Q44 93.6 43.8 87Z"
    />
    <path className="rs-bb-ln" d="M54.6 84.8C58 86.4 61 87.4 64 88.7Q66 89.8 65.8 92.6" />
    <path className="rs-bb-n" d="M58 91.2L59 93.4M61.6 91.4L62.8 93.6M65.2 91.6L66 93.2" />
    <g className="rs-bb-s">
      <path className="rs-bb-l" d="M43.6 87A5.4 5.4 0 0 0 54.4 87L55.4 75A6.4 6.4 0 0 0 42.6 75Z" />
      <path className="rs-bb-ln" d="M50 69.4A5.7 5.7 0 0 1 54.6 75L53.8 83" />
      <g className="rs-bb-t">
        <path
          className="rs-bb-f"
          d="M42.4 74L44.8 77L46.8 74.6L49.2 77.8L51.4 74.8L53.4 76.8L55.6 74C56.6 70 60.4 68 60 61A11 11 0 0 0 38 61C37.6 68 41.4 70 42.4 74Z"
        />
        <path
          className="rs-bb-ln"
          d="M54 52A10.4 10.4 0 0 1 59.2 61C59.6 67.6 55.8 70.8 54.8 75.8"
        />
      </g>
    </g>
  </>
);

// The five claws of a forepaw.
const CLAWS = (
  <path
    className="rs-bb-c"
    d="M51.6 88Q50.4 91.4 51.8 94M54.6 89.6Q53.6 93 55 95.6M57.8 90Q57 93.4 58.4 96M61 89.2Q60.6 92.6 62 95M63.8 87Q63.8 90 65.2 92.2"
  />
);

const ARM = (
  <g className="rs-bb-u">
    <path
      className="rs-bb-f"
      d="M46.6 50A10.4 10.4 0 0 1 67.4 50C67.4 57 64.6 61 63.8 66A6.8 6.8 0 0 1 50.2 66C49.4 61 46.6 57 46.6 50Z"
    />
    <path className="rs-bb-ln" d="M65.6 45.6C67.6 55 64 60 63 65" />
    <g className="rs-bb-e">
      <g transform="rotate(84 57 80)">
        <g className="rs-bb-rc">{CLAWS}</g>
        {CLAWS}
        <path
          className="rs-bb-l"
          d="M51 79C48.4 85 49.4 91 57 91.4C64.6 91.8 66.8 86.6 65 82L62.8 79Z"
        />
      </g>
      <path className="rs-bb-l" d="M50.6 66A6.4 6.4 0 0 1 63.4 66L62.8 80A5.8 5.8 0 0 1 51.2 80Z" />
      <path className="rs-bb-ln" d="M51.9 79.6L51.3 66A5.7 5.7 0 0 1 62.7 66L62.2 79.6" />
    </g>
  </g>
);

// A hind leg and a foreleg in the river, down to the surface of the water.
const WADE = (
  <>
    <path className="rs-bb-l" d="M15 68H26C26 72 25 78 25.6 82.4H12.4C13 78 14.8 74 15 68Z" />
    <path
      className="rs-bb-f"
      d="M8 52A12 12 0 0 1 32 50C32.4 58 27.4 63 25.4 71.6L22.6 69L19.8 72L17 69L14.4 71.6C13.6 64 8.6 60 8 52Z"
    />
    <path className="rs-bb-ln" d="M31.2 49C31.6 58 27.4 63 26 71C25 76 24.4 80 24.9 82.4" />
    <path className="rs-bb-l" d="M41 66H51.4C52 71 52 78 53 82.4H40.6C41 78 41.4 72 41 66Z" />
    <path
      className="rs-bb-f"
      d="M37 46A9.6 9.6 0 0 1 56.2 46C56.4 55 52.6 60 51.6 69.6L49 67L46.2 70L43.4 67L41 69.6C40.4 60 37 55 37 46Z"
    />
    <path className="rs-bb-ln" d="M55.4 48C55 56 52.4 60 51.7 70C51.3 75 51.7 79 52.3 82.4" />
  </>
);

const BODY = (
  <>
    <path
      className="rs-bb-f rs-bb-x rs-bb-w"
      d="M45 28Q46 22 49.4 20.8L51 22.3Q52 20.8 54 20.3L55 21.8Q57 19.8 59.4 20.8L62 27Z"
    />
    <path
      className="rs-bb-f rs-bb-x rs-bb-v rs-bb-w"
      d="M15 38Q17 32.4 20.6 30.8L22.2 32.2Q23.4 30.8 25.4 30.4L26.4 32Q29 30 32 30.2L33 31.8Q34.8 30.4 36.6 30.8L38.4 36Z"
    />
    <path
      className="rs-bb-f"
      d="M8 50C7 38 15 31.6 27 32C36 32.4 39 31 44 26C50 20 59 20.4 64 27C70 35 72 47 69 57C66 65 60 69 50 70C41 71 34 70.6 24 68.4C13 66 8.6 60 8 50Z"
    />
    <g className="rs-bb-q">
      <path
        className="rs-bb-f"
        d="M50 28C57 22 66 23 73 29L80 52C76 60 68 64 60 63C50 62 44 40 50 28Z"
      />
      <g className="rs-bb-h">
        <circle className="rs-bb-f" cx="79.4" cy="22.6" r="4.4" />
        <circle className="rs-bb-f" cx="70.6" cy="24.6" r="5.6" />
        <path
          className="rs-bb-f"
          d="M62 40.6C62 30 68.6 24.4 77 24.4C83.6 24.4 86.6 28.6 88 32.4C89.6 36.2 93.6 36.8 99 37C103.4 37.4 104.2 42.2 102 45C100.2 47.6 98 49.4 93.4 50.2C88 51.2 85.6 54.4 78.8 55C68.6 55.6 62 49.6 62 40.6Z"
        />
      </g>
    </g>
  </>
);

const FACE = (
  <g className="rs-bb-q">
    <g className="rs-bb-h">
      <circle className="rs-bb-m" cx="70.8" cy="25" r="2.9" />
      <path
        className="rs-bb-m"
        d="M88.8 35.4C90.8 36.7 94.6 36.8 99 37C103.4 37.4 104.2 42.2 102 45C100.2 47.6 98 49.4 93.4 50.2C89 51 85.6 47.8 85.2 43.4C85 40 86.4 37 88.8 35.4Z"
      />
      <path
        className="rs-bb-d"
        d="M98 36.8C102.8 36.2 105.2 38.8 103.4 41.8C101.8 43.8 98.6 42.6 97.6 40.4C97 38.8 97 37.2 98 36.8Z"
      />
      <path className="rs-bb-n rs-bb-k" d="M79.4 34.6Q82.6 38.8 86.6 34.8" />
      <g className="rs-bb-r rs-bb-y">
        <circle className="rs-bb-o" cx="83.2" cy="34.6" r="2.2" />
        <circle className="rs-bb-g" cx="83.8" cy="34" r=".9" />
      </g>
      <path className="rs-bb-n" d="M100 43.4C98.4 45.6 95 45.6 91.4 48" />
    </g>
  </g>
);

// The limbs of the far side and of the near side.
const FAR = (
  <>
    <g className="rs-bb-w">
      <g transform="translate(9 -1)">{LEG}</g>
      <g className="rs-bb-b">
        <g className="rs-bb-fa" transform="translate(6 3)">
          {ARM}
        </g>
      </g>
    </g>
    <g className="rs-bb-r" transform="translate(6 -7)">
      {WADE}
    </g>
  </>
);

const NEAR = (
  <>
    <g className="rs-bb-w">
      {LEG}
      <g className="rs-bb-b">{ARM}</g>
    </g>
    <g className="rs-bb-r" transform="translate(-3 -7)">
      {WADE}
    </g>
  </>
);

const ART = (
  <>
    <g className="rs-bb-w">
      <path className="rs-bb-wood" d="M10.4 .8H27.6L28.2 82Q28.6 92 33 95H4Q9 92 9.4 82Z" />
      <path
        className="rs-bb-tree"
        d="M10.4 1.4L9.4 82Q9 92 5 95H92M27.6 1.4L28.2 82Q28.6 92 32 95M15 8V20M22 14V30M14 34V48M22 46V58M15 62V76M22 72V84"
      />
    </g>
    <g className="rs-bb-rim">
      {FAR}
      {NEAR}
      <g className="rs-bb-b">{BODY}</g>
    </g>
    <g className="rs-bb-far">{FAR}</g>
    <g className="rs-bb-b">
      {BODY}
      {FACE}
    </g>
    {NEAR}
    <g className="rs-bb-r">
      <path className="rs-bb-wat" d="M2 76H64Q74 76 76 91H98V92Q98 97 93 97H7Q2 97 2 92Z" />
      <path className="rs-bb-top" d="M2.8 76.2H64Q74.6 76.2 76 91H97.2" />
      <path className="rs-bb-foam" d="M5 81H60.6Q69 81 71 95M7 87H55Q62 87 63.4 95" />
      <svg width="100" height="91">
        <path className="rs-bb-top rs-bb-dr" d="M88 88L86 84M92 87L91.4 81.6M96 88L97.4 83.4" />
        <g className="rs-bb-j">
          <g className="rs-bb-z">
            <path
              className="rs-bb-sal"
              d="M-9.3 0C-6 -3.4 1.5 -3.4 6 -.9L9.4 -3.3Q8.2 0 9.4 3.3L6 .9C1.5 3.4 -6 3.3 -9.3 0ZM-2.2 -2.5L1.2 -4.5L2.2 -2Z"
            />
            <circle className="rs-bb-o" cx="-6.4" cy="-.7" r=".7" />
          </g>
        </g>
      </svg>
    </g>
  </>
);

/** Brown bear spinner. */
export function BrownBearSpinner(props: AnimalSpinnerProps<BrownBearMorph, BrownBearBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="brown-bear"
      prefix="bb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
