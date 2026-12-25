import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Sea otter (Enhydra lutris). Spec: specs/043-sea-otter/spec.md
//
// Floating on its back, as seen from the shore: the body from the side at the waterline, the raised head
// turned to the viewer.
// Behaviors: cracking a shell (strikes it on a stone that lies on the chest, then takes it to the mouth) /
// roll (turns once about its long axis, always onward) / back paddle (the hind flippers stroke in turn).
// Morphs: three colorings that occur in the wild. The outline is the same for all.

/** Species metadata. */
export const SEA_OTTER_INFO = {
  id: "sea-otter",
  group: "mammals",
  nameJa: "ラッコ",
  nameEn: "Sea otter",
  scientificName: "Enhydra lutris",
  behaviors: [
    {
      id: "crack-shell",
      nameJa: "貝を割る",
      nameEn: "Cracking a shell",
      descriptionJa:
        "あおむけに浮かび、胸にのせた石に、両前足で持った貝を何度も打ちつけて割る。石を使わないラッコもいる。",
      descriptionEn:
        "Floating on its back, it pounds a shell held in both forepaws on a stone that lies on its chest. Not every sea otter uses stones.",
      cycleSeconds: 4.4,
    },
    {
      id: "roll",
      nameJa: "くるりと回る",
      nameEn: "Roll",
      descriptionJa:
        "食事の合間に、体を軸にして水面でくるりと一回転し、胸についた食べかすを洗い流す。",
      descriptionEn:
        "Between bites it turns once all the way around its long axis, which washes the scraps of food from its chest.",
      cycleSeconds: 5,
    },
    {
      id: "back-paddle",
      nameJa: "背泳ぎ",
      nameEn: "Back paddle",
      descriptionJa:
        "あおむけのまま、後ろ足のひれを左右交互に動かして進む。前足は泳ぐのに使わない。",
      descriptionEn:
        "Swims on its back with alternate strokes of its hind flippers. The forepaws are not used for swimming.",
      cycleSeconds: 3.2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white-headed", nameJa: "頭の白い個体", nameEn: "White-headed" },
    { id: "dark", nameJa: "暗色の個体", nameEn: "Dark" },
  ],
  spec: "043-sea-otter",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SeaOtterMorph = (typeof SEA_OTTER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SeaOtterBehavior = (typeof SEA_OTTER_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "white-headed", "dark"] as const;
const BEHAVIORS = ["crack-shell", "roll", "back-paddle"] as const;

// far: the far arm and the near paw. foot: the flippers and the far paw. line: the mouth, the ears and the toes.
// foam: the edge and the ripples of the water. deep: hides what is under water in mono, where a half
// transparent paper color would show as gray. edge: parts overlapping shapes in mono.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "far"
  | "head"
  | "light"
  | "foot"
  | "dark"
  | "line"
  | "whisker"
  | "stone"
  | "shell"
  | "rim"
  | "water"
  | "deep"
  | "foam"
  | "edge"
> = {
  color: {
    body: "#6e4e3a",
    belly: "#8a6750",
    far: "#5a3f2f",
    head: "#d9c09a",
    light: "#f0e1c6",
    foot: "#4a352b",
    dark: "#2a1d18",
    line: "#957658",
    whisker: "#f7efe0",
    stone: "#9aa0a6",
    shell: "#dc9b74",
    rim: "#f3d3b8",
    water: "#7fb6d1",
    deep: "transparent",
    foam: "#c5e2ee",
    edge: "transparent",
  },
  mono: {
    body: "ink",
    belly: "ink",
    far: "ink",
    head: "ink",
    light: "ink",
    foot: "ink",
    dark: "paper",
    line: "paper",
    whisker: "ink",
    stone: "ink",
    shell: "ink",
    rim: "paper",
    water: "ink",
    deep: "ink",
    foam: "paper",
    edge: "paper",
  },
  primary: "body",
  secondary: "head",
  morphs: {
    "white-headed": {
      color: {
        body: "#6b5a50",
        belly: "#918078",
        far: "#55463d",
        head: "#e8dcc8",
        light: "#faf4e8",
        line: "#a4937f",
      },
    },
    dark: {
      color: {
        body: "#584a46",
        belly: "#6e5e58",
        far: "#463936",
        head: "#8a6d57",
        light: "#b0947b",
        foot: "#403431",
        line: "#5c4736",
      },
    },
  },
};

// The water is drawn behind the animal and again, half transparent, in front of it.
// The arms bend at the shoulder and the elbow, and at the wrist of the paw that carries the shell, so that the
// shell stays level. They are folded on the chest unless there is a shell. The stone moves with the chest.
// The roll is that of a solid body: what lies on its surface (belly, paws, ears, eyes, muzzle) travels across
// the side that faces the viewer and gets narrower toward the edge, and is squashed to nothing while it is on
// the other side. So nothing has to be cut off, and nothing turns back. The flippers stand out from the body:
// they get shorter, point down and come up again. The keyframes are samples of that turn.
// A flipper of the back paddle goes around like a pedal: down into the water in front, toward the tail while it
// is spread under water, and back above the water, narrowed. The two feet do the same, half a stroke apart.
const CSS = `
.rs-so-body{fill:var(--rs-body)}
.rs-so-belly{fill:var(--rs-belly)}
.rs-so-head{fill:var(--rs-head)}
.rs-so-light{fill:var(--rs-light)}
.rs-so-dark{fill:var(--rs-dark)}
.rs-so-ear{fill:var(--rs-line)}
.rs-so-foot{fill:var(--rs-foot);stroke:var(--rs-foot);stroke-width:2.8;stroke-linejoin:round;stroke-linecap:round}
.rs-so-toe,.rs-so-ln,.rs-so-wh,.rs-so-arm,.rs-so-top,.rs-so-rip,.rs-so-rim,.rs-so-jaw{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-so-toe{stroke:var(--rs-line);stroke-width:.9}
.rs-so-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-so-jaw{stroke:var(--rs-edge);stroke-width:1.6}
.rs-so-wh{stroke:var(--rs-whisker);stroke-width:.9}
.rs-so-arm{stroke:var(--rs-body);stroke-width:6.2}
.rs-so-paw{fill:var(--rs-far)}
.rs-so-far .rs-so-arm{stroke:var(--rs-far)}
.rs-so-far .rs-so-paw{fill:var(--rs-foot)}
.rs-so-stone{fill:var(--rs-stone)}
.rs-so-shell{fill:var(--rs-shell)}
.rs-so-rim{stroke:var(--rs-rim);stroke-width:1.1}
.rs-so-hem .rs-so-arm{stroke:var(--rs-edge);stroke-width:10}
.rs-so-hem .rs-so-foot,.rs-so-hem .rs-so-paw,.rs-so-hem .rs-so-shell,.rs-so-hem .rs-so-stone{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:3}
.rs-so-hem .rs-so-foot{stroke-width:6.4}
.rs-so-hem .rs-so-au,.rs-so-hem .rs-so-e2 .rs-so-arm,.rs-so-b-roll .rs-so-hem .rs-so-arm,.rs-so-b-back-paddle .rs-so-hem .rs-so-arm,.rs-so-hem .rs-so-toe,.rs-so-hem .rs-so-rim,.rs-so-b-roll .rs-so-tool,.rs-so-b-back-paddle .rs-so-tool{display:none}
.rs-so-sea{fill:var(--rs-water)}
.rs-so-veil{opacity:.72}
.rs-so-deep .rs-so-sea{fill:var(--rs-deep)}
.rs-so-top,.rs-so-rip{stroke:var(--rs-foam);stroke-width:1.6}
.rs-so-rip{stroke-dasharray:9 13}
.rs-so-u1{transform-origin:38px 58px;transform:rotate(53deg)}
.rs-so-e1{transform-origin:50.5px 58px;transform:rotate(-150deg)}
.rs-so-w1{transform-origin:66px 58px;transform:rotate(73deg)}
.rs-so-u2{transform-origin:43px 57.5px;transform:rotate(51deg)}
.rs-so-e2{transform-origin:55.5px 57.5px;transform:rotate(-146deg)}
.rs-so-h1{transform-origin:75.4px 62px}
.rs-so-h2{transform-origin:66px 60px}
.rs-so-face,.rs-so-mask,.rs-so-muz,.rs-so-ears,.rs-so-ear{transform-origin:22px 46px}
.rs-so-eye{transform-origin:22px 44.2px}
.rs-so-ear{transform:scaleX(0)}
.rs-so-bel{transform-origin:50px 57.5px}
.rs-so-arms{transform-origin:46px 50.4px}
.rs-so-feet{transform-origin:50px 63px}
.rs-so-b-crack-shell .rs-so-u1{transform:rotate(-44deg);animation:rs-so-u1 calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-u1{0%,13%,16%,29%,33%,45%,49%,62%,66%,100%{transform:rotate(13deg)}7%,24%,40%,56%{transform:rotate(-44deg)}10%,26%,42%,59%{transform:rotate(-44deg);animation-timing-function:ease-in}76%,90%{transform:rotate(63deg)}}
.rs-so-b-crack-shell .rs-so-e1{transform:rotate(-41deg);animation:rs-so-e1 calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-e1{0%,13%,16%,29%,33%,45%,49%,62%,66%,100%{transform:rotate(-109deg)}7%,24%,40%,56%{transform:rotate(-41deg)}10%,26%,42%,59%{transform:rotate(-41deg);animation-timing-function:ease-in}76%,90%{transform:rotate(-211deg)}}
.rs-so-b-crack-shell .rs-so-w1{transform:rotate(84deg);animation:rs-so-w1 calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-w1{0%,13%,16%,29%,33%,45%,49%,62%,66%,100%{transform:rotate(96deg)}7%,24%,40%,56%{transform:rotate(84deg)}10%,26%,42%,59%{transform:rotate(84deg);animation-timing-function:ease-in}76%,90%{transform:rotate(31deg)}}
.rs-so-b-crack-shell .rs-so-u2{transform:rotate(-53deg);animation:rs-so-u2 calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-u2{0%,13%,16%,29%,33%,45%,49%,62%,66%,100%{transform:rotate(11deg)}7%,24%,40%,56%{transform:rotate(-53deg)}10%,26%,42%,59%{transform:rotate(-53deg);animation-timing-function:ease-in}76%,90%{transform:rotate(98deg)}}
.rs-so-b-crack-shell .rs-so-e2{transform:rotate(-4deg);animation:rs-so-e2 calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-e2{0%,13%,16%,29%,33%,45%,49%,62%,66%,100%{transform:rotate(-85deg)}7%,24%,40%,56%{transform:rotate(-4deg)}10%,26%,42%,59%{transform:rotate(-4deg);animation-timing-function:ease-in}76%,90%{transform:rotate(-218deg)}}
.rs-so-b-crack-shell .rs-so-face{transform-origin:24px 58px;animation:rs-so-bite calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-bite{0%,16%,33%,49%,67%,100%{transform:rotate(0)}14%,30%,47%,63%{transform:rotate(2deg)}76%,82%,89%{transform:rotate(13deg)}79%,85%{transform:rotate(9deg)}}
.rs-so-b-crack-shell .rs-so-otter{animation:rs-so-dip calc(4.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-dip{0%,16%,33%,49%,100%{transform:translateY(0)}14%,30%,47%,63%{transform:translateY(1.3px)}83%{transform:translateY(-.4px)}}
.rs-so-b-roll .rs-so-mask{animation:rs-so-mask calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-mask{0%,24%,79%,100%{transform:scaleX(1)}28%{transform:translateX(-2px) scaleX(1)}31%{transform:translateX(-4px) scaleX(.8)}35%{transform:translateX(-5px) scaleX(.2)}39%,61%{transform:translateX(-6px) scaleX(0)}65%{transform:translateX(6px) scaleX(0)}68%{transform:translateX(5px) scaleX(.1)}71%{transform:translateX(4px) scaleX(.7)}75%{transform:translateX(1px) scaleX(1)}}
.rs-so-b-roll .rs-so-muz{animation:rs-so-muz calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-muz{0%,24%,79%,100%{transform:scaleX(1)}28%{transform:translateX(-4px) scaleX(1)}31%{transform:translateX(-10px) scaleX(.9)}35%{transform:translateX(-15px) scaleX(.6)}39%,46%{transform:translateX(-15px) scaleX(.4)}52%,61%{transform:translateX(-15px) scaleX(0)}65%{transform:translateX(14px) scaleX(0)}68%{transform:translateX(14px) scaleX(.5)}71%{transform:translateX(10px) scaleX(.8)}75%{transform:translateX(2px) scaleX(1)}}
.rs-so-b-roll .rs-so-ears{animation:rs-so-ears calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-ears{0%,28%,75%,100%{transform:scaleX(1)}31%{transform:scaleX(.8)}35%{transform:scaleX(.2)}39%{transform:scaleX(0)}46%,52%{transform:scaleX(.2)}61%{transform:scaleX(1)}65%{transform:scaleX(.6)}68%{transform:scaleX(.1)}71%{transform:scaleX(.7)}}
.rs-so-b-roll .rs-so-ear{animation:rs-so-ear calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-ear{0%,24%,62%,100%{transform:translateX(14px) scaleX(0)}31%{transform:translateX(10px) scaleX(.7)}35%{transform:translateX(3px) scaleX(1)}52%{transform:translateX(-3px) scaleX(1)}61%,79%{transform:translateX(-14px) scaleX(0)}68%{transform:translateX(-1px) scaleX(1)}71%{transform:translateX(-10px) scaleX(.7)}}
.rs-so-b-roll .rs-so-face{animation:rs-so-lay calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-lay{0%,21%,100%{transform:rotate(0)}24%{transform:translate(-1px,1px) rotate(-9deg)}31%{transform:translate(-4px,8px) rotate(-64deg)}35%,68%{transform:translate(-5px,11px) rotate(-80deg)}75%{transform:translate(-3px,8px) rotate(-57deg)}84%{transform:translate(-.5px,1px) rotate(-8deg)}}
.rs-so-b-roll .rs-so-bel{animation:rs-so-bel calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-bel{0%,24%,100%{transform:translateY(-.4px) scaleY(.9)}28%{transform:translateY(.5px) scaleY(1)}31%{transform:translateY(4px) scaleY(1.5)}35%{transform:translateY(12px) scaleY(2.7)}39%{transform:translateY(18px) scaleY(2.8)}46%{transform:translateY(19px) scaleY(1)}65%{transform:translateY(20px) scaleY(0)}68%{transform:translateY(-.4px) scaleY(0)}71%{transform:translateY(-.4px) scaleY(.1)}79%{transform:translateY(-.4px) scaleY(.8)}}
.rs-so-b-roll .rs-so-arms{animation:rs-so-arms calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-arms{0%,28%,79%,100%{transform:scale(1)}31%{transform:translateY(1px) scale(1)}35%{transform:translateY(5px) scale(1)}39%{transform:translateY(13px) scale(.7)}46%{transform:translateY(18px) scale(.1)}52%{transform:translateY(18px) scale(0)}61%,68%{transform:scale(0)}71%{transform:scale(.2)}75%{transform:scale(.8)}}
.rs-so-b-roll .rs-so-feet{animation:rs-so-feet calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-so-feet{0%,31%,79%,100%{transform:scaleY(1)}35%{transform:scaleY(.8)}39%{transform:scaleY(.1)}46%,61%{transform:scaleY(-.5)}68%{transform:scaleY(-.1)}75%{transform:scaleY(.8)}}
.rs-so-b-roll .rs-so-otter{animation:rs-so-heave calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-heave{0%,24%,100%{transform:translateY(0)}36%,68%{transform:translateY(1.3px)}50%{transform:translateY(-2px)}}
.rs-so-b-back-paddle .rs-so-h1,.rs-so-b-back-paddle .rs-so-h2{animation:rs-so-kick calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-so-b-back-paddle .rs-so-h2{transform-origin:72px 61px;animation-delay:calc(-.8s / var(--rs-speed))}
.rs-so-b-back-paddle .rs-so-turn{transform:translate(72px,61px) rotate(12deg) scale(.92)}
@keyframes rs-so-kick{0%,100%{transform:translate(-4px,0) rotate(12deg)}20%{transform:translate(-4px,3px) rotate(96deg)}54%{transform:translate(2px,2px) rotate(74deg)}66%{transform:translate(2px,0) rotate(48deg) scaleX(.6)}90%{transform:translate(-4px,0) rotate(4deg) scaleX(.6)}}
.rs-so-b-back-paddle .rs-so-rip{animation:rs-so-drift calc(3.2s / var(--rs-speed)) linear infinite}
@keyframes rs-so-drift{0%{stroke-dashoffset:44}100%{stroke-dashoffset:0}}
.rs-so-b-back-paddle .rs-so-otter{animation:rs-so-surge calc(.8s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.56s / var(--rs-speed))}
@keyframes rs-so-surge{0%,100%{transform:translate(.6px,.4px)}50%{transform:translate(-.6px,-.4px)}}
.rs-so-b-crack-shell .rs-so-eye{animation:rs-so-blink calc(4.4s / var(--rs-speed)) linear infinite}
.rs-so-b-roll .rs-so-eye{animation:rs-so-blink calc(5s / var(--rs-speed)) linear infinite}
.rs-so-b-back-paddle .rs-so-eye{animation:rs-so-blink calc(3.2s / var(--rs-speed)) linear infinite}
@keyframes rs-so-blink{0%,18%,24%,100%{transform:scaleY(1)}20%{transform:scaleY(.1)}}
.rs-so-b-crack-shell .rs-so-rip{animation:rs-so-sway calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-so-b-roll .rs-so-rip{animation:rs-so-sway calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-so-sway{0%,100%{transform:translateX(-1.4px)}50%{transform:translateX(1.4px)}}
`;

// A flipper seen from its upper side: five toes, webbed to the tips, the outer one (on the right) the longest.
const FOOT = (
  <>
    <path
      className="rs-so-foot"
      d="M-1 0C-1.6 -5 -4.4 -9 -5 -13.2Q-3.6 -13 -2.2 -15.4Q-.6 -14.6 .8 -17.2Q2.4 -16 4 -18.6Q5.6 -17.4 7.6 -19.4C7.4 -12 3 -6 1.6 0Z"
    />
    <path
      className="rs-so-toe"
      d="M-2.8 -11.8L-1.2 -6.4M-.2 -13L.2 -7M2.6 -14.4L1.6 -7.4M5.2 -15.4L3 -8"
    />
  </>
);

// Mirrored, because it is the other foot. In the back paddle it is rolled over, so that its long outer toe
// also goes into the water first.
const FAR_FOOT = (
  <g className="rs-so-h2">
    <g className="rs-so-turn" transform="translate(66 60) rotate(-6) scale(-.92 .92)">
      {FOOT}
    </g>
  </g>
);

const NEAR_FOOT = (
  <g className="rs-so-h1">
    <g transform="translate(75.4 62) rotate(12) scale(.92)">{FOOT}</g>
  </g>
);

const FAR_ARM = (
  <g className="rs-so-u2">
    <path className="rs-so-arm rs-so-au" d="M43 57.5H55.5" />
    <g className="rs-so-e2">
      <path className="rs-so-arm" d="M55.5 57.5H69" />
      <circle className="rs-so-paw" cx="71" cy="57.5" r="4.1" />
    </g>
  </g>
);

const NEAR_ARM = (
  <g className="rs-so-u1">
    <g className="rs-so-e1">
      <path className="rs-so-arm" d="M50.5 58H64" />
      <circle className="rs-so-paw" cx="66" cy="58" r="4.1" />
    </g>
    <path className="rs-so-arm rs-so-au" d="M38 58H50.5" />
  </g>
);

// Carried by the near paw, and drawn between the two.
const SHELL = (
  <g className="rs-so-u1">
    <g className="rs-so-e1">
      <g className="rs-so-w1">
        <path
          className="rs-so-shell"
          d="M65 57C65.4 52.6 68.6 49.8 71.5 49.8C74.4 49.8 77.6 52.6 78 57C76.6 61.4 66.4 61.4 65 57Z"
        />
        <path className="rs-so-rim" d="M65.8 57.4Q71.5 60 77.2 57.4M68.2 54.6Q71.5 56 74.8 54.6" />
      </g>
    </g>
  </g>
);

const STONE = (
  <path
    className="rs-so-stone"
    d="M46.8 52.4C45.6 49.2 49 47.4 54.4 47.2C60.6 47 64.6 49 63.8 52C63 54.4 48 54.8 46.8 52.4Z"
  />
);

const SEA = (
  <path
    className="rs-so-sea"
    d="M7 66Q10 64.8 14 66t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t7 0C99 66 98.6 73 95 75.4C90 79 80 82 50 82S10 79 5 75.4C1.4 73 1 66 7 66Z"
  />
);

const ART = (
  <>
    {SEA}
    <g className="rs-so-otter">
      <path
        className="rs-so-body"
        d="M74 62C80 61.4 88 61.6 92.4 61.4Q95.6 61.8 95.2 64.6Q94.4 67.4 91 67.8C86 69.6 80 71 74 71Z"
      />
      <g className="rs-so-feet">
        <g className="rs-so-far">{FAR_FOOT}</g>
        <g className="rs-so-hem">{NEAR_FOOT}</g>
        {NEAR_FOOT}
      </g>
      <path
        className="rs-so-body"
        d="M20 60C28 54 40 50.6 52 50.4C62 50.4 71 53 76 59C79 62.4 80 66 78 69C72 76 60 78.4 48 77.4C34 76.4 22 72 20 60Z"
      />
      <path
        className="rs-so-belly rs-so-bel"
        d="M45 51C55 49.8 65 51.4 71 56C65 58.4 50 58.6 45 51Z"
      />
      <path
        className="rs-so-head"
        d="M18 60C24 56 30 54 35 52.8C37 58 35 66 30.4 73C23 70 19 66 18 60Z"
      />
      <g className="rs-so-face">
        <g className="rs-so-ears">
          <circle className="rs-so-head" cx="7.4" cy="45" r="3.4" />
          <circle className="rs-so-head" cx="36.6" cy="45" r="3.4" />
          <path className="rs-so-ln" d="M6 46.4Q5.2 45 6.2 43.6M38 46.4Q38.8 45 37.8 43.6" />
        </g>
        <path
          className="rs-so-head"
          d="M22 32C31.4 32 37.4 38 37.4 47C37.4 56 31 60.6 22 60.6C13 60.6 6.6 56 6.6 47C6.6 38 12.6 32 22 32Z"
        />
        <path className="rs-so-jaw" d="M35 56.6C32.4 59.8 27.6 61.2 22 61.2" />
        <ellipse className="rs-so-ear" cx="22" cy="45" rx="2" ry="2.5" />
        <g className="rs-so-mask">
          <path
            className="rs-so-wh"
            d="M15 52L5.4 51.6M15 54L5.6 55.6M16 56L8 59.4M29 52L38.6 51.6M29 54L38.4 55.6M28 56L36 59.4"
          />
          <g className="rs-so-eye">
            <circle className="rs-so-dark" cx="15" cy="44.2" r="2.2" />
            <circle className="rs-so-dark" cx="29" cy="44.2" r="2.2" />
          </g>
        </g>
        <g className="rs-so-muz">
          <ellipse className="rs-so-light" cx="17.8" cy="53.6" rx="5.2" ry="4.6" />
          <ellipse className="rs-so-light" cx="26.2" cy="53.6" rx="5.2" ry="4.6" />
          <path
            className="rs-so-dark"
            d="M18 48.8Q18 47 22 47T26 48.8C26 51 23.6 52.4 22 52.4S18 51 18 48.8Z"
          />
          <path className="rs-so-ln" d="M22 52.4V55M18.8 56.4Q21 56.8 22 55Q23 56.8 25.2 56.4" />
        </g>
      </g>
      <g className="rs-so-arms">
        <g className="rs-so-hem">{FAR_ARM}</g>
        <g className="rs-so-far">{FAR_ARM}</g>
        <g className="rs-so-tool rs-so-hem">{STONE}</g>
        <g className="rs-so-tool">{STONE}</g>
        <g className="rs-so-tool rs-so-hem">{SHELL}</g>
        <g className="rs-so-tool">{SHELL}</g>
        <g className="rs-so-hem">{NEAR_ARM}</g>
        {NEAR_ARM}
      </g>
    </g>
    <g className="rs-so-veil">{SEA}</g>
    <g className="rs-so-deep">{SEA}</g>
    <path className="rs-so-top" d="M7 66Q10 64.8 14 66t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t7 0" />
    <path className="rs-so-rip" d="M12 71.4H90M24 76.4H78" />
  </>
);

/**
 * Sea otter spinner. You can pick a behavior (cracking a shell / roll / back paddle) and a morph (normal /
 * white-headed / dark).
 */
export function SeaOtterSpinner(props: AnimalSpinnerProps<SeaOtterMorph, SeaOtterBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="sea-otter"
      prefix="so"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
