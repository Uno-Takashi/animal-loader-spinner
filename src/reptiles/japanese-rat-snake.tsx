import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese rat snake (Elaphe climacophora). Spec: specs/018-japanese-rat-snake/spec.md
//
// The snake is seen from its back and drawn as a "line" on an open path that winds gently left
// and right. The camera follows the snake: the path scrolls back by one bend pair per lap while
// the line advances along it by the same amount, so every part of the body passes through the
// place where the head passed and the picture repeats seamlessly.
// Behaviors: climb (upright on a tree trunk whose bark slides down past it; the snake stays on
// the face of the trunk and is never coiled around it) / slither (the same snake turned to head
// right on the ground, with no tree, moving faster and flicking its tongue).
// It has no eyelids, so it does not blink. The tail is plain: no rattle and no tail vibration
// (not confirmed for this species).
// Morphs: palette overrides, plus the swap of stripes for crossbars in the juvenile.

/** Species metadata. */
export const JAPANESE_RAT_SNAKE_INFO = {
  id: "japanese-rat-snake",
  group: "reptiles",
  nameJa: "アオダイショウ",
  nameEn: "Japanese rat snake",
  scientificName: "Elaphe climacophora",
  behaviors: [
    {
      id: "climb",
      nameJa: "木の幹を登る",
      nameEn: "Climb a tree trunk",
      descriptionJa:
        "幹に巻きつかず、腹板の両端にある稜（キール）を樹皮に引っかけて、垂直な幹をまっすぐ登る。樹上の鳥の巣を襲うこともある、木登りの得意なヘビ。",
      descriptionEn:
        "Goes straight up a vertical trunk without coiling around it, hooking the keeled edges of its belly scales on the bark. A skilled climber that raids bird nests in trees.",
      cycleSeconds: 4,
    },
    {
      id: "slither",
      nameJa: "蛇行して進む",
      nameEn: "Slither",
      descriptionJa:
        "地面では体を左右にくねらせる蛇行運動で進む。体のどこも、頭が通った道筋をなぞる。二叉の舌を出し入れして、においを確かめる。",
      descriptionEn:
        "On the ground it moves by lateral undulation: every point of the body follows the path the head took. It flicks its forked tongue to sample scents.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（成蛇）", nameEn: "Normal (adult)" },
    {
      id: "albino",
      nameJa: "アルビノ（岩国のシロヘビ）",
      nameEn: "Albino (white snake of Iwakuni)",
    },
    { id: "juvenile", nameJa: "幼蛇", nameEn: "Juvenile" },
  ],
  spec: "018-japanese-rat-snake",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type JapaneseRatSnakeMorph = (typeof JAPANESE_RAT_SNAKE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type JapaneseRatSnakeBehavior = (typeof JAPANESE_RAT_SNAKE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle). Same order as INFO.
const MORPHS = ["normal", "albino", "juvenile"] as const;
const BEHAVIORS = ["climb", "slither"] as const;

// bark = the face of the trunk, rim = its two edges and the bark marks. In mono the face is paper
// and the edges and marks are ink, so that the ink snake stays distinct from the trunk.
const PALETTE: Palette<"body" | "stripe" | "eye" | "tongue" | "bark" | "rim"> = {
  color: {
    body: "#98a550",
    stripe: "#4f5c2a",
    eye: "#2a2414",
    tongue: "#c2475e",
    bark: "#7a5740",
    rim: "#4e3728",
  },
  mono: { body: "ink", stripe: "paper", eye: "paper", tongue: "ink", bark: "paper", rim: "ink" },
  primary: "body",
  secondary: "stripe",
  morphs: {
    // The white snake of Iwakuni. No dark pigment: white all over with no stripes, and ruby eyes.
    // An off-white, so that the outline remains on a white page. The stripes point at the body
    // token (not its hex again), so they stay hidden when the `color` prop replaces the body.
    albino: {
      color: { body: "#e4dac2", stripe: "var(--rs-body)", eye: "#cc3348", tongue: "#e58a9b" },
      mono: { stripe: "ink" },
    },
    // A life stage, not a breed. Gray with brown ladder-like crossbars (the CSS swaps the stripes
    // for the crossbars).
    juvenile: { color: { body: "#aaa89d", stripe: "#6f5238" } },
  },
};

// Path: starts below the frame and goes up, bending right and left (four bend pairs, each 40
// high). Its length is normalized to 400 with pathLength, so one bend pair is 100.
// The same path is also written into the CSS offset-path as text, not as an embedded expression
// (embedding it would stop the consumer's bundler from dropping the CSS of unused species from
// the bundle). When you change the path, change both (a test checks that they match).
const TRACK =
  "M50 104C62 95.5 62 92.5 50 84S38 72.5 50 64S62 52.5 50 44S38 32.5 50 24S62 12.5 50 4S38 -7.5 50 -16S62 -27.5 50 -36S38 -47.5 50 -56";

// Body: lines of different widths and lengths are layered on the same path (tapering toward the
// tail). Each line runs back from the head (at 210) by its length --rs-jr-o. In one lap every
// line advances by 100 (one bend pair) while the group that holds the path (rs-jr-run) moves
// back by 40, the height of one bend pair: the snake stays in place and its bends travel back.
// Stripes: four thin dark lines along the body, made by layering stripe and body colors of
// decreasing width. Crossbars (juvenile only): short dashes on the same path.
// Bark marks: dashed upright lines. Their dashes move down by 40 per lap, in step with the bends.
// Tongue: retracted by default (the artwork without animation = the rest pose).
const CSS = `
.rs-jr-bark{fill:var(--rs-bark)}
.rs-jr-rim{fill:var(--rs-rim)}
.rs-jr-mk{fill:none;stroke:var(--rs-rim);stroke-width:1.1;stroke-linecap:round;stroke-dashoffset:var(--rs-jr-k)}
.rs-jr-k1{stroke-dasharray:7 13;--rs-jr-k:0px}
.rs-jr-k2{stroke-dasharray:4 36;--rs-jr-k:12px}
.rs-jr-k3{stroke-dasharray:5 15;--rs-jr-k:5px}
.rs-jr-k4{stroke-dasharray:9 31;--rs-jr-k:22px}
.rs-jr-all{transform-origin:50px 50px}
.rs-jr-ln{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-dasharray:var(--rs-jr-o) 500px;stroke-dashoffset:calc(var(--rs-jr-o) - 210px)}
.rs-jr-t0{stroke-width:1.1;--rs-jr-o:182px}
.rs-jr-t1{stroke-width:1.6;--rs-jr-o:178.5px}
.rs-jr-t2{stroke-width:2;--rs-jr-o:175px}
.rs-jr-t3{stroke-width:2.5;--rs-jr-o:171px}
.rs-jr-t4{stroke-width:2.9;--rs-jr-o:167.5px}
.rs-jr-t5{stroke-width:3.4;--rs-jr-o:164px}
.rs-jr-t6{stroke-width:3.9;--rs-jr-o:160.5px}
.rs-jr-t7{stroke-width:4.3;--rs-jr-o:157px}
.rs-jr-t8{stroke-width:4.8;--rs-jr-o:153px}
.rs-jr-t9{stroke-width:5.2;--rs-jr-o:149.5px}
.rs-jr-t10{stroke-width:5.7;--rs-jr-o:146px}
.rs-jr-t11{stroke-width:6.2;--rs-jr-o:142.5px}
.rs-jr-t12{stroke-width:6.6;--rs-jr-o:139px}
.rs-jr-t13{stroke-width:7.1;--rs-jr-o:135px}
.rs-jr-t14{stroke-width:7.5;--rs-jr-o:131.5px}
.rs-jr-t15{stroke-width:8;--rs-jr-o:128px}
.rs-jr-pt{stroke-linecap:butt}
.rs-jr-po{stroke-dasharray:131.5px 500px;--rs-jr-o:139px}
.rs-jr-pi{stroke-dasharray:155.5px 500px;--rs-jr-o:163px}
.rs-jr-s1{stroke:var(--rs-stripe);stroke-width:5.5}
.rs-jr-s2{stroke-width:4.6}
.rs-jr-s3{stroke:var(--rs-stripe);stroke-width:2.1}
.rs-jr-s4{stroke-width:1.2}
.rs-jr-bar{stroke:var(--rs-stripe);opacity:0}
.rs-jr-b1{stroke-width:5.8;stroke-dasharray:2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 4.1 2.4 500;--rs-jr-o:134.5px}
.rs-jr-b2{stroke-width:4.2;stroke-dasharray:2.4 4.1 2.4 500;--rs-jr-o:147.5px}
.rs-jr-b3{stroke-width:2.6;stroke-dasharray:2.4 4.1 2.4 500;--rs-jr-o:160.5px}
.rs-jr-m-juvenile .rs-jr-st{opacity:0}
.rs-jr-m-juvenile .rs-jr-bar{opacity:1}
.rs-jr-head{offset-path:path("M50 104C62 95.5 62 92.5 50 84S38 72.5 50 64S62 52.5 50 44S38 32.5 50 24S62 12.5 50 4S38 -7.5 50 -16S62 -27.5 50 -36S38 -47.5 50 -56");offset-rotate:auto;offset-distance:52.5%}
.rs-jr-body{fill:var(--rs-body)}
.rs-jr-eye{fill:var(--rs-eye)}
.rs-jr-streak{fill:none;stroke:var(--rs-stripe);stroke-width:1;stroke-linecap:round}
.rs-jr-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;transform-origin:9.7px 0px;transform:scaleX(0)}
.rs-jr-b-climb .rs-jr-run{animation:rs-jr-scroll calc(4s / var(--rs-speed)) linear infinite}
.rs-jr-b-climb .rs-jr-ln{animation:rs-jr-go calc(4s / var(--rs-speed)) linear infinite}
.rs-jr-b-climb .rs-jr-head{animation:rs-jr-lead calc(4s / var(--rs-speed)) linear infinite}
.rs-jr-b-climb .rs-jr-mk{animation:rs-jr-bark calc(4s / var(--rs-speed)) linear infinite}
.rs-jr-b-slither .rs-jr-all{transform:rotate(90deg)}
.rs-jr-b-slither .rs-jr-tree{opacity:0}
.rs-jr-b-slither .rs-jr-run{animation:rs-jr-scroll calc(2s / var(--rs-speed)) linear infinite}
.rs-jr-b-slither .rs-jr-ln{animation:rs-jr-go calc(2s / var(--rs-speed)) linear infinite}
.rs-jr-b-slither .rs-jr-head{animation:rs-jr-lead calc(2s / var(--rs-speed)) linear infinite}
.rs-jr-b-slither .rs-jr-tongue{animation:rs-jr-flick calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-jr-scroll{0%{transform:translateY(0px)}100%{transform:translateY(40px)}}
@keyframes rs-jr-go{0%{stroke-dashoffset:calc(var(--rs-jr-o) - 210px)}100%{stroke-dashoffset:calc(var(--rs-jr-o) - 310px)}}
@keyframes rs-jr-lead{0%{offset-distance:52.5%}100%{offset-distance:77.5%}}
@keyframes rs-jr-bark{0%{stroke-dashoffset:var(--rs-jr-k)}100%{stroke-dashoffset:calc(var(--rs-jr-k) - 40px)}}
@keyframes rs-jr-flick{0%,22%,34%,72%,84%,100%{transform:scaleX(0)}25%,31%,75%,81%{transform:scaleX(1)}28%,78%{transform:scaleX(.6)}}
`;

const ART = (
  <g className="rs-jr-all">
    {/* Tree trunk, seen from the front (hidden in "slither"). The marks are furrows in the bark */}
    <g className="rs-jr-tree">
      <rect className="rs-jr-bark" x="25" y="4" width="50" height="92" />
      <rect className="rs-jr-rim" x="23" y="4" width="3" height="92" rx="1.5" />
      <rect className="rs-jr-rim" x="74" y="4" width="3" height="92" rx="1.5" />
      <path className="rs-jr-mk rs-jr-k1" d="M30 7V93" />
      <path className="rs-jr-mk rs-jr-k2" d="M34 7V93" />
      <path className="rs-jr-mk rs-jr-k3" d="M66 7V93" />
      <path className="rs-jr-mk rs-jr-k4" d="M70 7V93" />
    </g>

    {/* The snake. It lies on the face of the trunk for its whole length: nothing passes behind
        the trunk and nothing wraps around it */}
    <g className="rs-jr-run">
      {/* Body. Tapers toward the tail (layered starting from the thinnest line). The tail ends in
          a thin plain tip: no rattle */}
      <path className="rs-jr-ln rs-jr-t0" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t1" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t2" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t3" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t4" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t5" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t6" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t7" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t8" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t9" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t10" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t11" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t12" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t13" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t14" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-t15" d={TRACK} pathLength={400} />

      {/* Four faint dark stripes along the body (adult) */}
      <path className="rs-jr-ln rs-jr-pt rs-jr-po rs-jr-st rs-jr-s1" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-pt rs-jr-po rs-jr-st rs-jr-s2" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-pt rs-jr-pi rs-jr-st rs-jr-s3" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-pt rs-jr-pi rs-jr-st rs-jr-s4" d={TRACK} pathLength={400} />
      {/* Ladder-like crossbars (juvenile only). They narrow where the body narrows */}
      <path className="rs-jr-ln rs-jr-pt rs-jr-bar rs-jr-b1" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-pt rs-jr-bar rs-jr-b2" d={TRACK} pathLength={400} />
      <path className="rs-jr-ln rs-jr-pt rs-jr-bar rs-jr-b3" d={TRACK} pathLength={400} />

      {/* Head (the direction of travel is +x). A little wider than the neck, slender, not
          triangular. A round eye on each side with a dark streak behind it; no eyelids */}
      <g className="rs-jr-head">
        <path className="rs-jr-tongue" d="M9.7 0L13 0L15 -1.7M13 0L15 1.7" />
        <path
          className="rs-jr-body"
          d="M-8 0C-8 -4.3 -4 -5.7 0 -5.6C5.1 -5.4 10.2 -3.8 10.2 0C10.2 3.8 5.1 5.4 0 5.6C-4 5.7 -8 4.3 -8 0Z"
        />
        <path className="rs-jr-streak" d="M1.8 -3.7L-3.6 -4.1M1.8 3.7L-3.6 4.1" />
        <circle className="rs-jr-eye" cx="4.3" cy="-3.2" r="1.35" />
        <circle className="rs-jr-eye" cx="4.3" cy="3.2" r="1.35" />
      </g>
    </g>
  </g>
);

/**
 * Japanese rat snake spinner. You can pick a behavior (climb a tree trunk / slither) and a morph.
 */
export function JapaneseRatSnakeSpinner(
  props: AnimalSpinnerProps<JapaneseRatSnakeMorph, JapaneseRatSnakeBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-rat-snake"
      prefix="jr"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
