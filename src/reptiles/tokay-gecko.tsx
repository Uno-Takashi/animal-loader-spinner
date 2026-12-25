import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Tokay gecko (Gekko gecko). Spec: specs/031-tokay-gecko/spec.md
//
// Seen from the side, head to the right: a stocky body, a large head, a big eye with a vertical
// slit pupil, and wide toes spread like fans (adhesive toe pads).
// It has no eyelids, so there are no eyelid elements and no blinking motion.
// Behaviors: threat gape (the jaws swing wide open, two barks) / wall walk (upright on a wall,
// diagonal limbs together) / call (a cackle, then four two-note "to-kay" cries).
// Morphs: the wild type and three trade morphs. They differ only in the palette.

/** Species metadata. */
export const TOKAY_GECKO_INFO = {
  id: "tokay-gecko",
  group: "reptiles",
  nameJa: "トッケイヤモリ",
  nameEn: "Tokay gecko",
  scientificName: "Gekko gecko",
  behaviors: [
    {
      id: "gape",
      nameJa: "口を開けて威嚇する",
      nameEn: "Threat gape",
      descriptionJa:
        "身の危険を感じると、大きな口をいっぱいに開けて相手に向け、吠えるような声を上げて威嚇する。追い詰められると強く咬みつく。まぶたが無いので、まばたきをしない。",
      descriptionEn:
        "When threatened it turns its wide-open mouth toward the intruder and barks; if cornered it bites hard. It has no eyelids, so it never blinks.",
      cycleSeconds: 4,
    },
    {
      id: "wall-walk",
      nameJa: "壁を歩く",
      nameEn: "Wall walk",
      descriptionJa:
        "幅の広い指の裏のひだ（趾下薄板）に生えた細かい毛で垂直な壁に貼り付き、対角の肢をそろえて出しながら登っていく。",
      descriptionEn:
        "Clings to a vertical wall with the fine hairs on its wide toe pads and climbs by moving diagonal limbs together.",
      cycleSeconds: 2,
    },
    {
      id: "call",
      nameJa: "鳴く",
      nameEn: "Call",
      descriptionJa:
        "繁殖期のオスは、縄張りを知らせてメスを呼ぶために鳴く。小さく「ケケケ」と前置きしてから、「トッ・ケイ」と聞こえる大きな二音の声を何度か繰り返す。名前はこの鳴き声に由来する。",
      descriptionEn:
        'In the breeding season a male calls to advertise his territory and attract females: a soft cackle, then several loud two-note "to-kay" cries. The species is named after this call.',
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" },
    { id: "powder-blue", nameJa: "パウダーブルー", nameEn: "Powder Blue" },
    { id: "granite", nameJa: "グラナイト", nameEn: "Granite" },
    { id: "leucistic", nameJa: "リューシスティック", nameEn: "Leucistic" },
  ],
  spec: "031-tokay-gecko",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type TokayGeckoMorph = (typeof TOKAY_GECKO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type TokayGeckoBehavior = (typeof TOKAY_GECKO_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "powder-blue", "granite", "leucistic"] as const;
const BEHAVIORS = ["gape", "wall-walk", "call"] as const;

const PALETTE: Palette<"body" | "spot" | "eye" | "pupil" | "mouth" | "wall"> = {
  color: {
    body: "#6c8cb0",
    spot: "#ec6a2c",
    eye: "#d9c46a",
    pupil: "#27242a",
    mouth: "#e0647a",
    wall: "#9b9489",
  },
  mono: { body: "ink", spot: "paper", eye: "paper", pupil: "ink", mouth: "paper", wall: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Patternless: the spots point at the body token (not its hex again), so they stay hidden when
    // the `color` prop replaces the body (in mono they are not cut out)
    "powder-blue": { color: { body: "#9fc6e0", spot: "var(--rs-body)" }, mono: { spot: "ink" } },
    granite: { color: { body: "#8a9098", spot: "#30343a" } },
    // Off-white rather than white, so that the outline survives on a white background. Solid
    // dark eyes
    leucistic: {
      color: { body: "#d9d3ca", spot: "var(--rs-body)", eye: "#2a2623", pupil: "#2a2623" },
      mono: { spot: "ink" },
    },
  },
};

// The jaws hinge at the corner of the mouth (68, 45). The upper head (rs-tg-head) and the lower
// jaw (rs-tg-jaw) share one keyframes rule per behavior; the angle and its direction come from
// --rs-tg-a. The inside of the mouth (rs-tg-maw) is a wedge behind both jaws, squashed flat by
// default (the artwork without animation = the rest pose, mouth closed).
// Gape: the jaws open, hold, snap wider twice (the barks), and close. The front of the body
//   (rs-tg-fore) is raised while the mouth is open and jerks forward at each bark.
// Wall walk: the whole figure is turned upright (rs-tg-stage; a placement, not a motion). The
//   legs swing around the shoulders and hips; the near fore and far hind share one phase and the
//   far fore and near hind the other (--rs-tg-a). The wall marks (rs-tg-wall) are shown only here
//   and slide toward the tail.
// Call: the throat (rs-tg-throat) and the jaws quiver three times (the cackle), then the throat
//   pulses twice for each of four cries. The jaws open only a quarter of the gape, and the sound
//   marks (rs-tg-sound) fade in with each cry.
const CSS = `
.rs-tg-body{fill:var(--rs-body)}
.rs-tg-eye{fill:var(--rs-eye)}
.rs-tg-pupil{fill:var(--rs-pupil)}
.rs-tg-maw{fill:var(--rs-mouth);transform-origin:67px 45px;transform:scaleY(0)}
.rs-tg-lip{fill:none;stroke:var(--rs-mouth);stroke-width:1.1;stroke-linecap:round}
.rs-tg-limb{fill:none;stroke:var(--rs-body);stroke-width:4.6;stroke-linecap:round;stroke-linejoin:round}
.rs-tg-toe{fill:none;stroke:var(--rs-body);stroke-width:2.3;stroke-linecap:round}
.rs-tg-dot{fill:none;stroke:var(--rs-spot);stroke-width:3.6;stroke-linecap:round}
.rs-tg-sm{stroke-width:2.5}
.rs-tg-wall{fill:none;stroke:var(--rs-wall);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:9 7.5;opacity:0}
.rs-tg-sound{fill:none;stroke:var(--rs-body);stroke-width:2.2;stroke-linecap:round;transform-origin:91px 38px;opacity:0}
.rs-tg-stage{transform-origin:50px 50px}
.rs-tg-tail{transform-origin:29px 52px}
.rs-tg-fore{transform-origin:58px 54px}
.rs-tg-head{transform-origin:68px 45px;--rs-tg-a:-24deg}
.rs-tg-jaw{transform-origin:68px 45px;--rs-tg-a:18deg}
.rs-tg-throat{transform-origin:72px 50px}
.rs-tg-nh{transform-origin:35px 58px;--rs-tg-a:-20deg}
.rs-tg-fh{transform-origin:28px 57.5px;--rs-tg-a:20deg}
.rs-tg-nf{transform-origin:59px 58px;--rs-tg-a:20deg}
.rs-tg-ff{transform-origin:66px 57px;--rs-tg-a:-20deg}
.rs-tg-b-gape .rs-tg-hinge{animation:rs-tg-bite calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-gape .rs-tg-maw{animation:rs-tg-show calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-gape .rs-tg-fore{animation:rs-tg-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-wall-walk .rs-tg-stage{transform:translate(-2px,0px) rotate(-90deg)}
.rs-tg-b-wall-walk .rs-tg-leg{animation:rs-tg-step calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-wall-walk .rs-tg-tail{animation:rs-tg-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-wall-walk .rs-tg-wall{opacity:1;animation:rs-tg-scroll calc(1s / var(--rs-speed)) linear infinite}
.rs-tg-b-call .rs-tg-throat{animation:rs-tg-croak calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-call .rs-tg-hinge{animation:rs-tg-cry calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-call .rs-tg-maw{animation:rs-tg-peep calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tg-b-call .rs-tg-sound{animation:rs-tg-ring calc(6s / var(--rs-speed)) ease-out infinite}
@keyframes rs-tg-bite{0%,8%,92%,100%{transform:rotate(0deg)}20%,42%,50%,62%,70%,80%{transform:rotate(var(--rs-tg-a))}45%,65%{transform:rotate(calc(var(--rs-tg-a) * 1.2))}}
@keyframes rs-tg-show{0%,8%,92%,100%{transform:scaleY(0)}20%,42%,50%,62%,70%,80%{transform:scaleY(.82)}45%,65%{transform:scaleY(1)}}
@keyframes rs-tg-rear{0%,8%,92%,100%{transform:rotate(0deg) translate(0px,0px)}20%,42%,50%,62%,70%,80%{transform:rotate(-5deg) translate(0px,0px)}45%,65%{transform:rotate(-5deg) translate(2px,0px)}}
@keyframes rs-tg-step{0%,100%{transform:rotate(calc(var(--rs-tg-a) * -1))}50%{transform:rotate(var(--rs-tg-a))}}
@keyframes rs-tg-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes rs-tg-scroll{0%{stroke-dashoffset:0}100%{stroke-dashoffset:16.5}}
@keyframes rs-tg-croak{0%,1%,5%,9%,13%,22%,36%,40%,54%,58%,72%,76%,90%,100%{transform:scaleY(1)}3%,7%,11%,28%,46%,64%,82%{transform:scaleY(1.4)}25%,31%,43%,49%,61%,67%,79%,85%{transform:scaleY(1.7)}}
@keyframes rs-tg-cry{0%,1%,5%,9%,13%,22%,36%,40%,54%,58%,72%,76%,90%,100%{transform:rotate(0deg)}3%,7%,11%{transform:rotate(calc(var(--rs-tg-a) * .1))}25%,31%,43%,49%,61%,67%,79%,85%{transform:rotate(calc(var(--rs-tg-a) * .25))}}
@keyframes rs-tg-peep{0%,1%,5%,9%,13%,22%,36%,40%,54%,58%,72%,76%,90%,100%{transform:scaleY(0)}3%,7%,11%{transform:scaleY(.1)}25%,31%,43%,49%,61%,67%,79%,85%{transform:scaleY(.25)}}
@keyframes rs-tg-ring{0%,22%,40%,58%,76%{opacity:0;transform:scale(.6)}25%,31%,43%,49%,61%,67%,79%,85%{opacity:1;transform:scale(1)}36%,54%,72%,90%,100%{opacity:0;transform:scale(1.15)}}
`;

const ART = (
  <g className="rs-tg-stage">
    {/* Marks on the wall, next to the feet. Shown only in the "wall walk" behavior */}
    <path className="rs-tg-wall" d="M3 75H97" />

    {/* Tail: thick at the base, thinner than the trunk, tapering to a point that rests on the
        surface */}
    <g className="rs-tg-tail">
      <path
        className="rs-tg-body"
        d="M32 42.5C25.5 43 20 45.5 16.5 50.5C13.5 55 9.5 64.5 3.5 71C9 70.5 15 67 19 62.5C22 59.5 26 58 32 58Z"
      />
      <path className="rs-tg-dot rs-tg-sm" d="M21.5 52h.1M15.5 59h.1M10.5 65.5h.1" />
    </g>

    {/* Far-side limbs (behind the trunk) */}
    <g className="rs-tg-leg rs-tg-fh">
      <path className="rs-tg-limb" d="M28 57.5L34 64L29.5 69" />
      <path
        className="rs-tg-toe"
        d="M29.5 69l5.6 .2m-5.6-.2l4.4 2.2m-4.4-2.2l1 3.2m-1-3.2l-2.8 2.8m2.8-2.8l-5.4 1.2"
      />
    </g>
    <g className="rs-tg-leg rs-tg-ff">
      <path className="rs-tg-limb" d="M66 57L61.5 64L66.5 69" />
      <path
        className="rs-tg-toe"
        d="M66.5 69l5.6 .2m-5.6-.2l4.4 2.2m-4.4-2.2l1 3.2m-1-3.2l-2.8 2.8m2.8-2.8l-5.4 1.2"
      />
    </g>

    {/* Trunk: thick and cylindrical */}
    <path
      className="rs-tg-body"
      d="M66 35C59 36 51 38.5 44 39.5C37 40.5 30.5 42 27.5 45.5C24.5 49 24.5 56.5 27.5 60C32 63.5 40 64.5 48 64C55 63.5 62 61 66 57L68 45Z"
    />
    <path
      className="rs-tg-dot"
      d="M60 41.5h.1M51 43.5h.1M42 45h.1M33 47.5h.1M55.5 49.5h.1M46.5 51.5h.1M37.5 53h.1M48 58h.1M29 54h.1"
    />

    {/* Near-side limbs. The toes are wide and fan out (adhesive toe pads): five per foot, each
        stroke starting again from the joint */}
    <g className="rs-tg-leg rs-tg-nh">
      <path className="rs-tg-limb" d="M35 58L42 64.5L37 69" />
      <path
        className="rs-tg-toe"
        d="M37 69l5.6 .2m-5.6-.2l4.4 2.2m-4.4-2.2l1 3.2m-1-3.2l-2.8 2.8m2.8-2.8l-5.4 1.2"
      />
    </g>
    <g className="rs-tg-leg rs-tg-nf">
      <path className="rs-tg-limb" d="M59 58L54 64.5L59 69" />
      <path
        className="rs-tg-toe"
        d="M59 69l5.6 .2m-5.6-.2l4.4 2.2m-4.4-2.2l1 3.2m-1-3.2l-2.8 2.8m2.8-2.8l-5.4 1.2"
      />
    </g>

    {/* Head and throat. The head is large and deeper than the neck */}
    <g className="rs-tg-fore">
      <ellipse className="rs-tg-body rs-tg-throat" cx="72" cy="52.6" rx="9" ry="3" />
      {/* Inside of the mouth: a wedge behind the jaws, flat until they open */}
      <path className="rs-tg-maw" d="M67 45L89 33Q78 44.5 89 54Z" />
      <g className="rs-tg-hinge rs-tg-jaw">
        <path
          className="rs-tg-body"
          d="M65 44.6L94.5 44.8C96.4 45.6 96.2 48.6 93.5 49.7C87 52.3 78.5 53.4 71 53.4C66 53.4 62.5 51 62.5 47Z"
        />
        {/* Lip line: the edge of the lower jaw, just visible below the closed upper jaw */}
        <path className="rs-tg-lip" d="M71 45H94" />
      </g>
      <g className="rs-tg-hinge rs-tg-head">
        <circle className="rs-tg-body" cx="81" cy="34.5" r="6" />
        <path
          className="rs-tg-body"
          d="M95.2 44.7C97 42 95.8 38.5 92 36.7C88.5 35 86 31.8 81 30.2C75.5 28.4 68 28.8 64 33C60.5 36.8 60.2 43.5 63.5 47.6L69.5 44.7L95.2 44.7Z"
        />
        <path className="rs-tg-dot rs-tg-sm" d="M71 34h.1M90 41h.1M75 42h.1" />
        {/* A large eye with a vertical slit pupil. No eyelids */}
        <circle className="rs-tg-eye" cx="81" cy="34.5" r="4.8" />
        <ellipse className="rs-tg-pupil" cx="81" cy="34.5" rx="1.25" ry="3.8" />
        {/* Ear opening */}
        <ellipse className="rs-tg-pupil" cx="66.5" cy="39.5" rx=".9" ry="1.7" />
      </g>
      {/* Sound marks above the snout. Shown only in the "call" behavior */}
      <path className="rs-tg-sound" d="M86 27.5L85 23.5M91.5 29.5L93.6 25.8M94.8 34.2L97 32.8" />
    </g>
  </g>
);

/** Tokay gecko spinner. You can pick a behavior (threat gape / wall walk / call) and a morph. */
export function TokayGeckoSpinner(props: AnimalSpinnerProps<TokayGeckoMorph, TokayGeckoBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="tokay-gecko"
      prefix="tg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
