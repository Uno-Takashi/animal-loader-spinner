import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Giant panda (Ailuropoda melanoleuca). Spec: specs/045-giant-panda/spec.md
//
// Sitting on the ground, its body seen from the left side and its face turned to the viewer: the roll reads
// in profile, and both ears and both eye patches are visible.
// Behaviors: eating bamboo (chews, jerks the stem, pulls it out of the mouth and brings it back) /
// somersault (rocks back, then rolls head over heels and sits again; the view follows it).
// Morphs: the black and white one, the brown one of the Qinling Mountains, and the white one of Wolong.

/** Species metadata. */
export const GIANT_PANDA_INFO = {
  id: "giant-panda",
  group: "mammals",
  nameJa: "ジャイアントパンダ",
  nameEn: "Giant panda",
  scientificName: "Ailuropoda melanoleuca",
  behaviors: [
    {
      id: "eat-bamboo",
      nameJa: "竹を食べる",
      nameEn: "Eating bamboo",
      descriptionJa: "座って前足で竹を口へ運ぶ。かみながら、つかんだ茎を前足で動かして折り取る。",
      descriptionEn:
        "Sits and brings bamboo to its mouth with its paws. While it bites, it jerks the stem with its paws to break it.",
      cycleSeconds: 4.4,
    },
    {
      id: "somersault",
      nameJa: "でんぐり返し",
      nameEn: "Somersault",
      descriptionJa:
        "頭から転がって一回転する。遊びのひとつで、ほかのパンダを遊びに誘うときにも見られる。",
      descriptionEn:
        "Rolls head over heels. It is a form of play, and also a way to get another panda to play.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "白黒（ノーマル）", nameEn: "Black and white" },
    { id: "brown", nameJa: "茶色（秦嶺）", nameEn: "Brown (Qinling)" },
    { id: "white", nameJa: "白（臥龍）", nameEn: "White (Wolong)" },
  ],
  spec: "045-giant-panda",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GiantPandaMorph = (typeof GIANT_PANDA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GiantPandaBehavior = (typeof GIANT_PANDA_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "brown", "white"] as const;
const BEHAVIORS = ["eat-bamboo", "somersault"] as const;

// mark: the ears, the band over the shoulders and the legs. far: the legs of the far side. edge: a rim
// around the whole animal, because half of it is close to the color of a light page and half to a dark one.
const PALETTE: Palette<
  | "body"
  | "mark"
  | "far"
  | "edge"
  | "patch"
  | "muzzle"
  | "nose"
  | "eye"
  | "glint"
  | "mouth"
  | "pad"
  | "hem"
  | "stem"
  | "leaf"
  | "ground"
> = {
  color: {
    body: "#f6f2ea",
    mark: "#38353c",
    far: "#29262c",
    edge: "#928c90",
    patch: "var(--rs-mark)",
    muzzle: "#ece5d9",
    nose: "#2a262b",
    eye: "#131013",
    glint: "#ffffff",
    mouth: "#b5525c",
    pad: "#8b838c",
    hem: "#5f5a64",
    stem: "#6f9e3f",
    leaf: "#86b84c",
    ground: "#8fae6a",
  },
  mono: {
    body: "paper",
    mark: "ink",
    far: "ink",
    edge: "ink",
    patch: "ink",
    muzzle: "paper",
    nose: "ink",
    eye: "paper",
    glint: "ink",
    mouth: "paper",
    pad: "paper",
    hem: "paper",
    stem: "ink",
    leaf: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    brown: {
      color: {
        body: "#f3e8d4",
        mark: "#8a6244",
        far: "#6f4d35",
        edge: "#a08a75",
        muzzle: "#e5d6bd",
        pad: "#c2a288",
        hem: "#b08a69",
      },
    },
    white: {
      color: {
        body: "#fbf8f2",
        mark: "#dcc3a0",
        far: "#c4a985",
        edge: "#a99c8c",
        patch: "transparent",
        muzzle: "#efe8dc",
        nose: "#e39a98",
        eye: "#b95c62",
        mouth: "#c9636a",
        pad: "#eab4a8",
        hem: "#bfa27c",
      },
      mono: { patch: "paper", eye: "ink", glint: "paper" },
    },
  },
};

// The outline is drawn twice: first with a stroke in the color of the rim, then in its colors.
// Both forelegs bend at the shoulder and at the elbow so that the paws keep their place on the stem.
// The somersault was worked out from the outline: at each keyframe the body stands as high as the lowest
// point of its trunk, skull and hind legs asks for, and the ground passes by as far as the body has rolled,
// so that nothing slides. The paws are set on the ground, travel with it until the crown carries the weight,
// and then hold the shins; each ear folds toward the skull as far as the ground asks for.
const CSS = `
.rs-gp-w{fill:var(--rs-body)}
.rs-gp-k{fill:var(--rs-mark)}
.rs-gp-limb,.rs-gp-ln,.rs-gp-cane,.rs-gp-ground{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-gp-limb{stroke:var(--rs-mark);stroke-width:13.5}
.rs-gp-far .rs-gp-limb{stroke:var(--rs-far)}
.rs-gp-far .rs-gp-k{fill:var(--rs-far)}
.rs-gp-edge path,.rs-gp-edge ellipse,.rs-gp-edge circle{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.2}
.rs-gp-edge .rs-gp-limb{fill:none;stroke:var(--rs-edge);stroke-width:15.7}
.rs-gp-band{stroke:var(--rs-mark);stroke-width:.8}
.rs-gp-hem .rs-gp-k{stroke:var(--rs-hem);stroke-width:2.2}
.rs-gp-hem .rs-gp-limb,.rs-gp-limb.rs-gp-hem{stroke:var(--rs-hem);stroke-width:15.7}
.rs-gp-patch{fill:var(--rs-patch)}
.rs-gp-muzzle{fill:var(--rs-muzzle)}
.rs-gp-nose{fill:var(--rs-nose)}
.rs-gp-ln{stroke:var(--rs-nose);stroke-width:1.3}
.rs-gp-eye{fill:var(--rs-eye)}
.rs-gp-glint{fill:var(--rs-glint)}
.rs-gp-pad{fill:var(--rs-pad)}
.rs-gp-mouth{fill:var(--rs-mouth);stroke:var(--rs-nose);stroke-width:1.2;transform-origin:37px 40.4px;transform:scaleY(0)}
.rs-gp-cane{stroke:var(--rs-stem);stroke-width:4.4}
.rs-gp-node{stroke:var(--rs-leaf);stroke-width:1.8}
.rs-gp-leaf{fill:var(--rs-leaf)}
.rs-gp-ground{stroke:var(--rs-ground);stroke-width:2;display:none}
.rs-gp-b-somersault .rs-gp-ground{display:inline;stroke-dasharray:15.8 8.4 4.2 10.5 8.4 5.2}
.rs-gp-b-somersault .rs-gp-bamboo,.rs-gp-b-somersault .rs-gp-front{display:none}
.rs-gp-all{transform-origin:52px 62px}
.rs-gp-head{transform-origin:46px 46px}
.rs-gp-a1{transform-origin:57px 60px}
.rs-gp-a2{transform-origin:39.4px 67px}
.rs-gp-f1{transform-origin:43px 60px}
.rs-gp-f2{transform-origin:30.2px 71.2px}
.rs-gp-l1{transform-origin:62px 80px}
.rs-gp-l2{transform-origin:58px 80px}
.rs-gp-blink{transform-origin:38px 29.5px}
.rs-gp-ea{transform-origin:28.7px 19.1px}
.rs-gp-eb{transform-origin:55.1px 19px}
.rs-gp-b-somersault .rs-gp-a1{transform:rotate(-57deg)}
.rs-gp-b-somersault .rs-gp-a2{transform:rotate(50deg)}
.rs-gp-b-somersault .rs-gp-f1{transform:rotate(-63deg)}
.rs-gp-b-somersault .rs-gp-f2{transform:rotate(51deg)}
.rs-gp-b-eat-bamboo .rs-gp-jaw{animation:rs-gp-jaw calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-mouth{animation:rs-gp-gape calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-bamboo{animation:rs-gp-stem calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-a1{animation:rs-gp-na calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-a2{animation:rs-gp-nb calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-f1{animation:rs-gp-fa calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-f2{animation:rs-gp-fb calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-head{animation:rs-gp-nod calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-eat-bamboo .rs-gp-blink{animation:rs-gp-wink calc(4.4s / var(--rs-speed)) ease-in-out infinite}
.rs-gp-b-somersault .rs-gp-all{animation:rs-gp-roll calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-ground{animation:rs-gp-pass calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-head{animation:rs-gp-chin calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-l1,.rs-gp-b-somersault .rs-gp-l2{animation:rs-gp-tuck calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-ea{animation:rs-gp-ea calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-eb{animation:rs-gp-eb calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-a1{animation:rs-gp-ra1 calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-a2{animation:rs-gp-ra2 calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-f1{animation:rs-gp-rf1 calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-f2{animation:rs-gp-rf2 calc(4s / var(--rs-speed)) linear infinite}
.rs-gp-b-somersault .rs-gp-blink{animation:rs-gp-wink calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gp-jaw{0%,15.9%,31.8%,47.7%,76.1%,89.8%,92%,100%{transform:translateY(0px)}6.8%,22.7%,38.6%,81.8%,95.5%{transform:translateY(2.6px)}}
@keyframes rs-gp-gape{0%,15.9%,31.8%,47.7%,76.1%,89.8%,92%,100%{transform:scaleY(0)}6.8%,22.7%,38.6%,81.8%,95.5%{transform:scaleY(1)}}
@keyframes rs-gp-stem{0%,52.3%,68.6%,93.2%,100%{transform:translate(0px,0px)}56.8%,65%{transform:translate(-1.6px,3.4px)}60.9%{transform:translate(.4px,-.6px)}77.3%,84.1%{transform:translate(-3.5px,6.5px)}}
@keyframes rs-gp-na{0%,52.3%,68.6%,93.2%,100%{transform:rotate(0deg)}56.8%,65%{transform:rotate(-1.2deg)}60.9%{transform:rotate(.1deg)}77.3%,84.1%{transform:rotate(1.9deg)}}
@keyframes rs-gp-nb{0%,52.3%,68.6%,93.2%,100%{transform:rotate(0deg)}56.8%,65%{transform:rotate(-7.5deg)}60.9%{transform:rotate(1.7deg)}77.3%,84.1%{transform:rotate(-21.5deg)}}
@keyframes rs-gp-fa{0%,52.3%,68.6%,93.2%,100%{transform:rotate(0deg)}56.8%,65%{transform:rotate(.8deg)}60.9%{transform:rotate(-.2deg)}77.3%,84.1%{transform:rotate(7deg)}}
@keyframes rs-gp-fb{0%,52.3%,68.6%,93.2%,100%{transform:rotate(0deg)}56.8%,65%{transform:rotate(-11.9deg)}60.9%{transform:rotate(2.4deg)}77.3%,84.1%{transform:rotate(-31.3deg)}}
@keyframes rs-gp-nod{0%,15.9%,31.8%,47.7%,60.9%,68.6%,93.2%,100%{transform:rotate(0deg)}6.8%,22.7%,38.6%{transform:rotate(1deg)}56.8%,65%{transform:rotate(-2deg)}77.3%{transform:rotate(7deg)}85.2%{transform:rotate(6deg)}}
@keyframes rs-gp-wink{0%,25%,29.5%,75%,80.7%,100%{transform:scaleY(1)}27.3%,77.3%{transform:scaleY(.1)}}
@keyframes rs-gp-roll{0%,18.8%{transform:translate(0px,0px) rotate(0deg)}25.5%{transform:translate(.5px,-2.1px) rotate(10deg)}27.8%{transform:translate(2px,-2.5px) rotate(12deg)}30%{transform:translate(3px,-1.3px) rotate(6deg)}34.5%{transform:translate(4px,-.3px) rotate(-23deg)}36.8%{transform:translate(3.5px,-1.2px) rotate(-38deg)}39%{transform:translate(2.5px,-4.2px) rotate(-57deg)}41.2%{transform:translate(1.5px,-7.4px) rotate(-75deg)}43.5%{transform:translate(.5px,-9px) rotate(-90deg)}48%{transform:translate(-2px,-9px) rotate(-119deg)}52.5%{transform:translate(-4.5px,-4.7px) rotate(-154deg)}54.8%{transform:translate(-5px,-1px) rotate(-173deg)}57%{transform:translate(-5px,3.8px) rotate(-194deg)}59.2%{transform:translate(-5px,2.6px) rotate(-217deg)}61.5%{transform:translate(-5px,1.3px) rotate(-240deg)}63.7%{transform:translate(-5px,-1.7px) rotate(-263deg)}66%{transform:translate(-5px,-5.7px) rotate(-286deg)}68.2%{transform:translate(-4px,-7.2px) rotate(-307deg)}70.5%{transform:translate(-2px,-5.9px) rotate(-329deg)}72.8%{transform:translate(-.5px,-2.3px) rotate(-349deg)}75%{transform:translate(0px,-.4px) rotate(-362deg)}77.2%{transform:translate(0px,-2.4px) rotate(-367deg)}79.5%{transform:translate(0px,-2.9px) rotate(-368deg)}81.8%{transform:translate(0px,-.8px) rotate(-363deg)}84%{transform:translate(0px,-.2px) rotate(-359deg)}100%{transform:translate(0px,0px) rotate(-360deg)}}
@keyframes rs-gp-pass{0%{stroke-dashoffset:0}18.8%{stroke-dashoffset:0}25.5%{stroke-dashoffset:5}27.8%{stroke-dashoffset:5}30%{stroke-dashoffset:0}34.5%{stroke-dashoffset:-16}36.8%{stroke-dashoffset:-24}39%{stroke-dashoffset:-33}41.2%{stroke-dashoffset:-44}43.5%{stroke-dashoffset:-53}48%{stroke-dashoffset:-70}52.5%{stroke-dashoffset:-90}54.8%{stroke-dashoffset:-101}57%{stroke-dashoffset:-111}59.2%{stroke-dashoffset:-122}61.5%{stroke-dashoffset:-134}63.7%{stroke-dashoffset:-146}66%{stroke-dashoffset:-159}68.2%{stroke-dashoffset:-174}70.5%{stroke-dashoffset:-190}72.8%{stroke-dashoffset:-204}75%{stroke-dashoffset:-211}77.2%{stroke-dashoffset:-214}79.5%{stroke-dashoffset:-214}81.8%{stroke-dashoffset:-212}84%{stroke-dashoffset:-209}100%{stroke-dashoffset:-210}}
@keyframes rs-gp-chin{0%,100%{transform:translate(0px,0px) rotate(0deg)}8.8%{transform:translate(0px,0px) rotate(4deg)}20%{transform:translate(0px,0px) rotate(-2deg)}22.5%{transform:translate(0px,.8px) rotate(-6deg)}27.5%{transform:translate(1px,4.2px) rotate(-17deg)}30%{transform:translate(1px,5.8px) rotate(-20deg)}32.5%{transform:translate(1px,8.3px) rotate(-24deg)}37.5%{transform:translate(3px,16.4px) rotate(-43deg)}40%,62.5%{transform:translate(3px,17px) rotate(-45deg)}66.2%{transform:translate(2px,13.9px) rotate(-37deg)}73.8%{transform:translate(0px,1.5px) rotate(-4deg)}78.8%{transform:translate(0px,0px) rotate(-5deg)}85%{transform:translate(0px,0px) rotate(3deg)}}
@keyframes rs-gp-tuck{0%,17.5%,75%,100%{transform:translate(0px,0px) rotate(0deg)}27.5%,60%{transform:translate(8px,-3px) rotate(10deg)}}
@keyframes rs-gp-ea{0%,34.5%,54.8%,100%{transform:rotate(-48deg) scaleY(1) rotate(48deg)}41.2%{transform:rotate(-48deg) scaleY(.4) rotate(48deg)}45.8%,48%{transform:rotate(-48deg) scaleY(.3) rotate(48deg)}52.5%{transform:rotate(-48deg) scaleY(.9) rotate(48deg)}}
@keyframes rs-gp-eb{0%,45.8%,61.5%,100%{transform:rotate(47deg) scaleY(1) rotate(-47deg)}52.5%{transform:rotate(47deg) scaleY(.2) rotate(-47deg)}57%{transform:rotate(47deg) scaleY(.4) rotate(-47deg)}}
@keyframes rs-gp-ra1{0%,21%,100%{transform:rotate(-57deg)}23.2%{transform:rotate(-55deg)}27.8%{transform:rotate(-37deg)}34.5%{transform:rotate(4.3deg)}36.8%{transform:rotate(-23.4deg)}39%{transform:rotate(-33.2deg)}41.2%{transform:rotate(-41deg)}45.8%{transform:rotate(-71deg)}48%{transform:rotate(-78deg)}66%{transform:rotate(-77deg)}75%{transform:rotate(-58deg)}}
@keyframes rs-gp-ra2{0%,21%,72.8%,100%{transform:rotate(50deg)}23.2%{transform:rotate(47deg)}25.5%{transform:rotate(36deg)}27.8%{transform:rotate(19deg)}30%{transform:rotate(-3deg)}34.5%{transform:rotate(-53.7deg)}36.8%{transform:rotate(3.3deg)}39%{transform:rotate(18deg)}43.5%,61.5%{transform:rotate(31deg)}}
@keyframes rs-gp-rf1{0%,21%,75%,100%{transform:rotate(-63deg)}23.2%{transform:rotate(-59deg)}32.2%{transform:rotate(-5deg)}34.5%{transform:rotate(1.3deg)}36.8%{transform:rotate(-12.4deg)}39%{transform:rotate(-22.7deg)}41.2%{transform:rotate(-32deg)}45.8%{transform:rotate(-65deg)}48%,66%{transform:rotate(-71deg)}}
@keyframes rs-gp-rf2{0%,21%,75%,100%{transform:rotate(51deg)}23.2%{transform:rotate(48deg)}25.5%{transform:rotate(39deg)}27.8%{transform:rotate(23deg)}32.2%{transform:rotate(-14deg)}34.5%{transform:rotate(-23deg)}36.8%{transform:rotate(16.1deg)}39%{transform:rotate(36.5deg)}43.5%{transform:rotate(43deg)}48%{transform:rotate(32deg)}61.5%{transform:rotate(31deg)}}
`;

// Everything that shows in the outline, drawn once as the rim and once in its colors.
const FAR = (
  <g className="rs-gp-far">
    <g className="rs-gp-l2">
      <path className="rs-gp-limb" d="M58 81L25 83.5" />
      <ellipse className="rs-gp-k" cx="19.5" cy="81" rx="6" ry="8.6" />
    </g>
    <g className="rs-gp-f1">
      <path className="rs-gp-limb" d="M43 60L30.2 71.2" />
      <g className="rs-gp-f2">
        <path className="rs-gp-limb" d="M30.2 71.2L12.5 62" />
      </g>
    </g>
  </g>
);

const TORSO = (
  <path
    className="rs-gp-w"
    d="M38 48C44 40 54 36.5 62 38.5C75 42 84 58 84 73C84 85 76 91 64 91C58 91 51 91 47 91C38 90.5 34.5 81 34.5 70C33.5 60 34.5 53 38 48Z"
  />
);

const LEG = (
  <g className="rs-gp-l1">
    <path className="rs-gp-limb" d="M62 82L36 84" />
    <ellipse className="rs-gp-k" cx="30.5" cy="81.5" rx="6.4" ry="9.2" />
    <ellipse className="rs-gp-pad" cx="29" cy="84" rx="2.6" ry="3.4" />
    <path
      className="rs-gp-pad"
      d="M27.2 77.6a1.2 1.2 0 1 0 .1 0ZM29.6 75.9a1.2 1.2 0 1 0 .1 0ZM32 77a1.2 1.2 0 1 0 .1 0Z"
    />
  </g>
);

// The forearm is drawn twice: in front of the chin where it holds the stem, and below the head, where it
// stays alone in the somersault so that it never covers the face.
const UPPER = (
  <g className="rs-gp-a1">
    <g className="rs-gp-a2">
      <path className="rs-gp-limb rs-gp-hem" d="M39.4 67L20.4 54" />
    </g>
    <path className="rs-gp-limb" d="M57 60L39.4 67" />
  </g>
);

const FORE = (
  <g className="rs-gp-a1">
    <g className="rs-gp-a2">
      <path className="rs-gp-limb" d="M39.4 67L20.4 54" />
    </g>
  </g>
);

const HEAD = (
  <>
    <circle className="rs-gp-k rs-gp-ea" cx="24.6" cy="15.4" r="7" />
    <circle className="rs-gp-k rs-gp-eb" cx="59.4" cy="15" r="7.4" />
    <path
      className="rs-gp-w"
      d="M42 11C55 11 64.5 19.5 65.5 31.5C66.4 43 56 49.5 42 49.5C28 49.5 17.6 43 18.5 31.5C19.5 19.5 29 11 42 11Z"
    />
  </>
);

const ART = (
  <g transform="translate(3 0)">
    <path className="rs-gp-ground" d="M2 93.4H92" />
    <g className="rs-gp-all">
      <g className="rs-gp-edge">
        {FAR}
        {TORSO}
        {LEG}
        {UPPER}
        {FORE}
        <g className="rs-gp-head">{HEAD}</g>
      </g>
      {FAR}
      {TORSO}
      <path
        className="rs-gp-k rs-gp-band"
        d="M34.3 67.7C33.7 59.5 34.6 53.5 37.4 49C46 52 62 54.5 76.4 49.2C78.1 51.6 79.6 54.3 80.8 57.1C75 62 70 66 63 69C54 73 44 72 34.3 67.7Z"
      />
      <g className="rs-gp-hem">{LEG}</g>
      {LEG}
      {UPPER}
      {FORE}
      <g className="rs-gp-head">
        {HEAD}
        <ellipse className="rs-gp-muzzle rs-gp-jaw" cx="37" cy="41.6" rx="7.6" ry="5" />
        <path
          className="rs-gp-mouth"
          d="M30.6 40.4H43.4C43.4 45.4 40.6 47 37 47C33.4 47 30.6 45.4 30.6 40.4Z"
        />
      </g>
      <g className="rs-gp-bamboo">
        <path className="rs-gp-cane" d="M34 38.6L10.4 65" />
        <path className="rs-gp-cane rs-gp-node" d="M27.6 43L30 45.8" />
        <path
          className="rs-gp-leaf"
          d="M11.6 63.6C5.2 60.8 1.8 63.6 .8 69C5.8 69.8 10.2 67.6 11.6 63.6ZM11.6 63.6C6 67.8 6.6 74 9.4 78.6C13.6 74.4 14.2 68.4 11.6 63.6ZM11.6 63.6C14.6 69 19 70.8 23.6 69.6C21.8 65.2 17.2 62.4 11.6 63.6Z"
        />
      </g>
      <g className="rs-gp-head">
        <ellipse className="rs-gp-muzzle" cx="37" cy="37.4" rx="9.4" ry="5.6" />
        <ellipse
          className="rs-gp-patch"
          cx="28"
          cy="29.6"
          rx="5.2"
          ry="6.8"
          transform="rotate(32 28 29.6)"
        />
        <ellipse
          className="rs-gp-patch"
          cx="48.6"
          cy="29.6"
          rx="5.6"
          ry="7"
          transform="rotate(-32 48.6 29.6)"
        />
        <g className="rs-gp-blink">
          <circle className="rs-gp-eye" cx="29" cy="28.8" r="2.5" />
          <circle className="rs-gp-eye" cx="47.4" cy="28.8" r="2.5" />
          <circle className="rs-gp-glint" cx="29.6" cy="28" r="1" />
          <circle className="rs-gp-glint" cx="48" cy="28" r="1" />
        </g>
        <path
          className="rs-gp-nose"
          d="M33 34.2C33 32.4 41 32.4 41 34.2C41 36.2 38.6 37.8 37 37.8C35.4 37.8 33 36.2 33 34.2Z"
        />
        <path className="rs-gp-ln" d="M37 37.4V39.6M32.4 40Q35 42 37 39.6Q39 42 41.6 40" />
      </g>
      <g className="rs-gp-front">{FORE}</g>
    </g>
  </g>
);

/**
 * Giant panda spinner. You can pick a behavior (eating bamboo / somersault) and a morph (black and white /
 * brown / white).
 */
export function GiantPandaSpinner(props: AnimalSpinnerProps<GiantPandaMorph, GiantPandaBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="giant-panda"
      prefix="gp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
