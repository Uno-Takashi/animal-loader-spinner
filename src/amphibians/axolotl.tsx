import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Axolotl (Ambystoma mexicanum). Spec: specs/032-axolotl/spec.md
//
// Seen from the front, resting on the bottom on its forelimbs, as it looks through the glass of a tank.
// Three feathery gills stand on each side, from behind the head. The hind limbs and the tail are hidden
// behind the body.
// Behaviors: gill flick (all six gills sweep back together, away from the viewer, and spread again
// slowly) / suction feeding (the mouth opens wide, the throat drops, the mouth closes).
// Morphs: leucistic, the pink one everybody knows, and the wild type, golden albino, melanoid and copper.

/** Species metadata. */
export const AXOLOTL_INFO = {
  id: "axolotl",
  group: "amphibians",
  nameJa: "ウーパールーパー",
  nameEn: "Axolotl",
  scientificName: "Ambystoma mexicanum",
  behaviors: [
    {
      id: "gill-flick",
      nameJa: "えらを払う",
      nameEn: "Gill flick",
      descriptionJa:
        "頭の左右に3本ずつある羽のような外えらを、ときどき払うように動かして呼吸する。おとなになっても幼生の姿のままで、外えらは一生残る。",
      descriptionEn:
        "Breathes by flicking its feathery external gills, three on each side of the head, from time to time. It keeps the look of a larva, and its gills, as an adult.",
      cycleSeconds: 5,
    },
    {
      id: "suction-feed",
      nameJa: "吸い込んで食べる",
      nameEn: "Suction feeding",
      descriptionJa: "口を開けると同時に口の中を広げ、流れ込む水ごと餌を吸い込む。",
      descriptionEn:
        "Opens its mouth and expands the space inside, so that water rushes in and carries the food with it.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "leucistic", nameJa: "リューシスティック", nameEn: "Leucistic" },
    { id: "wild", nameJa: "野生色（マーブル）", nameEn: "Wild type" },
    { id: "golden-albino", nameJa: "ゴールデンアルビノ", nameEn: "Golden albino" },
    { id: "melanoid", nameJa: "メラノイド（ブラック）", nameEn: "Melanoid" },
    { id: "copper", nameJa: "カッパー", nameEn: "Copper" },
  ],
  spec: "032-axolotl",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AxolotlMorph = (typeof AXOLOTL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AxolotlBehavior = (typeof AXOLOTL_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["leucistic", "wild", "golden-albino", "melanoid", "copper"] as const;
const BEHAVIORS = ["gill-flick", "suction-feed"] as const;

// iris: a ring around the pupil. The melanoid has no shiny one: it is the eye's color.
// line: the lips and the fold under the throat. spot: speckles, which most morphs do not have.
const PALETTE: Palette<"body" | "gill" | "spot" | "eye" | "iris" | "line" | "mouth"> = {
  color: {
    body: "#f0b4ba",
    gill: "#d4486c",
    spot: "var(--rs-body)",
    eye: "#33222a",
    iris: "#c99a86",
    line: "#c4727f",
    mouth: "#a63d55",
  },
  mono: {
    body: "ink",
    gill: "ink",
    spot: "ink",
    eye: "paper",
    iris: "paper",
    line: "paper",
    mouth: "paper",
  },
  primary: "body",
  secondary: "gill",
  morphs: {
    wild: {
      color: {
        body: "#7d7850",
        gill: "#a0525c",
        spot: "#4f4c33",
        iris: "#d9bf5c",
        line: "#4a472f",
      },
      mono: { spot: "paper" },
    },
    "golden-albino": {
      color: {
        body: "#ecd08c",
        gill: "#e2607a",
        eye: "#c9405e",
        iris: "#f6dfa0",
        line: "#bf9a4e",
      },
    },
    melanoid: {
      color: {
        body: "#5b5a68",
        gill: "#80566b",
        eye: "#16151b",
        iris: "var(--rs-eye)",
        line: "#33323d",
        mouth: "#8a3a50",
      },
    },
    copper: {
      color: {
        body: "#c08a5c",
        gill: "#b5505a",
        spot: "#8f5d38",
        eye: "#4a2420",
        iris: "#dcae66",
        line: "#85532f",
      },
      mono: { spot: "paper" },
    },
  },
};

// The gills are drawn pointing up from (0, 0), where they join the head, and placed by the group around
// them. Seen from the front, a gill that sweeps back turns inward and is seen shorter: the top one
// stands up and stays long, the lowest almost disappears behind the head.
// The lip is turned over while the mouth is open, and is then its upper edge.
const CSS = `
.rs-ax-body{fill:var(--rs-body)}
.rs-ax-stalk,.rs-ax-feather,.rs-ax-limb,.rs-ax-toe,.rs-ax-lip,.rs-ax-fold{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ax-stalk{stroke:var(--rs-gill);stroke-width:3.6}
.rs-ax-feather{stroke:var(--rs-gill);stroke-width:1.9}
.rs-ax-limb{stroke:var(--rs-body);stroke-width:6.5}
.rs-ax-toe{stroke:var(--rs-body);stroke-width:2.6}
.rs-ax-fold{stroke:var(--rs-line);stroke-width:1.6}
.rs-ax-spot{fill:var(--rs-spot)}
.rs-ax-eye{fill:var(--rs-eye);stroke:var(--rs-iris);stroke-width:1.1}
.rs-ax-lip{stroke:var(--rs-line);stroke-width:1.8;transform-origin:50px 60px}
.rs-ax-mouth{fill:var(--rs-mouth);transform-origin:50px 60px;transform:scaleY(0)}
.rs-ax-gill{transform-origin:0px 0px}
.rs-ax-b-gill-flick .rs-ax-g1{animation:rs-ax-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ax-b-gill-flick .rs-ax-g2{animation:rs-ax-mid calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ax-b-gill-flick .rs-ax-g3{animation:rs-ax-low calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ax-b-suction-feed .rs-ax-mouth{animation:rs-ax-gape calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ax-b-suction-feed .rs-ax-lip{animation:rs-ax-part calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ax-b-suction-feed .rs-ax-throat{animation:rs-ax-drop calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ax-up{0%,10%,40%,52%,82%,100%{transform:rotate(0deg) scale(1)}15%,57%{transform:rotate(20deg) scale(.8,.86)}}
@keyframes rs-ax-mid{0%,10%,40%,52%,82%,100%{transform:rotate(0deg) scale(1)}15%,57%{transform:rotate(26deg) scale(.75,.5)}}
@keyframes rs-ax-low{0%,10%,40%,52%,82%,100%{transform:rotate(0deg) scale(1)}15%,57%{transform:rotate(34deg) scale(.7,.3)}}
@keyframes rs-ax-gape{0%,30%{transform:scale(1,0)}37%,46%{transform:scale(.84,1)}56%,100%{transform:scale(1,0)}}
@keyframes rs-ax-part{0%,30%{transform:scale(1,1)}37%,46%{transform:scale(.84,-.95)}56%,100%{transform:scale(1,1)}}
@keyframes rs-ax-drop{0%,33%{transform:translateY(0)}49%,54%{transform:translateY(5px)}80%,100%{transform:translateY(0)}}
`;

const STALK = "M0 3V-26";
const FEATHER =
  "M0 -5l-4.8 -3.2M0 -5l4.8 -3.2M0 -10l-5 -3.4M0 -10l5 -3.4M0 -15l-4.6 -3.4M0 -15l4.6 -3.4M0 -20l-3.8 -3.2M0 -20l3.8 -3.2";

// The gills of the left side, from the top one down.
const GILLS = (
  <>
    <g transform="translate(30 45) rotate(-22)">
      <g className="rs-ax-gill rs-ax-g1">
        <path className="rs-ax-stalk" d={STALK} />
        <path className="rs-ax-feather" d={FEATHER} />
      </g>
    </g>
    <g transform="translate(25 51) rotate(-56)">
      <g className="rs-ax-gill rs-ax-g2">
        <path className="rs-ax-stalk" d={STALK} />
        <path className="rs-ax-feather" d={FEATHER} />
      </g>
    </g>
    <g transform="translate(25 58) rotate(-90) scale(.76)">
      <g className="rs-ax-gill rs-ax-g3">
        <path className="rs-ax-stalk" d={STALK} />
        <path className="rs-ax-feather" d={FEATHER} />
      </g>
    </g>
  </>
);

const ART = (
  <>
    {/* Gills, three on each side, joined to the head behind the eyes and drawn behind it */}
    {GILLS}
    <g transform="matrix(-1 0 0 1 100 0)">{GILLS}</g>

    {/* Trunk, seen from the front, and the forelimbs with four toes each */}
    <ellipse className="rs-ax-body" cx="50" cy="73" rx="19" ry="13.5" />
    <path className="rs-ax-limb" d="M35 73L25 81" />
    <path className="rs-ax-toe" d="M25 82l-8 -1.5M25 82l-7.4 3M25 82l-3.6 5.6M25 82l1.4 5.8" />
    <path className="rs-ax-limb" d="M65 73L75 81" />
    <path className="rs-ax-toe" d="M75 82l8 -1.5M75 82l7.4 3M75 82l3.6 5.6M75 82l-1.4 5.8" />

    {/* Throat: a fold under the head at rest, lower while the mouth sucks */}
    <g className="rs-ax-throat">
      <path className="rs-ax-body" d="M29 64C32 73 42 75.5 50 75.5C58 75.5 68 73 71 64Z" />
      <path className="rs-ax-fold" d="M36 73.2Q50 77.4 64 73.2" />
    </g>

    {/* Head: broad and flat, with small eyes far apart and no eyelids */}
    <path
      className="rs-ax-body"
      d="M50 34C66 34 80 43 80 56C80 68 66 73.5 50 73.5C34 73.5 20 68 20 56C20 43 34 34 50 34Z"
    />
    <g className="rs-ax-spot">
      <circle cx="42" cy="41" r="1.8" />
      <circle cx="53" cy="39" r="1.4" />
      <circle cx="60" cy="43.5" r="1.9" />
      <circle cx="49" cy="48" r="1.6" />
      <circle cx="38" cy="50" r="1.3" />
      <circle cx="62" cy="52" r="1.3" />
    </g>
    <circle className="rs-ax-eye" cx="30" cy="53" r="2.7" />
    <circle className="rs-ax-eye" cx="70" cy="53" r="2.7" />
    <path className="rs-ax-mouth" d="M34 60C39 54.5 61 54.5 66 60C65 75.5 35 75.5 34 60Z" />
    <path className="rs-ax-lip" d="M34 60Q50 68.5 66 60" />
  </>
);

/**
 * Axolotl spinner. You can pick a behavior (gill flick / suction feeding) and a morph (leucistic / wild
 * type / golden albino / melanoid / copper).
 */
export function AxolotlSpinner(props: AnimalSpinnerProps<AxolotlMorph, AxolotlBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="axolotl"
      prefix="ax"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
