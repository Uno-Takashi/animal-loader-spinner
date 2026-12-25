import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Frilled lizard (Chlamydosaurus kingii). Spec: specs/012-frilled-lizard/spec.md
//
// Seen from the side (head to the right), standing on four long, slender legs. The tail is longer
// than the head and body together. At rest the frill lies folded back over the neck and shoulders.
// Behaviors: frill display (the frill spreads only while the mouth is open; the tail lashes while
// it is up) / bipedal run (the front of the body is raised, the hind legs stride, the frill stays
// folded) / freeze (the front sinks low and stays still). The display (conspicuous) and the freeze
// (cryptic) have opposite meanings and are not mixed.
// Morphs: only the wild type.

/** Species metadata. */
export const FRILLED_LIZARD_INFO = {
  id: "frilled-lizard",
  group: "reptiles",
  nameJa: "エリマキトカゲ",
  nameEn: "Frilled lizard",
  scientificName: "Chlamydosaurus kingii",
  behaviors: [
    {
      id: "frill-display",
      nameJa: "エリマキを広げて威嚇",
      nameEn: "Frill display",
      descriptionJa:
        "口を大きく開けると、あごの動きと連動して首のエリマキが頭のまわりに広がる。広げている間は尾を打ち振る。外敵を驚かせる威嚇で、オス同士の誇示にも使う。",
      descriptionEn:
        "Gapes wide, and the frill around its neck spreads with the jaw into a ruff around the head while the tail lashes: a startle display against predators, also used between rival males.",
      cycleSeconds: 4,
    },
    {
      id: "bipedal-run",
      nameJa: "二本足で走る",
      nameEn: "Bipedal run",
      descriptionJa:
        "上体を起こして後ろ足だけで走る。逃げるときだけでなく、木から降りて獲物に駆け寄るふだんの採食でもこの走り方をする。エリマキはたたんだまま。",
      descriptionEn:
        "Raises the front of its body and runs on its hind legs, both when fleeing and when it rushes down from a tree at prey. The frill stays folded.",
      cycleSeconds: 2,
    },
    {
      id: "freeze",
      nameJa: "身を低くしてじっとする",
      nameEn: "Freeze",
      descriptionJa:
        "エリマキをたたんだまま身を低くし、目立たない体色にまかせて動きを止める。威嚇とは逆に、見つからないようにする反応。",
      descriptionEn:
        "Keeps the frill folded, sinks low and stays motionless, trusting its cryptic grey-brown colors: the opposite of the display.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "012-frilled-lizard",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type FrilledLizardMorph = (typeof FRILLED_LIZARD_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type FrilledLizardBehavior = (typeof FRILLED_LIZARD_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["frill-display", "bipedal-run", "freeze"] as const;

// spot: the frill ridges and the fold lines of the folded frill. rim: a thin edge laid under the
// head, the lower jaw and the spread frill. In color it is transparent; in mono it is the cut-out
// color, so overlapping parts (the head over the frill, the frill over the body) stay distinct.
const PALETTE: Palette<"body" | "spot" | "frill" | "mouth" | "eye" | "rim"> = {
  color: {
    body: "#8c7a64",
    spot: "#4a3626",
    frill: "#dd6a35",
    mouth: "#f1c93f",
    eye: "#21170f",
    rim: "transparent",
  },
  mono: { body: "ink", spot: "paper", frill: "ink", mouth: "paper", eye: "paper", rim: "paper" },
  primary: "body",
  secondary: "frill",
};

// Frill: hidden by default (scale(0); the artwork without animation = the rest pose with the frill
// folded). It spreads from the neck only while the lower jaw is open.
// Front of the body (torso, frill, head) and forelimbs: they rotate around the hips, upward in the
// bipedal run and downward in the freeze. The forelimbs follow only in the run, where they also
// turn at the shoulder and hang loosely under the chest (in the freeze they stay on the ground and
// the lowered torso covers their upper part).
// Hind legs: they swing around the hip, the far leg half a stride behind.
const CSS = `
.rs-fl-body{fill:var(--rs-body)}
.rs-fl-ruff{fill:var(--rs-frill)}
.rs-fl-mouth{fill:var(--rs-mouth)}
.rs-fl-eye{fill:var(--rs-eye)}
.rs-fl-line{fill:none;stroke:var(--rs-spot);stroke-width:1;stroke-linecap:round}
.rs-fl-rim{stroke:var(--rs-rim);stroke-width:1.4;stroke-linejoin:round;paint-order:stroke}
.rs-fl-limb{fill:none;stroke:var(--rs-body);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.rs-fl-front,.rs-fl-arms{transform-origin:60px 66px}
.rs-fl-tail{transform-origin:57px 66px}
.rs-fl-leg{transform-origin:60px 67px}
.rs-fl-hang{transform-origin:80px 66px}
.rs-fl-jaw{transform-origin:81px 62px}
.rs-fl-frill{transform-origin:80px 60px;transform:scale(0)}
.rs-fl-torso{transform-origin:68px 64px;animation:rs-fl-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-frill-display .rs-fl-jaw{animation:rs-fl-gape calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-frill-display .rs-fl-frill{animation:rs-fl-spread calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-frill-display .rs-fl-tail{animation:rs-fl-lash calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-bipedal-run .rs-fl-front,.rs-fl-b-bipedal-run .rs-fl-arms{animation:rs-fl-rear calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-bipedal-run .rs-fl-tail{animation:rs-fl-hold calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-bipedal-run .rs-fl-leg{animation:rs-fl-stride calc(0.5s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-bipedal-run .rs-fl-far{animation-delay:calc(-0.25s / var(--rs-speed))}
.rs-fl-b-bipedal-run .rs-fl-hang{animation:rs-fl-dangle calc(0.5s / var(--rs-speed)) ease-in-out infinite}
.rs-fl-b-freeze .rs-fl-front{animation:rs-fl-crouch calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-fl-gape{0%,8%,84%,100%{transform:rotate(0deg)}20%,72%{transform:rotate(38deg)}}
@keyframes rs-fl-spread{0%,12%,80%,100%{transform:scale(0)}24%{transform:scale(1.06)}28%,70%{transform:scale(1)}}
@keyframes rs-fl-lash{0%,28%,64%,100%{transform:rotate(0deg)}34%,46%,58%{transform:rotate(6deg)}40%,52%{transform:rotate(1deg)}}
@keyframes rs-fl-rear{0%,50%,100%{transform:rotate(-34deg)}25%,75%{transform:rotate(-37deg)}}
@keyframes rs-fl-hold{0%,50%,100%{transform:rotate(7deg)}25%,75%{transform:rotate(5deg)}}
@keyframes rs-fl-stride{0%,100%{transform:rotate(-32deg)}50%{transform:rotate(28deg)}}
@keyframes rs-fl-dangle{0%,100%{transform:rotate(40deg)}50%{transform:rotate(50deg)}}
@keyframes rs-fl-crouch{0%,100%{transform:rotate(0deg)}14%,76%{transform:rotate(12deg)}}
@keyframes rs-fl-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.04)}}
`;

const ART = (
  <>
    {/* Hind legs. Long and slender; they stride in the bipedal run */}
    <g className="rs-fl-leg rs-fl-far">
      <path className="rs-fl-limb" d="M58.5 67L64.5 72.5L59 77.6L64.5 77.6" />
    </g>
    <g className="rs-fl-leg">
      <path className="rs-fl-limb" d="M61 67.5L67.5 72L62.5 77.6L68.5 77.6" />
    </g>

    {/* Forelimbs (they leave the ground with the front of the body in the bipedal run) */}
    <g className="rs-fl-arms">
      <g className="rs-fl-hang">
        <path className="rs-fl-limb" d="M81 65.5L80.5 71.5L83.5 77.6L88 77.6" />
        <path className="rs-fl-limb" d="M78.5 66L76.5 72L79.5 77.6L84 77.6" />
      </g>
    </g>

    {/* Tail. Longer than the head and body together, tapering to a thin tip */}
    <path
      className="rs-fl-body rs-fl-tail"
      d="M58 62.5C49 63 42 71 30 74.2C21 76.2 12 75.8 6.5 73.5C5 72.8 3.8 71.6 3.3 70.8C3.6 72.6 5 74.6 7.5 76.2C13 78.6 22 78.6 32 77.6C43 76 50 71 58 69.5Z"
    />
    <circle className="rs-fl-body" cx="58.5" cy="66" r="4" />

    <g className="rs-fl-front">
      <path
        className="rs-fl-body rs-fl-torso"
        d="M55 66C55.5 60.5 62 57.5 69 57.3C74 57.2 78 58.5 81 61L80 66.5C75 69 68 70 61 70C57.5 70 55 68.5 55 66Z"
      />

      {/* Folded frill, draped back over the neck and shoulders */}
      <path
        className="rs-fl-body"
        d="M82 56.5C77.5 54.5 72 56.5 69.5 60.5C68 64 69 67.5 71.5 69C75.5 69.5 79.5 67.5 82 64.5Z"
      />
      <path
        className="rs-fl-line"
        d="M79.5 57.8C75.5 58.5 72.5 61.5 72.2 66M81.5 59.5C78.5 60.5 76.5 63 76.2 67"
      />

      {/* Spread frill: a ruff around the head with ridges radiating from the neck */}
      <g className="rs-fl-frill">
        <path
          className="rs-fl-ruff rs-fl-rim"
          d="M79.5 34Q82.3 32.3 84.5 35.3Q87.7 35 88.8 38.9Q92.1 40.2 92.1 44.5Q94.9 47.1 93.8 51.4Q95.9 55 93.8 58.6Q94.9 62.9 92.1 65.5Q92.1 69.8 88.8 71.1Q87.7 75 84.5 74.7Q82.3 77.7 79.5 76Q76.7 77.7 74.5 74.7Q71.3 75 70.2 71.1Q66.9 69.8 66.9 65.5Q64.1 62.9 65.2 58.6Q63.1 55 65.2 51.4Q64.1 47.1 66.9 44.5Q66.9 40.2 70.2 38.9Q71.3 35 74.5 35.3Q76.7 32.3 79.5 34Z"
        />
        <path
          className="rs-fl-line"
          d="M80 57L83.4 37.4M80 57L89.8 44.1M80 57L92.3 55M80 57L89.8 65.9M80 57L83.4 72.6M80 57L75.6 72.6M80 57L69.2 65.9M80 57L66.7 55M80 57L69.2 44.1M80 57L75.6 37.4"
        />
      </g>

      {/* Lower jaw. It opens on a hinge; the yellow inside of the mouth turns with it */}
      <g className="rs-fl-jaw">
        <path className="rs-fl-mouth" d="M81 62L86.5 56L94 60.5Z" />
        <path
          className="rs-fl-body rs-fl-rim"
          d="M80.8 62L94.2 60.5C93.8 62 92.3 63.1 90 63.5L83.5 64.6C82 64.6 80.8 63.6 80.8 62Z"
        />
      </g>

      {/* Head */}
      <path
        className="rs-fl-body rs-fl-rim"
        d="M79.5 61.5C79.5 57 82.5 54.5 86.5 54.5C89.5 54.5 92.5 56.5 94.6 59C95.1 59.7 94.8 60.4 94 60.5L81 62.6C80 62.6 79.5 62.2 79.5 61.5Z"
      />
      <circle className="rs-fl-eye" cx="88" cy="57.3" r="1.3" />
    </g>
  </>
);

/**
 * Frilled lizard spinner. You can pick a behavior (frill display / bipedal run / freeze). There is
 * one morph (the wild type).
 */
export function FrilledLizardSpinner(
  props: AnimalSpinnerProps<FrilledLizardMorph, FrilledLizardBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="frilled-lizard"
      prefix="fl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
