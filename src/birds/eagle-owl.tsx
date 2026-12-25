import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Eurasian eagle-owl (Bubo bubo). Spec: specs/055-eagle-owl/spec.md
//
// Standing on a rock, the body from the side and the face turned to the viewer. It sits upright with the tail
// down; the artwork is drawn in the calling pose, leaning forward with the tail raised, which "hoot" takes.
// Behaviors: hoot (the white throat swells out under the closed bill, and the raised tail lifts) /
// head-turn (only the head turns, until the back of it is seen, and comes back the same way) / blink
// (the upper lids come down over the eyes).
// Morphs: the European bird, and the pale subspecies sibiricus.

/** Species metadata. */
export const EAGLE_OWL_INFO = {
  id: "eagle-owl",
  group: "birds",
  nameJa: "ワシミミズク",
  nameEn: "Eurasian eagle-owl",
  scientificName: "Bubo bubo",
  behaviors: [
    {
      id: "hoot",
      nameJa: "のどをふくらませて鳴く",
      nameEn: "Hoot",
      descriptionJa:
        "鳴くたびにのどがふくらみ、鳴いているときにしか見えない白い羽があらわれる。声と白いのどが、縄張りと求愛の合図になる。",
      descriptionEn:
        "With each call the throat swells and shows its white feathers, which are seen only while the owl calls. The voice and the white throat are signals of territory and courtship.",
      cycleSeconds: 3.2,
    },
    {
      id: "head-turn",
      nameJa: "首を回す",
      nameEn: "Head turn",
      descriptionJa:
        "体を動かさずに頭だけを回し、後頭部が見えるまで向きを変えて、同じ道を通って戻る。目玉を動かせないので、首を回してまわりを見る。",
      descriptionEn:
        "Turns only its head, until the back of it is seen, and returns the same way. Its eyes cannot move in their sockets, so it turns its neck to look around.",
      cycleSeconds: 5,
    },
    {
      id: "blink",
      nameJa: "まばたき",
      nameEn: "Blink",
      descriptionJa: "上まぶたが下りて目を閉じる。眠いときはゆっくりと下りる。",
      descriptionEn:
        "Closes its eyes with the upper lids, which come down slowly when it is drowsy.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ヨーロッパ産（基亜種）", nameEn: "European (nominate)" },
    { id: "siberian", nameJa: "シベリアワシミミズク", nameEn: "Siberian" },
  ],
  spec: "055-eagle-owl",
} as const satisfies SpeciesInfo;

