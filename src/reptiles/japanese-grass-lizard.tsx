import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese grass lizard (Takydromus tachydromoides). Spec: specs/016-japanese-grass-lizard/spec.md
//
// Seen from directly above. The body and the very long tail (two thirds of the total length) lie
// along a circle with center (50, 50) and radius 32, the head at the leading (clockwise) end.
// The scales are keeled and matte: rows of keels on the back, and no gloss or highlight anywhere
// (unlike the Japanese skink). A dark band runs along each side through the eye.
// The toes are thin lines (no adhesive toe pads).
// Behaviors: dash (two dashes round the circle with a pause after each) / bask (press the body flat
// and spread the limbs, then relax) / tongue flick (turn the head and flick the tongue).
// Morphs: the wild type only (it is not traded as bred varieties).

/** Species metadata. */
export const JAPANESE_GRASS_LIZARD_INFO = {
  id: "japanese-grass-lizard",
  group: "reptiles",
  nameJa: "ニホンカナヘビ",
  nameEn: "Japanese grass lizard",
  scientificName: "Takydromus tachydromoides",
  behaviors: [
    {
      id: "dash",
      nameJa: "草の間を駆ける",
      nameEn: "Dash",
      descriptionJa:
        "草むらをすばやく駆けては止まり、じっと様子をうかがってまた駆け出す。体の 2/3 を占める長い尾が後ろになびき、体を支える。",
      descriptionEn:
        "Darts through the grass, stops to watch, then darts on. The long tail, two thirds of its length, trails behind and keeps it balanced.",
      cycleSeconds: 4,
    },
    {
      id: "bask",
      nameJa: "日光浴をする",
      nameEn: "Bask",
      descriptionJa:
        "日の当たる場所でじっとして体温を上げる。体を薄く平たくして横に広げ、日を受ける面を大きくする。",
      descriptionEn:
        "Keeps still in a sunny spot to warm up, pressing its body thin and wide to catch more sun.",
      cycleSeconds: 6,
    },
    {
      id: "tongue-flick",
      nameJa: "舌を出し入れする",
      nameEn: "Tongue flick",
      descriptionJa:
        "気になるものの方へ頭を向け、舌を出し入れして確かめる。獲物を見つけたときも、頭を向けて近づき、舌を出してから噛みつく。",
      descriptionEn:
        "Turns its head toward something and flicks its tongue to check it, as it does when it orients to prey, approaches and tongue-flicks before biting.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "016-japanese-grass-lizard",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type JapaneseGrassLizardMorph = (typeof JAPANESE_GRASS_LIZARD_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type JapaneseGrassLizardBehavior =
  (typeof JAPANESE_GRASS_LIZARD_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["dash", "bask", "tongue-flick"] as const;

const PALETTE: Palette<"body" | "band" | "keel" | "eye" | "tongue"> = {
  color: { body: "#9c7b52", band: "#5b4330", keel: "#7d6040", eye: "#211810", tongue: "#d98a94" },
  // The side bands run close to the outline. Cut out in mono they would read as an outline, so
  // they stay ink; the keels and the eyes are cut out.
  mono: { body: "ink", band: "ink", keel: "paper", eye: "paper", tongue: "ink" },
  primary: "body",
  secondary: "band",
};

// Pose: the torso is centered at (26.3, 71.5); the radial direction there is 137.7°.
// Dash: the whole lizard goes round the center (rs-gl-lap; half a lap, pause, half a lap, pause).
//   The steps (rs-gl-step, 2 s = one dash and one pause) move only while it is running. A positive
//   rotation moves both forelimbs' feet forward on the outer side and backward on the inner side,
//   so the outer forelimb and the inner hind limb (a diagonal pair) step together. The head turns
//   toward the inner side as the outer forelimb reaches forward (the body bends concave on the
//   side of the retracted forelimb). The tail segments swing with a growing delay toward the tip.
// Bask: the torso and the flanks under it (rs-gl-rib, hidden at rest) are scaled along that radial
//   direction (rotate, scaleX, rotate back), so the body becomes wider without getting longer. The
//   flanks widen far more than the torso: scaled as much, the torso would come off the head and the
//   tail. Two slow breaths while it is flat (between --rs-gl-w and --rs-gl-n). Each limb turns out
//   (--rs-gl-s) and moves with the flank (--rs-gl-x, --rs-gl-y), the forelimbs 0.5 s before the hind.
// Tongue flick: the head turns to one side and the tongue comes out twice, then the other side.
// In the behaviors that stay in place, the lizard is moved toward the center of the frame
//   (rs-gl-stage; a placement, not a motion).
// The tongue is hidden by default (the artwork without animation = the rest pose).
const CSS = `
.rs-gl-body{fill:var(--rs-body)}
.rs-gl-eye{fill:var(--rs-eye)}
.rs-gl-leg{fill:none;stroke:var(--rs-body);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.rs-gl-toe{fill:none;stroke:var(--rs-body);stroke-width:1;stroke-linecap:round}
.rs-gl-band{fill:none;stroke:var(--rs-band);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.rs-gl-keel{fill:none;stroke:var(--rs-keel);stroke-width:.9;stroke-dasharray:1.4 1.1;stroke-linecap:round}
.rs-gl-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.5;stroke-linecap:round;transform-origin:18.5px 41.6px;transform:scale(0)}
.rs-gl-orbit{transform-origin:50px 50px}
.rs-gl-flat,.rs-gl-rib{transform-origin:26.3px 71.5px;transform:rotate(137.7deg) scaleX(.88) rotate(-137.7deg)}
.rs-gl-flat{--rs-gl-w:1.08;--rs-gl-n:1.02}
.rs-gl-rib{--rs-gl-w:1.55;--rs-gl-n:1.27}
.rs-gl-head{transform-origin:18.3px 54.6px;--rs-gl-a:4deg}
.rs-gl-fo{transform-origin:16.7px 61.5px;--rs-gl-a:18deg;--rs-gl-s:-32deg;--rs-gl-x:-.8px;--rs-gl-y:.3px}
.rs-gl-fi{transform-origin:22.8px 59.4px;--rs-gl-a:18deg;--rs-gl-s:32deg;--rs-gl-x:.8px;--rs-gl-y:-.3px}
.rs-gl-ho{transform-origin:35.5px 81.9px;--rs-gl-a:-18deg;--rs-gl-s:-32deg;--rs-gl-x:-.2px;--rs-gl-y:.4px}
.rs-gl-hi{transform-origin:38px 76.4px;--rs-gl-a:-18deg;--rs-gl-s:32deg;--rs-gl-x:.2px;--rs-gl-y:-.4px}
.rs-gl-t1{transform-origin:39.6px 80.2px;--rs-gl-a:-4deg}
.rs-gl-t2{transform-origin:63px 79.3px;--rs-gl-a:-5deg}
.rs-gl-t3{transform-origin:78.6px 64.4px;--rs-gl-a:-6deg}
.rs-gl-t4{transform-origin:81.2px 43px;--rs-gl-a:-7deg}
.rs-gl-t5{transform-origin:68.9px 24.2px;--rs-gl-a:-8deg}
.rs-gl-b-bask .rs-gl-stage,.rs-gl-b-tongue-flick .rs-gl-stage{transform:translate(5px,-6px)}
.rs-gl-b-bask .rs-gl-flat,.rs-gl-b-bask .rs-gl-rib{animation:rs-gl-flat calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gl-b-bask .rs-gl-limb{animation:rs-gl-splay calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gl-b-bask .rs-gl-fo,.rs-gl-b-bask .rs-gl-fi{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-gl-b-dash .rs-gl-orbit{animation:rs-gl-lap calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gl-b-dash .rs-gl-limb,.rs-gl-b-dash .rs-gl-head,.rs-gl-b-dash .rs-gl-seg{animation:rs-gl-step calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gl-b-dash .rs-gl-t2{animation-delay:calc(-1.95s / var(--rs-speed))}
.rs-gl-b-dash .rs-gl-t3{animation-delay:calc(-1.9s / var(--rs-speed))}
.rs-gl-b-dash .rs-gl-t4{animation-delay:calc(-1.85s / var(--rs-speed))}
.rs-gl-b-dash .rs-gl-t5{animation-delay:calc(-1.8s / var(--rs-speed))}
.rs-gl-b-tongue-flick .rs-gl-head{animation:rs-gl-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gl-b-tongue-flick .rs-gl-tongue{animation:rs-gl-flick calc(2s / var(--rs-speed)) linear infinite}
.rs-gl-b-tongue-flick .rs-gl-flat{animation:rs-gl-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gl-flat{0%,98%,100%{transform:rotate(137.7deg) scaleX(.88) rotate(-137.7deg)}24%,48%,72%{transform:rotate(137.7deg) scaleX(var(--rs-gl-w)) rotate(-137.7deg)}36%,60%{transform:rotate(137.7deg) scaleX(var(--rs-gl-n)) rotate(-137.7deg)}}
@keyframes rs-gl-splay{0%,8%,98%,100%{transform:translate(0px,0px) rotate(0deg)}28%,74%{transform:translate(var(--rs-gl-x),var(--rs-gl-y)) rotate(var(--rs-gl-s))}}
@keyframes rs-gl-lap{0%{transform:rotate(0deg)}30%,50%{transform:rotate(180deg)}80%,100%{transform:rotate(360deg)}}
@keyframes rs-gl-step{0%,60%,100%{transform:rotate(0deg)}10%,30%,50%{transform:rotate(var(--rs-gl-a))}20%,40%{transform:rotate(calc(var(--rs-gl-a) * -1))}}
@keyframes rs-gl-look{0%,4%,46%,54%,96%,100%{transform:rotate(0deg)}12%,38%{transform:rotate(10deg)}62%,88%{transform:rotate(-10deg)}}
@keyframes rs-gl-flick{0%,28%,42%,52%,66%,100%{transform:scale(0)}32%,38%,56%,62%{transform:scale(1)}35%,59%{transform:scale(.75)}}
@keyframes rs-gl-breathe{0%,100%{transform:rotate(137.7deg) scaleX(.88) rotate(-137.7deg)}50%{transform:rotate(137.7deg) scaleX(.93) rotate(-137.7deg)}}
`;

const ART = (
  <g className="rs-gl-stage">
    <g className="rs-gl-orbit">
      {/* Tail: two thirds of the total length, thin and tapering to a fine tip. Nested segments
          (each turns at its base) */}
      <g className="rs-gl-seg rs-gl-t1">
        <path
          className="rs-gl-body"
          d="M38.5 83.4Q43 84.9 47.8 85.1Q52.5 85.3 57.1 84.3Q61.7 83.3 65.8 81.1Q68.4 79.8 67.1 77.2Q65.8 74.7 63.2 76Q59.7 77.7 55.9 78.4Q52 79.1 48.2 78.8Q44.3 78.5 40.7 77.1Q37.5 76.1 36.5 79.2Q35.4 82.3 38.5 83.4Z"
        />
        <g className="rs-gl-seg rs-gl-t2">
          <path
            className="rs-gl-body"
            d="M64.2 81.9Q68.1 80.1 71.5 77.4Q74.8 74.7 77.4 71.2Q79.9 67.8 81.6 63.9Q82.6 61.6 80.3 60.6Q78 59.6 77 61.9Q75.5 65.2 73.2 68Q70.9 70.8 68 73Q65.2 75.2 61.8 76.6Q59.2 77.8 60.4 80.4Q61.5 83.1 64.2 81.9Z"
          />
          <g className="rs-gl-seg rs-gl-t3">
            <path
              className="rs-gl-body"
              d="M80.9 65.5Q82.7 61.7 83.6 57.5Q84.4 53.3 84.3 49.1Q84.1 44.9 82.9 40.8Q82.3 38.8 80.2 39.3Q78.2 39.9 78.8 42Q79.7 45.5 79.7 49.2Q79.8 52.9 78.9 56.5Q78 60 76.3 63.2Q75.2 65.5 77.5 66.6Q79.7 67.8 80.9 65.5Z"
            />
            <g className="rs-gl-seg rs-gl-t4">
              <path
                className="rs-gl-body"
                d="M83.3 42.5Q82.3 38.3 80.2 34.4Q78.2 30.5 75.2 27.3Q72.2 24.1 68.5 21.8Q67 20.8 66.1 22.3Q65.1 23.7 66.6 24.7Q69.8 26.9 72.4 29.8Q74.9 32.8 76.6 36.2Q78.3 39.7 79.1 43.5Q79.6 45.6 81.7 45.1Q83.8 44.7 83.3 42.5Z"
              />
              <g className="rs-gl-seg rs-gl-t5">
                <path
                  className="rs-gl-body"
                  d="M70 22.7Q66.2 20.1 61.9 18.6Q57.7 17 53.2 16.7Q48.6 16.3 44.2 17.2Q42.8 17.8 42 19Q43.2 19.8 44.7 19.8Q48.8 19.2 52.9 19.6Q57 20.1 60.8 21.6Q64.6 23.1 67.8 25.6Q69.3 26.7 70.3 25.2Q71.4 23.8 70 22.7Z"
                />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Limbs: slender, with thin toes (no adhesive toe pads). The hind feet have long toes */}
      <g className="rs-gl-limb rs-gl-fo">
        <path className="rs-gl-leg" d="M16.7 61.5L12.4 64.6L8.6 60.5" />
        <path
          className="rs-gl-toe"
          d="M8.6 60.5L7.7 57.4M8.6 60.5L6.5 57.9M8.6 60.5L5.6 59M8.6 60.5L5.4 60.2M8.6 60.5L6.3 61.9"
        />
      </g>
      <g className="rs-gl-limb rs-gl-fi">
        <path className="rs-gl-leg" d="M22.8 59.4L28.1 59.1L28.6 53.6" />
        <path
          className="rs-gl-toe"
          d="M28.6 53.6L27.4 50.6M28.6 53.6L28.6 50.3M28.6 53.6L30 50.6M28.6 53.6L30.9 51.4M28.6 53.6L31.2 53.3"
        />
      </g>
      <g className="rs-gl-limb rs-gl-ho">
        <path className="rs-gl-leg" d="M35.5 81.9L30.3 85.6L34.7 90.8" />
        <path
          className="rs-gl-toe"
          d="M34.7 90.8L37.4 91.4M34.7 90.8L38.1 92.8M34.7 90.8L38.5 94.3M34.7 90.8L38 95.8M34.7 90.8L35 94.1"
        />
      </g>
      <g className="rs-gl-limb rs-gl-hi">
        <path className="rs-gl-leg" d="M38 76.4L37.4 70L44.3 69.9" />
        <path
          className="rs-gl-toe"
          d="M44.3 69.9L46.4 71.5M44.3 69.9L48 71.2M44.3 69.9L49.4 70.5M44.3 69.9L50.1 69.1M44.3 69.9L46.9 68"
        />
      </g>

      {/* Flanks: narrower than the torso at rest, and out beside it when the body is pressed flat */}
      <path
        className="rs-gl-body rs-gl-rib"
        d="M18.5 55.7C15.3 71 25.6 82.9 41.3 80.8C34 72.3 26.3 63.8 18.5 55.7Z"
      />

      {/* Torso: matte, with two rows of keels along the back and a dark band along each side */}
      <g className="rs-gl-flat">
        <path
          className="rs-gl-body"
          d="M19.6 50.8Q18 50.1 16.4 51Q14.8 51.8 14.9 53.4Q14.9 55.1 14.8 57.4Q14.7 59.7 15.3 62.6Q15.9 65.4 17.6 68.5Q19.2 71.7 21.5 74.3Q23.9 77 26.7 79Q29.6 81 32.3 82.1Q34.9 83.2 37.2 83.6Q39.4 84.1 41.6 84.4Q43.8 84.7 44.8 83.2Q45.9 81.7 45.4 80Q44.9 78.4 43.3 77.7Q41.6 77 40.1 76.1Q38.6 75.1 36.9 73.8Q35.2 72.4 33.4 70.7Q31.6 69 30 67.1Q28.4 65.2 27.1 63.1Q25.8 61 24.7 59.1Q23.6 57.3 22.7 55.7Q21.8 54.1 21.5 52.8Q21.2 51.5 19.6 50.8Z"
        />
        <path
          className="rs-gl-band"
          d="M16.7 54.8Q16.7 60.3 17.6 63.5Q18.6 66.7 20.7 70Q22.8 73.2 25.7 75.8Q28.7 78.4 31.7 79.7Q34.7 81.1 37.3 81.7Q40 82.3 41.5 82.5L43.1 82.7M19.9 54.4Q22.2 58.6 23.5 61Q24.9 63.3 26.7 65.8Q28.5 68.3 30.7 70.6Q32.9 72.8 35 74.5Q37.1 76.3 39 77.6Q41 78.8 42.4 79.4L43.7 79.9"
        />
        <path
          className="rs-gl-keel"
          d="M17.1 55.8Q18.3 62.1 19.9 65.4Q21.5 68.8 23.8 71.6Q26.2 74.5 29.2 76.7Q32.2 78.9 35.1 80.1Q38.1 81.4 41.6 82.1L45.2 82.9M19.9 55.3Q21.9 60.7 23.5 63.5Q25.1 66.4 27.1 68.9Q29.2 71.4 31.7 73.5Q34.2 75.6 36.7 77Q39.2 78.4 42.4 79.4L45.6 80.4"
        />
      </g>

      {/* Head: a pointed snout, wider at the temples than the neck. The dark band runs from the
          snout through the eye. The tongue is kept in, under the snout */}
      <g className="rs-gl-head">
        <path className="rs-gl-tongue" d="M18.5 41.6L19 35.2" />
        <path
          className="rs-gl-body"
          d="M19 41.7Q18.6 41.3 18.1 41.6Q17.6 41.9 17 42.7Q16.3 43.5 15.6 44.7Q15 45.9 14.5 47.4Q14 48.8 13.7 50.3Q13.5 51.8 13.7 53.1Q14 54.3 14.1 55.3Q14.1 56.4 15.7 57.2Q17.3 58.1 19 57.5Q20.7 56.8 20.9 55.9Q21.2 54.9 21.6 53.7Q22 52.4 22 50.9Q22 49.4 21.7 47.9Q21.4 46.4 20.9 45.1Q20.5 43.8 19.9 42.9Q19.4 42 19 41.7Z"
        />
        <path
          className="rs-gl-band"
          d="M17.3 43.4L16.2 46L15.4 48.9L15.1 51.9L15.1 54.9M19.5 43.5L20.2 46.3L20.6 49.3L20.4 52.3L19.9 55.3"
        />
        <circle className="rs-gl-eye" cx="15" cy="48.7" r="1.25" />
        <circle className="rs-gl-eye" cx="21" cy="49.1" r="1.25" />
      </g>
    </g>
  </g>
);

/** Japanese grass lizard spinner. You can pick a behavior (dash / bask / tongue flick). */
export function JapaneseGrassLizardSpinner(
  props: AnimalSpinnerProps<JapaneseGrassLizardMorph, JapaneseGrassLizardBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-grass-lizard"
      prefix="gl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
