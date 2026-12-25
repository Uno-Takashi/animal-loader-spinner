import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese mamushi (Gloydius blomhoffii). Spec: specs/028-japanese-mamushi/spec.md
//
// Seen from the side. A short, stout body coiled into a low pile: it runs along the ground, folds
// back over itself at the right, and at the left the neck rises and bends forward to a wedge-shaped
// (triangular) head that faces right. The short tail lies to the left and ends in a fine point.
// Behaviors: vibrate the tail (the neck rises and the tail tip shakes in bursts) / tongue flick (the
// dark forked tongue goes in and out) / ambush among fallen leaves (the head lies low on the coil
// and leaves drift down).
// It has no eyelids, so it never blinks. No rattle, no hood, no open mouth, no fangs, no strike, no
// prey. The tongue is dark, not pink.
// Morphs: natural color variations of a wild species (not breeds), expressed as palette overrides.

/** Species metadata. */
export const JAPANESE_MAMUSHI_INFO = {
  id: "japanese-mamushi",
  group: "reptiles",
  nameJa: "ニホンマムシ",
  nameEn: "Japanese mamushi",
  scientificName: "Gloydius blomhoffii",
  behaviors: [
    {
      id: "tail-vibrate",
      nameJa: "尾を震わせて威嚇する",
      nameEn: "Vibrate the tail",
      descriptionJa:
        "危険を感じると、とぐろを巻いたまま首をもたげ、尾の先を細かく震わせて音を立て、相手を威嚇する。ガラガラヘビのような発音器官は無く、尾の先は細くとがっている。",
      descriptionEn:
        "When it senses danger it stays coiled, raises its neck and vibrates the tip of its tail rapidly, which makes a warning sound. It has no rattle: the tail ends in a fine point.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-flick",
      nameJa: "舌を出し入れする",
      nameEn: "Tongue flick",
      descriptionJa:
        "首をもたげ、暗褐色から黒色の二叉の舌をすばやく出し入れして、周りのにおいを確かめる。警戒しているときにもよく見られる。",
      descriptionEn:
        "With its neck raised it flicks its dark, forked tongue in and out to sample the scents around it. It also does this when it is on the alert.",
      cycleSeconds: 4,
    },
    {
      id: "ambush",
      nameJa: "落ち葉の中で待ち伏せる",
      nameEn: "Ambush among fallen leaves",
      descriptionJa:
        "とぐろを巻いて頭を低く置き、落ち葉にまぎれてじっと動かず、獲物が近づくのを待つ。体の色と模様が落ち葉によく溶け込む。",
      descriptionEn:
        "Coiled with its head held low, it lies motionless among fallen leaves and waits for prey to come within reach. Its colors and pattern blend into the leaf litter.",
      cycleSeconds: 6,
    },
  ],
  // A wild species: these are natural color variations, not captive-bred morphs.
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "red", nameJa: "赤まむし（赤みの強い個体）", nameEn: "Red (akamamushi)" },
    { id: "melanistic", nameJa: "黒化型", nameEn: "Melanistic" },
  ],
  spec: "028-japanese-mamushi",
} as const satisfies SpeciesInfo;

