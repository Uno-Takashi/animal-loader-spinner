import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Central bearded dragon (Pogona vitticeps). Spec: specs/003-bearded-dragon/spec.md
//
// Seen from the side (head to the right). The outline shows the "beard" under the throat, the
// spines behind the lower jaw and along the flanks, and the wide triangular head.
// The tail is about as long as the head and torso together (from the left edge of the frame to
// the hips).
// Behaviors: arm wave (a submissive signal) / head bob (a dominance display; the beard inflates
// and turns black) / gaping to regulate body temperature (the beard does not inflate). Signals
// with opposite meanings are not mixed within one behavior.
// Morphs: palette overrides, plus one CSS rule: the patternless Zero repaints the back pattern in
// the body's color (the spot token also paints the limb rims and the mouth line, so it cannot be
// changed in the palette).

/** Species metadata. */
export const BEARDED_DRAGON_INFO = {
  id: "bearded-dragon",
  group: "reptiles",
  nameJa: "フトアゴヒゲトカゲ",
  nameEn: "Central bearded dragon",
  scientificName: "Pogona vitticeps",
  behaviors: [
    {
      id: "arm-wave",
      nameJa: "アームウェービング",
      nameEn: "Arm wave",
      descriptionJa:
        "3 本の肢で立ち、片方の前肢を持ち上げてゆっくり円を描いて回す。敵意が無いことを示す服従の合図。回し終えると、頭をゆっくり下げる。",
      descriptionEn:
        "Stands on three legs and slowly circles one forelimb, a submissive signal that defuses confrontation, then gives a slow bow.",
      cycleSeconds: 4,
    },
    {
      id: "head-bob",
      nameJa: "ヘッドボビング",
      nameEn: "Head bob",
      descriptionJa:
        "喉の「ひげ」を膨らませて黒くし、頭を素早く上下に振る。オスが優位を誇示する合図で、アームウェービングとは逆の意味。",
      descriptionEn:
        "Bobs its head quickly with the beard inflated and blackened: a male's dominance display, the opposite of the arm wave.",
      cycleSeconds: 4,
    },
    {
      id: "gaping",
      nameJa: "口を開けて体温調節",
      nameEn: "Gaping",
      descriptionJa:
        "日光浴で体が温まると、口を開けたままにして、蒸発で熱を逃がす。威嚇ではないので、「ひげ」は膨らませない。",
      descriptionEn:
        "Holds its mouth open while basking to shed heat by evaporation. It is not a threat display, so the beard stays relaxed.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "hypo", nameJa: "ハイポ", nameEn: "Hypo" },
    { id: "red", nameJa: "レッド", nameEn: "Red" },
    { id: "citrus", nameJa: "シトラス", nameEn: "Citrus" },
    { id: "zero", nameJa: "ゼロ", nameEn: "Zero" },
  ],
  spec: "003-bearded-dragon",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BeardedDragonMorph = (typeof BEARDED_DRAGON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BeardedDragonBehavior = (typeof BEARDED_DRAGON_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "hypo", "red", "citrus", "zero"] as const;
const BEHAVIORS = ["arm-wave", "head-bob", "gaping"] as const;

// spot: the back pattern and the rims of overlapping parts (the circling forelimb, the mouth
// line). flare: the black "beard" during the display.
const PALETTE: Palette<"body" | "spot" | "beard" | "flare" | "eye" | "mouth"> = {
  color: {
    body: "#c9a063",
    spot: "#8f6a3e",
    beard: "#dfc38c",
    flare: "#453d3a",
    eye: "#2a1d12",
    mouth: "#f2cf5b",
  },
  mono: { body: "ink", spot: "paper", beard: "ink", flare: "ink", eye: "paper", mouth: "paper" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Little black pigment. Lighter overall, with a fainter pattern.
    hypo: { color: { body: "#e9c98a", spot: "#c79d5e", beard: "#f2dca6" } },
    // Red to red-orange (a selectively bred color line).
    red: { color: { body: "#cf5a3a", spot: "#96321f", beard: "#eab590" } },
    // Vivid yellow (a selectively bred color line).
    citrus: { color: { body: "#ecc531", spot: "#bd8b1f", beard: "#f3df94" } },
    // No pattern. Silvery gray (the CSS hides the back pattern by giving it the body's color).
    zero: { color: { body: "#bdbbb8", spot: "#8f8d8b", beard: "#d3d1ce" } },
  },
};

// Forelimb: the whole limb makes one full turn around the shoulder (the hand traces a circle).
// The elbow bends while it passes over the top.
// A thick line laid underneath gives it a rim that stays distinct where it overlaps the torso
// (the rims of the upper arm and forearm are drawn first, the limb after).
// Beard: pale and deflated by default (the artwork without animation = the rest pose). It
// inflates and turns black only during the head bob.
// Mouth: opens by rotating the lower jaw on a hinge. While closed, the inside of the mouth is
// hidden behind the upper and lower jaws.
const CSS = `
.rs-bd-body{fill:var(--rs-body)}
.rs-bd-pat{fill:var(--rs-spot)}
.rs-bd-m-zero .rs-bd-pat{fill:var(--rs-body)}
.rs-bd-eye{fill:var(--rs-eye)}
.rs-bd-mouth{fill:var(--rs-mouth)}
.rs-bd-lip{fill:none;stroke:var(--rs-spot);stroke-width:0.8;stroke-linecap:round}
.rs-bd-limb{fill:none;stroke:var(--rs-body);stroke-width:4.4;stroke-linecap:round;stroke-linejoin:round}
.rs-bd-rim{fill:none;stroke:var(--rs-spot);stroke-width:6.1;stroke-linecap:round;stroke-linejoin:round}
.rs-bd-beard{fill:var(--rs-beard);transform-origin:84.5px 44.1px}
.rs-bd-arm{transform-origin:69.7px 57.4px}
.rs-bd-fore{transform-origin:67.7px 64.4px}
.rs-bd-head{transform-origin:75.9px 44.1px}
.rs-bd-jaw{transform-origin:76.3px 43.3px}
.rs-bd-torso{transform-origin:58.7px 68.3px;animation:rs-bd-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-fore{animation:rs-bd-flex calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-arm-wave .rs-bd-head{animation:rs-bd-bow calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-head-bob .rs-bd-head{animation:rs-bd-bob calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-head-bob .rs-bd-beard{animation:rs-bd-flare calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-bd-b-gaping .rs-bd-jaw{animation:rs-bd-gape calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bd-wave{0%{transform:rotate(0deg)}32%{transform:rotate(360deg)}64%,100%{transform:rotate(720deg)}}
@keyframes rs-bd-flex{0%,32%,64%,100%{transform:rotate(0deg)}16%,48%{transform:rotate(-40deg)}}
@keyframes rs-bd-bow{0%,68%,100%{transform:rotate(0deg)}80%,86%{transform:rotate(10deg)}}
@keyframes rs-bd-bob{0%,36%,50%,86%,100%{transform:rotate(0deg)}6%,18%,30%,56%,68%,80%{transform:rotate(9deg)}12%,24%,62%,74%{transform:rotate(-5deg)}}
@keyframes rs-bd-flare{0%,100%{fill:var(--rs-flare);transform:scale(1.15,1.45)}50%{fill:var(--rs-flare);transform:scale(1.2,1.6)}}
@keyframes rs-bd-gape{0%,8%,84%,100%{transform:rotate(0deg)}24%,68%{transform:rotate(27deg)}}
@keyframes rs-bd-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}
`;

const ART = (
  <>
    {/* Far-side limbs (they stay on the ground) */}
    <path className="rs-bd-limb" d="M47 64.4L43.5 67.9L42.4 70.9L46.7 71" />
    <path className="rs-bd-limb" d="M73.6 57.4L73.2 64.4L75.5 70.9L79.8 71" />

    {/* Tail. About as long as the head and torso together. The tip touches the ground */}
    <path
      className="rs-bd-body rs-bd-tail"
      d="M50.9 55.8C40 57.4 21 65.5 3.5 71.8C20 73 37 71.8 50.9 67.5Z"
    />
    <ellipse
      className="rs-bd-pat"
      cx="42"
      cy="62.5"
      rx="1.2"
      ry="2.5"
      transform="rotate(-53 42 62.5)"
    />
    <ellipse
      className="rs-bd-pat"
      cx="33.5"
      cy="64.7"
      rx="1.1"
      ry="2.1"
      transform="rotate(-53 33.5 64.7)"
    />
    <ellipse
      className="rs-bd-pat"
      cx="25"
      cy="67"
      rx="0.9"
      ry="1.7"
      transform="rotate(-53 25 67)"
    />
    <ellipse
      className="rs-bd-pat"
      cx="17"
      cy="69.1"
      rx="0.8"
      ry="1.3"
      transform="rotate(-53 17 69.1)"
    />

    {/* Torso. Low and wide. A row of spines along the flank */}
    <g className="rs-bd-torso">
      <path
        className="rs-bd-body"
        d="M50.2 66.4L51.7 70.2L53.7 67L55.6 70.3L57.6 66.9L59.5 69.8L61.5 66.3L63.4 69.1L65.4 65.2L67.3 67.5L68.9 63.6L70.8 65.5L72 60.9Z"
      />
      <path
        className="rs-bd-body"
        d="M45.5 58.1C51.7 53.5 60.3 49.6 68.1 46.4L76.7 41.8C79 48 78.2 55.8 73.6 60.5C67.3 66.7 55.6 69.1 46.3 66.7Z"
      />
      <ellipse
        className="rs-bd-pat"
        cx="50.9"
        cy="57.8"
        rx="2.3"
        ry="1.5"
        transform="rotate(-30 50.9 57.8)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="56.4"
        cy="54.6"
        rx="2.3"
        ry="1.5"
        transform="rotate(-28 56.4 54.6)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="62.2"
        cy="51.9"
        rx="2.3"
        ry="1.5"
        transform="rotate(-25 62.2 51.9)"
      />
      <ellipse
        className="rs-bd-pat"
        cx="68.1"
        cy="49.4"
        rx="2"
        ry="1.3"
        transform="rotate(-24 68.1 49.4)"
      />
    </g>

    {/* Near-side hind limb. A thick-line rim is laid underneath (it stays distinct where it
        overlaps the torso) */}
    <path className="rs-bd-rim" d="M50.5 61.6L55.6 65.9L51.3 70.9L55.6 71" />
    <path className="rs-bd-limb" d="M50.5 61.6L55.6 65.9L51.3 70.9L55.6 71" />

    {/* Head. A wide triangle. The "beard" under the throat, spines behind the lower jaw */}
    <g className="rs-bd-head">
      <path className="rs-bd-mouth" d="M76.3 43.3L94.2 40.6L93.4 43Z" />
      <g className="rs-bd-jaw">
        <path className="rs-bd-mouth" d="M76.3 43.3L89.9 35.1L95.1 40Z" />
        <path
          className="rs-bd-beard"
          d="M76.3 44.1L92.3 42.9L91 46L91.7 48.6L89 47.5L89 50.8L86.4 48.9L85.7 52.4L83.4 49.6L82.3 53L80.6 49.6L78.7 52.7L77.8 48.9L74.8 50.8L75.9 46.9Z"
        />
        <path
          className="rs-bd-body"
          d="M75.5 42.9L95.1 40C95.6 41.8 94.6 43.2 93.4 43.6L79 48C76.7 48 75.5 45.7 75.5 42.9Z"
        />
      </g>
      <path
        className="rs-bd-body"
        d="M74.7 34L70.4 34.6L73.6 36.8L69.7 38.6L73.6 40L70.6 43L75.9 42.9Z"
      />
      <path
        className="rs-bd-body"
        d="M72.8 37.9C73.6 31.6 78.2 28.5 83.7 29.3C89.2 30.1 93.8 33.2 96.2 37.1C97 38.5 96.4 40 95.1 40.5L77.1 43.7Z"
      />
      <circle className="rs-bd-eye" cx="85.3" cy="34.4" r="1.8" />
      <path className="rs-bd-lip" d="M79.8 43.2L94.6 40.6" />
    </g>

    {/* Near-side forelimb (it circles in the arm wave). The upper arm and the part below the elbow.
        A thick-line rim is laid underneath */}
    <g className="rs-bd-arm">
      <path className="rs-bd-rim" d="M69.7 57.4L67.7 64.4" />
      <g className="rs-bd-fore">
        <path className="rs-bd-rim" d="M67.7 64.4L69.7 70.9L74 71" />
      </g>
      <path className="rs-bd-limb" d="M69.7 57.4L67.7 64.4" />
      <g className="rs-bd-fore">
        <path className="rs-bd-limb" d="M67.7 64.4L69.7 70.9L74 71" />
      </g>
    </g>
  </>
);

/**
 * Central bearded dragon spinner. You can pick a behavior (arm wave / head bob / gaping to
 * regulate body temperature) and a morph.
 */
export function BeardedDragonSpinner(
  props: AnimalSpinnerProps<BeardedDragonMorph, BeardedDragonBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="bearded-dragon"
      prefix="bd"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
