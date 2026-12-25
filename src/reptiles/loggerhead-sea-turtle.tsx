import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Loggerhead sea turtle (Caretta caretta). Spec: specs/021-loggerhead-sea-turtle/spec.md
//
// Seen from directly above (head up). A large head, a slightly heart-shaped reddish-brown carapace
// (5 vertebral scutes, 5 costal scutes on each side) and four flippers: long wing-like fore
// flippers and short rounded hind flippers. The tail is short (an adult female).
// Behaviors: swim (the two fore flippers beat together like wings) / breathe (rises, lifts the
// head through the surface, dives) / crawl (hauls itself up the beach with the fore flippers
// taking turns).
// A sea turtle cannot retract its head or flippers: nothing ever moves in under the shell, and
// the shell never changes shape on its own.

/** Species metadata. */
export const LOGGERHEAD_SEA_TURTLE_INFO = {
  id: "loggerhead-sea-turtle",
  group: "reptiles",
  nameJa: "アカウミガメ",
  nameEn: "Loggerhead sea turtle",
  scientificName: "Caretta caretta",
  behaviors: [
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "翼のような形になった前肢（フリッパー）を、左右同時に上下に羽ばたかせて泳ぐ。左右の肢を交互にこぐ淡水のカメとは泳ぎ方が違う。",
      descriptionEn:
        "Swims by beating its wing-like fore flippers up and down, both at the same time, unlike freshwater turtles, which row with alternating limbs.",
      cycleSeconds: 2,
    },
    {
      id: "breathe",
      nameJa: "息つぎをする",
      nameEn: "Surface to breathe",
      descriptionJa:
        "肺で呼吸するので、海面まで浮上して息つぎをする。ふだんの潜水は 15〜30 分ほど続く。",
      descriptionEn:
        "It breathes with lungs, so it must come up to the surface to breathe. A typical dive lasts 15 to 30 minutes.",
      cycleSeconds: 6,
    },
    {
      id: "crawl",
      nameJa: "砂浜をはい上がる",
      nameEn: "Crawl up the beach",
      descriptionJa:
        "産卵期のメスは夜の砂浜に上陸し、左右の前肢を交互に出してはい上がる。日本は北太平洋でただ一つの産卵地。",
      descriptionEn:
        "In the nesting season a female comes ashore at night and crawls up the beach with her fore flippers taking turns. Japan is the only nesting ground in the North Pacific.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "021-loggerhead-sea-turtle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type LoggerheadSeaTurtleMorph = (typeof LOGGERHEAD_SEA_TURTLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type LoggerheadSeaTurtleBehavior =
  (typeof LOGGERHEAD_SEA_TURTLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["swim", "breathe", "crawl"] as const;

const PALETTE: Palette<"shell" | "seam" | "skin" | "scale" | "eye" | "water"> = {
  color: {
    shell: "#a34a2a",
    seam: "#5e2413",
    skin: "#cc9448",
    scale: "#bf6f3a",
    eye: "#2a1912",
    water: "#4d9fd6",
  },
  mono: { shell: "ink", seam: "paper", skin: "ink", scale: "ink", eye: "paper", water: "ink" },
  primary: "shell",
  secondary: "skin",
};

// Each flipper rotates about its base, which is under the shell. --rs-ls-f / --rs-ls-r are the
// forward and backward ends of a swimming beat, --rs-ls-cf / --rs-ls-cr those of a step on sand,
// and --rs-ls-s the sway of a trailing hind flipper.
// Swim:    both fore flippers share one timing (no delay) = they beat together. The blade is
//          scaled along its length (the beat is up and down; from above it looks shorter at the
//          top and the bottom).
// Breathe: a stroke up, the head moves forward (it is lifted) and two ripples spread from under
//          it while the fore flippers are held still, then a stroke down. The whole figure is
//          drawn slightly smaller while it is below the surface.
// Crawl:   the right fore and the left hind flipper are half a cycle behind the other two = the
//          fore flippers take turns, each with the opposite hind flipper. No scaling.
// The head only ever moves forward from its rest position (it cannot be drawn in).
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of being
// embedded as an expression (no `${…}`), so that bundlers can drop the CSS of unused species.
const CSS = `
.rs-ls-shell{fill:var(--rs-shell)}
.rs-ls-skin{fill:var(--rs-skin)}
.rs-ls-scale{fill:var(--rs-scale)}
.rs-ls-eye{fill:var(--rs-eye)}
.rs-ls-seam{fill:none;stroke:var(--rs-seam);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-ls-rim{fill:none;stroke:var(--rs-seam);stroke-width:2.7;stroke-dasharray:.9 4.9575;stroke-dashoffset:3.379}
.rs-ls-ripple{fill:none;stroke:var(--rs-water);stroke-width:2;opacity:0;transform-origin:50px 19px}
.rs-ls-head{transform-origin:50px 27px}
.rs-ls-all{transform-origin:50px 52px}
.rs-ls-fl{transform-origin:36px 36px;--rs-ls-f:36deg;--rs-ls-r:-18deg;--rs-ls-cf:26deg;--rs-ls-cr:-24deg}
.rs-ls-fr{transform-origin:64px 36px;--rs-ls-f:-36deg;--rs-ls-r:18deg;--rs-ls-cf:-26deg;--rs-ls-cr:24deg}
.rs-ls-hl{transform-origin:42px 74px;--rs-ls-s:9deg;--rs-ls-cf:24deg;--rs-ls-cr:-12deg}
.rs-ls-hr{transform-origin:58px 74px;--rs-ls-s:-9deg;--rs-ls-cf:-24deg;--rs-ls-cr:12deg}
.rs-ls-b-swim .rs-ls-fore{animation:rs-ls-flap calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-swim .rs-ls-blade{animation:rs-ls-bank calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-swim .rs-ls-hind{animation:rs-ls-trail calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-swim .rs-ls-all{animation:rs-ls-surge calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-breathe .rs-ls-all{animation:rs-ls-rise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-breathe .rs-ls-fore{animation:rs-ls-scull calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-breathe .rs-ls-head{animation:rs-ls-lift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-breathe .rs-ls-ripple{animation:rs-ls-ring calc(6s / var(--rs-speed)) ease-out infinite}
.rs-ls-b-breathe .rs-ls-late{animation-delay:calc(-5.04s / var(--rs-speed))}
.rs-ls-b-crawl .rs-ls-fore,.rs-ls-b-crawl .rs-ls-hind{animation:rs-ls-step calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ls-b-crawl .rs-ls-fr,.rs-ls-b-crawl .rs-ls-hl{animation-delay:calc(-2s / var(--rs-speed))}
.rs-ls-b-crawl .rs-ls-all{animation:rs-ls-waddle calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ls-flap{0%,100%{transform:rotate(var(--rs-ls-f))}50%{transform:rotate(var(--rs-ls-r))}}
@keyframes rs-ls-bank{0%,100%{transform:scaleX(.8)}25%,75%{transform:scaleX(1)}50%{transform:scaleX(.85)}}
@keyframes rs-ls-trail{0%,100%{transform:rotate(0)}50%{transform:rotate(var(--rs-ls-s))}}
@keyframes rs-ls-surge{0%,100%{transform:translateY(1px)}50%{transform:translateY(-1.5px)}}
@keyframes rs-ls-rise{0%,94%,100%{transform:scale(.9)}16%,82%{transform:scale(1)}}
@keyframes rs-ls-scull{0%,80%,100%{transform:rotate(var(--rs-ls-f))}14%,90%{transform:rotate(var(--rs-ls-r))}26%,74%{transform:rotate(0)}}
@keyframes rs-ls-lift{0%,20%,78%,100%{transform:translateY(0) scale(1)}28%,70%{transform:translateY(-1.5px) scale(1.1)}}
@keyframes rs-ls-ring{0%,24%{opacity:0;transform:scale(.5)}28%{opacity:1}46%{opacity:.7}56%,100%{opacity:0;transform:scale(1)}}
@keyframes rs-ls-step{0%,85%,100%{transform:rotate(var(--rs-ls-cf))}35%,50%{transform:rotate(var(--rs-ls-cr))}}
@keyframes rs-ls-waddle{0%,85%,100%{transform:rotate(-3deg)}35%,50%{transform:rotate(3deg)}}
`;

// A fore flipper, drawn with the shoulder at the origin and the blade pointing left (the outer
// <g>'s transform decides where it goes and which way it points): a long wing-like blade whose
// tip curves backward.
const BLADE =
  "M3 -4.5C-5 -7.5 -15 -7.5 -22 -4C-26.5 -1.5 -29.5 2.5 -30 6.5C-27 4.3 -22 3.8 -16 4.3C-10 4.8 -3 6 3 4.5Z";
// A hind flipper, drawn the same way: a short rounded paddle.
const PADDLE = "M2 -3C-4 -5 -10 -5.5 -14 -3C-16.5 -1 -16 3 -13 4.5C-9 5.5 -3 4.5 2 3Z";
// The head (large, widest toward the back) and the neck, which runs back under the shell.
const HEAD =
  "M50 7C53.4 7 55.6 9.4 56.9 12.6C58.3 15.6 59 18.4 58.2 20.8C57.6 22.6 56.3 23.8 55.8 25V32H44.2V25C43.7 23.8 42.4 22.6 41.8 20.8C41 18.4 41.7 15.6 43.1 12.6C44.4 9.4 46.6 7 50 7Z";

// The top of a flipper or of the head is orange-brown with a pale yellowish margin: the same
// outline again, smaller, in the scale color.
const BLADE_TOP = "translate(-2.8 -.1) scale(.8)";
const PADDLE_TOP = "translate(-2 0) scale(.74)";

const ART = (
  <>
    {/* Ripples around the head. Hidden unless the "breathe" behavior shows them */}
    <circle className="rs-ls-ripple" cx="50" cy="19" r="17" />
    <circle className="rs-ls-ripple rs-ls-late" cx="50" cy="19" r="17" />

    <g className="rs-ls-all">
      {/* Tail: short, reaching only a little beyond the shell */}
      <path className="rs-ls-skin rs-ls-tail" d="M47.8 80L50 88.5L52.2 80Z" />

      {/* Hind flippers: short rounded paddles */}
      <g className="rs-ls-hind rs-ls-hl">
        <g transform="translate(42 74) rotate(-60)">
          <path className="rs-ls-skin" d={PADDLE} />
          <path className="rs-ls-scale" d={PADDLE} transform={PADDLE_TOP} />
        </g>
      </g>
      <g className="rs-ls-hind rs-ls-hr">
        <g transform="translate(58 74) scale(-1 1) rotate(-60)">
          <path className="rs-ls-skin" d={PADDLE} />
          <path className="rs-ls-scale" d={PADDLE} transform={PADDLE_TOP} />
        </g>
      </g>

      {/* Fore flippers: long wing-like blades */}
      <g className="rs-ls-fore rs-ls-fl">
        <g transform="translate(36 36) rotate(-22)">
          <g className="rs-ls-blade">
            <path className="rs-ls-skin" d={BLADE} />
            <path className="rs-ls-scale" d={BLADE} transform={BLADE_TOP} />
          </g>
        </g>
      </g>
      <g className="rs-ls-fore rs-ls-fr">
        <g transform="translate(64 36) scale(-1 1) rotate(-22)">
          <g className="rs-ls-blade">
            <path className="rs-ls-skin" d={BLADE} />
            <path className="rs-ls-scale" d={BLADE} transform={BLADE_TOP} />
          </g>
        </g>
      </g>

      {/* Head and neck. The head is large; it is always outside the shell */}
      <g className="rs-ls-head">
        <path className="rs-ls-skin" d={HEAD} />
        <path className="rs-ls-scale" d={HEAD} transform="translate(12 3.96) scale(.76)" />
        <circle className="rs-ls-eye" cx="44.6" cy="14.4" r="1.3" />
        <circle className="rs-ls-eye" cx="55.4" cy="14.4" r="1.3" />
      </g>

      {/* Shell. Drawn on top (nothing shows through): slightly heart-shaped, widest in the front
          half and tapering to the rear */}
      <path
        className="rs-ls-shell"
        d="M50 27.5C58 26.5 67 29 71 38C74 46 71 60 63 71C59 77 54 82 50 83C46 82 41 77 37 71C29 60 26 46 29 38C33 29 42 26.5 50 27.5Z"
      />
      {/* Seams of the rim (25 scutes: the middle of the nuchal is directly behind the head, and a
          seam sits on the rear tip) and the seam inside the rim */}
      <path
        className="rs-ls-rim"
        d="M50 29.2C57.4 28.2 65.7 30.6 69.4 39C72.2 46.6 69.4 59.7 62 70.1C58.3 75.7 53.7 80.4 50 81.3C46.3 80.4 41.7 75.7 38 70.1C30.6 59.7 27.8 46.6 30.6 39C34.3 30.6 42.6 28.2 50 29.2Z"
      />
      <path
        className="rs-ls-seam"
        d="M50 30.8C56.8 29.9 64.5 32.1 67.8 40.1C70.4 47.1 67.8 59.4 61 69.1C57.6 74.4 53.4 78.8 50 79.7C46.6 78.8 42.4 74.4 39 69.1C32.2 59.4 29.6 47.1 32.2 40.1C35.5 32.1 43.2 29.9 50 30.8Z"
      />
      {/* Seams of the 5 vertebral scutes (the central column) and the 5 costal scutes on each
          side (4 seams a side; the first costal is the small one at the front) */}
      <path
        className="rs-ls-seam rs-ls-scutes"
        d="M45.5 31L43 35.5L45.3 40L42.3 45L45.3 50L42.8 55L45.8 60L44.2 64.5L46.3 69L47 78M54.5 31L57 35.5L54.7 40L57.7 45L54.7 50L57.2 55L54.2 60L55.8 64.5L53.7 69L53 78M45.3 40H54.7M45.3 50H54.7M45.8 60H54.2M46.3 69H53.7M43 35.5L37 33.9M42.3 45L31.3 44.4M42.8 55L32.9 56.6M44.2 64.5L37.9 67.6M57 35.5L63 33.9M57.7 45L68.7 44.4M57.2 55L67.1 56.6M55.8 64.5L62.1 67.6"
      />
    </g>
  </>
);

/**
 * Loggerhead sea turtle spinner. The behavior (swim / breathe / crawl) can be chosen. There is
 * only the wild-type morph.
 */
export function LoggerheadSeaTurtleSpinner(
  props: AnimalSpinnerProps<LoggerheadSeaTurtleMorph, LoggerheadSeaTurtleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="loggerhead-sea-turtle"
      prefix="ls"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
