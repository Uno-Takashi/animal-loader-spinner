import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Armadillo girdled lizard (Ouroborus cataphractus). Spec: specs/015-armadillo-lizard/spec.md
//
// Seen side-on, lying curled on its side: the spiny back is the outside of the ring and the soft
// belly the inside. The head is at the top, facing left, with the tip of the tail between its jaws.
// Behavior: tail-biting ring (loosely curled → the mouth opens → the ring closes on the tail → it
// is held still → the mouth lets go → the ring loosens). The ring never spins, rolls or travels.
// Morphs: the wild type only (a protected species that is not bred for color).

/** Species metadata. */
export const ARMADILLO_LIZARD_INFO = {
  id: "armadillo-lizard",
  group: "reptiles",
  nameJa: "アルマジロトカゲ",
  nameEn: "Armadillo girdled lizard",
  scientificName: "Ouroborus cataphractus",
  behaviors: [
    {
      id: "tail-bite",
      nameJa: "尾をくわえて丸くなる",
      nameEn: "Tail-biting ring",
      descriptionJa:
        "危険を感じると体を丸め、自分の尾をくわえて輪になる。とげのある硬い鱗に覆われた背中と尾を外側に向け、やわらかい腹を内側に隠して、じっと動かない。危険が去ると尾を放して体をゆるめる。",
      descriptionEn:
        "When threatened it curls up and grips its own tail in its jaws, turning its spiny, armored back and tail outward and hiding its soft belly inside the ring. It holds still, then lets go once the danger has passed.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "015-armadillo-lizard",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ArmadilloLizardMorph = (typeof ARMADILLO_LIZARD_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ArmadilloLizardBehavior = (typeof ARMADILLO_LIZARD_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["tail-bite"] as const;

// body: the armored back, the spines and the limbs. belly: the soft underside and the lower jaw.
// scale: the seams between the rows of scales, and the dark upper lip.
const PALETTE: Palette<"body" | "belly" | "scale" | "eye"> = {
  color: { body: "#b9894b", belly: "#e6c86e", scale: "#7a5730", eye: "#2b1d12" },
  mono: { body: "ink", belly: "ink", scale: "paper", eye: "paper" },
  primary: "body",
  secondary: "scale",
};

// The ring is a chain of nested segments on a circle (center 48 50, radius 27 at the midline). The
// chain is rooted at the hips: `rs-al-h1`–`h4` run forward to the head, `rs-al-t1`–`t6` run back
// to the tail tip. Every joint pivots on the midline.
// Loosening: every joint on the head side turns by +6.5° and every joint on the tail side by
// −6.5°, which uncurls the ring evenly and opens a gap between the snout and the tail tip. Each
// segment runs on a little under the next one, so no slit opens at a joint.
// Shift: the loosened ring is larger and off-center, so the root moves by a few units to keep it
// centered and inside the frame. Nothing rotates the ring as a whole.
// Jaw: the lower jaw drops before the bite and before the release, and is shut in between.
// Between 22 % and 50 % of the cycle nothing moves (the ring is held still).
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-al-body{fill:var(--rs-body)}
.rs-al-belly{fill:var(--rs-belly)}
.rs-al-eye{fill:var(--rs-eye)}
.rs-al-seam{fill:none;stroke:var(--rs-scale);stroke-width:.9;stroke-linecap:round}
.rs-al-limb{fill:none;stroke:var(--rs-body);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.rs-al-toe{fill:none;stroke:var(--rs-body);stroke-width:1.4;stroke-linecap:round}
.rs-al-t1{transform-origin:55px 76.1px}
.rs-al-t2{transform-origin:40.6px 76px}
.rs-al-t3{transform-origin:28.3px 68.4px}
.rs-al-t4{transform-origin:21.6px 55.6px}
.rs-al-t5{transform-origin:22.5px 41.2px}
.rs-al-t6{transform-origin:30.6px 29.3px}
.rs-al-h1{transform-origin:68.7px 67.4px}
.rs-al-h2{transform-origin:74.9px 52.4px}
.rs-al-h3{transform-origin:71.4px 36.5px}
.rs-al-h4{transform-origin:59.4px 25.5px}
.rs-al-jaw{transform-origin:52.8px 25.1px}
.rs-al-b-tail-bite .rs-al-ring{animation:rs-al-shift calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-al-b-tail-bite .rs-al-h{animation:rs-al-loose-h calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-al-b-tail-bite .rs-al-t{animation:rs-al-loose-t calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-al-b-tail-bite .rs-al-jaw{animation:rs-al-gape calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-al-shift{0%,4%,92%,100%{transform:translate(3.5px,1.5px)}22%,56%{transform:translate(0px,0px)}}
@keyframes rs-al-loose-h{0%,4%,92%,100%{transform:rotate(6.5deg)}22%,56%{transform:rotate(0deg)}}
@keyframes rs-al-loose-t{0%,4%,92%,100%{transform:rotate(-6.5deg)}22%,56%{transform:rotate(0deg)}}
@keyframes rs-al-gape{0%,4%,22%,50%,74%,100%{transform:rotate(0deg)}13%,57%{transform:rotate(-22deg)}}
`;

// Drawing order: the hips (root), then the tail, then the trunk and the head, so that the tail tip
// lies under the head and shows through the gap of the mouth.
const ART = (
  <>
    {/* Hips: the root of the chain, with the hind limb on the inside of the ring. The limb sits at the
        base of the tail, halfway round the ring from the snout: the tail is not longer than the head
        and trunk together */}
    <g className="rs-al-ring">
      <path className="rs-al-limb" d="M54 69.6L50 62.9L54.9 59.2" />
      <path className="rs-al-toe" d="M54.9 59.2L55 56M54.9 59.2L57.4 57.1M54.9 59.2L58.7 59.4" />
      <path
        className="rs-al-body"
        d="M67.7 63.8L77.6 70.7A35.4 35.4 0 0 1 54 84.1L52.1 73.2A23.8 23.8 0 0 0 67.7 63.8ZM72.4 75.1L69.5 82.6L69 78ZM63.4 80.7L58.6 87L59.4 82.4Z"
      />
      <path
        className="rs-al-belly"
        d="M62.7 60.3L68 64A24.2 24.2 0 0 1 52.2 73.6L51.4 69A18.6 18.6 0 0 0 62.7 60.3Z"
      />
      <path className="rs-al-seam" d="M61.6 71.3L66.8 79.5" />
      {/* Tail: six nested segments that taper to the tip, each with spines and seams */}
      <g className="rs-al-t rs-al-t1">
        <path
          className="rs-al-body"
          d="M54.3 73.6L57 83.6A34.3 34.3 0 0 1 35.9 81.6L39.5 72.3A24.1 24.1 0 0 0 54.3 73.6ZM53.9 83.4L47.8 88.4L49.9 83.8ZM44.8 83.3L37.7 86.6L40.9 82.7Z"
        />
        <path
          className="rs-al-belly"
          d="M53 68.5L54.4 74A24.5 24.5 0 0 1 39.3 72.6L40.8 68.8A19.7 19.7 0 0 0 53 68.5Z"
        />
        <path className="rs-al-seam" d="M54.6 74.5L56.9 83.2M47.8 74.6L47.7 84" />
        <g className="rs-al-t rs-al-t2">
          <path
            className="rs-al-body"
            d="M41.4 72.9L38.6 82.7A33.5 33.5 0 0 1 22 70.4L28.9 64.9A24 24 0 0 0 41.4 72.9ZM36.2 80.9L28.5 82L32.6 79.3ZM28.6 76.3L21 75.4L25.6 73.8Z"
          />
          <path
            className="rs-al-belly"
            d="M42.5 69.2L41.3 73.3A24.4 24.4 0 0 1 28.6 65.1L31.5 62.9A20.5 20.5 0 0 0 42.5 69.2Z"
          />
          <path className="rs-al-seam" d="M41.2 73.8L38.7 82.3M35 71.3L30.7 78.3" />
          <g className="rs-al-t rs-al-t3">
            <path
              className="rs-al-body"
              d="M30.4 66.4L23.7 72.6A32.7 32.7 0 0 1 16.1 53.9L23.6 53A24.3 24.3 0 0 0 30.4 66.4ZM22.6 69.9L15.7 67L20.4 66.7ZM18.6 62.2L12.8 57.6L17.4 58.6Z"
            />
            <path
              className="rs-al-belly"
              d="M32.8 64.2L30.1 66.7A24.7 24.7 0 0 1 23.2 53L26.3 52.7A21.3 21.3 0 0 0 32.8 64.2Z"
            />
            <path className="rs-al-seam" d="M29.6 67.1L24 72.4M25.6 61.7L19.3 64.9" />
            <g className="rs-al-t rs-al-t4">
              <path
                className="rs-al-body"
                d="M24.1 55.1L16.4 56.7A31.7 31.7 0 0 1 19.6 37.3L25.2 39.9A24.7 24.7 0 0 0 24.1 55.1ZM16.9 53.8L12.8 48L16.7 50.1ZM17.5 45.5L15.1 38.8L18.3 41.9Z"
              />
              <path
                className="rs-al-belly"
                d="M26.8 54.5L23.7 55.2A25.1 25.1 0 0 1 24.8 39.7L27.1 40.7A22.3 22.3 0 0 0 26.8 54.5Z"
              />
              <path className="rs-al-seam" d="M23.1 55.3L16.8 56.6M22.4 48.4L16.7 48.1" />
              <g className="rs-al-t rs-al-t5">
                <path
                  className="rs-al-body"
                  d="M24.5 41.9L18.4 39.8A30.6 30.6 0 0 1 30.9 25.5L33.4 29.2A25.2 25.2 0 0 0 24.5 41.9ZM20.4 37.5L19.9 31.2L21.9 34.7ZM25.2 30.9L26.3 24.8L27.3 28.6Z"
                />
                <path
                  className="rs-al-belly"
                  d="M26.5 42.6L24.1 41.8A25.6 25.6 0 0 1 33.2 28.8L34.2 30.2A23.4 23.4 0 0 0 26.5 42.6Z"
                />
                <path className="rs-al-seam" d="M23.5 41.6L18.8 39.9M26.5 35.2L23 32.8" />
                <g className="rs-al-t rs-al-t6">
                  <path
                    className="rs-al-body"
                    d="M31.7 30.6L28.6 26.9A29.2 29.2 0 0 1 43.3 23.1A26.4 26.4 0 0 0 31.7 30.6ZM31.4 26.2L34.3 21.2L34 24.6Z"
                  />
                  <path
                    className="rs-al-belly"
                    d="M32.7 31.8L31.5 30.3A26.4 26.4 0 0 1 43.3 23.3A25.4 25.4 0 0 0 32.7 31.8Z"
                  />
                  <path className="rs-al-seam" d="M31.1 29.8L28.8 27.2" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      {/* Trunk: three nested segments toward the head. The last one carries the forelimb */}
      <g className="rs-al-h rs-al-h1">
        <path
          className="rs-al-body"
          d="M66.4 65.5L75.6 73.1A36.3 36.3 0 0 0 84.5 50L71.9 50A24 24 0 0 1 66.4 65.5ZM83.1 56.7L85 64.6L82 61.1ZM79.2 66.8L78.6 74.8L76.8 70.6Z"
        />
        <path
          className="rs-al-belly"
          d="M61.8 61.6L66.8 65.7A24.4 24.4 0 0 0 72.3 50L65.5 50A17.7 17.7 0 0 1 61.8 61.6Z"
        />
        <path className="rs-al-seam" d="M67.2 66.1L75.3 72.9M71.1 59.6L81.2 63.7" />
        <g className="rs-al-h rs-al-h2">
          <path
            className="rs-al-body"
            d="M71.8 52.1L84.5 53.2A36.2 36.2 0 0 0 77.3 29.5L67.8 36.2A24 24 0 0 1 71.8 52.1ZM80.4 35.5L86.4 40.8L81.9 39.7ZM83.5 45.9L87.7 52.8L83.8 50.3Z"
          />
          <path
            className="rs-al-belly"
            d="M65.3 51.5L72.2 52.1A24.4 24.4 0 0 0 68.1 35.9L62.9 39.6A17.8 17.8 0 0 1 65.3 51.5Z"
          />
          <path className="rs-al-seam" d="M72.8 52.2L84.1 53.2M72.4 44.6L83 42.2" />
          <g className="rs-al-h rs-al-h3">
            <path className="rs-al-limb" d="M62.5 35.5L58.4 42.2L53 39.7" />
            <path className="rs-al-toe" d="M53 39.7L50.2 41.1M53 39.7L50 38.4M53 39.7L51.4 36.2" />
            <path
              className="rs-al-body"
              d="M68.9 38L79.2 32A35.2 35.2 0 0 0 59.8 17.6L56.4 27A24.3 24.3 0 0 1 68.9 38ZM65.5 20.6L73.3 21.4L69.1 23.1ZM74.1 26.8L81.4 30L76.8 30.2Z"
            />
            <path
              className="rs-al-belly"
              d="M63.6 41L69.2 37.8A24.7 24.7 0 0 0 56.5 26.6L54.7 31.7A18.8 18.8 0 0 1 63.6 41Z"
            />
            <path className="rs-al-seam" d="M69.7 37.5L78.8 32.2M65.1 31.4L71.5 24.3" />
            {/* Head: a rigid wedge with spines at the back. The lower jaw is hinged below the eye; the dark line is the upper lip */}
            <g className="rs-al-h rs-al-h4">
              <g className="rs-al-jaw">
                <path
                  className="rs-al-belly"
                  d="M53.3 25.1L44.4 24.6L40.6 25.1Q40.4 28.5 43 28.4L48.4 29.4L52.2 30Z"
                />
              </g>
              <path className="rs-al-belly" d="M58.9 26.6L52.5 24.6L51.9 30L56.2 32.3Z" />
              <path
                className="rs-al-body"
                d="M62.6 18.7Q53.7 14 43.4 17.1Q37.2 19.5 38.7 23.1L44.2 22.7L52.4 24.8L58.6 27.2ZM57 17.4L65 16L61.2 18.9ZM51.6 16L58.2 14.4L55.7 16.7Z"
              />
              <path className="rs-al-seam" d="M39.3 23.1L44.2 22.7" />
              <circle className="rs-al-eye" cx="52.8" cy="19.4" r="1.7" />
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

/** Armadillo girdled lizard spinner. It bites its own tail and holds a ring. */
export function ArmadilloLizardSpinner(
  props: AnimalSpinnerProps<ArmadilloLizardMorph, ArmadilloLizardBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="armadillo-lizard"
      prefix="al"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
