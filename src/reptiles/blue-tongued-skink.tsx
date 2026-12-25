import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Blue-tongued skink (Tiliqua scincoides). Spec: specs/011-blue-tongued-skink/spec.md
//
// Seen directly from the side (head to the right). The outline shows the thick cylindrical trunk,
// limbs shorter than the trunk is tall, the large head and the shortish tail with a thick base.
// The scales are smooth, so the outline has no spines, frill or beard. Dark cross bands on the
// back and the tail, and a dark streak behind the eye.
// Behaviors: tongue display (open the mouth, push the broad tongue out, keep showing it, retract
// it, close the mouth; the trunk inflates) / tongue flick (the tongue tip goes in and out with the
// mouth closed) / belly walk (diagonal limb pairs alternate). The tail never moves.
// Morphs: expressed only as palette overrides (the Albino's tongue is pink, not blue).

/** Species metadata. */
export const BLUE_TONGUED_SKINK_INFO = {
  id: "blue-tongued-skink",
  group: "reptiles",
  nameJa: "アオジタトカゲ",
  nameEn: "Blue-tongued skink",
  scientificName: "Tiliqua scincoides",
  behaviors: [
    {
      id: "tongue-display",
      nameJa: "青い舌を見せて威嚇する",
      nameEn: "Tongue display",
      descriptionJa:
        "追い詰められると、頭を上げて口を大きく開け、桃色の口の中から幅の広い青い舌を突き出して見せる。体も膨らませて大きく見せる、はったりの威嚇。",
      descriptionEn:
        "When cornered it raises its head, gapes wide and pushes its broad blue tongue out of the pink mouth while inflating its body: a bluff to startle predators.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-flick",
      nameJa: "舌でにおいを確かめる",
      nameEn: "Tongue flick",
      descriptionJa:
        "口を大きく開けずに舌先だけを出し入れして、空気や地面のにおいの粒子を口の中の器官へ運ぶ。威嚇とは違い、舌を広げて見せることはない。",
      descriptionEn:
        "Flicks just the tip of its tongue in and out without gaping, carrying scent particles to the organ in the roof of the mouth. This is scent sampling, not a threat.",
      cycleSeconds: 4,
    },
    {
      id: "walk",
      nameJa: "腹を擦って歩く",
      nameEn: "Belly walk",
      descriptionJa:
        "胴が重く肢が短いので、腹を地面に近づけたまま、短い肢を交互に出してゆっくり歩く。",
      descriptionEn:
        "Heavy-bodied and short-limbed, it walks slowly on its short legs with its belly close to the ground.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    {
      id: "hypermelanistic",
      nameJa: "ハイパーメラニスティック",
      nameEn: "Hypermelanistic",
    },
  ],
  spec: "011-blue-tongued-skink",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BlueTonguedSkinkMorph = (typeof BLUE_TONGUED_SKINK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BlueTonguedSkinkBehavior = (typeof BLUE_TONGUED_SKINK_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "albino", "hypermelanistic"] as const;
const BEHAVIORS = ["tongue-display", "tongue-flick", "walk"] as const;

// spot: the cross bands and the streak behind the eye. shade: the edge between overlapping parts
// (the near limbs, the mouth line).
const PALETTE: Palette<"body" | "spot" | "shade" | "eye" | "mouth" | "tongue"> = {
  color: {
    body: "#ab9a80",
    spot: "#54443a",
    shade: "#84745e",
    eye: "#1f1712",
    mouth: "#f09aa5",
    tongue: "#3a66d6",
  },
  mono: {
    body: "ink",
    spot: "paper",
    shade: "paper",
    eye: "paper",
    mouth: "paper",
    tongue: "ink",
  },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Produces no black pigment. Lavender bands on pale yellow, red eyes. The tongue is pink, not
    // blue.
    albino: {
      color: {
        body: "#f0dc9c",
        spot: "#cdb4dc",
        shade: "#d6bc78",
        eye: "#d8433f",
        mouth: "#f7c1c7",
        tongue: "#e3708c",
      },
    },
    // Heavy black pigment; the whole body is close to black and the eyes are black too (not pure
    // black, so that the outline does not disappear on a dark background).
    hypermelanistic: {
      color: { body: "#403c3a", spot: "#2a2725", shade: "#5a5451", eye: "#121110" },
    },
  },
};

// Head: rotates about the neck. Jaw: rotates about its hinge. The mouth interior (pink) is two
// wedges, one fixed to the head and one to the jaw; while the mouth is closed each is hidden
// behind the other part.
// Tongues: the threat tongue (a broad shape that moves with the jaw) and the scenting tongue tip
// (a small shape at the snout) are both shrunk to nothing by default (the artwork without
// animation = the rest pose).
// Tongue display: the tongue comes out once the mouth is fully open, and the mouth closes once
// the tongue is back in. While the tongue is out the trunk inflates upward from the belly.
// Belly walk: the limbs rotate about their roots. The diagonal pairs (near fore + far hind / far
// fore + near hind) are half a cycle apart.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-bt-body{fill:var(--rs-body)}
.rs-bt-band{fill:var(--rs-spot)}
.rs-bt-eye{fill:var(--rs-eye)}
.rs-bt-mouth{fill:var(--rs-mouth)}
.rs-bt-streak{fill:none;stroke:var(--rs-spot);stroke-width:1.5;stroke-linecap:round}
.rs-bt-lip{fill:none;stroke:var(--rs-shade);stroke-width:.8;stroke-linecap:round}
.rs-bt-limb{fill:none;stroke:var(--rs-body);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.rs-bt-rim{fill:none;stroke:var(--rs-shade);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.rs-bt-tongue{fill:var(--rs-tongue);transform-origin:79px 51.5px;transform:scale(0)}
.rs-bt-tip{fill:var(--rs-tongue);transform-origin:87px 51.7px;transform:scaleX(0)}
.rs-bt-head{transform-origin:68px 52px}
.rs-bt-jaw{transform-origin:73px 54.5px}
.rs-bt-nf{transform-origin:63.5px 58px}
.rs-bt-nh{transform-origin:41px 58.5px}
.rs-bt-ff{transform-origin:68px 59px}
.rs-bt-fh{transform-origin:37px 60px}
.rs-bt-torso{transform-origin:51px 64.5px;animation:rs-bt-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-tongue-display .rs-bt-head{animation:rs-bt-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-tongue-display .rs-bt-jaw{animation:rs-bt-gape calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-tongue-display .rs-bt-tongue{animation:rs-bt-show calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-tongue-display .rs-bt-torso{animation:rs-bt-puff calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-tongue-flick .rs-bt-tip{animation:rs-bt-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-bt-b-tongue-flick .rs-bt-head{animation:rs-bt-sniff calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bt-b-walk .rs-bt-leg{animation:rs-bt-step calc(2s / var(--rs-speed)) linear infinite}
.rs-bt-b-walk .rs-bt-ff,.rs-bt-b-walk .rs-bt-nh{animation-delay:calc(-1s / var(--rs-speed))}
.rs-bt-b-walk .rs-bt-head{animation:rs-bt-nod calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bt-rear{0%,8%,90%,100%{transform:rotate(0deg)}20%,74%{transform:rotate(-18deg)}}
@keyframes rs-bt-gape{0%,8%,88%,100%{transform:rotate(0deg)}20%,76%{transform:rotate(38deg)}}
@keyframes rs-bt-show{0%,20%,76%,100%{transform:scale(0)}30%,66%{transform:scale(1)}}
@keyframes rs-bt-puff{0%,10%,88%,100%{transform:scaleY(1)}28%,48%,68%{transform:scaleY(1.1)}38%,58%{transform:scaleY(1.07)}}
@keyframes rs-bt-flick{0%,18%,30%,58%,70%,100%{transform:scaleX(0)}21%,27%,61%,67%{transform:scaleX(1)}24%,64%{transform:scaleX(.6)}}
@keyframes rs-bt-sniff{0%,14%,34%,54%,74%,100%{transform:rotate(0deg)}20%,28%,60%,68%{transform:rotate(4deg)}}
@keyframes rs-bt-step{0%,100%{transform:translateY(0px) rotate(-22deg)}60%{transform:translateY(0px) rotate(22deg)}80%{transform:translateY(-1.6px) rotate(0deg)}}
@keyframes rs-bt-nod{0%,100%{transform:rotate(0deg)}50%{transform:rotate(3deg)}}
@keyframes rs-bt-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}
`;

const ART = (
  <>
    {/* Far limbs. Only the feet show below the trunk */}
    <g className="rs-bt-leg rs-bt-ff">
      <path className="rs-bt-limb" d="M68 59L67.5 65.5L70.7 66" />
    </g>
    <g className="rs-bt-leg rs-bt-fh">
      <path className="rs-bt-limb" d="M37 60L36.5 65.5L39.7 66" />
    </g>

    {/* Tail. Shorter than the head and trunk together, thick at the base, tapering. It never moves */}
    <path
      className="rs-bt-body rs-bt-tail"
      d="M38 47.5C29 48.5 16 55 4 63.3C3.6 64.4 4.6 65 6 65C17 65.4 29 65 38 64Z"
    />

    {/* Trunk. A thick cylinder with the belly close to the ground. Its ends are tucked inside the
        tail and the head, so it can inflate without a step. Cross bands run down from the back */}
    <g className="rs-bt-torso">
      <path
        className="rs-bt-body"
        d="M31 53C36 47 44 43.4 53 43C60 42.7 66 43.6 71 47L71.5 59C67 62.6 59 64.5 50 64.5C42 64.5 35 64.2 31 63.4Z"
      />
      <path className="rs-bt-band" d="M37.5 47.9L41 46.1L41 53.2A1.75 1.75 0 0 1 37.5 53.2Z" />
      <path className="rs-bt-band" d="M44.5 44.9L48 44L48 52.4A1.75 1.75 0 0 1 44.5 52.4Z" />
      <path className="rs-bt-band" d="M51.5 43.5L55 43.4L55 52A1.75 1.75 0 0 1 51.5 52Z" />
      <path className="rs-bt-band" d="M58.5 43.5L62 43.8L62 51.8A1.75 1.75 0 0 1 58.5 51.8Z" />
    </g>

    {/* Tail bands. Drawn over the trunk's tucked-in end, and fixed to the tail */}
    <path className="rs-bt-band" d="M29 50.2L32.2 49.1L32.8 55.6A1.65 1.65 0 0 1 29.6 56.2Z" />
    <path className="rs-bt-band" d="M22.1 53L25.6 51.5L26.3 56.8A1.7 1.7 0 0 1 23 57.6Z" />
    <path className="rs-bt-band" d="M15 56.8L17.8 55.3L18.5 59A1.5 1.5 0 0 1 15.8 60.2Z" />
    <path className="rs-bt-band" d="M9.5 60.1L11.3 59L11.9 61.3A1.05 1.05 0 0 1 10.1 62.2Z" />

    {/* Near limbs. Shorter than the trunk is tall. A wider line in the shade color underneath
        keeps them distinct where they overlap the trunk */}
    <g className="rs-bt-leg rs-bt-nh">
      <path className="rs-bt-rim" d="M41 58.5L44.4 62L42.4 65.6L46 66" />
      <path className="rs-bt-limb" d="M41 58.5L44.4 62L42.4 65.6L46 66" />
    </g>
    <g className="rs-bt-leg rs-bt-nf">
      <path className="rs-bt-rim" d="M63.5 58L61.6 62L63 65.6L66.6 66" />
      <path className="rs-bt-limb" d="M63.5 58L61.6 62L63 65.6L66.6 66" />
    </g>

    {/* Head. About as tall as the trunk, with a rounded snout. The upper head and the jaw rotate
        separately to open the mouth */}
    <g className="rs-bt-head">
      <ellipse className="rs-bt-tip" cx="91" cy="51.7" rx="4.2" ry="1.6" />
      <path className="rs-bt-mouth" d="M73 54.5L87 52L85.7 56.4Z" />
      <g className="rs-bt-jaw">
        <path className="rs-bt-mouth" d="M73 54.5L84.4 48L87.6 51.8Z" />
        <path
          className="rs-bt-body"
          d="M71 54.6L87.6 51.4C89 52.7 89 55.7 87.2 56.9L76 61C73 62 69.2 60.6 68.4 57.4Z"
        />
        {/* Threat tongue. Broad and flat (never a thin fork). It reaches past the tip of the jaw */}
        <path
          className="rs-bt-tongue"
          d="M77.8 52.8L79.1 49.1C82 47.8 85 46.9 87.8 46.5C91 46 94.4 46 94.7 48.3C95 50.6 94.4 52 93.3 51.9C92 51.8 91.6 50.9 90.4 50.8L87.6 51Z"
        />
      </g>
      <path
        className="rs-bt-body"
        d="M64 43.6C68 41.2 74 39.6 79 40C84 40.4 88.4 43.6 89 47.6C89.3 49.8 88.6 51.4 87.4 51.7L73 54.6L65 54Z"
      />
      <circle className="rs-bt-eye" cx="79.5" cy="45" r="1.6" />
      <path className="rs-bt-streak" d="M76.4 45.8L72 47.4" />
      <path className="rs-bt-lip" d="M75 54.2L87.2 51.8" />
    </g>
  </>
);

/**
 * Blue-tongued skink spinner. The behavior (tongue display / tongue flick / belly walk) and the
 * morph can be chosen.
 */
export function BlueTonguedSkinkSpinner(
  props: AnimalSpinnerProps<BlueTonguedSkinkMorph, BlueTonguedSkinkBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="blue-tongued-skink"
      prefix="bt"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
