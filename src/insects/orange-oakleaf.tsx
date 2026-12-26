import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Orange oakleaf (Kallima inachus). Spec: specs/101-orange-oakleaf/spec.md
//
// On a twig, head down, seen from the side and a little from behind the back. The closed wings are a dead
// leaf that hangs from the twig by its stalk; open, they are dark blue with an orange band.
// Behaviors: wing-open (the leaf opens into a butterfly and closes again) / sap-feed (the proboscis in the
// sap, the wings closed while it drinks, then two slow half-open beats).
// Morphs: two of the wild patterns of the underside, scrambled and plain.

/** Species metadata. */
export const ORANGE_OAKLEAF_INFO = {
  id: "orange-oakleaf",
  group: "insects",
  nameJa: "コノハチョウ",
  nameEn: "Orange oakleaf",
  scientificName: "Kallima inachus",
  behaviors: [
    {
      id: "wing-open",
      nameJa: "はねを開く",
      nameEn: "Wing opening",
      descriptionJa:
        "はねを閉じると枯れ葉にしか見えないが、開くと青地にオレンジ色の帯があらわれる。朝は頭を下にして枝にとまり、日ざしが弱いとはねをいっぱいに広げて日光浴をすることが多い。",
      descriptionEn:
        "With its wings closed it looks just like a dead leaf; open, they are blue with an orange band. In the morning it settles head down on a stem, and in weak sun it often basks with the wings fully spread.",
      cycleSeconds: 5,
    },
    {
      id: "sap-feed",
      nameJa: "樹液を吸う",
      nameEn: "Sap feeding",
      descriptionJa:
        "木からしみ出す樹液を、細長い口で吸う。じっと吸っているあいだは、はねを閉じて枯れ葉のように見え、ときにはリズミカルにはねを開いたり閉じたりする。",
      descriptionEn:
        "Drinks the sap that oozes from a tree through its long proboscis. While it drinks without moving, the wings are closed like a dead leaf; at other times it opens and closes them rhythmically.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "scrambled", nameJa: "まだら型", nameEn: "Scrambled" },
    { id: "plain", nameJa: "無地型", nameEn: "Plain" },
  ],
  spec: "101-orange-oakleaf",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type OrangeOakleafMorph = (typeof ORANGE_OAKLEAF_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type OrangeOakleafBehavior = (typeof ORANGE_OAKLEAF_INFO)["behaviors"][number]["id"];

const MORPHS = ["scrambled", "plain"] as const;
const BEHAVIORS = ["wing-open", "sap-feed"] as const;

// leaf, shade, rib, patch: the underside. blue, night, band: the upper side. edge: the thin rim of a wing,
// which parts it from what lies behind it.
const PALETTE: Palette<
  | "leaf"
  | "shade"
  | "rib"
  | "patch"
  | "edge"
  | "blue"
  | "night"
  | "band"
  | "body"
  | "limb"
  | "glint"
  | "twig"
  | "sap"
> = {
  color: {
    leaf: "#c27d3e",
    shade: "#a96833",
    rib: "#6b4022",
    patch: "#dba562",
    edge: "#8a5429",
    blue: "#3569bb",
    night: "#312c57",
    band: "#f8932a",
    body: "#6f5142",
    limb: "#94705a",
    glint: "#fff4e0",
    twig: "#8d8a6b",
    sap: "#f2b632",
  },
  mono: {
    leaf: "ink",
    shade: "ink",
    rib: "paper",
    patch: "ink",
    edge: "paper",
    blue: "ink",
    night: "ink",
    band: "paper",
    body: "ink",
    limb: "ink",
    glint: "paper",
    twig: "ink",
    sap: "ink",
  },
  primary: "leaf",
  secondary: "rib",
  morphs: {
    plain: { color: { leaf: "#b89a78", shade: "#a18463", rib: "#6a5139", edge: "#84694d" } },
  },
};

// The wings turn about the line of the body, x 45. Seen from the side and from behind the back, that is a
// change of width: the near wing narrows to a line, turns over and widens on the other side with its upper
// face, while the far wing only widens a little and narrows again.
const CSS = `
.rs-kl-l{fill:none;stroke:var(--rs-limb);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.rs-kl-leaf{fill:var(--rs-leaf)}
.rs-kl-shade{fill:var(--rs-shade)}
.rs-kl-edge{stroke:var(--rs-edge);stroke-width:.9}
.rs-kl-inner{stroke-width:2}
.rs-kl-rib{stroke:var(--rs-rib);stroke-width:1.9}
.rs-kl-vein{stroke:var(--rs-rib);stroke-width:1}
.rs-kl-dot{stroke:var(--rs-rib);stroke-width:2.2}
.rs-kl-patch{fill:var(--rs-patch)}
.rs-kl-blue{fill:var(--rs-blue)}
.rs-kl-night{fill:var(--rs-night)}
.rs-kl-seam{stroke:var(--rs-night);stroke-width:1.1}
.rs-kl-band{fill:var(--rs-band)}
.rs-kl-glint{fill:var(--rs-glint)}
.rs-kl-body{fill:var(--rs-body);stroke:var(--rs-edge);stroke-width:.7}
.rs-kl-pupil{fill:var(--rs-body)}
.rs-kl-twig{stroke:var(--rs-twig);stroke-width:3.8}
.rs-kl-sap{fill:var(--rs-sap);stroke:var(--rs-edge);stroke-width:.7}
.rs-kl-shine{stroke:var(--rs-glint)}
.rs-kl-tongue{stroke-width:1}
.rs-kl-club{stroke-width:2}
.rs-kl-m-plain .rs-kl-vein,.rs-kl-m-plain .rs-kl-patch{opacity:0}
.rs-kl-far,.rs-kl-near,.rs-kl-back{transform-origin:45px 57px}
.rs-kl-near{transform:scaleX(.5)}
.rs-kl-far{transform:translate(0px,0px) scaleX(1.03)}
.rs-kl-back,.rs-kl-meal{opacity:0}
.rs-kl-b-sap-feed .rs-kl-meal{opacity:1}
.rs-kl-b-sap-feed .rs-kl-near{transform:scaleX(1)}
.rs-kl-b-sap-feed .rs-kl-far{transform:translate(0px,-.5px) scaleX(.97)}
.rs-kl-feel{transform-origin:45px 68px}
.rs-kl-b-wing-open .rs-kl-near{animation:rs-kl-shut calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-wing-open .rs-kl-back{animation:rs-kl-show calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-wing-open .rs-kl-far{animation:rs-kl-far calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-wing-open .rs-kl-trunk{animation:rs-kl-press calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-wing-open .rs-kl-feel{animation:rs-kl-feel calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-sap-feed .rs-kl-near{animation:rs-kl-beat calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-sap-feed .rs-kl-far{animation:rs-kl-lift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-sap-feed .rs-kl-feel{animation:rs-kl-feel calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-kl-b-sap-feed .rs-kl-trunk{animation:rs-kl-dab calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-kl-shut{0%,16%{transform:scaleX(1);opacity:1;animation-timing-function:ease-in}28%{transform:scaleX(.04);opacity:1}28.01%,71.99%{transform:scaleX(.04);opacity:0}72%{transform:scaleX(.04);opacity:1;animation-timing-function:ease-out}86%,100%{transform:scaleX(1);opacity:1}}
@keyframes rs-kl-show{0%,28%{transform:scaleX(-.04);opacity:0}28.01%{transform:scaleX(-.04);opacity:1;animation-timing-function:ease-out}42%{transform:scaleX(-.8);opacity:1}51%{transform:scaleX(-.72);opacity:1}60%{transform:scaleX(-.8);opacity:1;animation-timing-function:ease-in}71.99%{transform:scaleX(-.04);opacity:1}72%,100%{transform:scaleX(-.04);opacity:0}}
@keyframes rs-kl-far{0%,16%,86%,100%{transform:translate(0px,-.5px) scaleX(.97)}28%,72%{transform:translate(0px,0px) scaleX(1.05)}42%,60%{transform:translate(0px,0px) scaleX(.95)}51%{transform:translate(0px,0px) scaleX(.98)}}
@keyframes rs-kl-beat{0%,46%,68%,92%,100%{transform:scaleX(1)}57%{transform:scaleX(.3)}79%{transform:scaleX(.42)}}
@keyframes rs-kl-lift{0%,46%,68%,92%,100%{transform:translate(0px,-.5px) scaleX(.97)}57%{transform:translate(0px,0px) scaleX(1.05)}79%{transform:translate(0px,0px) scaleX(1.04)}}
@keyframes rs-kl-feel{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-5deg)}}
@keyframes rs-kl-press{0%,16%,88%,100%{transform:translate(0px,0px)}40%,62%{transform:translate(-1px,.5px)}}
@keyframes rs-kl-dab{0%,46%,68%,92%,100%{transform:translate(0px,0px)}57%,79%{transform:translate(-.6px,.9px)}}
`;

// The upper side of a wing pair, drawn as the right one: hindwing at the top with its tail, forewing below.
const UPPER = (
  <>
    <path
      className="rs-kl-blue"
      d="M46 8.5C47.5 8.5 47.5 12.5 49 14.6C51 16.5 54 17 58 19C68 25 75 33 77.5 42C83 45 87.5 52 88 61C88.5 69 90 75 93.5 80.5C87 83 77 82 68 78C59 73 51.5 65.8 45.5 58.5C45 44 48.5 26 47 16C46.8 12 45.5 10 46 8.5Z"
    />
    <path
      className="rs-kl-night"
      d="M77.5 42C83 45 87.5 52 88 61C88.5 69 90 75 93.5 80.5C87 83 77 82 68 78Q61 74 55 69Q56 65 61 66.5Q60 60.5 66 60.5Q64.5 55 70.5 54.5Q69 49 74.5 48Q74 44 77.5 42Z"
    />
    <path
      className="rs-kl-band"
      d="M78.5 45.5C81.5 48 84 51 85 56Q79.5 67 74.5 77.5Q66 75 59.5 70.5Q61.5 68.5 65 69.5Q64 64 69.5 63.5Q68.5 58 74 57Q73 51 78 50.5Q77.5 47 78.5 45.5Z"
    />
    <path className="rs-kl-l rs-kl-seam" d="M77.5 42Q66 46 47 58M56 20.5Q68 28 73 40" />
    <circle className="rs-kl-glint" cx="67.5" cy="57.5" r="1.1" />
    <circle className="rs-kl-glint" cx="86.5" cy="75.5" r="1.1" />
    <path
      className="rs-kl-l rs-kl-edge"
      d="M45.5 58.5C51.5 65.8 59 73 68 78C77 82 87 83 93.5 80.5C90 75 88.5 69 88 61C87.5 52 83 45 77.5 42C75 33 68 25 58 19C54 17 51 16.5 49 14.6C47.5 12.5 47.5 8.5 46 8.5C45.5 10 46.8 12 47 16C48 23 47 32 46.2 40"
    />
  </>
);

const ART = (
  <>
    <path className="rs-kl-l rs-kl-twig" d="M41.5 3Q35 24 33.2 50T33 97" />
    <path className="rs-kl-l" d="M41 55L38.5 48L35 45M42 60L37 65L34.3 69" />
    <g className="rs-kl-trunk">
      <g className="rs-kl-far">{UPPER}</g>
    </g>
    <path className="rs-kl-l" d="M41 57L37.5 51L34.7 50M42 61L38.5 68L34 73.5" />
    <g className="rs-kl-meal">
      <path
        className="rs-kl-sap"
        d="M33 72.5C36.5 73 37.5 77 36.5 80.5C36 83 35 84 34.7 87C34 90 31.5 90 31.2 87C31 82 30 72.5 33 72.5Z"
      />
      <path className="rs-kl-l rs-kl-shine" d="M32.7 76.5V80" />
    </g>
    <g className="rs-kl-trunk">
      <g className="rs-kl-back">{UPPER}</g>
      <path
        className="rs-kl-body rs-kl-torso"
        d="M44.5 34C47.5 38 48.5 52 48.5 58C48.5 62 47 64 44.5 64C42 64 40.5 62 40.5 58C40.5 52 41.5 38 44.5 34Z"
      />
      <path className="rs-kl-l rs-kl-tongue rs-kl-meal" d="M44 70Q43 79 34.5 79" />
      <g className="rs-kl-feel">
        <path className="rs-kl-l rs-kl-feeler" d="M45.5 67Q48 78 52 88M44.5 67Q45.5 80 46 90" />
        <path className="rs-kl-l rs-kl-club" d="M51 85.5L52 88M45.9 87.5L46 90" />
      </g>
      <circle className="rs-kl-body" cx="48.4" cy="65.6" r="1.9" />
      <circle className="rs-kl-glint" cx="49.2" cy="65.6" r=".6" />
      <path
        className="rs-kl-body rs-kl-head"
        d="M41 65C41 61 48.5 61 48.5 65C48.5 68 46.5 70 44.5 73C43 70 41 68 41 65Z"
      />
      <circle className="rs-kl-glint rs-kl-eye" cx="43.3" cy="65.9" r="1.7" />
      <circle className="rs-kl-pupil" cx="43.1" cy="66.1" r="1.1" />
      <g className="rs-kl-near">
        <path
          className="rs-kl-l rs-kl-edge rs-kl-inner"
          d="M47.2 59.5C41 54.5 39.5 47 40 39C40.5 31 43 26 44.8 19"
        />
        <path
          className="rs-kl-leaf"
          d="M43 7.5C44.5 5 48 6.5 48 10C48.2 12.5 49 13.5 51 14.7C53 16 55 16.7 58 18.5C68 25 75 33 77.5 42C83 45 87.5 52 88 61C88.5 69 90 75 93.5 80.5C87 83 77 82 68 78C59 73.5 51 67 46 60C41 55 39.5 47 40 39C40.5 31 43 26 43.8 19C43.8 14 42 10 43 7.5Z"
        />
        <path
          className="rs-kl-shade"
          d="M43 8C45 24 56 45 93.5 80.5C87 83 77 82 68 78C59 73.5 51 67 46 60C41 55 39.5 47 40 39C40.5 31 43 26 43.8 19Z"
        />
        <path
          className="rs-kl-patch"
          d="M66 32Q72 34 73 40Q67 41 64 37ZM78 50Q84 52 85 59Q79 62 75 56ZM55 55Q60 54 63 59Q61 64 56 62Z"
        />
        <path
          className="rs-kl-l rs-kl-vein"
          d="M47 20.5Q53 21 60 25.5M49.5 28Q60 29 70 37M56 38Q69 41 80 52M66 51Q76 55 86 66M47.8 24Q46 30 43.6 36M52 33Q48 42 46 51M60 44Q56 53 55 62M71 57Q68 64 67 71"
        />
        <path className="rs-kl-l rs-kl-dot" d="M66 45H66.010M76 71H76.010M51 47H51.010" />
        <path className="rs-kl-l rs-kl-rib" d="M46.3 18C49 29 59 48 89.5 77" />
        <path
          className="rs-kl-l rs-kl-edge"
          d="M46 60C51 67 59 73.5 68 78C77 82 87 83 93.5 80.5C90 75 88.5 69 88 61C87.5 52 83 45 77.5 42C75 33 68 25 58 18.5C55 16.7 53 16 51 14.7C49 13.5 48.2 12.5 48 10C48 6.5 44.5 5 43 7.5C42 10 43.8 14 43.8 19C43 26 40.5 31 40 39C39.5 47 41 55 46 60Z"
        />
      </g>
    </g>
  </>
);

/**
 * Orange oakleaf spinner. You can pick a behavior (wing opening / sap feeding) and a pattern of the
 * underside as the morph (scrambled / plain).
 */
export function OrangeOakleafSpinner(
  props: AnimalSpinnerProps<OrangeOakleafMorph, OrangeOakleafBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="orange-oakleaf"
      prefix="kl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