/** Available morphs (subspecies). */
export type EagleOwlMorph = (typeof EAGLE_OWL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EagleOwlBehavior = (typeof EAGLE_OWL_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "siberian"] as const;
const BEHAVIORS = ["hoot", "head-turn", "blink"] as const;

// face, leg and wing are ink in mono like the body. tuft: the dark feathers of the ear tufts, which are part of
// the outline and so ink where the markings are paper. edge: the edge of the bill. In mono it is ink, so that the
// bill does not cut into the outline while the head turns.
const PALETTE: Palette<
  | "body"
  | "wing"
  | "face"
  | "leg"
  | "mark"
  | "tuft"
  | "throat"
  | "brow"
  | "eye"
  | "pupil"
  | "glint"
  | "bill"
  | "edge"
  | "rock"
> = {
  color: {
    body: "#b07b45",
    wing: "#80552f",
    face: "#d3a56c",
    leg: "#dcb987",
    mark: "#3a291f",
    tuft: "var(--rs-mark)",
    throat: "#fbfaf5",
    brow: "#f0dcb8",
    eye: "#f47d18",
    pupil: "#1d1613",
    glint: "#fff6e4",
    bill: "#2b2a2f",
    edge: "var(--rs-bill)",
    rock: "#a19b93",
  },
  mono: {
    body: "ink",
    wing: "ink",
    face: "ink",
    leg: "ink",
    mark: "paper",
    tuft: "ink",
    throat: "paper",
    brow: "paper",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    bill: "paper",
    edge: "ink",
    rock: "ink",
  },
  primary: "body",
  secondary: "wing",
  morphs: {
    siberian: {
      color: {
        body: "#cdbfa7",
        wing: "#a08d74",
        face: "#e6dccb",
        leg: "#e6dccb",
        mark: "#4d3e32",
        brow: "#fbf7ee",
        eye: "#f2a516",
      },
    },
  },
};

const CSS = `
.rs-eo-body,.rs-eo-skull{fill:var(--rs-body)}
.rs-eo-wing{fill:var(--rs-wing)}
.rs-eo-disc,.rs-eo-lid{fill:var(--rs-face)}
.rs-eo-lid{transform-origin:0px -5px;transform:scale(.5,0)}
.rs-eo-ring{fill:none;stroke:var(--rs-face);stroke-width:1.7}
.rs-eo-leg{fill:var(--rs-leg)}
.rs-eo-claw{fill:none;stroke:var(--rs-bill);stroke-width:1.7;stroke-linecap:round}
.rs-eo-spot,.rs-eo-streak{fill:none;stroke:var(--rs-mark);stroke-width:2.2;stroke-linecap:round}
.rs-eo-rim{fill:none;stroke:var(--rs-mark);stroke-width:1.4}
.rs-eo-tip{fill:var(--rs-tuft)}
.rs-eo-throat{fill:var(--rs-throat);transform-origin:0px 8px;transform:scale(.6,.2)}
.rs-eo-brow{fill:var(--rs-brow)}
.rs-eo-iris{fill:var(--rs-eye)}
.rs-eo-pupil{fill:var(--rs-pupil)}
.rs-eo-glint{fill:var(--rs-glint)}
.rs-eo-bill{fill:var(--rs-bill);stroke:var(--rs-edge);stroke-width:1}
.rs-eo-rock{fill:var(--rs-rock);stroke:var(--rs-rock);stroke-width:2;stroke-linejoin:round}
.rs-eo-trunk{transform-origin:56px 74px;transform:translate(5px,0) rotate(-30deg)}
.rs-eo-head{transform:translate(-10px,-3px)}
.rs-eo-tail{transform-origin:28px 62px;transform:translate(9px,5px) rotate(-38deg)}
.rs-eo-chest{transform-origin:58px 78px}
.rs-eo-tl{transform:translateX(-10.4px) rotate(-19.8deg)}
.rs-eo-tr{transform:translateX(10.4px) rotate(19.8deg)}
.rs-eo-el{transform:translateX(-6.7px)}
.rs-eo-er{transform:translateX(6.7px)}
.rs-eo-nape{transform:translateX(-12px) scaleX(0)}
.rs-eo-b-hoot .rs-eo-trunk{transform:none}
.rs-eo-b-hoot .rs-eo-throat{transform:scale(1);animation:rs-eo-swell calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-eo-b-hoot .rs-eo-tail{transform:rotate(12deg);animation:rs-eo-lift calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-eo-b-hoot .rs-eo-head{transform:translate(1.5px,2px);animation:rs-eo-bow calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-eo-b-hoot .rs-eo-chest{animation:rs-eo-puff calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-eo-b-head-turn .rs-eo-skull{animation:rs-eo-skull calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-disc{animation:rs-eo-disc calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-el{animation:rs-eo-el calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-er{animation:rs-eo-er calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-bill{animation:rs-eo-bill calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-tl{animation:rs-eo-tl calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-tr{animation:rs-eo-tr calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-head-turn .rs-eo-nape{animation:rs-eo-nape calc(5s / var(--rs-speed)) linear infinite}
.rs-eo-b-blink .rs-eo-lid{animation:rs-eo-shut calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-eo-b-blink .rs-eo-chest{animation:rs-eo-breathe calc(4.8s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-eo-swell{0%,6%,63%,100%{transform:scale(.6,.2)}23%,46%{transform:scale(1)}34%{transform:scale(.97,.84)}}
@keyframes rs-eo-lift{0%,9%,68%,100%{transform:rotate(0deg)}28%,50%{transform:rotate(12deg)}}
@keyframes rs-eo-bow{0%,3%,66%,100%{transform:translate(0,0)}22%,47%{transform:translate(1.5px,2px)}}
@keyframes rs-eo-puff{0%,6%,66%,100%{transform:scale(1)}25%,47%{transform:scale(1.02,1.01)}}
@keyframes rs-eo-shut{0%,16%,100%{transform:scale(.5,0)}74%,82%,87%{transform:scale(1,0)}30%{transform:scale(1,.55)}36%{transform:scale(1,.45)}50%,66%,84%{transform:scale(1)}}
@keyframes rs-eo-breathe{0%,16%,76%,100%{transform:scale(1)}52%,64%{transform:scale(1.02)}}
@keyframes rs-eo-skull{0%,16%,86%,100%{transform:translateX(0px) scaleX(1)}19.3%,82.7%{transform:translateX(.27px) scaleX(1.01)}21.9%,80.1%{transform:translateX(.77px) scaleX(1.02)}24.6%,77.4%{transform:translateX(1.3px) scaleX(1.04)}27%,75%{transform:translateX(1.5px) scaleX(1.05)}29.4%,72.6%{transform:translateX(1.3px) scaleX(1.04)}32.1%,69.9%{transform:translateX(.77px) scaleX(1.02)}34.7%,67.3%{transform:translateX(.27px) scaleX(1.01)}38%,64%{transform:translateX(0px) scaleX(1)}}
@keyframes rs-eo-disc{0%,16%,86%,100%{transform:translateX(0px) scale(1,1)}19.3%,82.7%{transform:translateX(1.4px) scale(.98,1)}21.9%,80.1%{transform:translateX(4.2px) scale(.87,1)}24.6%,77.4%{transform:translateX(8.5px) scale(.6,.97)}27%,75%{transform:translateX(12.6px) scale(.32,.88)}29.4%,72.6%{transform:translateX(15.3px) scale(.1,.7)}32.1%,69.9%,34.7%,67.3%,38%,64%{transform:translateX(15.9px) scale(0,.6)}}
@keyframes rs-eo-el{0%,16%,86%,100%{transform:translateX(-6.7px) scaleX(1)}19.3%,82.7%{transform:translateX(-4.1px) scaleX(1.07)}21.9%,80.1%{transform:translateX(1.4px) scaleX(1.11)}24.6%,77.4%{transform:translateX(9px) scaleX(.92)}27%,75%{transform:translateX(14.3px) scaleX(.49)}29.4%,72.6%,32.1%,69.9%,34.7%,67.3%,38%,64%{transform:translateX(15.7px) scaleX(0)}}
@keyframes rs-eo-er{0%,16%,86%,100%{transform:translateX(6.7px) scaleX(1)}19.3%,82.7%{transform:translateX(9px) scaleX(.9)}21.9%,80.1%{transform:translateX(12.9px) scaleX(.62)}24.6%,77.4%{transform:translateX(15.7px) scaleX(.08)}27%,75%,29.4%,72.6%,32.1%,69.9%,34.7%,67.3%,38%,64%{transform:translateX(15.7px) scaleX(0)}}
@keyframes rs-eo-bill{0%,16%,86%,100%{transform:translateX(0px) rotate(0deg) scale(1)}19.3%,82.7%{transform:translateX(2.8px) rotate(-2.8deg) scale(1)}21.9%,80.1%{transform:translateX(8px) rotate(-8deg) scale(1)}24.6%,77.4%{transform:translateX(13.9px) rotate(-13.9deg) scale(1)}27%,75%{transform:translateX(16px) rotate(-16deg) scale(1)}29.4%,72.6%,32.1%,69.9%,34.7%,67.3%,38%,64%{transform:translateX(16px) rotate(-16deg) scale(0)}}
@keyframes rs-eo-tl{0%,16%,86%,100%{transform:translateX(-10.4px) rotate(-19.8deg)}19.3%,82.7%{transform:translateX(-9.9px) rotate(-19.5deg)}21.9%,80.1%{transform:translateX(-8px) rotate(-17.1deg)}24.6%,77.4%{transform:translateX(-3.5px) rotate(-9.9deg)}27%,75%{transform:translateX(2px) rotate(0deg)}29.4%,72.6%{transform:translateX(6.9px) rotate(9.9deg)}32.1%,69.9%{transform:translateX(10px) rotate(17.1deg)}34.7%,67.3%{transform:translateX(10.6px) rotate(19.5deg)}38%,64%{transform:translateX(10.4px) rotate(19.8deg)}}
@keyframes rs-eo-tr{0%,16%,86%,100%{transform:translateX(10.4px) rotate(19.8deg)}19.3%,82.7%{transform:translateX(10.6px) rotate(19.5deg)}21.9%,80.1%{transform:translateX(10px) rotate(17.1deg)}24.6%,77.4%{transform:translateX(6.9px) rotate(9.9deg)}27%,75%{transform:translateX(2px) rotate(0deg)}29.4%,72.6%{transform:translateX(-3.5px) rotate(-9.9deg)}32.1%,69.9%{transform:translateX(-8px) rotate(-17.1deg)}34.7%,67.3%{transform:translateX(-9.9px) rotate(-19.5deg)}38%,64%{transform:translateX(-10.4px) rotate(-19.8deg)}}
@keyframes rs-eo-nape{0%,16%,86%,100%,19.3%,82.7%,21.9%,80.1%,24.6%,77.4%,27%,75%{transform:translateX(-12px) scaleX(0);opacity:0}29.4%,72.6%{transform:translateX(-9px) scaleX(.53);opacity:1}32.1%,69.9%{transform:translateX(-5px) scaleX(.87)}34.7%,67.3%{transform:translateX(-1.7px) scaleX(.98)}38%,64%{transform:translateX(0px) scaleX(1)}}
`;

const ART = (
  <g transform="translate(6)">
    <path className="rs-eo-rock" d="M19 96.5L25 92.5L36 91.5L45 88.5L70 88L79 90.5L85 96.5Z" />
    <path
      className="rs-eo-leg"
      d="M45 70H62C61 77 58.5 80 58.5 85C61 86 62 88 61 89.6C58 91 52 91 49.4 89.8C48.6 88 49.6 86.4 51.4 85.4C51 80 46 77 45 70Z"
    />
    <path
      className="rs-eo-leg"
      d="M57 68L71.6 68C72 76 69 80 69.4 85C72 86 73 87.8 72 89.4C69 90.8 63.6 90.8 61.6 89.6C60.6 88 61 86.2 62.4 85.2C62 79 59 76 58 70Z"
    />
    <path
      className="rs-eo-claw"
      d="M52.4 90V91.6M56 90.4V92M59.4 89.8L59.8 91.4M64 90V91.6M67.4 90.2V91.8M70.8 89.4L71.4 91"
    />
    <g className="rs-eo-trunk">
      <g className="rs-eo-chest">
        <g className="rs-eo-tail">
          <path
            className="rs-eo-body"
            d="M39.4 44.8C31 49.8 24 49 9 42.6C5.4 41.4 3 46.6 2.6 50.6C2.3 54 3 56.2 5.6 57.2C14 60.6 21 65 29 68.6L40 62Z"
          />
          <path className="rs-eo-streak" d="M9.5 46.5L7.4 53.5M15.5 49L13 56.5M21.5 52L20 57" />
        </g>
        <path
          className="rs-eo-body"
          d="M58 30C48 41 30 47 22 58C19 62 21 66 26 69C34 75 45 79 55 79C69 79 80 68 82 53C83 45 81 37 77 31Z"
        />
        <path
          className="rs-eo-streak"
          d="M72.6 49.4L72.2 53.4M64.6 62L63 66.6M71.4 61.6L69.8 67M77.4 58.4L76 64M58.6 70.4L56.4 74M66 71.6L64 75"
        />
        <path
          className="rs-eo-wing"
          d="M63 48C56 41 42 46 32 53C27 56.6 22 58.4 18 58.8C16.4 59.2 16.2 60.6 17.4 61.8C23 68.6 32 73 42 72C56 70 66 60 63 48Z"
        />
        <path
          className="rs-eo-spot"
          d="M52.6 52L49.6 53.6M44.4 51.4L41.4 53M58 59L55 61M49.4 58L46.4 59.6M40.6 57L37.6 58.6M50.8 65.4L47.8 66.8M41.8 64L38.8 65.2M32.6 61.6L29.6 62.8"
        />
      </g>
    </g>
    <g className="rs-eo-head">
      <g transform="translate(66 31)">
        <path className="rs-eo-throat" d="M-14 6C-12.4 18 -6 25 1 25C8.4 25 12.8 17 12.8 6Z" />
        <path
          className="rs-eo-skull"
          d="M-11 -12C-6 -13.2 6 -13.2 11 -12C15.5 -9.5 16.7 -3 16.2 3C15.6 10 10 14 0 14C-10 14 -15.6 10 -16.2 3C-16.7 -3 -15.5 -9.5 -11 -12Z"
        />
        <path
          className="rs-eo-streak rs-eo-nape"
          d="M-9.6 -1.6V2M-3.2 -2.4V1.6M3.2 -2.4V1.6M9.6 -1.6V2M-6.4 5.4V9M0 5V9M6.4 5.4V9"
        />
        <path
          className="rs-eo-disc"
          d="M0 -6C5 -10 12.6 -8.6 13.6 -1C14.2 7 8 12.4 0 12.4C-8 12.4 -14.2 7 -13.6 -1C-12.6 -8.6 -5 -10 0 -6Z"
        />
        <g className="rs-eo-el">
          <circle className="rs-eo-iris" r="4.5" />
          <circle className="rs-eo-pupil" r="2.4" />
          <circle className="rs-eo-glint" cx=".9" cy="-.9" r=".7" />
          <g className="rs-eo-lid">
            <path d="M-5 0A5 5 0 0 1 5 0V3.2Q0 5 -5 3.2Z" />
            <path className="rs-eo-rim" d="M-4.2 2.9Q0 4.5 4.2 2.9" />
          </g>
          <circle className="rs-eo-ring" r="5.35" />
          <path
            className="rs-eo-brow"
            d="M6.6 1C5 -3.6 1 -5.6 -4.6 -9.4C-3.6 -5.6 1.6 -4.6 6.6 1Z"
          />
        </g>
        <g className="rs-eo-er">
          <circle className="rs-eo-iris" r="4.5" />
          <circle className="rs-eo-pupil" r="2.4" />
          <circle className="rs-eo-glint" cx=".9" cy="-.9" r=".7" />
          <g className="rs-eo-lid">
            <path d="M-5 0A5 5 0 0 1 5 0V3.2Q0 5 -5 3.2Z" />
            <path className="rs-eo-rim" d="M-4.2 2.9Q0 4.5 4.2 2.9" />
          </g>
          <circle className="rs-eo-ring" r="5.35" />
          <path
            className="rs-eo-brow"
            d="M-6.6 1C-5 -3.6 -1 -5.6 4.6 -9.4C3.6 -5.6 -1.6 -4.6 -6.6 1Z"
          />
        </g>
        <path
          className="rs-eo-bill"
          d="M0 0C2 .6 2.8 3 2.2 5C1.8 7 .8 8.6 0 9.4C-.8 8.6 -1.8 7 -2.2 5C-2.8 3 -2 .6 0 0Z"
        />
        <g className="rs-eo-tl">
          <path
            className="rs-eo-body"
            d="M-2 -7C-4.4 -13 -3 -21 -.5 -26.5L.8 -24L1.9 -24.6C3.8 -19 4 -13 2 -7Z"
          />
          <path
            className="rs-eo-tip"
            d="M0 -4.5C-3.2 -9 -3 -17 -.4 -23.6L.7 -21.4L1.5 -22C3 -16.5 2.8 -9 0 -4.5Z"
          />
        </g>
        <g className="rs-eo-tr">
          <path
            className="rs-eo-body"
            d="M-2 -7C-4.4 -13 -3 -21 -.5 -26.5L.8 -24L1.9 -24.6C3.8 -19 4 -13 2 -7Z"
          />
          <path
            className="rs-eo-tip"
            d="M0 -4.5C-3.2 -9 -3 -17 -.4 -23.6L.7 -21.4L1.5 -22C3 -16.5 2.8 -9 0 -4.5Z"
          />
        </g>
      </g>
    </g>
  </g>
);

/**
 * Eurasian eagle-owl spinner. You can pick a behavior (hoot / head-turn / blink) and a morph (the European
 * bird / the pale Siberian subspecies).
 */
export function EagleOwlSpinner(props: AnimalSpinnerProps<EagleOwlMorph, EagleOwlBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="eagle-owl"
      prefix="eo"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
