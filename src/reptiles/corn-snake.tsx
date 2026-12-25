import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Corn snake (Pantherophis guttatus). Spec: specs/005-corn-snake/spec.md
//
// Seen from directly above. The body is drawn as a "line" on a closed path that winds left and
// right (every part of the body follows the path the head has taken).
// Behaviors: slither (one lap of the path, the tongue going in and out) / tail rattle (the tail
// tip vibrates in place and the head makes a short strike).
// It has no eyelids, so it does not blink. There is no rattle (sound-producing organ) at the tip
// of the tail.
// Morphs: expressed only as palette overrides (in Amelanistic the blotch borders are white
// instead of black).

/** Species metadata. */
export const CORN_SNAKE_INFO = {
  id: "corn-snake",
  group: "reptiles",
  nameJa: "コーンスネーク",
  nameEn: "Corn snake",
  scientificName: "Pantherophis guttatus",
  behaviors: [
    {
      id: "slither",
      nameJa: "蛇行して進む",
      nameEn: "Slither",
      descriptionJa:
        "体を左右にくねらせる蛇行運動で進む。体のどこも、頭が通った道筋をなぞる。二叉の舌を出し入れして、においを確かめる。",
      descriptionEn:
        "Moves by lateral undulation: every point of the body follows the path the head took. It flicks its forked tongue to sample scents.",
      cycleSeconds: 4,
    },
    {
      id: "tail-rattle",
      nameJa: "尾を震わせて威嚇する",
      nameEn: "Tail rattle",
      descriptionJa:
        "追い詰められると、体を S 字に構えて尾の先を細かく震わせ、相手へ頭を突き出す。ガラガラ（発音器）は無く、尾が落ち葉に当たると音が出る。",
      descriptionEn:
        "When cornered it holds an S-shaped posture, rapidly vibrates the tip of its tail and strikes out. It has no rattle: the tail only buzzes against leaf litter.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "amelanistic", nameJa: "アメラニスティック（アルビノ）", nameEn: "Amelanistic" },
    { id: "anerythristic", nameJa: "アネリスリスティック", nameEn: "Anerythristic" },
    { id: "caramel", nameJa: "キャラメル", nameEn: "Caramel" },
    { id: "lavender", nameJa: "ラベンダー", nameEn: "Lavender" },
  ],
  spec: "005-corn-snake",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CornSnakeMorph = (typeof CORN_SNAKE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CornSnakeBehavior = (typeof CORN_SNAKE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "amelanistic", "anerythristic", "caramel", "lavender"] as const;
const BEHAVIORS = ["slither", "tail-rattle"] as const;

const PALETTE: Palette<"body" | "blotch" | "edge" | "eye" | "tongue"> = {
  color: { body: "#e8872b", blotch: "#b3361c", edge: "#3a1c14", eye: "#2a1610", tongue: "#b5304a" },
  mono: { body: "ink", blotch: "paper", edge: "ink", eye: "paper", tongue: "ink" },
  primary: "body",
  secondary: "blotch",
  morphs: {
    // Produces no black pigment (melanin). The blotch borders are white instead of black, and the
    // eyes are red.
    amelanistic: {
      color: {
        body: "#f5a65b",
        blotch: "#e04a26",
        edge: "#fff1e2",
        eye: "#d6455c",
        tongue: "#e2708b",
      },
    },
    // Lacks red and orange pigment. Dark gray-brown blotches bordered in black on a gray ground.
    anerythristic: {
      color: {
        body: "#aaa49d",
        blotch: "#5c5550",
        edge: "#27211f",
        eye: "#1d1a19",
        tongue: "#6b5a5e",
      },
    },
    // The red is gone: caramel blotches on a yellow to yellow-brown ground.
    caramel: {
      color: {
        body: "#dcb264",
        blotch: "#a36b31",
        edge: "#5a3a1e",
        eye: "#2a1d12",
        tongue: "#a2524c",
      },
    },
    // Purplish gray blotches on a pink ground. The eyes are ruby.
    lavender: {
      color: {
        body: "#e0b2be",
        blotch: "#9c88a6",
        edge: "#77648a",
        eye: "#7a2238",
        tongue: "#b0607a",
      },
    },
  },
};

// Path: a closed loop with four crests that winds left and right (clockwise). Its length is
// normalized to 100 with pathLength.
// The same path is also written into the CSS offset-path as text, not as an embedded expression
// (embedding it would stop the consumer's bundler from dropping the CSS of unused species from
// the bundle). When you change the path, change both (a test checks that they match).
const TRACK =
  "M43.2 11.6C55.3 9.5 60.2 25.4 64.9 28.7S86.3 31.2 88.4 43.2S74.6 60.2 71.3 64.9S68.8 86.3 56.8 88.4S39.8 74.6 35.1 71.3S13.7 68.8 11.6 56.8S25.4 39.8 28.7 35.1S31.2 13.7 43.2 11.6Z";

// Body: lines of different widths and lengths are layered on the same path (tapering toward the
// tail). The position of a line is set by --rs-cs-o (the dash offset), and in "slither" the
// offset of every line advances by 100 at the same speed (the head and the tail tip travel the
// same path with offset-path).
// Blotches: short dashes (border → blotch) layered on the same path. They travel with the body.
// Tongue: retracted by default (the artwork without animation = the rest pose). It comes out only
// while the head is heading toward the inside of the loop (if it came out while heading outward,
// the tongue tip would get close to the edge of the frame).
// Neck (rs-cs-nk): normally it lies under the body, and it stretches forward only when the head
// strikes in "tail rattle".
// Tail: the body does not travel in "tail rattle", so the tail at its resting position is swapped
// for a single shape (rs-cs-rt) that vibrates from the base (the same position and the same shape
// as the line-drawn tail rs-cs-a; stopping the motion does not change the pose).
const CSS = `
.rs-cs-ln{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-dasharray:var(--rs-cs-o) calc(100px - var(--rs-cs-o));stroke-dashoffset:var(--rs-cs-o)}
.rs-cs-t0{stroke-width:1.4;--rs-cs-o:62px}
.rs-cs-t1{stroke-width:1.8;--rs-cs-o:61px}
.rs-cs-t2{stroke-width:2.1;--rs-cs-o:60px}
.rs-cs-t3{stroke-width:2.5;--rs-cs-o:59px}
.rs-cs-t4{stroke-width:2.9;--rs-cs-o:58px}
.rs-cs-t5{stroke-width:3.2;--rs-cs-o:57px}
.rs-cs-t6{stroke-width:3.6;--rs-cs-o:56px}
.rs-cs-t7{stroke-width:4;--rs-cs-o:55px}
.rs-cs-t8{stroke-width:4.5;--rs-cs-o:53.5px}
.rs-cs-t9{stroke-width:5.1;--rs-cs-o:52px}
.rs-cs-t10{stroke-width:5.6;--rs-cs-o:50.5px}
.rs-cs-t11{stroke-width:6.2;--rs-cs-o:49px}
.rs-cs-t12{stroke-width:6.7;--rs-cs-o:47.5px}
.rs-cs-t13{stroke-width:7.3;--rs-cs-o:46px}
.rs-cs-t14{stroke-width:7.8;--rs-cs-o:44.5px}
.rs-cs-t15{stroke-width:8.4;--rs-cs-o:43px}
.rs-cs-nk{stroke-width:8.4;--rs-cs-o:6px}
.rs-cs-mk{stroke-linecap:butt}
.rs-cs-e{stroke:var(--rs-edge);stroke-width:6.8;stroke-dasharray:2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 62;--rs-cs-o:42.5px}
.rs-cs-s{stroke:var(--rs-blotch);stroke-width:5.2;stroke-dasharray:1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 2.7 1.3 62.7;--rs-cs-o:42.15px}
.rs-cs-s2{stroke:var(--rs-blotch);stroke-width:3.2;stroke-dasharray:1.2 2.8 1.2 2.8 1.2 90.8;--rs-cs-o:54.5px}
.rs-cs-on{offset-path:path("M43.2 11.6C55.3 9.5 60.2 25.4 64.9 28.7S86.3 31.2 88.4 43.2S74.6 60.2 71.3 64.9S68.8 86.3 56.8 88.4S39.8 74.6 35.1 71.3S13.7 68.8 11.6 56.8S25.4 39.8 28.7 35.1S31.2 13.7 43.2 11.6Z");offset-rotate:auto}
.rs-cs-head{offset-distance:0%}
.rs-cs-tail{offset-distance:38%}
.rs-cs-body{fill:var(--rs-body)}
.rs-cs-blotch{fill:var(--rs-blotch)}
.rs-cs-eye{fill:var(--rs-eye)}
.rs-cs-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;transform-origin:8px 0px;transform:scaleX(0)}
.rs-cs-rt{opacity:0;transform-origin:65.7px 81.5px}
.rs-cs-b-slither .rs-cs-ln{animation:rs-cs-go calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-slither .rs-cs-on{animation:rs-cs-lead calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-slither .rs-cs-tail{animation-delay:calc(-1.52s / var(--rs-speed))}
.rs-cs-b-slither .rs-cs-tongue{animation:rs-cs-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-cs-b-tail-rattle .rs-cs-a{opacity:0}
.rs-cs-b-tail-rattle .rs-cs-rt{opacity:1;animation:rs-cs-rattle calc(.16s / var(--rs-speed)) ease-in-out infinite}
.rs-cs-b-tail-rattle .rs-cs-head{animation:rs-cs-strike calc(4s / var(--rs-speed)) ease-out infinite}
.rs-cs-b-tail-rattle .rs-cs-nk{animation:rs-cs-reach calc(4s / var(--rs-speed)) ease-out infinite}
@keyframes rs-cs-go{0%{stroke-dashoffset:var(--rs-cs-o)}100%{stroke-dashoffset:calc(var(--rs-cs-o) - 100px)}}
@keyframes rs-cs-lead{0%{offset-distance:0%}100%{offset-distance:100%}}
@keyframes rs-cs-flick{0%,27%,39%,77%,89%,100%{transform:scaleX(0)}30%,36%,80%,86%{transform:scaleX(1)}33%,83%{transform:scaleX(.6)}}
@keyframes rs-cs-rattle{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(11deg)}}
@keyframes rs-cs-strike{0%,50%,82%,100%{offset-distance:0%}56%{offset-distance:4.5%}}
@keyframes rs-cs-reach{0%,50%,82%,100%{stroke-dashoffset:6px}56%{stroke-dashoffset:1.5px}}
`;

const ART = (
  <>
    {/* Tail tip. Thin and pointed. There is no rattle (sound-producing organ) */}
    <g className="rs-cs-on rs-cs-tail rs-cs-a">
      <path className="rs-cs-body" d="M.7 -.7L-4 0L.7 .7Z" />
    </g>
    <path
      className="rs-cs-body rs-cs-rt"
      d="M63.9 80.6L65.5 77.7L66.7 74.6L67.9 71.2L69 67.9L70.1 65.6L72.4 62.3L71.4 66.2L70.8 68.4L70.1 71.8L69.5 75.4L68.7 78.9L67.5 82.4Z"
    />

    {/* Body. Tapers toward the tail (layered starting from the thinnest line; the 7 lines at the
        tail tip are swapped for the vibrating tail) */}
    <path className="rs-cs-ln rs-cs-t0 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t1 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t2 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t3 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t4 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t5 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t6 rs-cs-a" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t7" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t8" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t9" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t10" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t11" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t12" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t13" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t14" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-nk" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-t15" d={TRACK} pathLength={100} />

    {/* Dorsal blotches. Red-brown blotches inside dark borders */}
    <path className="rs-cs-ln rs-cs-mk rs-cs-e" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-mk rs-cs-s" d={TRACK} pathLength={100} />
    <path className="rs-cs-ln rs-cs-mk rs-cs-s2" d={TRACK} pathLength={100} />

    {/* Head (the direction of travel is +x). Slightly wider than the neck. A round eye on each
        side, no eyelids. A spearhead-shaped mark on top of the head */}
    <g className="rs-cs-on rs-cs-head">
      <path className="rs-cs-tongue" d="M8 0L13.5 0L16.3 -1.9M13.5 0L16.3 1.9" />
      <path
        className="rs-cs-body"
        d="M-8 0C-8 -4.4 -3.5 -5.7 .5 -5.5C6 -5.1 9.5 -3 9.5 0C9.5 3 6 5.1 .5 5.5C-3.5 5.7 -8 4.4 -8 0Z"
      />
      <path className="rs-cs-blotch" d="M-6.5 -2.6L2 0L-6.5 2.6L-4 0Z" />
      <circle className="rs-cs-eye" cx="4.2" cy="-3.7" r="1.3" />
      <circle className="rs-cs-eye" cx="4.2" cy="3.7" r="1.3" />
    </g>
  </>
);

/** Corn snake spinner. You can pick a behavior (slither / tail rattle) and a morph. */
export function CornSnakeSpinner(props: AnimalSpinnerProps<CornSnakeMorph, CornSnakeBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="corn-snake"
      prefix="cs"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
