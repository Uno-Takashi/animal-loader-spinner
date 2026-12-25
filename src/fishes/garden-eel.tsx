import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Spotted garden eel (Heteroconger hassi). Spec: specs/036-garden-eel/spec.md
//
// Seen from the side, at the level of the sand: three eels of a colony stand in their burrows and face
// the same way, to the left, into the current. The tails never leave the sand.
// Behaviors: retreat (one after the other slips straight down until only the eyes look out, and comes up
// again slowly; there is always one that stands out of the sand) / feeding (they sway, and the tallest lunges at plankton) / leaning into a strong current (they
// sink part of the way and bend into hooks).
// Morphs: normal, and the almost black juvenile.

/** Species metadata. */
export const GARDEN_EEL_INFO = {
  id: "garden-eel",
  group: "fishes",
  nameJa: "チンアナゴ",
  nameEn: "Spotted garden eel",
  scientificName: "Heteroconger hassi",
  behaviors: [
    {
      id: "retreat",
      nameJa: "砂にもぐる",
      nameEn: "Down into the burrow",
      descriptionJa:
        "驚くと、尾のほうからすばやく巣穴に引っ込む。危険が去ると、用心深くゆっくり頭を出す。",
      descriptionEn:
        "When alarmed, it quickly withdraws into its burrow, tail first. Once the danger has passed, it cautiously and slowly extends its head again.",
      cycleSeconds: 6,
    },
    {
      id: "feed",
      nameJa: "ゆれながら食べる",
      nameEn: "Sway and feed",
      descriptionJa:
        "体の下のほうを巣穴に入れたまま群れでゆれ、流れてくる動物プランクトンに口を開けて飛びつく。",
      descriptionEn:
        "Sways in a group with the lower part of its body in the burrow, and lunges open-mouthed at zooplankton that drifts by.",
      cycleSeconds: 6,
    },
    {
      id: "brace",
      nameJa: "強い流れに耐える",
      nameEn: "Lean into a strong current",
      descriptionJa: "流れが強くなると、巣穴に少し沈んで体を曲げ、水の抵抗を減らす。",
      descriptionEn:
        "In a stronger current it sinks part of the way into its burrow and curves its body, which reduces the drag.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（成魚）", nameEn: "Normal (adult)" },
    { id: "juvenile", nameJa: "幼魚", nameEn: "Juvenile" },
  ],
  spec: "036-garden-eel",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GardenEelMorph = (typeof GARDEN_EEL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GardenEelBehavior = (typeof GARDEN_EEL_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "juvenile"] as const;
const BEHAVIORS = ["retreat", "feed", "brace"] as const;

// spot: the big spots and the small dots. line: the closed mouth, which the juvenile has although it has no
// spots. iris: the ring around the pupil.
const PALETTE: Palette<
  "body" | "spot" | "eye" | "iris" | "line" | "mouth" | "sand" | "hole" | "plankton"
> = {
  color: {
    body: "#d9d6c6",
    spot: "#2a2a30",
    eye: "#17171b",
    iris: "#e8c24e",
    line: "#2a2a30",
    mouth: "#b5586a",
    sand: "#dcb878",
    hole: "#8f6d3d",
    plankton: "#dd7f52",
  },
  mono: {
    body: "ink",
    spot: "paper",
    eye: "ink",
    iris: "paper",
    line: "paper",
    mouth: "paper",
    sand: "ink",
    hole: "paper",
    plankton: "ink",
  },
  primary: "body",
  secondary: "spot",
  morphs: {
    juvenile: {
      color: { body: "#4b4b57", spot: "var(--rs-body)", line: "#22222a" },
      mono: { spot: "ink" },
    },
  },
};

// A body is a chain of short pieces, each drawn upward from (0, 0) and standing on the one below. They
// bend in groups, k1 at the bottom to k5 under the head, so that the outline stays a curve. A piece keeps
// its translateY in every keyframe: it is the length of the piece below. j1 and j2 are further joints, for
// the lunge.
const CSS = `
.rs-ge-body{fill:var(--rs-body)}
.rs-ge-rod,.rs-ge-dots,.rs-ge-lip{fill:none;stroke-linecap:round}
.rs-ge-rod{stroke:var(--rs-body);stroke-width:11}
.rs-ge-dots{stroke:var(--rs-spot);stroke-width:1.4;stroke-dasharray:0 2.75}
.rs-ge-spot{fill:var(--rs-spot)}
.rs-ge-grain{fill:none;stroke:var(--rs-hole);stroke-width:1.2;stroke-linecap:round}
.rs-ge-lip{stroke:var(--rs-line);stroke-width:1}
.rs-ge-iris{fill:var(--rs-iris)}
.rs-ge-eye{fill:var(--rs-eye)}
.rs-ge-mouth{fill:var(--rs-mouth)}
.rs-ge-sand{fill:var(--rs-sand)}
.rs-ge-hole{fill:var(--rs-hole)}
.rs-ge-food,.rs-ge-bite{fill:var(--rs-plankton);opacity:0}
.rs-ge-k1,.rs-ge-k2,.rs-ge-k3,.rs-ge-k4,.rs-ge-k5{transform-origin:0px 0px}
.rs-ge-j1,.rs-ge-j2{transform-origin:0px -5.5px}
.rs-ge-jaw{transform-origin:-2.6px -4.6px}
.rs-ge-k1{transform:translateY(-5.5px) rotate(-0.3deg)}
.rs-ge-k2{transform:translateY(-5.5px) rotate(-1deg)}
.rs-ge-k3{transform:translateY(-5.5px) rotate(-4deg)}
.rs-ge-k4{transform:translateY(-5.5px) rotate(-12deg)}
.rs-ge-k5{transform:translateY(-5.5px) rotate(-11deg)}
.rs-ge-b-retreat .rs-ge-e1{animation:rs-ge-down1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-e2{animation:rs-ge-down2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-e3{animation:rs-ge-down3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-k1{animation:rs-ge-r1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-k2{animation:rs-ge-r2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-k3{animation:rs-ge-r3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-k4{animation:rs-ge-r4 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-k5{animation:rs-ge-r5 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-retreat .rs-ge-e1,.rs-ge-b-retreat .rs-ge-e1 .rs-ge-k1,.rs-ge-b-retreat .rs-ge-e1 .rs-ge-k2,.rs-ge-b-retreat .rs-ge-e1 .rs-ge-k3,.rs-ge-b-retreat .rs-ge-e1 .rs-ge-k4,.rs-ge-b-retreat .rs-ge-e1 .rs-ge-k5{animation-delay:calc(-4.9s / var(--rs-speed))}
.rs-ge-b-retreat .rs-ge-e3,.rs-ge-b-retreat .rs-ge-e3 .rs-ge-k2,.rs-ge-b-retreat .rs-ge-e3 .rs-ge-k3,.rs-ge-b-retreat .rs-ge-e3 .rs-ge-k4,.rs-ge-b-retreat .rs-ge-e3 .rs-ge-k5{animation-delay:calc(-3.9s / var(--rs-speed))}
@keyframes rs-ge-down1{0%,6%,57%,100%{transform:translateY(0)}12%,22%{transform:translateY(81.5px)}28.5%,35%{transform:translateY(71.5px)}}
@keyframes rs-ge-down2{0%,6%,57%,100%{transform:translateY(0)}12%,22%{transform:translateY(59.5px)}28.5%,35%{transform:translateY(49.5px)}}
@keyframes rs-ge-down3{0%,6%,57%,100%{transform:translateY(0)}12%,22%{transform:translateY(48.5px)}28.5%,35%{transform:translateY(38.5px)}}
@keyframes rs-ge-r1{0%,5%,59%,100%{transform:translateY(-5.5px) rotate(-0.3deg)}80%{transform:translateY(-5.5px) rotate(0.5deg)}7%,51%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-r2{0%,5%,60%,100%{transform:translateY(-5.5px) rotate(-1deg)}80%,8%,47%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-r3{0%,5%,61%,100%{transform:translateY(-5.5px) rotate(-4deg)}80%{transform:translateY(-5.5px) rotate(-3deg)}8.5%,43%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-r4{0%,5.5%,60%,100%{transform:translateY(-5.5px) rotate(-12deg)}80%{transform:translateY(-5.5px) rotate(-13deg)}9.5%,36%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-r5{0%,5.5%,61%,100%{transform:translateY(-5.5px) rotate(-11deg)}80%{transform:translateY(-5.5px) rotate(-13deg)}10.5%,22%{transform:translateY(-5.5px) rotate(0deg)}28.5%{transform:translateY(-5.5px) rotate(-9deg)}35%{transform:translateY(-5.5px) rotate(-3deg)}}
.rs-ge-b-feed .rs-ge-k1{animation:rs-ge-f1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-feed .rs-ge-k2{animation:rs-ge-f2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-feed .rs-ge-k3{animation:rs-ge-f3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-feed .rs-ge-k4{animation:rs-ge-f4 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-feed .rs-ge-k5{animation:rs-ge-f5 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-k1{animation-delay:calc(-5.6s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-k2{animation-delay:calc(-5.2s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-k3{animation-delay:calc(-4.7s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-k4{animation-delay:calc(-4.2s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-k5{animation-delay:calc(-3.8s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e2 .rs-ge-k2{animation-delay:calc(-5.6s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e2 .rs-ge-k3{animation-delay:calc(-5.1s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e2 .rs-ge-k4{animation-delay:calc(-4.6s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e2 .rs-ge-k5{animation-delay:calc(-4.2s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e3 .rs-ge-k2{animation-delay:calc(-5s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e3 .rs-ge-k3{animation-delay:calc(-4.5s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e3 .rs-ge-k4{animation-delay:calc(-4s / var(--rs-speed))}
.rs-ge-b-feed .rs-ge-e3 .rs-ge-k5{animation-delay:calc(-3.6s / var(--rs-speed))}
@keyframes rs-ge-f1{0%,100%{transform:translateY(-5.5px) rotate(0.5deg)}50%{transform:translateY(-5.5px) rotate(-0.7deg)}}
@keyframes rs-ge-f2{0%,100%{transform:translateY(-5.5px) rotate(0.6deg)}50%{transform:translateY(-5.5px) rotate(-2deg)}}
@keyframes rs-ge-f3{0%,100%{transform:translateY(-5.5px) rotate(-2deg)}50%{transform:translateY(-5.5px) rotate(-5.2deg)}}
@keyframes rs-ge-f4{0%,100%{transform:translateY(-5.5px) rotate(-9deg)}50%{transform:translateY(-5.5px) rotate(-13.4deg)}}
@keyframes rs-ge-f5{0%,100%{transform:translateY(-5.5px) rotate(-7.6deg)}50%{transform:translateY(-5.5px) rotate(-12.8deg)}}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-j1{animation:rs-ge-j1 calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ge-j1{0%,27%,37%,67%,77%,100%{transform:rotate(0deg)}30%,70%{transform:rotate(-5.5deg)}}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-j2{animation:rs-ge-j2 calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ge-j2{0%,27%,37%,67%,77%,100%{transform:rotate(0deg)}30%,70%{transform:rotate(6.5deg)}}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-jaw{animation:rs-ge-snap calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ge-snap{0%,26.5%,33.5%,66.5%,73.5%,100%{transform:rotate(0deg)}29%,31%,69%,71%{transform:rotate(-40deg)}}
.rs-ge-b-feed .rs-ge-e1 .rs-ge-bite{animation:rs-ge-bite calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ge-bite{0%,29.99%,33.51%,69.99%,73.51%,100%{transform:translate(-3.7px,-9.5px);opacity:0}30%,31%,70%,71%{transform:translate(-3.7px,-9.5px);opacity:1}33.5%,73.5%{transform:translate(-3.9px,-6.8px);opacity:1}}
.rs-ge-b-feed .rs-ge-p1{animation:rs-ge-p1 calc(6s / var(--rs-speed)) linear infinite}
.rs-ge-b-feed .rs-ge-p2{animation:rs-ge-p2 calc(6s / var(--rs-speed)) linear infinite}
.rs-ge-b-feed .rs-ge-p3{animation:rs-ge-p3 calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ge-p1{0%,6%{transform:translate(4px,11.2px);opacity:0}12%{opacity:1}30%{transform:translate(32.9px,11.9px);opacity:1}30.01%,100%{transform:translate(32.9px,11.9px);opacity:0}}
@keyframes rs-ge-p2{0%,54%{transform:translate(4px,23.3px);opacity:0}58%{opacity:1}70%{transform:translate(21.6px,24.5px);opacity:1}70.01%,100%{transform:translate(21.6px,24.5px);opacity:0}}
@keyframes rs-ge-p3{0%,36%{transform:translate(4px,4px);opacity:0}42%,85%{opacity:1}92%,100%{transform:translate(68px,5px);opacity:0}}
.rs-ge-b-brace .rs-ge-e1{animation:rs-ge-sink1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-e2{animation:rs-ge-sink2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-e3{animation:rs-ge-sink3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-k1{animation:rs-ge-b1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-k2{animation:rs-ge-b2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-k3{animation:rs-ge-b3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-k4{animation:rs-ge-b4 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ge-b-brace .rs-ge-k5{animation:rs-ge-b5 calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ge-sink1{0%,8%,96%,100%{transform:translateY(0)}38%,60%{transform:translateY(34px)}}
@keyframes rs-ge-sink2{0%,8%,96%,100%{transform:translateY(0)}38%,60%{transform:translateY(22px)}}
@keyframes rs-ge-sink3{0%,8%,96%,100%{transform:translateY(0)}38%,60%{transform:translateY(17px)}}
.rs-ge-b-brace .rs-ge-p1{animation:rs-ge-c1 calc(6s / var(--rs-speed)) linear infinite}
.rs-ge-b-brace .rs-ge-p2{animation:rs-ge-c2 calc(6s / var(--rs-speed)) linear infinite}
.rs-ge-b-brace .rs-ge-p3{animation:rs-ge-c3 calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ge-c1{0%,22%{transform:translate(4px,24px);opacity:0}25%,41%{opacity:1}44%,100%{transform:translate(96px,27px);opacity:0}}
@keyframes rs-ge-c2{0%,36%{transform:translate(4px,38px);opacity:0}39%,55%{opacity:1}58%,100%{transform:translate(96px,41px);opacity:0}}
@keyframes rs-ge-c3{0%,46%{transform:translate(4px,16px);opacity:0}49%,67%{opacity:1}70%,100%{transform:translate(96px,19px);opacity:0}}
@keyframes rs-ge-b1{0%,6%,98%,100%{transform:translateY(-5.5px) rotate(-0.3deg)}24%,72%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-b2{0%,6%,98%,100%{transform:translateY(-5.5px) rotate(-1deg)}36%,62%{transform:translateY(-5.5px) rotate(0deg)}}
@keyframes rs-ge-b3{0%,6%,98%,100%{transform:translateY(-5.5px) rotate(-4deg)}38%,60%{transform:translateY(-5.5px) rotate(-6deg)}49%{transform:translateY(-5.5px) rotate(-7deg)}}
@keyframes rs-ge-b4{0%,6%,98%,100%{transform:translateY(-5.5px) rotate(-12deg)}38%,60%{transform:translateY(-5.5px) rotate(-17deg)}49%{transform:translateY(-5.5px) rotate(-16deg)}}
@keyframes rs-ge-b5{0%,6%,98%,100%{transform:translateY(-5.5px) rotate(-11deg)}38%,60%{transform:translateY(-5.5px) rotate(-15deg)}49%{transform:translateY(-5.5px) rotate(-16deg)}}
`;

const ROD = <path className="rs-ge-rod" d="M0 0V-5.5" />;
const DOTS = <path className="rs-ge-dots" d="M-3.4 0V-4M0 -1.4V-5M3.4 0V-4" />;
// The dots beside a big spot leave room for it.
const DOTS_BELOW = <path className="rs-ge-dots" d="M-3.4 0V-4M0 -1.4V-2M3.4 0V-4" />;
const DOTS_ABOVE = <path className="rs-ge-dots" d="M-3.4 -2.75V-4M0 -4.1V-5M3.4 -2.75V-4" />;

// Snout up, the throat to the left. The eye sits right behind the small mouth. The closed jaw covers the
// inside of the mouth and the grain in it, which is seen in the tallest only.
const HEAD = (
  <g className="rs-ge-k5">
    <path
      className="rs-ge-body"
      d="M-5.5 0V-4.6L-5 -6C-5 -8.8 -3.8 -10.5 -1.7 -11L-1.2 -11.5L.2 -11.6C3.4 -11.6 5.5 -9.2 5.5 -5.6V0Z"
    />
    <path className="rs-ge-mouth" d="M-2.8 -4.4V-5.6L-1.7 -11.1C-3.9 -10.7 -5.2 -9 -5.2 -6V-4.4Z" />
    <circle className="rs-ge-bite" r="1.6" />
    <g className="rs-ge-jaw">
      <path className="rs-ge-body" d="M-2.6 -3.4V-5.6L-1.4 -11.4C-4 -11 -5.5 -9.2 -5.5 -6V-3.4Z" />
      <path className="rs-ge-lip" d="M-3.1 -6.2Q-2.1 -8 -1.9 -10.3" />
    </g>
    <circle className="rs-ge-iris" cx="1.4" cy="-5.8" r="3.3" />
    <circle className="rs-ge-eye" cx="1.2" cy="-5.9" r="2.1" />
  </g>
);

// What follows a piece is painted before its own pattern, or it would cover it.
const TOP = (
  <g className="rs-ge-k3">
    {ROD}
    <g className="rs-ge-k3">
      {ROD}
      <g className="rs-ge-k3">
        {ROD}
        <g className="rs-ge-k4">
          {ROD}
          <g className="rs-ge-j2">
            <g className="rs-ge-k4">
              {ROD}
              <g className="rs-ge-j2">
                <g className="rs-ge-k5">
                  {ROD}
                  {HEAD}
                  {DOTS_ABOVE}
                </g>
              </g>
              <ellipse className="rs-ge-spot" cx="-.3" cy="-2.7" rx="3.4" ry="4.5" />
            </g>
          </g>
          {DOTS_BELOW}
        </g>
        {DOTS}
      </g>
      {DOTS}
    </g>
    {DOTS_ABOVE}
  </g>
);

// The shortest eel. The two others stand further out of the sand on more pieces.
const SHORT = (
  <g className="rs-ge-j1">
    <g className="rs-ge-k2">
      {ROD}
      <g className="rs-ge-k2">
        {ROD}
        <g className="rs-ge-j1">
          <g className="rs-ge-k2">
            {ROD}
            <g className="rs-ge-j1">{TOP}</g>
            <ellipse className="rs-ge-spot" cx="-.3" cy="-2.7" rx="3.4" ry="4.5" />
          </g>
        </g>
        {DOTS_BELOW}
      </g>
      {DOTS}
    </g>
  </g>
);

const MIDDLE = (
  <g className="rs-ge-k1">
    {ROD}
    <g className="rs-ge-k1">
      {ROD}
      {SHORT}
      {DOTS}
    </g>
    {DOTS}
  </g>
);

const TALL = (
  <g className="rs-ge-k1">
    {ROD}
    <g className="rs-ge-k1">
      {ROD}
      <g className="rs-ge-k1">
        {ROD}
        <g className="rs-ge-k1">
          {ROD}
          {MIDDLE}
          {DOTS}
        </g>
        {DOTS}
      </g>
      {DOTS}
    </g>
    {DOTS}
  </g>
);

const ART = (
  <>
    <path className="rs-ge-sand" d="M2 85.5C2 80.5 20 78.5 50 78.5S98 80.5 98 85.5Z" />
    <ellipse className="rs-ge-hole" cx="29" cy="83.5" rx="7.4" ry="2.5" />
    <ellipse className="rs-ge-hole" cx="57.5" cy="83.5" rx="7.4" ry="2.5" />
    <ellipse className="rs-ge-hole" cx="87" cy="83.5" rx="7" ry="2.3" />
    {/* The inner svg cuts off what is below the sand */}
    <svg width="100" height="88">
      <g transform="translate(29 93) scale(.92)">
        <g className="rs-ge-e2">{MIDDLE}</g>
      </g>
      <g transform="translate(57.5 93) scale(.92)">
        <g className="rs-ge-e1">{TALL}</g>
      </g>
      <g transform="translate(87 92.5) scale(.85)">
        <g className="rs-ge-e3">{SHORT}</g>
      </g>
    </svg>
    {/* In front of the head, until the mouth takes it over (rs-ge-bite) */}
    <circle className="rs-ge-food rs-ge-p1" r="1.5" />
    <circle className="rs-ge-food rs-ge-p2" r="1.5" />
    <circle className="rs-ge-food rs-ge-p3" r="1.3" />
    <path
      className="rs-ge-sand"
      d="M2 85.5C2 84.6 2.6 84 3.6 83.5H21.6A7.4 2.5 0 0 0 36.4 83.5H50.1A7.4 2.5 0 0 0 64.9 83.5H80A7 2.3 0 0 0 94 83.5H96.4C97.4 84 98 84.6 98 85.5C98 91 76 94 50 94S2 91 2 85.5Z"
    />
    <path className="rs-ge-grain" d="M12 86.5h0M23 89.6h0M41 87.4h0M49 91h0M71 88.4h0M80 90h0" />
  </>
);

/**
 * Spotted garden eel spinner. You can pick a behavior (down into the burrow / sway and feed / lean into a
 * strong current) and a morph (normal / juvenile).
 */
export function GardenEelSpinner(props: AnimalSpinnerProps<GardenEelMorph, GardenEelBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="garden-eel"
      prefix="ge"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