/** Available morphs (natural color variations). */
export type JapaneseMamushiMorph = (typeof JAPANESE_MAMUSHI_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type JapaneseMamushiBehavior = (typeof JAPANESE_MAMUSHI_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "red", "melanistic"] as const;
const BEHAVIORS = ["tail-vibrate", "tongue-flick", "ambush"] as const;

// body = the ground color, blotch = the dark rims and center spots of the coin-shaped blotches, the
// stripe behind the eye and the pit, core = the middles of the blotches, eye = the iris and the
// thin pale lines between overlapping parts (the two rows of the coil, the jaw on the coil, the
// edge of a leaf), tongue = the dark tongue and the pupil, leaf = fallen leaves.
const PALETTE: Palette<"body" | "blotch" | "core" | "eye" | "tongue" | "leaf"> = {
  color: {
    body: "#b9915e",
    blotch: "#3d2b1f",
    core: "#8a6542",
    eye: "#e3c36a",
    tongue: "#6e4a3c",
    leaf: "#c8782c",
  },
  // The silhouette is ink; the rims of the blotches, the stripe, the pit, the eye and the lines
  // between overlapping parts are cut out.
  mono: {
    body: "ink",
    blotch: "paper",
    core: "ink",
    eye: "paper",
    tongue: "ink",
    leaf: "ink",
  },
  primary: "body",
  secondary: "blotch",
  morphs: {
    // "Akamamushi": a strongly reddish-brown individual. The pattern is the same.
    red: { color: { body: "#b5573a", blotch: "#47221a", core: "#8c4029", eye: "#e0aa5c" } },
    // Black all over (never pure black). The blotches are a shade darker than the body, barely
    // visible, and are not cut out in mono. Their middles are the body's color: the token points
    // at the body token (not its hex again), so it follows the `color` prop. The eye (and with it
    // the thin lines) is a dull tan.
    melanistic: {
      color: { body: "#433e3c", blotch: "#2b2726", core: "var(--rs-body)", eye: "#9a8e78" },
      mono: { blotch: "ink" },
    },
  },
};

// The center line of the coiled body, seen from the side: along the ground (y = 91) to the right,
// folded back at the right end, and back to the left on top of itself. The body is 18 thick.
const COIL = "M32 82H72A9 9 0 0 0 72 64H42";
// The same line, a little shorter: the row of coin-shaped blotches is a dotted line on it (the
// last dot must not fall on the very end of the line).
const COINS = "M32 82H72A9 9 0 0 0 72 64H47";
// The line between the lower and the upper row of the coil.
const SEAM = "M33 64A9 9 0 0 0 42 73H72";
// The neck: a tapering shape from the left end of the upper row up and forward to the back of the
// head. Its lower end is under the coil and its upper end is under the head.
const NECK =
  "M33 64C33 54 36 45 43 38C48 33 54 27.5 60 23.5L64 24L63.5 33L59.5 33.5C54 36.5 50 41 48.5 46C47 51 48.5 55 52 58V66H35Z";
// The center line of the blotches on the neck.
const NAPE = "M42 55C42 48 45.5 41 51.5 35.5";
// A fallen leaf centered on the origin, with its midrib.
const LEAF = "M-7.5 0C-3.5 -5 3.5 -5 7.5 0C3.5 5 -3.5 5 -7.5 0ZM-5.5 0H5.5";

// Blotches (rs-jm-c1 to c3): three dotted lines on the same center line, a dark dot (the rim), a
// smaller dot in the core color (the middle) and a small dark dot (the center spot).
// Neck and head (rs-jm-up): two groups that move together. The neck is drawn before the coil, so
// the coil covers its lower end; the head is drawn after it. In "vibrate the tail" both turn
// about the base of the neck (up and back, easing a little between the two bursts so that the
// snake is never frozen for long). In "ambush" both are moved down so that the head lies
// on the coil (a static rule, so it is also the rest pose under reduced motion).
// Tail tip (rs-jm-tt): the free part of the tail turns about the point where it leaves the coil;
// it shakes only in "vibrate the tail".
// Tongue (rs-jm-tg): squashed away by default, extended only in "tongue flick".
// Leaves (rs-jm-lf = lying, rs-jm-fl = falling): hidden by default, shown only in "ambush". Their
// thin edge is in the eye color (paper in mono in every morph), so that a leaf lying on the body
// is set off from it.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-jm-body{fill:var(--rs-body)}
.rs-jm-dk{fill:var(--rs-blotch)}
.rs-jm-eye{fill:var(--rs-eye)}
.rs-jm-pu{fill:var(--rs-tongue)}
.rs-jm-leaf{fill:var(--rs-leaf);stroke:var(--rs-eye);stroke-width:.9;stroke-linejoin:round}
.rs-jm-ln{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-jm-bd{stroke:var(--rs-body);stroke-width:18}
.rs-jm-c1{stroke:var(--rs-blotch);stroke-width:13;stroke-dasharray:0 15.3}
.rs-jm-c2{stroke:var(--rs-core);stroke-width:8.6;stroke-dasharray:0 15.3}
.rs-jm-c3{stroke:var(--rs-blotch);stroke-width:2.8;stroke-dasharray:0 15.3}
.rs-jm-n1{stroke:var(--rs-blotch);stroke-width:7;stroke-dasharray:0 11}
.rs-jm-n2{stroke:var(--rs-core);stroke-width:4;stroke-dasharray:0 11}
.rs-jm-sm{stroke:var(--rs-eye);stroke-width:1.3}
.rs-jm-st{stroke:var(--rs-blotch);stroke-width:3}
.rs-jm-tg{stroke:var(--rs-tongue);stroke-width:1.5;transform-origin:89.8px 27.7px;transform:scaleX(0)}
.rs-jm-ch,.rs-jm-lf,.rs-jm-fl{opacity:0}
.rs-jm-tt{transform-origin:20px 84.5px}
.rs-jm-up{transform-origin:40px 60px}
.rs-jm-hd{transform-origin:62px 29px}
.rs-jm-coil{transform-origin:57px 91px}
.rs-jm-f1{transform-origin:25px 79px}
.rs-jm-f2{transform-origin:86px 92px}
.rs-jm-b-tail-vibrate .rs-jm-tt{animation:rs-jm-buzz calc(2s / var(--rs-speed)) linear infinite}
.rs-jm-b-tail-vibrate .rs-jm-up{animation:rs-jm-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-jm-b-tongue-flick .rs-jm-tg{animation:rs-jm-flick calc(4s / var(--rs-speed)) ease-out infinite}
.rs-jm-b-tongue-flick .rs-jm-hd{animation:rs-jm-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-jm-b-ambush .rs-jm-up{transform:translate(3px,22px)}
.rs-jm-b-ambush .rs-jm-hd{transform:rotate(7deg)}
.rs-jm-b-ambush .rs-jm-ch,.rs-jm-b-ambush .rs-jm-lf{opacity:1}
.rs-jm-b-ambush .rs-jm-coil{animation:rs-jm-breathe calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-jm-b-ambush .rs-jm-fl{animation:rs-jm-fall calc(6s / var(--rs-speed)) linear infinite}
.rs-jm-b-ambush .rs-jm-f2{animation-delay:calc(-3s / var(--rs-speed))}
@keyframes rs-jm-buzz{0%,12%,64%,100%{transform:rotate(0deg)}14%,18%,22%,26%,30%,34%,38%,42%,46%,50%,54%,58%,62%{transform:rotate(12deg)}16%,20%,24%,28%,32%,36%,40%,44%,48%,52%,56%,60%{transform:rotate(-8deg)}}
@keyframes rs-jm-rear{0%,94%,100%{transform:rotate(0deg)}9%,32%{transform:rotate(-5deg)}46%{transform:rotate(-3deg)}62%,82%{transform:rotate(-8deg)}}
@keyframes rs-jm-flick{0%,15%,33%,55%,73%,100%{transform:rotate(0deg) scaleX(0)}19%,59%{transform:rotate(-14deg) scaleX(1)}23%,63%{transform:rotate(10deg) scaleX(.7)}27%,67%{transform:rotate(-8deg) scaleX(1)}}
@keyframes rs-jm-nod{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-4deg)}65%{transform:rotate(3deg)}}
@keyframes rs-jm-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.02,1.035)}}
@keyframes rs-jm-fall{0%{opacity:0;transform:translate(-6px,-64px) rotate(-50deg)}6%{opacity:1}30%{transform:translate(5px,-40px) rotate(25deg)}55%{transform:translate(-4px,-16px) rotate(-20deg)}75%,92%{opacity:1;transform:translate(0,0) rotate(0deg)}100%{opacity:0;transform:translate(0,0) rotate(0deg)}}
`;

const ART = (
  <>
    {/* Tail: short, much thinner than the body, ending in a fine point (no rattle). Its base
        tapers out of the lower row of the coil */}
    <path
      className="rs-jm-body"
      d="M30 73C26 73.3 22.5 74.8 19.5 77C17.5 79 17.5 88.5 19.5 90.2C23 90.8 26 91 30 91Z"
    />
    <g className="rs-jm-tt">
      <path
        className="rs-jm-body"
        d="M22 75.4C19 77.5 17 79 15 80.5C12.5 82 10 81 7.5 78.5C6 77 5 75.5 4.2 73.5C3.6 78 5 83.5 8.5 86.5C11 88.6 14 89.5 18 89.9L22 90.6Z"
      />
    </g>

    {/* Neck: rises from the left end of the upper row and bends forward to the head */}
    <g className="rs-jm-up">
      <path className="rs-jm-body" d={NECK} />
      <path className="rs-jm-ln rs-jm-n1" d={NAPE} />
      <path className="rs-jm-ln rs-jm-n2" d={NAPE} />
    </g>

    {/* The coil: the thick body folded over itself, with a row of coin-shaped blotches (dark rim,
        lighter middle, dark center spot) and the line between the two rows */}
    <g className="rs-jm-coil">
      <path className="rs-jm-ln rs-jm-bd" d={COIL} />
      <path className="rs-jm-ln rs-jm-c1" d={COINS} />
      <path className="rs-jm-ln rs-jm-c2" d={COINS} />
      <path className="rs-jm-ln rs-jm-c3" d={COINS} />
      <path className="rs-jm-ln rs-jm-sm" d={SEAM} />
    </g>

    {/* Head, in profile: a wedge that is deepest at the back of the jaw. The mouth is closed */}
    <g className="rs-jm-up">
      <g className="rs-jm-hd">
        {/* Forked tongue: one line that splits in two at its tip */}
        <path className="rs-jm-ln rs-jm-tg" d="M89 27.7h5.2l2.8 -1.5M94.2 27.7l2.8 1.5" />
        <path
          className="rs-jm-body"
          d="M60 23.5C63 18 71 16.5 78 19.5L88 24.5C91 26 91 29.5 88.5 30.8L75 36.5C69 39 62 38 59.5 33.5Z"
        />
        {/* The line under the jaw that separates the head from the coil it lies on ("ambush") */}
        <path className="rs-jm-ln rs-jm-sm rs-jm-ch" d="M88.5 30.8L75 36.5C69 39 62 38 59.5 33.5" />
        {/* Dark stripe from the eye back toward the corner of the jaw */}
        <path className="rs-jm-ln rs-jm-st" d="M74.6 27.2L63.5 32.3" />
        {/* The eye is never covered (no eyelids). The pupil is a vertical slit */}
        <circle className="rs-jm-eye" cx="77.5" cy="25.3" r="2.6" />
        <ellipse className="rs-jm-pu" cx="77.5" cy="25.3" rx=".8" ry="2.2" />
        {/* Heat-sensing pit, between the eye and the nostril */}
        <circle className="rs-jm-dk" cx="83.6" cy="27.5" r="1.1" />
      </g>
    </g>

    {/* Fallen leaves lying on and around the coil ("ambush") */}
    <g className="rs-jm-lf">
      <path className="rs-jm-leaf" d={LEAF} transform="translate(39 59) rotate(-16)" />
      <path className="rs-jm-leaf" d={LEAF} transform="translate(57 81) rotate(-38)" />
      <path className="rs-jm-leaf" d={LEAF} transform="translate(10 92) rotate(-6)" />
    </g>
    {/* Leaves that drift down and settle ("ambush"). They come down beside the head, not in front
        of the eye */}
    <g className="rs-jm-fl rs-jm-f1">
      <path className="rs-jm-leaf" d={LEAF} transform="translate(25 79) rotate(24)" />
    </g>
    <g className="rs-jm-fl rs-jm-f2">
      <path className="rs-jm-leaf" d={LEAF} transform="translate(86 92) rotate(-10)" />
    </g>
  </>
);

/**
 * Japanese mamushi spinner. A behavior (vibrate the tail / tongue flick / ambush among fallen
 * leaves) and a color variation can be chosen.
 */
export function JapaneseMamushiSpinner(
  props: AnimalSpinnerProps<JapaneseMamushiMorph, JapaneseMamushiBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-mamushi"
      prefix="jm"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
