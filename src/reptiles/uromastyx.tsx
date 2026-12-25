import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Spiny-tailed lizard (Uromastyx geyri, the Saharan spiny-tailed lizard).
// Spec: specs/023-uromastyx/spec.md
//
// Seen from directly above (head up). A wide, flat torso, a short blunt head, stout limbs, and a
// thick tail made of whorls whose spines stick out on both sides (a saw-toothed edge).
// Behaviors: tail lash (the spiny tail is swung from side to side in bursts, in defense) / basking
// (it lies still; the dull, dark body turns bright as it warms up and the spots come out).
// Morphs: natural color forms, not breeds (the red and yellow of dominant males, and the tan of
// most other individuals). Expressed only as palette overrides.
// Not drawn: a burrow or any other scenery, the tail blocking a burrow, a crest or a beard, spines
// anywhere but on the tail.

/** Species metadata. */
export const UROMASTYX_INFO = {
  id: "uromastyx",
  group: "reptiles",
  nameJa: "トゲオアガマ",
  nameEn: "Spiny-tailed lizard",
  scientificName: "Uromastyx geyri",
  behaviors: [
    {
      id: "tail-lash",
      nameJa: "尾を振り回す",
      nameEn: "Tail lash",
      descriptionJa:
        "外敵を追い払うときのように、トゲの並んだ太い尾を左右に激しく振り回す。尾は付け根から先へ、むちのようにしなる。",
      descriptionEn:
        "Lashes its thick, spiny tail from side to side in bursts, as it does to drive off an attacker. The lash runs down the tail like a whip.",
      cycleSeconds: 4,
    },
    {
      id: "bask",
      nameJa: "日光浴",
      nameEn: "Basking",
      descriptionJa:
        "じっと日光浴をして体を温める。体が冷えているあいだはくすんだ暗い色だが、温まるにつれて明るく鮮やかな体色になる。",
      descriptionEn:
        "Lies still and basks. Dull and dark while it is cool, its colors turn light and bright as it warms up.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "red", nameJa: "レッド", nameEn: "Red" },
    { id: "yellow", nameJa: "イエロー", nameEn: "Yellow" },
    { id: "tan", nameJa: "タン", nameEn: "Tan" },
  ],
  spec: "023-uromastyx",
} as const satisfies SpeciesInfo;

/** Available morphs (natural color forms). */
export type UromastyxMorph = (typeof UROMASTYX_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type UromastyxBehavior = (typeof UROMASTYX_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["red", "yellow", "tan"] as const;
const BEHAVIORS = ["tail-lash", "bask"] as const;

// spot: the lighter spots on the back (brown freckles in the tan form). ring: the seams between
// the tail whorls. cool: the dull, dark shade of the body while it is cool (basking only).
const PALETTE: Palette<"body" | "spot" | "ring" | "eye" | "cool"> = {
  color: { body: "#e0652b", spot: "#f8cf7a", ring: "#a5451f", eye: "#2a1d12", cool: "#8e5840" },
  mono: { body: "ink", spot: "paper", ring: "paper", eye: "paper", cool: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // The yellow form of dominant males.
    yellow: { color: { body: "#e8b923", spot: "#fdf0a8", ring: "#a67d18", cool: "#8f7a3c" } },
    // Most individuals (females included): pale tan with brown freckles.
    tan: { color: { body: "#cfab80", spot: "#8f6c49", ring: "#a2835e", cool: "#8a7560" } },
  },
};

// Tail: the whorls are grouped into four nested segments. Every segment makes the same swing, each
// a little later than the one before it, so the lash runs from the base to the tip like a whip
// (the angles add up toward the tip).
// Basking: the fill (and the stroke of the limbs) goes from the dull shade to the body color and
// back; the spots and the tail seams fade in with it. In mono the dull shade is ink too, so only
// the spots and the seams change.
// The artwork without animation is the rest pose: tail straight, bright body, spots visible.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-um-body{fill:var(--rs-body)}
.rs-um-limb{fill:none;stroke:var(--rs-body);stroke-width:6.2;stroke-linecap:round;stroke-linejoin:round}
.rs-um-toe{fill:none;stroke:var(--rs-body);stroke-width:1.7;stroke-linecap:round}
.rs-um-spot{fill:none;stroke:var(--rs-spot);stroke-width:2.8;stroke-linecap:round}
.rs-um-ring{fill:none;stroke:var(--rs-ring);stroke-width:.6;stroke-linecap:round}
.rs-um-eye{fill:var(--rs-eye)}
.rs-um-s1{transform-origin:50px 56.5px;--rs-um-a:20deg}
.rs-um-s2{transform-origin:50px 67.3px;--rs-um-a:12deg}
.rs-um-s3{transform-origin:50px 74.5px;--rs-um-a:10deg}
.rs-um-s4{transform-origin:50px 85.3px;--rs-um-a:8deg}
.rs-um-torso{transform-origin:50px 40px;animation:rs-um-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-um-b-tail-lash .rs-um-seg{animation:rs-um-lash calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-um-b-tail-lash .rs-um-s2{animation-delay:calc(-3.94s / var(--rs-speed))}
.rs-um-b-tail-lash .rs-um-s3{animation-delay:calc(-3.88s / var(--rs-speed))}
.rs-um-b-tail-lash .rs-um-s4{animation-delay:calc(-3.82s / var(--rs-speed))}
.rs-um-b-bask .rs-um-body{animation:rs-um-warm calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-um-b-bask .rs-um-limb,.rs-um-b-bask .rs-um-toe{animation:rs-um-warm-line calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-um-b-bask .rs-um-spot,.rs-um-b-bask .rs-um-ring{animation:rs-um-vivid calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-um-lash{0%,38%,50%,88%,100%{transform:rotate(0deg)}6%,22%,64%,80%{transform:rotate(var(--rs-um-a))}14%,30%,56%,72%{transform:rotate(calc(var(--rs-um-a) * -1))}}
@keyframes rs-um-warm{0%,100%{fill:var(--rs-cool)}45%,82%{fill:var(--rs-body)}}
@keyframes rs-um-warm-line{0%,100%{stroke:var(--rs-cool)}45%,82%{stroke:var(--rs-body)}}
@keyframes rs-um-vivid{0%,100%{opacity:.15}45%,82%{opacity:1}}
@keyframes rs-um-breathe{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.04)}}
`;

const ART = (
  <>
    {/* Limbs. Short and stout, with short thin toes (no toe pads) */}
    <path className="rs-um-limb" d="M39 29.5L28 28L25.5 22" />
    <path
      className="rs-um-toe"
      d="M25.5 22L21.3 21.4M25.5 22L22 18.6M25.5 22L24.4 17.4M25.5 22L27 17.6M25.5 22L29.2 19.2"
    />
    <path className="rs-um-limb" d="M61 29.5L72 28L74.5 22" />
    <path
      className="rs-um-toe"
      d="M74.5 22L78.7 21.4M74.5 22L78 18.6M74.5 22L75.6 17.4M74.5 22L73 17.6M74.5 22L70.8 19.2"
    />
    <path className="rs-um-limb" d="M40 54L27 53L24 60" />
    <path
      className="rs-um-toe"
      d="M24 60L19.6 59.4M24 60L19.8 62.6M24 60L21.4 64.8M24 60L23.8 65.2M24 60L26.4 64.2"
    />
    <path className="rs-um-limb" d="M60 54L73 53L76 60" />
    <path
      className="rs-um-toe"
      d="M76 60L80.4 59.4M76 60L80.2 62.6M76 60L78.6 64.8M76 60L76.2 65.2M76 60L73.6 64.2"
    />

    {/* Tail. Ten whorls, each ending in a spine on both sides; as wide as the hips at the base.
        The circle at each joint fills the gap that opens on the outside of a bend. The seams are
        drawn after the next segment so that its joint does not cover them */}
    <g className="rs-um-seg rs-um-s1">
      <path
        className="rs-um-body"
        d="M39.6 56.5L60.4 56.5L63 59.7L59.4 60.4L40.6 60.4L37 59.7ZM40.3 60.1L59.7 60.1L62.3 63.3L58.7 64L41.3 64L37.7 63.3ZM41 63.7L59 63.7L61.6 66.9L58 67.6L42 67.6L38.4 66.9Z"
      />
      <g className="rs-um-seg rs-um-s2">
        <circle className="rs-um-body" cx="50" cy="67.3" r="7.9" />
        <path
          className="rs-um-body"
          d="M41.7 67.3L58.3 67.3L60.9 70.5L57.3 71.2L42.7 71.2L39.1 70.5ZM42.4 70.9L57.6 70.9L60.2 74.1L56.6 74.8L43.4 74.8L39.8 74.1Z"
        />
        <g className="rs-um-seg rs-um-s3">
          <circle className="rs-um-body" cx="50" cy="74.5" r="6.5" />
          <path
            className="rs-um-body"
            d="M43.1 74.5L56.9 74.5L59.5 77.7L55.9 78.4L44.1 78.4L40.5 77.7ZM43.8 78.1L56.2 78.1L58.8 81.3L55.2 82L44.8 82L41.2 81.3ZM44.5 81.7L55.5 81.7L58.1 84.9L54.5 85.6L45.5 85.6L41.9 84.9Z"
          />
          <g className="rs-um-seg rs-um-s4">
            <circle className="rs-um-body" cx="50" cy="85.3" r="4.4" />
            <path
              className="rs-um-body"
              d="M45.2 85.3L54.8 85.3L57.4 88.5L53.8 89.2L46.2 89.2L42.6 88.5ZM45.9 88.9L54.1 88.9L56.7 92.1L53.1 92.8L46.9 92.8L43.3 92.1ZM46.6 92.2L53.4 92.2L50 95.7Z"
            />
            <path className="rs-um-ring" d="M47.6 85.5H52.4M48.3 89.1H51.7" />
          </g>
          <path className="rs-um-ring" d="M45.5 74.7H54.5M46.2 78.3H53.8M46.9 81.9H53.1" />
        </g>
        <path className="rs-um-ring" d="M44.1 67.5H55.9M44.8 71.1H55.2" />
      </g>
      <path className="rs-um-ring" d="M42.7 60.3H57.3M43.4 63.9H56.6" />
    </g>

    {/* Torso. Wide and flat, with lighter spots in rows across the back */}
    <g className="rs-um-torso">
      <path
        className="rs-um-body"
        d="M43 21C37 25 32.5 32 32.5 40.5C32.5 49 37.5 55 41 59C44 62 56 62 59 59C62.5 55 67.5 49 67.5 40.5C67.5 32 63 25 57 21Z"
      />
      <path
        className="rs-um-spot"
        d="M44.5 27.5h.01M55.5 27.5h.01M39 33h.01M46.5 33h.01M53.5 33h.01M61 33h.01M36.5 39h.01M43 39h.01M50 39h.01M57 39h.01M63.5 39h.01M39 45h.01M46.5 45h.01M53.5 45h.01M61 45h.01M42 51h.01M50 51h.01M58 51h.01M46 56.5h.01M54 56.5h.01"
      />
    </g>

    {/* Head. Short and blunt, widest at the back, with an eye on each side */}
    <path
      className="rs-um-body"
      d="M50 6C53.5 6 55.5 8 56.5 11C57.5 14 58.6 16 58.6 18.5C58.6 22 55 24.5 50 24.5C45 24.5 41.4 22 41.4 18.5C41.4 16 42.5 14 43.5 11C44.5 8 46.5 6 50 6Z"
    />
    <circle className="rs-um-eye" cx="44.8" cy="14.2" r="1.5" />
    <circle className="rs-um-eye" cx="55.2" cy="14.2" r="1.5" />
  </>
);

/**
 * Spiny-tailed lizard spinner. You can pick a behavior (tail lash / basking) and a color form
 * (red / yellow / tan).
 */
export function UromastyxSpinner(props: AnimalSpinnerProps<UromastyxMorph, UromastyxBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="uromastyx"
      prefix="um"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
