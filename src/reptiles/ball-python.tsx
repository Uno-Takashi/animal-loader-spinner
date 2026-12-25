import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ball python (Python regius). Spec: specs/009-ball-python/spec.md
//
// Seen from directly above. A short, thick body coiled into a flat spiral; the neck comes out from
// under the coil and the head lies outside it (upper right). The tail tapers along the outside.
// Behaviors: curl into a ball (the head and neck slide under the coil to its center and the coil
// tightens; the defensive posture the species is named after) / tongue flick (the head stays out
// and the forked tongue goes in and out).
// It has no eyelids, so it never blinks. No fangs, no open mouth, no hood, no rattle, no prey.
// Morphs: expressed as palette overrides. Only Piebald also shows patternless milk-white stretches
// of the body.

/** Species metadata. */
export const BALL_PYTHON_INFO = {
  id: "ball-python",
  group: "reptiles",
  nameJa: "ボールパイソン",
  nameEn: "Ball python",
  scientificName: "Python regius",
  behaviors: [
    {
      id: "ball",
      nameJa: "ボールのように丸くなる",
      nameEn: "Curl into a ball",
      descriptionJa:
        "身の危険を感じると、噛みつく代わりに、頭と首をとぐろの中心に隠し、体を固く巻いてボールのようになる。名前の由来になった防御の姿勢。落ち着くと、そっと頭を出す。",
      descriptionEn:
        "When it feels threatened it does not bite: it tucks its head and neck into the middle of its coils and rolls into a tight ball, the defensive posture the species is named after. Once it feels safe it slowly brings its head back out.",
      cycleSeconds: 5,
    },
    {
      id: "tongue-flick",
      nameJa: "舌でにおいを確かめる",
      nameEn: "Tongue flick",
      descriptionJa:
        "とぐろを巻いたまま頭を出し、二叉の舌をすばやく出し入れして、においの粒子を集める。においで獲物を見分ける。",
      descriptionEn:
        "Resting in its coils with the head out, it flicks its forked tongue in and out to pick up scent particles. It tells prey apart by scent.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "pastel", nameJa: "パステル", nameEn: "Pastel" },
    { id: "piebald", nameJa: "パイボール（パイド）", nameEn: "Piebald (Pied)" },
    { id: "banana", nameJa: "バナナ", nameEn: "Banana" },
    { id: "mojave", nameJa: "モハベ", nameEn: "Mojave" },
  ],
  spec: "009-ball-python",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BallPythonMorph = (typeof BALL_PYTHON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BallPythonBehavior = (typeof BALL_PYTHON_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "albino", "pastel", "piebald", "banana", "mojave"] as const;
const BEHAVIORS = ["ball", "tongue-flick"] as const;

// body = the edge of the body (low on the sides), back = the dark ground and crossbands,
// blotch = the pale blotches on the sides, pied = the milk-white stretches of Piebald.
const PALETTE: Palette<"body" | "back" | "blotch" | "eye" | "tongue" | "pied"> = {
  color: {
    body: "#c69453",
    back: "#3b281b",
    blotch: "#c69453",
    eye: "#1f150e",
    tongue: "#a25468",
    pied: "#eadfc8",
  },
  // The silhouette (edge and dark ground) is ink; the pale blotches, the line between neighboring
  // turns of the coil and the eyes are cut out. A milk-white stretch has no pattern, so it is ink.
  mono: { body: "ink", back: "ink", blotch: "paper", eye: "paper", tongue: "ink", pied: "ink" },
  primary: "body",
  secondary: "back",
  morphs: {
    // Produces no black pigment (melanin): white blotches on a yellow-gold ground, pink-red eyes.
    albino: {
      color: {
        body: "#f2cf7a",
        back: "#efa62c",
        blotch: "#fff6e6",
        eye: "#d8475a",
        tongue: "#e87f98",
      },
    },
    // The brown is washed out: bright yellow blotches on a ground that stays dark. Pale eyes.
    pastel: { color: { body: "#e3b84c", back: "#46301f", blotch: "#edc94f", eye: "#7d8a52" } },
    // The colors of Normal; the milk-white stretches are switched on in the CSS under
    // rs-bp-m-piebald.
    piebald: {},
    // A tan-to-lavender ground with yellow-orange blotches.
    banana: {
      color: {
        body: "#f0b548",
        back: "#b497a6",
        blotch: "#f4c04e",
        eye: "#3a2a2a",
        tongue: "#d9788f",
      },
    },
    // A deep dark ground, yellowish-brown blotches and creamy highlights low on the sides.
    mojave: { color: { body: "#dcc388", back: "#2f2019", blotch: "#c9a044" } },
  },
};

// The center line of the coiled body: an Archimedean spiral around (45, 52) from the inner end (the
// neck side) to the base of the tail. It starts next to the center, so the first half turn fills
// the middle of the coil; 1.7 turns follow. Neighboring turns are one body width (15) apart.
const TRACK =
  "M45.7 52.5C46.4 53.5 45.2 55.9 42.7 55.7C40.1 55.6 37.1 52.3 37.9 48.2C38.7 44.6 42.7 41 47.8 41.2C52.9 41.4 58.4 45.8 59.4 52.3C60.3 58.7 56.2 66.4 48.8 69.1C41.4 71.9 31.4 68.9 26.4 61.1C21.3 53.3 22.2 41.1 29.8 33.5C37.3 25.9 51 23.9 61.3 30.3C71.6 36.8 77.2 51.3 72.8 64.1C68.4 76.9 54.1 86.5 39.2 85";
// The line between neighboring turns (the outer edge of the inner turn), out to the tip of the
// tail.
const SEAM =
  "M51.7 56.9C50.2 61 44.4 64.3 38.7 62.1C33 60 28.7 52.1 31.3 44.7C33.6 38.1 41.4 32.8 49.7 33.9C58.1 35 66.1 42.7 66.9 52.5C67.7 62.3 60.9 73.2 50.2 76.5C39.5 79.9 25.8 75 19.4 64.1";
// The tail: continues the spiral, lies against the turn inside it and tapers to a point.
const TAIL =
  "M37.9 92.4C33.6 90.5 29.7 87.9 26.6 84.9C23.5 81.8 21.2 78.2 19.7 74.5C18.2 70.7 15.3 67.7 18.7 62.8C20.2 65.7 22.1 68.2 24.4 70.3C26.6 72.5 29.2 74.2 31.9 75.4C34.7 76.6 37.6 77.4 40.5 77.6Z";
// The dark ground on the back of the tail, tapering with it.
const TAIL_STRIPE =
  "M38.1 90.9C34 89.2 30.2 86.8 27.2 83.9C24.1 81 21.7 77.6 20.2 74C18.6 70.5 15.8 67.5 18.7 62.8C19.7 65.9 21.7 68.4 23.9 70.7C26.1 73 28.6 74.9 31.4 76.3C34.2 77.8 37.2 78.7 40.2 79.1Z";

// Pattern: on the center line lie the edge color (width 15), the dark ground (width 12), round pale
// blotches (dots of width 12, in pairs: 14 and 18 apart in turn) and a dark stripe along the
// middle of the back (width 5) that splits each dot into a blotch on either side.
// Head and neck (rs-bp-hd): drawn first, so the coil covers them. They are drawn in a coordinate
// system whose origin is the center of the coil and whose x axis points out through the head, so
// translateX(-36px) slides the head under the coil to its center.
// Tongue (rs-bp-tg): squashed away by default, extended only in "tongue flick".
// Milk-white stretches (rs-bp-pd): hidden by default, shown only in Piebald.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-bp-body{fill:var(--rs-body)}
.rs-bp-back{fill:var(--rs-back)}
.rs-bp-eye{fill:var(--rs-eye)}
.rs-bp-ln{fill:none;stroke-linecap:round}
.rs-bp-bd{stroke:var(--rs-body);stroke-width:15}
.rs-bp-bk{stroke:var(--rs-back);stroke-width:12}
.rs-bp-bl{stroke:var(--rs-blotch);stroke-width:12;stroke-dasharray:0 14 0 18;stroke-dashoffset:-23.4px}
.rs-bp-st{stroke:var(--rs-back);stroke-width:5}
.rs-bp-pd{stroke:var(--rs-pied);stroke-width:15;stroke-dasharray:17 79 33 300;stroke-dashoffset:-77.9px;opacity:0}
.rs-bp-m-piebald .rs-bp-pd{opacity:1}
.rs-bp-sm{stroke:var(--rs-blotch);stroke-width:1.2}
.rs-bp-nk{stroke:var(--rs-body);stroke-width:9.5}
.rs-bp-ns{stroke:var(--rs-back);stroke-width:4}
.rs-bp-coil{transform-origin:45px 52px}
.rs-bp-hd{transform-origin:33px 0px}
.rs-bp-tg{stroke:var(--rs-tongue);stroke-width:1.2;stroke-linejoin:round;transform-origin:56px 0px;transform:scaleX(0)}
.rs-bp-b-ball .rs-bp-hd{animation:rs-bp-tuck calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bp-b-ball .rs-bp-coil{animation:rs-bp-ball calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-bp-b-tongue-flick .rs-bp-hd{animation:rs-bp-scan calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bp-b-tongue-flick .rs-bp-tg{animation:rs-bp-flick calc(4s / var(--rs-speed)) ease-out infinite}
.rs-bp-b-tongue-flick .rs-bp-coil{animation:rs-bp-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bp-tuck{0%,6%,94%,100%{transform:translateX(0)}28%,66%{transform:translateX(-36px)}}
@keyframes rs-bp-ball{0%,12%,94%,100%{transform:rotate(0deg) scale(1)}32%,66%{transform:rotate(-16deg) scale(.92)}48%{transform:rotate(-21deg) scale(.89)}}
@keyframes rs-bp-scan{0%,100%{transform:translateX(0) rotate(0deg)}25%{transform:translateX(1px) rotate(-6deg)}65%{transform:translateX(1px) rotate(6deg)}}
@keyframes rs-bp-flick{0%,15%,33%,55%,73%,100%{transform:scaleX(0)}19%,27%,59%,67%{transform:scaleX(1)}23%,63%{transform:scaleX(.5)}}
@keyframes rs-bp-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.02)}}
`;

const ART = (
  <>
    {/* Head and neck, under the coil. x runs outward from the center of the coil */}
    <g transform="translate(45 52) rotate(-45)">
      <g className="rs-bp-hd">
        <path className="rs-bp-ln rs-bp-nk" d="M15 0H39" />
        <path className="rs-bp-ln rs-bp-ns" d="M15 0H39" />
        {/* Forked tongue: one line that splits in two at its tip */}
        <path className="rs-bp-ln rs-bp-tg" d="M56 0h4.6l2.2-1.8M60.6 0l2.2 1.8" />
        {/* The head is wider than the neck and narrower than the body; the snout is rounded and
            the mouth is closed */}
        <path
          className="rs-bp-body"
          d="M37 -4.8C41.5 -7.6 49 -7.2 54 -3.9C57.6 -1.7 57.6 1.7 54 3.9C49 7.2 41.5 7.6 37 4.8Z"
        />
        <path
          className="rs-bp-back"
          d="M38 -2.8C42.5 -3.9 48 -3.3 52.4 -1.6C53.7 -1.1 53.7 1.1 52.4 1.6C48 3.3 42.5 3.9 38 2.8Z"
        />
        {/* Round eyes on the sides of the head; nothing covers them (no eyelids) */}
        <circle className="rs-bp-eye" cx="49.8" cy="-4.5" r="1.4" />
        <circle className="rs-bp-eye" cx="49.8" cy="4.5" r="1.4" />
      </g>
    </g>

    {/* The coiled body, from the inner end to the tip of the tail (no rattle) */}
    <g className="rs-bp-coil">
      <path className="rs-bp-body" d={TAIL} />
      <path className="rs-bp-ln rs-bp-bd" d={TRACK} />
      <path className="rs-bp-ln rs-bp-bk" d={TRACK} />
      <path className="rs-bp-ln rs-bp-bl" d={TRACK} />
      <path className="rs-bp-ln rs-bp-st" d={TRACK} />
      <path className="rs-bp-back" d={TAIL_STRIPE} />
      <path className="rs-bp-ln rs-bp-pd" d={TRACK} />
      <path className="rs-bp-ln rs-bp-sm" d={SEAM} />
    </g>
  </>
);

/**
 * Ball python spinner. A behavior (curl into a ball / tongue flick) and a morph can be chosen.
 */
export function BallPythonSpinner(props: AnimalSpinnerProps<BallPythonMorph, BallPythonBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="ball-python"
      prefix="bp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
