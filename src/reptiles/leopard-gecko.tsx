import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Leopard gecko (Eublepharis macularius). Spec: specs/002-leopard-gecko/spec.md
//
// Seen from directly above (head up). The toes are drawn thin (it has no adhesive toe pads, so
// the toe tips do not spread).
// Behaviors: tail wave (the tail undulates, the tip rattles) / tongue flick (the tongue goes in
// and out). It blinks in both (unusually for a gecko, it has movable eyelids).
// Morphs: expressed only as palette overrides (the patternless Blizzard hides the spots and the
// tail bands by pointing them at the body token).

/** Species metadata. */
export const LEOPARD_GECKO_INFO = {
  id: "leopard-gecko",
  group: "reptiles",
  nameJa: "ヒョウモントカゲモドキ",
  nameEn: "Leopard gecko",
  scientificName: "Eublepharis macularius",
  behaviors: [
    {
      id: "tail-wave",
      nameJa: "尾を振る",
      nameEn: "Tail wave",
      descriptionJa:
        "獲物を狙うときのように尾をゆっくり波打たせ、尾先を小刻みに震わせる。ヤモリの仲間では例外的にまぶたがあり、まばたきをする。",
      descriptionEn:
        "Slowly waves its raised tail, as it does when stalking prey, then rattles the tip. Unlike most geckos it has movable eyelids, so it blinks.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-flick",
      nameJa: "舌でにおいを確かめる",
      nameEn: "Tongue flick",
      descriptionJa:
        "舌を出し入れして、周りのにおいを確かめる（舌で集めたにおいの粒子を、口の中の器官で感じ取る）。尾はゆったり揺らす。",
      descriptionEn:
        "Flicks its tongue to sample scents around it, carrying them to the vomeronasal organ, while the tail sways gently.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（ハイイエロー）", nameEn: "Normal (High Yellow)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "mack-snow", nameJa: "マックスノー", nameEn: "Mack Snow" },
    { id: "blizzard", nameJa: "ブリザード", nameEn: "Blizzard" },
    { id: "tangerine", nameJa: "タンジェリン", nameEn: "Tangerine" },
    { id: "black-night", nameJa: "ブラックナイト", nameEn: "Black Night" },
  ],
  spec: "002-leopard-gecko",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type LeopardGeckoMorph = (typeof LEOPARD_GECKO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type LeopardGeckoBehavior = (typeof LEOPARD_GECKO_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "albino", "mack-snow", "blizzard", "tangerine", "black-night"] as const;
const BEHAVIORS = ["tail-wave", "tongue-flick"] as const;

// `lid` is the line where the closed eyelids meet: a soft shade of the body, never black. In mono
// it is ink, so a closed eye is plain silhouette.
const PALETTE: Palette<"body" | "tail" | "spot" | "eye" | "tongue" | "lid"> = {
  color: {
    body: "#f0be3c",
    tail: "#ddd0e3",
    spot: "#3a2a1c",
    eye: "#2a1d12",
    tongue: "#e58a9b",
    lid: "#c9942a",
  },
  mono: { body: "ink", tail: "ink", spot: "paper", eye: "paper", tongue: "ink", lid: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Produces no black pigment. The spots turn brownish and the eyes reddish.
    albino: {
      color: { body: "#f5c98b", tail: "#efcdb8", spot: "#b47c5c", eye: "#a8483f", lid: "#d9a468" },
    },
    // The yellow is gone: black spots on a whitish ground.
    "mack-snow": {
      color: { body: "#d3cfcb", tail: "#e0dbe2", spot: "#2a2625", eye: "#1c1a19", lid: "#aaa49f" },
    },
    // No pattern. The spots and the tail bands point at the body token (not its hex again), so
    // they stay hidden when the `color` prop replaces the body.
    blizzard: {
      color: {
        body: "#cbc7d6",
        tail: "var(--rs-body)",
        spot: "var(--rs-body)",
        eye: "#2a2433",
        lid: "#a39eb4",
      },
      mono: { spot: "ink" },
    },
    // Strong orange with faint spots. The tail is orange too (carrot tail).
    tangerine: { color: { body: "#f08a2c", tail: "#f3a04a", spot: "#8a4a1c", lid: "#c5691c" } },
    // Heavy black pigment; the whole body is close to black. The lid line is lighter than the
    // body here (a darker one would be black).
    "black-night": {
      color: { body: "#3d3638", tail: "#474043", spot: "#1d191a", eye: "#0f0d0e", lid: "#6b6165" },
    },
  },
};

// Tail: the segments are nested, and the same swing is layered with a delay growing from the base
// to the tip (the wave travels toward the tip).
// Blink: the eye opening itself narrows from both sides to nothing and widens again (the lids
// are the head's own body color closing in), so no part of the dark eye is left anywhere while it
// is closed. The line where the lids meet lies under the eye and shows only then. Closed for only
// a small part of the cycle.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
// Tongue: retracted by default (the artwork without animation = the rest pose) and shown only in
// the "tongue flick" behavior.
const CSS = `
.rs-lg-body{fill:var(--rs-body)}
.rs-lg-tail{fill:var(--rs-tail)}
.rs-lg-spot{fill:var(--rs-spot)}
.rs-lg-eye{fill:var(--rs-eye);animation:rs-lg-blink calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-eye-l{transform-origin:41.6px 19.5px}
.rs-lg-eye-r{transform-origin:58.4px 19.5px}
.rs-lg-lid{fill:none;stroke:var(--rs-lid);stroke-width:.8;stroke-linecap:round}
.rs-lg-limb{fill:none;stroke:var(--rs-body);stroke-width:4.6;stroke-linecap:round;stroke-linejoin:round}
.rs-lg-toe{fill:none;stroke:var(--rs-body);stroke-width:1.5;stroke-linecap:round}
.rs-lg-s1{transform-origin:50px 61px;--rs-lg-a:7deg}
.rs-lg-s2{transform-origin:50px 68px;--rs-lg-a:10deg}
.rs-lg-s3{transform-origin:50px 75px;--rs-lg-a:12deg}
.rs-lg-s4{transform-origin:50px 81px;--rs-lg-a:13deg}
.rs-lg-s5{transform-origin:50px 86px;--rs-lg-a:13deg}
.rs-lg-rattle{transform-origin:50px 81px}
.rs-lg-tongue{fill:var(--rs-tongue);transform-origin:50px 9px;transform:scaleY(0)}
.rs-lg-torso{transform-origin:50px 46px;animation:rs-lg-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tail-wave .rs-lg-seg{animation:rs-lg-wag calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tail-wave .rs-lg-s2{animation-delay:calc(-1.75s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s3{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s4{animation-delay:calc(-1.25s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-s5{animation-delay:calc(-1s / var(--rs-speed))}
.rs-lg-b-tail-wave .rs-lg-rattle{animation:rs-lg-rattle calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-b-tongue-flick .rs-lg-seg{animation:rs-lg-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-lg-b-tongue-flick .rs-lg-s2{animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s3{animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s4{animation-delay:calc(-2.8s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-s5{animation-delay:calc(-2.4s / var(--rs-speed))}
.rs-lg-b-tongue-flick .rs-lg-tongue{animation:rs-lg-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-lg-b-tongue-flick .rs-lg-head{animation:rs-lg-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-lg-wag{0%,100%{transform:rotate(calc(var(--rs-lg-a) * -1))}50%{transform:rotate(var(--rs-lg-a))}}
@keyframes rs-lg-sway{0%,100%{transform:rotate(calc(var(--rs-lg-a) * -.4))}50%{transform:rotate(calc(var(--rs-lg-a) * .4))}}
@keyframes rs-lg-rattle{0%,78%,94%,100%{transform:rotate(0deg)}80%,84%,88%,92%{transform:rotate(7deg)}82%,86%,90%{transform:rotate(-7deg)}}
@keyframes rs-lg-blink{0%,43%,54%,100%{transform:scaleX(1)}46%,49%{transform:scaleX(0)}}
@keyframes rs-lg-breathe{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.04)}}
@keyframes rs-lg-flick{0%,18%,30%,58%,70%,100%{transform:scaleY(0)}21%,27%,61%,67%{transform:scaleY(1)}24%,64%{transform:scaleY(.7)}}
@keyframes rs-lg-nod{0%,16%,32%,56%,72%,100%{transform:translateY(0)}22%,26%,62%,66%{transform:translateY(-1px)}}
`;

const ART = (
  <>
    {/* Limbs. The toes are drawn as thin lines (it has no adhesive toe pads) */}
    <path className="rs-lg-limb" d="M43 35L32.5 32.5L29.5 25.5" />
    <path
      className="rs-lg-toe"
      d="M29.5 25.5L25.2 24.6M29.5 25.5L26 21.6M29.5 25.5L28.2 20.4M29.5 25.5L30.8 20.6M29.5 25.5L33 22.4"
    />
    <path className="rs-lg-limb" d="M57 35L67.5 32.5L70.5 25.5" />
    <path
      className="rs-lg-toe"
      d="M70.5 25.5L74.8 24.6M70.5 25.5L74 21.6M70.5 25.5L71.8 20.4M70.5 25.5L69.2 20.6M70.5 25.5L67 22.4"
    />
    <path className="rs-lg-limb" d="M44 57L32 54.5L28.5 61.5" />
    <path
      className="rs-lg-toe"
      d="M28.5 61.5L24.2 60.2M28.5 61.5L23.9 63.4M28.5 61.5L25 66M28.5 61.5L27.6 66.8M28.5 61.5L30.6 66.2"
    />
    <path className="rs-lg-limb" d="M56 57L68 54.5L71.5 61.5" />
    <path
      className="rs-lg-toe"
      d="M71.5 61.5L75.8 60.2M71.5 61.5L76.1 63.4M71.5 61.5L75 66M71.5 61.5L72.4 66.8M71.5 61.5L69.4 66.2"
    />

    {/* Tail. Thick at the base and tapering toward the tip (it stores nutrients) */}
    <g className="rs-lg-seg rs-lg-s1">
      <ellipse className="rs-lg-tail" cx="50" cy="65.5" rx="7.4" ry="6.5" />
      <ellipse className="rs-lg-spot" cx="50" cy="67" rx="6" ry="1.5" />
      <g className="rs-lg-seg rs-lg-s2">
        <ellipse className="rs-lg-tail" cx="50" cy="72.5" rx="7.8" ry="6.5" />
        <ellipse className="rs-lg-spot" cx="50" cy="73.5" rx="6.4" ry="1.5" />
        <g className="rs-lg-seg rs-lg-s3">
          <ellipse className="rs-lg-tail" cx="50" cy="79" rx="6.8" ry="6" />
          <ellipse className="rs-lg-spot" cx="50" cy="80" rx="5.4" ry="1.4" />
          <g className="rs-lg-rattle">
            <g className="rs-lg-seg rs-lg-s4">
              <ellipse className="rs-lg-tail" cx="50" cy="84.5" rx="5.2" ry="5.5" />
              <ellipse className="rs-lg-spot" cx="50" cy="85.8" rx="3.8" ry="1.2" />
              <g className="rs-lg-seg rs-lg-s5">
                <path
                  className="rs-lg-tail"
                  d="M45.6 86C46 91.5 48.6 96 50 97C51.4 96 54 91.5 54.4 86Z"
                />
                <ellipse className="rs-lg-spot" cx="50" cy="90.5" rx="2.2" ry="1" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    {/* Torso */}
    <g className="rs-lg-torso">
      <path
        className="rs-lg-body"
        d="M44 27C41 33 38 40 38.2 47C38.4 54 41.5 58.5 43 62C45 66.5 55 66.5 57 62C58.5 58.5 61.6 54 61.8 47C62 40 59 33 56 27Z"
      />
      <circle className="rs-lg-spot" cx="46" cy="36" r="1.6" />
      <circle className="rs-lg-spot" cx="54.5" cy="38.5" r="1.9" />
      <circle className="rs-lg-spot" cx="49.5" cy="43" r="1.4" />
      <circle className="rs-lg-spot" cx="43.5" cy="45.5" r="1.8" />
      <circle className="rs-lg-spot" cx="56" cy="47" r="1.5" />
      <circle className="rs-lg-spot" cx="50.5" cy="51" r="2" />
      <circle className="rs-lg-spot" cx="45" cy="54.5" r="1.4" />
      <circle className="rs-lg-spot" cx="55" cy="56" r="1.7" />
      <circle className="rs-lg-spot" cx="49.5" cy="59.5" r="1.3" />
    </g>

    {/* Head. Wider than the neck, with an eye on each side. The tongue is kept retracted under the
        snout */}
    <g className="rs-lg-head">
      <ellipse className="rs-lg-tongue" cx="50" cy="5.6" rx="1.9" ry="4" />
      <ellipse className="rs-lg-body" cx="41.6" cy="19.5" rx="3.4" ry="4.4" />
      <ellipse className="rs-lg-body" cx="58.4" cy="19.5" rx="3.4" ry="4.4" />
      <path
        className="rs-lg-body"
        d="M50 7C56.5 7 61 13.5 61.3 20.5C61.5 26.5 57 30.5 50 30.5C43 30.5 38.5 26.5 38.7 20.5C39 13.5 43.5 7 50 7Z"
      />
      <circle className="rs-lg-spot" cx="50" cy="14" r="1.3" />
      <circle className="rs-lg-spot" cx="46.5" cy="23" r="1.5" />
      <circle className="rs-lg-spot" cx="53.8" cy="24" r="1.3" />
      <circle className="rs-lg-spot" cx="50.3" cy="19.5" r="1" />

      {/* Eyes. The line where the closed lids meet is drawn first and stays hidden under the open
          eye; the eye on top of it narrows to nothing in a blink */}
      <path className="rs-lg-lid" d="M41.7 17.3Q40.7 19.5 41.7 21.7" />
      <path className="rs-lg-lid" d="M58.3 17.3Q59.3 19.5 58.3 21.7" />
      <ellipse className="rs-lg-eye rs-lg-eye-l" cx="41.6" cy="19.5" rx="2.2" ry="3.1" />
      <ellipse className="rs-lg-eye rs-lg-eye-r" cx="58.4" cy="19.5" rx="2.2" ry="3.1" />
    </g>
  </>
);

/** Leopard gecko spinner. You can pick a behavior (tail wave / tongue flick) and a morph. */
export function LeopardGeckoSpinner(
  props: AnimalSpinnerProps<LeopardGeckoMorph, LeopardGeckoBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="leopard-gecko"
      prefix="lg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
