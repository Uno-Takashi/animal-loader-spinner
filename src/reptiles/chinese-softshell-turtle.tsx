import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Chinese softshell turtle (Pelodiscus sinensis). Spec: specs/020-chinese-softshell-turtle/spec.md
//
// Seen from directly above (head up). The shell is one smooth, rounded oval: a softshell's
// carapace has no horny scutes, so there are no seams, no rim ring, no keel and no teeth on the
// rim (those belong to the Japanese pond turtle 019 and Hermann's tortoise 006). Its only marking
// is a few dark blotches.
// The head narrows into a thin tubular snout on a long neck. Each limb ends in a broad webbed
// paddle with exactly three claws (Trionychidae = "three-clawed"). The tail is short.
// Behaviors: snorkel (stretch the neck slowly until the snout tip reaches the surface, where
// ripples spread from it, then draw it back) / swim (row with the two diagonal limbs as a pair,
// alternating left and right) / strike (lie in wait with the neck drawn back, shoot it out at
// once, draw it back slowly).
// The shell is drawn on top and its shape never changes.

/** Species metadata. */
export const CHINESE_SOFTSHELL_TURTLE_INFO = {
  id: "chinese-softshell-turtle",
  group: "reptiles",
  nameJa: "ニホンスッポン",
  nameEn: "Chinese softshell turtle",
  scientificName: "Pelodiscus sinensis",
  behaviors: [
    {
      id: "snorkel",
      nameJa: "鼻先を出して息をする",
      nameEn: "Snorkel",
      descriptionJa:
        "ふだんは水底の砂や泥にもぐってじっとしている。長い首を伸ばし、管のように突き出た鼻先だけをシュノーケルのように水面へ出して息をする。",
      descriptionEn:
        "Rests buried in sand or mud on the bottom. To breathe it stretches its long neck and puts just the tip of its tubular snout above the water, like a snorkel.",
      cycleSeconds: 6,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "大きな水かきのある 4 本の肢でこいで泳ぐ。軽くてしなやかな甲羅のおかげで、開けた水中でも動きやすい。",
      descriptionEn:
        "Swims by rowing with all four limbs, which end in large webbed feet. The light, flexible shell lets it move easily in open water.",
      cycleSeconds: 2,
    },
    {
      id: "strike",
      nameJa: "獲物に食いつく",
      nameEn: "Strike",
      descriptionJa:
        "水底にひそんで待ち伏せし、近づいた獲物に、首を伸ばして食いつく。甲羅は、まわりの砂や泥に似た色をしている。",
      descriptionEn:
        "Lies in wait on the bottom and stretches out its neck to snatch at prey that comes close. Its shell is colored like the sand or mud around it.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "020-chinese-softshell-turtle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ChineseSoftshellTurtleMorph =
  (typeof CHINESE_SOFTSHELL_TURTLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ChineseSoftshellTurtleBehavior =
  (typeof CHINESE_SOFTSHELL_TURTLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle). Same order as the metadata.
const MORPHS = ["normal", "albino"] as const;
const BEHAVIORS = ["snorkel", "swim", "strike"] as const;

const PALETTE: Palette<"shell" | "blotch" | "skin" | "eye" | "water"> = {
  color: { shell: "#76853a", blotch: "#465123", skin: "#9c9e58", eye: "#22260f", water: "#4a9cc2" },
  mono: { shell: "ink", blotch: "paper", skin: "ink", eye: "paper", water: "ink" },
  primary: "shell",
  secondary: "skin",
  morphs: {
    // No dark pigment: the blotches take the color of the shell (and are not cut out in mono).
    // They point at the shell token (not its hex again), so they stay hidden under `color` too.
    albino: {
      color: { shell: "#d99a2b", blotch: "var(--rs-shell)", skin: "#e6b45c", eye: "#c2413a" },
      mono: { blotch: "ink" },
    },
  },
};

// The artwork is drawn with the neck fully stretched (the pose it stops in under reduced motion).
// Translating the neck toward the tail slides it under the shell (the shell is drawn on top).
// Snorkel: the neck stretches slowly and holds; while it holds, two ripple rings spread from the
//          snout tip one after the other and fade. The rings are hidden by default.
// Swim:    each limb rotates back and forth at its base. The webbing is spread while the limb
//          strokes backward and folded while it returns forward. The two diagonal limbs move
//          together and the two pairs are half a cycle apart. The neck stays forward.
// Strike:  the neck waits drawn back, shoots out in 6 % of the cycle, and draws back slowly. The
//          body shifts forward a little with it.
// Only the feet are scaled (the webbing); no scale is ever applied to the shell.
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of being
// embedded as an expression (no `${…}`), so that bundlers can drop the CSS of unused species.
const CSS = `
.rs-st-shell{fill:var(--rs-shell)}
.rs-st-blotch{fill:var(--rs-blotch)}
.rs-st-skin{fill:var(--rs-skin)}
.rs-st-eye{fill:var(--rs-eye)}
.rs-st-leg{fill:none;stroke:var(--rs-skin);stroke-width:8;stroke-linecap:round}
.rs-st-claw{fill:none;stroke:var(--rs-skin);stroke-width:1.2;stroke-linecap:round}
.rs-st-ring{fill:none;stroke:var(--rs-water);stroke-width:1.4;opacity:0;transform-origin:50px 10px}
.rs-st-all{transform-origin:50px 67.5px}
.rs-st-fl{transform-origin:36px 55px;--rs-st-f:16deg;--rs-st-r:-30deg}
.rs-st-fr{transform-origin:64px 55px;--rs-st-f:-16deg;--rs-st-r:30deg}
.rs-st-hl{transform-origin:36px 77px;--rs-st-f:28deg;--rs-st-r:-12deg}
.rs-st-hr{transform-origin:64px 77px;--rs-st-f:-28deg;--rs-st-r:12deg}
.rs-st-b-snorkel .rs-st-neck{animation:rs-st-rise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-st-b-snorkel .rs-st-ring{animation:rs-st-ripple calc(6s / var(--rs-speed)) ease-out infinite}
.rs-st-b-snorkel .rs-st-late{animation-delay:calc(-5.4s / var(--rs-speed))}
.rs-st-b-swim .rs-st-limb{animation:rs-st-row calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-st-b-swim .rs-st-web{animation:rs-st-feather calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-st-b-swim .rs-st-fr,.rs-st-b-swim .rs-st-fr .rs-st-web{animation-delay:calc(-1s / var(--rs-speed))}
.rs-st-b-swim .rs-st-hl,.rs-st-b-swim .rs-st-hl .rs-st-web{animation-delay:calc(-1s / var(--rs-speed))}
.rs-st-b-swim .rs-st-all{animation:rs-st-yaw calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-st-b-swim .rs-st-neck{animation:rs-st-reach calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-st-b-strike .rs-st-neck{animation:rs-st-snap calc(3s / var(--rs-speed)) ease-out infinite}
.rs-st-b-strike .rs-st-all{animation:rs-st-lunge calc(3s / var(--rs-speed)) ease-out infinite}
@keyframes rs-st-rise{0%,6%,94%,100%{transform:translateY(19px)}30%,74%{transform:translateY(0)}}
@keyframes rs-st-ripple{0%,32%{transform:scale(.3);opacity:0}35%{opacity:.9}48%{opacity:.6}56%,100%{transform:scale(1);opacity:0}}
@keyframes rs-st-row{0%,100%{transform:rotate(var(--rs-st-f))}50%{transform:rotate(var(--rs-st-r))}}
@keyframes rs-st-feather{0%,42%,100%{transform:scaleX(1)}54%,90%{transform:scaleX(.45)}}
@keyframes rs-st-yaw{0%,100%{transform:rotate(2.5deg)}50%{transform:rotate(-2.5deg)}}
@keyframes rs-st-reach{0%,100%{transform:translateY(9px)}50%{transform:translateY(6px)}}
@keyframes rs-st-snap{0%,40%{transform:translateY(19px)}47%{transform:translateY(21px)}53%,60%{transform:translateY(0)}86%,100%{transform:translateY(19px)}}
@keyframes rs-st-lunge{0%,47%,70%,100%{transform:translateY(0)}53%{transform:translateY(-2.5px)}}
`;

// A foot, drawn with the ankle at the origin and the toes pointing up (the outer <g>'s transform
// decides where it goes and which way it points; right feet are mirrored). The webbing is one
// broad rounded paddle. The three claws sit on the leading side and stick out a little.
const WEB = "M-3 1.5L-8 -5.5Q-7.5 -10.5 0 -11Q7.5 -10.5 8 -5.5L3 1.5Z";
const CLAWS = "M0 -10.5V-12.5M4.1 -9.6L4.9 -11.4M6.7 -7.8L8.2 -8.9";

const FOOT = (
  <g className="rs-st-web">
    <path className="rs-st-skin" d={WEB} />
    <path className="rs-st-claw" d={CLAWS} />
  </g>
);

const ART = (
  <>
    {/* Ripples where the snout tip breaks the surface. Hidden unless the snorkel behavior shows
        them. They do not move with the animal */}
    <circle className="rs-st-ring" cx="50" cy="10" r="8" />
    <circle className="rs-st-ring rs-st-late" cx="50" cy="10" r="8" />

    <g className="rs-st-all">
      {/* Tail: short, showing only a little beyond the shell */}
      <path className="rs-st-skin rs-st-tail" d="M47 89L50 96L53 89Z" />

      {/* Limbs: each ends in a broad webbed paddle with three claws */}
      <g className="rs-st-limb rs-st-fl">
        <path className="rs-st-leg" d="M36 55L25.5 47.5" />
        <g transform="translate(25.5 47.5) rotate(-54)">{FOOT}</g>
      </g>
      <g className="rs-st-limb rs-st-fr">
        <path className="rs-st-leg" d="M64 55L74.5 47.5" />
        <g transform="translate(74.5 47.5) rotate(54) scale(-1 1)">{FOOT}</g>
      </g>
      <g className="rs-st-limb rs-st-hl">
        <path className="rs-st-leg" d="M36 77L25 81" />
        <g transform="translate(25 81) rotate(-110) scale(1.1)">{FOOT}</g>
      </g>
      <g className="rs-st-limb rs-st-hr">
        <path className="rs-st-leg" d="M64 77L75 81" />
        <g transform="translate(75 81) rotate(110) scale(-1.1 1.1)">{FOOT}</g>
      </g>

      {/* Head and neck in one shape: a thin tubular snout, a narrow head, and a long neck that runs
          straight back under the shell. It stretches and draws back front to back only */}
      <g className="rs-st-neck">
        <path
          className="rs-st-skin rs-st-head"
          d="M48.4 11.1A1.6 1.6 0 0 1 51.6 11.1V14.7C53.8 16.5 56.2 20 56.2 23C56.2 26 54.4 27.5 54.4 30V56H45.6V30C45.6 27.5 43.8 26 43.8 23C43.8 20 46.2 16.5 48.4 14.7Z"
        />
        <circle className="rs-st-eye" cx="47.2" cy="20.3" r="1.15" />
        <circle className="rs-st-eye" cx="52.8" cy="20.3" r="1.15" />
      </g>

      {/* Shell: one smooth oval, drawn on top (nothing shows through). No scutes, so no seams */}
      <ellipse className="rs-st-shell" cx="50" cy="67.5" rx="22" ry="24.5" />
      {/* A few dark blotches, the only marking */}
      <g className="rs-st-blotch">
        <circle cx="42.5" cy="56" r="2" />
        <circle cx="56.5" cy="54.5" r="1.6" />
        <circle cx="50" cy="64.5" r="2.3" />
        <circle cx="39" cy="69.5" r="1.7" />
        <circle cx="60.5" cy="68" r="2.1" />
        <circle cx="45" cy="78.5" r="2.2" />
        <circle cx="56" cy="81" r="1.8" />
      </g>
    </g>
  </>
);

/**
 * Chinese softshell turtle spinner. The behavior (snorkel / swim / strike) and the morph (normal /
 * albino) can be chosen.
 */
export function ChineseSoftshellTurtleSpinner(
  props: AnimalSpinnerProps<ChineseSoftshellTurtleMorph, ChineseSoftshellTurtleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="chinese-softshell-turtle"
      prefix="st"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
