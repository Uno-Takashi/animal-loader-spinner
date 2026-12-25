import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Golden hamster (Mesocricetus auratus). Spec: specs/040-golden-hamster/spec.md
//
// Behaviors: wheel run (seen from the side, it runs at the bottom of a large wheel, and the wheel turns
// with its feet) / cheek pouches (seen from the front, it sits behind a dish and stuffs one pouch after
// the other). The two views are two drawings; a behavior shows one of them.
// Morphs: the colors known in Japan. The outline is the same for all.

/** Species metadata. */
export const GOLDEN_HAMSTER_INFO = {
  id: "golden-hamster",
  group: "mammals",
  nameJa: "ゴールデンハムスター",
  nameEn: "Golden hamster",
  scientificName: "Mesocricetus auratus",
  behaviors: [
    {
      id: "wheel-run",
      nameJa: "回し車で走る",
      nameEn: "Wheel run",
      descriptionJa:
        "回し車の中を自分から走る。一晩に回し車を1万回転以上回すこともあり、大きな回し車を好む。",
      descriptionEn:
        "Runs in a wheel of its own accord, on some nights for more than 10,000 turns. It prefers a large wheel.",
      cycleSeconds: 2,
    },
    {
      id: "pouch",
      nameJa: "頬袋に詰める",
      nameEn: "Stuffing its cheeks",
      descriptionJa: "頬から肩まで広がる頬袋に食べ物を詰め込む。野生では、そのまま巣穴へ運ぶ。",
      descriptionEn:
        "Stuffs food into its cheek pouches, which reach from the cheeks to the shoulders. In the wild it carries the food to its burrow in them.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "golden", nameJa: "ノーマル", nameEn: "Golden" },
    { id: "cream", nameJa: "キンクマ", nameEn: "Black-eyed cream" },
    { id: "banded", nameJa: "バンデッド", nameEn: "Golden banded" },
    { id: "sable", nameJa: "セーブル", nameEn: "Sable" },
    { id: "white", nameJa: "ホワイト（赤目）", nameEn: "Flesh-eared white" },
  ],
  spec: "040-golden-hamster",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GoldenHamsterMorph = (typeof GOLDEN_HAMSTER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GoldenHamsterBehavior = (typeof GOLDEN_HAMSTER_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["golden", "cream", "banded", "sable", "white"] as const;
const BEHAVIORS = ["wheel-run", "pouch"] as const;

// body and shade: the near and the far parts of the fur. mark: the stripe of the cheek. brow: the darker
// forehead; coats of one color have it in the body color. band and ring: only in the banded and the sable.
// inner: the inside of the ears and of the mouth, cut out in mono. edge: a rim around the whole animal, for
// the white one; in mono it parts the animal from the wheel, and the paws, the food and the dish from it.
const PALETTE: Palette<
  | "body"
  | "shade"
  | "mark"
  | "light"
  | "band"
  | "ring"
  | "brow"
  | "ear"
  | "inner"
  | "pink"
  | "eye"
  | "line"
  | "edge"
  | "wheel"
  | "disc"
  | "food"
> = {
  color: {
    body: "#d08c45",
    shade: "#b87536",
    mark: "#4a3426",
    light: "#f6ead4",
    band: "transparent",
    ring: "transparent",
    brow: "var(--rs-shade)",
    ear: "#7a6a63",
    inner: "var(--rs-pink)",
    pink: "#eba79c",
    eye: "#231a17",
    line: "#8a5426",
    edge: "transparent",
    wheel: "#5f93a8",
    disc: "#c9e0e6",
    food: "#8d9a52",
  },
  mono: {
    body: "ink",
    shade: "ink",
    mark: "paper",
    light: "ink",
    band: "ink",
    ring: "ink",
    brow: "ink",
    ear: "ink",
    inner: "paper",
    pink: "ink",
    eye: "paper",
    line: "paper",
    edge: "paper",
    wheel: "ink",
    disc: "paper",
    food: "ink",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    cream: {
      color: {
        body: "#edc48c",
        shade: "#d9ab70",
        mark: "var(--rs-body)",
        brow: "var(--rs-body)",
        light: "#faeacb",
        line: "#a87c46",
      },
      mono: { mark: "ink" },
    },
    banded: { color: { band: "#fbf5ea", light: "#fbf5ea" } },
    sable: {
      color: {
        body: "#51474a",
        shade: "#413839",
        mark: "var(--rs-body)",
        brow: "var(--rs-body)",
        light: "#5d5254",
        ring: "#e8d9be",
        line: "#a3928c",
      },
      mono: { mark: "ink", ring: "paper", eye: "ink" },
    },
    white: {
      color: {
        body: "#fbf6ee",
        shade: "#e6ddd1",
        mark: "var(--rs-body)",
        brow: "var(--rs-body)",
        light: "#fffdf9",
        ear: "#efb3a8",
        eye: "#c94a58",
        line: "#b8a99b",
        edge: "#b9aa9c",
      },
      mono: { mark: "ink" },
    },
  },
};

// Wheel run: the wheel turns 180 degrees in 2 s, a whole number of ribs. A foot is turned about the hub of
// the wheel. It stands for the first 40 % of a stride of 0.5 s and turns 18 degrees, exactly as far as the
// wheel, so it does not slide. The keyframes of a leg (fore, hind) have the times of those of its foot, and
// turn and stretch it so that its end stays on the ankle: a change of one needs the other.
//
// Cheek pouches: the arms turn at the elbow and are stretched so that the paws go straight up and down
// with the food. The food is taken in from the top in three pushes, each while the mouth is open.
const CSS = `
.rs-gh-body{fill:var(--rs-body)}
.rs-gh-shade{fill:var(--rs-shade)}
.rs-gh-light{fill:var(--rs-light)}
.rs-gh-band{fill:var(--rs-band)}
.rs-gh-brow{fill:var(--rs-brow)}
.rs-gh-ring{fill:var(--rs-ring)}
.rs-gh-ear{fill:var(--rs-ear)}
.rs-gh-inner{fill:var(--rs-inner)}
.rs-gh-pink{fill:var(--rs-pink)}
.rs-gh-eye{fill:var(--rs-eye)}
.rs-gh-food{fill:var(--rs-food)}
.rs-gh-glint{fill:var(--rs-disc)}
.rs-gh-disc{fill:var(--rs-disc);stroke:var(--rs-wheel);stroke-width:4.4}
.rs-gh-prop{fill:var(--rs-wheel)}
.rs-gh-rib,.rs-gh-ln,.rs-gh-mark,.rs-gh-toe,.rs-gh-fur,.rs-gh-seam,.rs-gh-hem{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-gh-rib{stroke:var(--rs-wheel);stroke-width:2.2}
.rs-gh-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-gh-mark{stroke:var(--rs-mark);stroke-width:3.2}
.rs-gh-toe{stroke:var(--rs-pink);stroke-width:2.6}
.rs-gh-fur{stroke:var(--rs-body);stroke-width:10}
.rs-gh-seam{stroke:var(--rs-line);stroke-width:12}
.rs-gh-hem{stroke:var(--rs-edge);stroke-width:4.6}
.rs-gh-edge path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.4}
.rs-gh-b-wheel-run .rs-gh-sit,.rs-gh-b-pouch .rs-gh-run{display:none}
.rs-gh-spin,.rs-gh-ff{transform-origin:50px 47px}
.rs-gh-ff{transform:rotate(-16deg)}
.rs-gh-fl{transform-origin:59.5px 70px;transform:scale(1,1.29)}
.rs-gh-hl{transform-origin:38px 69px;transform:rotate(10deg) scale(1,1.15)}
.rs-gh-hh{transform-origin:53.5px 86.2px}
.rs-gh-p1,.rs-gh-p2{transform-origin:44px 52px}
.rs-gh-arm{transform-origin:30px 76px;transform:rotate(-46deg) scale(1.15,1)}
.rs-gh-dish,.rs-gh-food{stroke:var(--rs-edge);stroke-width:1.6;paint-order:stroke}
.rs-gh-bite{transform-origin:50px 53px;transform:scaleY(0)}
.rs-gh-b-wheel-run .rs-gh-spin{animation:rs-gh-turn calc(2s / var(--rs-speed)) linear infinite}
.rs-gh-b-wheel-run .rs-gh-trunk{animation:rs-gh-bob calc(.25s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-wheel-run .rs-gh-fl{animation:rs-gh-fore calc(.5s / var(--rs-speed)) linear infinite}
.rs-gh-b-wheel-run .rs-gh-ff{animation:rs-gh-foot calc(.5s / var(--rs-speed)) linear infinite}
.rs-gh-b-wheel-run .rs-gh-hl{animation:rs-gh-hind calc(.5s / var(--rs-speed)) linear infinite}
.rs-gh-b-wheel-run .rs-gh-hh{animation:rs-gh-heel calc(.5s / var(--rs-speed)) linear infinite}
.rs-gh-b-wheel-run .rs-gh-alt .rs-gh-j{animation-delay:calc(-.25s / var(--rs-speed))}
.rs-gh-b-pouch .rs-gh-head,.rs-gh-b-pouch .rs-gh-face{animation:rs-gh-bow calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-pouch .rs-gh-p1{animation:rs-gh-fill1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-pouch .rs-gh-p2{animation:rs-gh-fill2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-pouch .rs-gh-arm{animation:rs-gh-reach calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-pouch .rs-gh-bite{animation:rs-gh-push calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gh-b-pouch .rs-gh-jaw{animation:rs-gh-gape calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gh-turn{0%{transform:rotate(0deg)}100%{transform:rotate(180deg)}}
@keyframes rs-gh-bob{0%,100%{transform:translateY(.5px)}50%{transform:translateY(-.6px)}}
@keyframes rs-gh-fore{0%,100%{transform:rotate(-27deg) scale(1,1.24)}20%{transform:rotate(-.8deg) scale(1,1.29)}40%{transform:rotate(22deg) scale(1,1.51)}60%{transform:rotate(17deg) scale(1,1.13)}80%{transform:rotate(-12deg) scale(1,1.03)}}
@keyframes rs-gh-foot{0%,100%{transform:rotate(-25deg) scale(1)}40%{transform:rotate(-7deg) scale(1)}60%{transform:rotate(-11.4deg) scale(.92)}80%{transform:rotate(-20.6deg) scale(.94)}}
@keyframes rs-gh-hind{0%,100%{transform:rotate(-15deg) scale(1,1.35)}20%{transform:rotate(10deg) scale(1,1.15)}40%{transform:rotate(29deg) scale(1,.84)}60%{transform:rotate(6deg) scale(1,.63)}80%{transform:rotate(-13deg) scale(1,.97)}}
@keyframes rs-gh-heel{0%,20%,100%{transform:rotate(0deg)}40%,60%{transform:rotate(26deg)}80%{transform:rotate(8.5deg)}}
@keyframes rs-gh-bow{0%,2%,37%,39%,100%{transform:translateY(1px)}10%,27%,47%,74%{transform:translateY(0px)}83%,91%{transform:translateY(7px)}}
@keyframes rs-gh-fill1{0%,12%,92%,100%{transform:scale(.66)}20%{transform:scale(.84)}28%,79%{transform:scale(1)}}
@keyframes rs-gh-fill2{0%,49%,92%,100%{transform:scale(.66)}57%{transform:scale(.84)}65%,79%{transform:scale(1)}}
@keyframes rs-gh-reach{0%,2%,37%,39%,84%,100%{transform:rotate(41deg) scale(1.08,1)}6%,43%{transform:rotate(-7deg) scale(.81,1)}10%,12%,47%,49%{transform:rotate(-42deg) scale(1.09,1)}19%,29%,56%,75%{transform:rotate(-49deg) scale(1.22,1)}26%,63%{transform:rotate(-52deg) scale(1.3,1)}}
@keyframes rs-gh-push{0%,2%,37%,39%,100%{transform:translateY(26px) scale(1,.9)}6%,43%{transform:translateY(13px) scale(1,1)}10%,12%,47%,49%{transform:translateY(0px) scale(1,1)}16%,53%{transform:translateY(0px) scale(1,.66)}21%,58%{transform:translateY(0px) scale(1,.33)}26%,63%{transform:translateY(0px) scale(1,0)}28%,65%{transform:translateY(26px) scale(1,0)}}
@keyframes rs-gh-gape{0%,8%,27%,31%,45%,64%,68%,100%{transform:translateY(0px)}12%,18%,23%,49%,55%,60%{transform:translateY(4px)}16%,21%,29%,53%,58%,66%{transform:translateY(2px)}}
`;

// A foreleg and a hind leg, used for the near and the far side: the leg hangs from its joint, the foot is
// drawn at the lowest point of the wheel.
const FORE = (
  <>
    <path
      className="rs-gh-j rs-gh-fl"
      d="M56 68H63C62.5 74 61.5 78 61 80.5H58C57.5 77 56.5 73 56 68Z"
    />
    <g className="rs-gh-j rs-gh-ff">
      <path
        className="rs-gh-pink"
        d="M48 83.5C48.5 82.5 50.5 83 51.5 83.5C53 84 54.5 85 54 86H49C48 86 47.5 84.5 48 83.5Z"
      />
    </g>
  </>
);
const HIND = (
  <>
    <g transform="rotate(34 50 47)">
      <g className="rs-gh-j rs-gh-ff">
        <path
          className="rs-gh-j rs-gh-hh rs-gh-pink"
          d="M45 83C45.5 81.5 48 81.5 49 83C51.5 83.5 55.5 84 55 86H46.5C45 86 44.5 84.5 45 83Z"
        />
      </g>
    </g>
    <path
      className="rs-gh-j rs-gh-hl"
      d="M31.5 65H44.5C45 71.5 41 74.5 40 78C39.5 79.5 36.5 79.5 36 78C35.5 74.5 31.5 71.5 31.5 65Z"
    />
  </>
);

const TRUNK = (
  <path d="M73 72C74 68.5 69.5 63 64 60C57.5 57 50 55.5 43 56.5C34.5 58 28 64 28 71C28 77.5 33 81 39 81.5C46 82 53 81.5 58 80.5C63 80 68.5 79 71 76.5C72.5 75 73 73.5 73 72Z" />
);

const EAR = (
  <path d="M59 64.5C55.5 64 53 61.5 53 58C53.5 55.5 56 54.5 58.5 55.5C61.5 57.5 62 61.5 59 64.5Z" />
);

const RUN = (
  <g className="rs-gh-run">
    <path className="rs-gh-rib" d="M38 84L30 96.5H70L62 84" />
    <circle className="rs-gh-disc" cx="50" cy="47" r="41.3" />
    <g className="rs-gh-spin">
      <path className="rs-gh-rib" d="M50 7V87M15.5 27L84.5 67M15.5 67L84.5 27" />
    </g>
    <circle className="rs-gh-prop" cx="50" cy="47" r="5.4" />
    <g transform="rotate(-6 50 47)">
      <g className="rs-gh-edge rs-gh-trunk">
        {TRUNK}
        {EAR}
      </g>
      <g className="rs-gh-shade" transform="rotate(-4 50 47)">
        {FORE}
        <g className="rs-gh-alt">{HIND}</g>
      </g>
      <g className="rs-gh-trunk">
        <path className="rs-gh-toe" d="M31 77C28 77.5 26 76.5 25 75" />
        <g className="rs-gh-body">{TRUNK}</g>
        <path
          className="rs-gh-band"
          d="M45.5 56.5C48.5 56 51.5 56.5 54.5 57C53 64 53.5 72 55.5 81C52 81.5 49 81.5 45.5 81.5C47 73 47 64 45.5 56.5Z"
        />
        <path
          className="rs-gh-light"
          d="M73 71.5C70 70.5 66.5 71 64.5 73C62 75.5 60.5 77.5 56 78C50 78.5 43 78 37 79.5L36.5 81C46 82 53 81.5 58 80.5C63 80 68.5 79 71 76.5C72.5 75 73 73.5 73 71.5Z"
        />
      </g>
      <g className="rs-gh-body">
        <g className="rs-gh-alt">{FORE}</g>
        {HIND}
      </g>
      <g className="rs-gh-trunk">
        <path className="rs-gh-ln" d="M43 76C45.5 72 45 68 42 65.5" />
        <path className="rs-gh-mark" d="M58.5 67C60.5 71 59.5 75 57 78" />
        <g className="rs-gh-ear">{EAR}</g>
        <path
          className="rs-gh-inner"
          d="M58 62.5C56 62 55 60 55 58.5C55 57 56.5 57 57.5 57.5C59 58.5 59 61 58 62.5Z"
        />
        <circle className="rs-gh-ring" cx="65.5" cy="66.5" r="2.7" />
        <circle className="rs-gh-eye" cx="65.5" cy="66.5" r="1.8" />
        <circle className="rs-gh-glint" cx="66" cy="66" r=".6" />
        <circle className="rs-gh-pink" cx="73" cy="70.5" r="1.3" />
        <path className="rs-gh-ln" d="M72 74C71 75 69.5 75 68.5 74" />
      </g>
    </g>
  </g>
);

// The dish hides the paws while they take up the food.
const TORSO = (
  <path d="M50 42C65 42 77 56 80 72C82 85 74 93 50 93C26 93 18 85 20 72C23 56 35 42 50 42Z" />
);
const SKULL = (
  <path d="M50 14C63 14 73 21 77 32C80.5 42 80 52 73 58C67 62.5 58 64 50 64C42 64 33 62.5 27 58C20 52 19.5 42 23 32C27 21 37 14 50 14Z" />
);
const POUCH = (
  <path d="M36 28C27 27 19.5 31.5 15 39C9.5 47 5 56.5 7.5 65.5C11 75 22 78.5 31.5 76.5C41.5 74 47 67 47 56Z" />
);
const EAR_FRONT = <path d="M24 31C17.5 28 15 21.5 17.5 16.5C19.5 12.5 26.5 12.5 32.5 19Z" />;
const ARM = (
  <>
    <path className="rs-gh-seam" d="M30 76H44" />
    <path className="rs-gh-fur" d="M30 76H44" />
    <path className="rs-gh-hem" d="M47 72.5H50M47 75H51M47 77.5H51M47 80H50" />
    <path className="rs-gh-toe" d="M47 72.5H50M47 75H51M47 77.5H51M47 80H50" />
  </>
);

// What a side of the head has. The other side is its mirror image.
const FACE = (
  <>
    <path className="rs-gh-inner" d="M25 27.5C21 25 19 21 20 18.5C21 16.5 26 17 29.5 20.5Z" />
    <g className="rs-gh-face">
      <circle className="rs-gh-ring" cx="35.5" cy="40" r="6.5" />
      <circle className="rs-gh-eye" cx="35.5" cy="40" r="4" />
      <circle className="rs-gh-glint" cx="36.5" cy="38" r="1.4" />
      <path className="rs-gh-ln" d="M34.5 49L27 47M34.5 51.5L27.5 52.5" />
    </g>
  </>
);
const CHEEK = (
  <>
    <path className="rs-gh-mark" d="M20.5 46C16.5 53 16.5 61 21 67" />
    <path className="rs-gh-ln" d="M18 73C29 77.5 42 72 45.5 61.5" />
  </>
);
const HEAD = (
  <>
    <g className="rs-gh-p1">{POUCH}</g>
    <g transform="matrix(-1 0 0 1 100 0)">
      <g className="rs-gh-p2">{POUCH}</g>
    </g>
    {SKULL}
  </>
);
const FOOT = <rect className="rs-gh-pink" x="14" y="86.5" width="18" height="9" rx="4.5" />;

const SIT = (
  <g className="rs-gh-sit">
    <g className="rs-gh-edge">
      {TORSO}
      <g className="rs-gh-head">
        {EAR_FRONT}
        <g transform="matrix(-1 0 0 1 100 0)">{EAR_FRONT}</g>
        {HEAD}
      </g>
    </g>
    {FOOT}
    <g transform="matrix(-1 0 0 1 100 0)">{FOOT}</g>
    <g className="rs-gh-shade">{TORSO}</g>
    <path
      className="rs-gh-band"
      d="M24 60C21 65 19.5 70.5 19.5 77Q34 83 50 83T80.5 77C80.5 70.5 79 65 76 60Z"
    />
    <ellipse className="rs-gh-light" cx="50" cy="74" rx="21" ry="19" />
    <g className="rs-gh-head">
      <g className="rs-gh-ear">
        {EAR_FRONT}
        <g transform="matrix(-1 0 0 1 100 0)">{EAR_FRONT}</g>
      </g>
      <g className="rs-gh-body">{HEAD}</g>
      <g className="rs-gh-p1">{CHEEK}</g>
      {FACE}
      <g transform="matrix(-1 0 0 1 100 0)">
        <g className="rs-gh-p2">{CHEEK}</g>
        {FACE}
      </g>
      <g className="rs-gh-face">
        <path
          className="rs-gh-brow"
          d="M40 16C46 14.5 54 14.5 60 16C59 21.5 54.5 27 50 30.5C45.5 27 41 21.5 40 16Z"
        />
        <path className="rs-gh-inner" d="M44 51H56C56.5 55 54 57 50 57C46 57 43.5 55 44 51Z" />
        <path
          className="rs-gh-light rs-gh-jaw"
          d="M42.5 51H57.5C58.5 55 55 58 50 58C45 58 41.5 55 42.5 51Z"
        />
        <path
          className="rs-gh-light"
          d="M50 42.5C57 42.5 63.5 46 63.5 50.5C63.5 55.5 53 55.5 50 52.5C47 55.5 36.5 55.5 36.5 50.5C36.5 46 43 42.5 50 42.5Z"
        />
        <path
          className="rs-gh-pink"
          d="M47 44.5C48 43.5 52 43.5 53 44.5C53 46.5 51.5 48 50 48C48.5 48 47 46.5 47 44.5Z"
        />
        <path
          className="rs-gh-ln"
          d="M50 48V51.5M44.5 52.5C46.5 54.5 49 54 50 51.5C51 54 53.5 54.5 55.5 52.5"
        />
      </g>
    </g>
    <rect className="rs-gh-food rs-gh-bite" x="45" y="53.5" width="10" height="16" rx="5" />
    <g className="rs-gh-arm">{ARM}</g>
    <g transform="matrix(-1 0 0 1 100 0)">
      <g className="rs-gh-arm">{ARM}</g>
    </g>
    <rect className="rs-gh-food" x="38" y="79" width="14" height="9" rx="4.5" />
    <rect className="rs-gh-food" x="48" y="77.5" width="14" height="9" rx="4.5" />
    <path
      className="rs-gh-prop rs-gh-dish"
      d="M30 81.5H70Q73 82 71.5 86L68 94Q67 96.5 64 96.5H36Q33 96.5 32 94L28.5 86Q27 82 30 81.5Z"
    />
  </g>
);

const ART = (
  <>
    {RUN}
    {SIT}
  </>
);

/**
 * Golden hamster spinner. You can pick a behavior (wheel run / cheek pouches) and a morph (golden /
 * black-eyed cream / golden banded / sable / flesh-eared white).
 */
export function GoldenHamsterSpinner(
  props: AnimalSpinnerProps<GoldenHamsterMorph, GoldenHamsterBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="golden-hamster"
      prefix="gh"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
