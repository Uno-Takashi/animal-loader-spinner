import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Reef manta ray (Mobula alfredi). Spec: specs/077-reef-manta-ray/spec.md
//
// Seen from its back, head up, with open water around it. The somersault turns the flat body about the line
// from wing tip to wing tip: every part follows a sine wave, and only the phase differs. The back is on the
// side of the viewer in one half of the loop, the belly in the other, and in between comes the open mouth, over
// which the head fins close.
// Behaviors: somersault feeding (backward loops) / cruise (wing beats, the head fins rolled up).
// Morphs: the common one with pale shoulders and a white belly, and the black one.

/** Species metadata. */
export const REEF_MANTA_RAY_INFO = {
  id: "reef-manta-ray",
  group: "fishes",
  nameJa: "ナンヨウマンタ",
  nameEn: "Reef manta ray",
  scientificName: "Mobula alfredi",
  behaviors: [
    {
      id: "somersault",
      nameJa: "宙返り",
      nameEn: "Somersault feeding",
      descriptionJa:
        "プランクトンの濃い場所で、口を大きく開け、頭のひれを広げたまま、後ろ向きの宙返りを何度も続けて食べる。",
      descriptionEn:
        "Where plankton is dense it feeds in one backward somersault after another, its mouth wide open and its head fins unrolled.",
      cycleSeconds: 4,
    },
    {
      id: "cruise",
      nameJa: "はばたいて泳ぐ",
      nameEn: "Cruise",
      descriptionJa:
        "大きな胸びれを鳥の翼のように上下させて泳ぐ。動きは付け根から先へ伝わる。頭のひれは巻いてある。",
      descriptionEn:
        "Swims by beating its large pectoral fins up and down like the wings of a bird. The beat travels from the base to the tip, and the head fins are rolled up.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "black", nameJa: "ブラック（黒化型）", nameEn: "Black (melanistic)" },
  ],
  spec: "077-reef-manta-ray",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ReefMantaRayMorph = (typeof REEF_MANTA_RAY_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ReefMantaRayBehavior = (typeof REEF_MANTA_RAY_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "black"] as const;
const BEHAVIORS = ["somersault", "cruise"] as const;

const PALETTE: Palette<
  "body" | "belly" | "mark" | "blaze" | "gill" | "spot" | "rim" | "mouth" | "eye"
> = {
  color: {
    body: "#50678a",
    belly: "#eef3f6",
    mark: "#c6d3de",
    blaze: "#5d6c80",
    gill: "#7e90a3",
    spot: "#5d6c80",
    rim: "#f7fafb",
    mouth: "#5c6b7e",
    eye: "#1a202b",
  },
  mono: {
    body: "ink",
    belly: "paper",
    mark: "paper",
    blaze: "ink",
    gill: "ink",
    spot: "ink",
    rim: "paper",
    mouth: "ink",
    eye: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    black: {
      color: {
        body: "#5f616b",
        belly: "#3a3b44",
        mark: "var(--rs-body)",
        blaze: "#eceef1",
        gill: "#8b8e99",
        spot: "var(--rs-belly)",
        rim: "#b9bcc6",
        mouth: "#4a4c56",
        eye: "#17181d",
      },
      mono: { belly: "ink", mark: "ink", blaze: "paper", gill: "paper" },
    },
  },
};

const CSS = `
.rs-mr-body{fill:var(--rs-body)}
.rs-mr-belly{fill:var(--rs-belly)}
.rs-mr-mark{fill:var(--rs-mark)}
.rs-mr-blaze{fill:var(--rs-blaze)}
.rs-mr-gill,.rs-mr-bars,.rs-mr-tail{fill:none;stroke:var(--rs-gill);stroke-width:1.5;stroke-linecap:round}
.rs-mr-spot{fill:var(--rs-spot)}
.rs-mr-tail{stroke:var(--rs-body);stroke-width:1.9}
.rs-mr-lobe{fill:var(--rs-belly);stroke:var(--rs-body);stroke-width:1.4;stroke-linejoin:round}
.rs-mr-rim{fill:var(--rs-rim);stroke:var(--rs-body);stroke-width:1.4}
.rs-mr-in{fill:var(--rs-mouth)}
.rs-mr-bars{stroke:var(--rs-rim);stroke-width:1.1}
.rs-mr-eye{fill:var(--rs-eye)}
.rs-mr-fl,.rs-mr-near,.rs-mr-end{transform-origin:50px 50px}
.rs-mr-w1{transform-origin:62px 50px}
.rs-mr-w2{transform-origin:69px 50px}
.rs-mr-w3{transform-origin:76px 50px}
.rs-mr-w4{transform-origin:83px 50px}
.rs-mr-w5{transform-origin:89px 50px}
.rs-mr-gape{transform:scale(1,0);transform-origin:50px 27px}
.rs-mr-lobe{transform-origin:59.3px 27.5px}
.rs-mr-look{transform-origin:64px 32px}
.rs-mr-tl{transform-origin:50px 67px}
.rs-mr-root{fill:var(--rs-body);stroke:var(--rs-rim);stroke-width:.9}
.rs-mr-ven{opacity:0}
.rs-mr-end{transform:scale(0)}
.rs-mr-b-somersault .rs-mr-roll,.rs-mr-b-cruise .rs-mr-lobe{opacity:0}
.rs-mr-b-somersault .rs-mr-go{animation:rs-mr-rise calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3s / var(--rs-speed))}
.rs-mr-b-somersault .rs-mr-near{animation:rs-mr-near calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-fl{animation:rs-mr-flip calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-head{animation:rs-mr-head calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-eyes{animation:rs-mr-eyes calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-rear{animation:rs-mr-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-ven{animation:rs-mr-ven calc(4s / var(--rs-speed)) linear infinite}
.rs-mr-b-somersault .rs-mr-dor{animation:rs-mr-dor calc(4s / var(--rs-speed)) linear infinite}
.rs-mr-b-somersault .rs-mr-end{animation:rs-mr-end calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-lobe{animation:rs-mr-lobe calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-gape{animation:rs-mr-gape calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-look{animation:rs-mr-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-tl{animation:rs-mr-tl calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-somersault .rs-mr-w1{animation:rs-mr-w1 calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3s / var(--rs-speed))}
.rs-mr-b-somersault .rs-mr-w2,.rs-mr-b-somersault .rs-mr-w3,.rs-mr-b-somersault .rs-mr-w4,.rs-mr-b-somersault .rs-mr-w5{animation:rs-mr-w2 calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3s / var(--rs-speed))}
.rs-mr-b-cruise .rs-mr-go{animation:rs-mr-bob calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-cruise .rs-mr-tl{animation:rs-mr-sway calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-cruise .rs-mr-w1{animation:rs-mr-b1 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-cruise .rs-mr-w2,.rs-mr-b-cruise .rs-mr-w3,.rs-mr-b-cruise .rs-mr-w4,.rs-mr-b-cruise .rs-mr-w5{animation:rs-mr-b2 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mr-b-cruise .rs-mr-w2{animation-delay:calc(-2.85s / var(--rs-speed))}
.rs-mr-b-cruise .rs-mr-w3{animation-delay:calc(-2.75s / var(--rs-speed))}
.rs-mr-b-cruise .rs-mr-w4{animation-delay:calc(-2.65s / var(--rs-speed))}
.rs-mr-b-cruise .rs-mr-w5{animation-delay:calc(-2.55s / var(--rs-speed))}
@keyframes rs-mr-rise{0%,100%{transform:translateY(-12px)}50%{transform:translateY(12px)}}
@keyframes rs-mr-near{0%,100%{transform:translateY(-4px) scale(.94)}50%{transform:translateY(5px) scale(1.03)}}
@keyframes rs-mr-flip{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-1);animation-timing-function:cubic-bezier(.6,0,.4,1)}}
@keyframes rs-mr-ven{0%{opacity:0;animation-timing-function:steps(1)}25%{opacity:1;animation-timing-function:steps(1)}75%,100%{opacity:0}}
@keyframes rs-mr-dor{0%{opacity:1;animation-timing-function:steps(1)}25%{opacity:0;animation-timing-function:steps(1)}75%,100%{opacity:1}}
@keyframes rs-mr-head{0%,100%{transform:translateY(0)}50%{transform:translateY(45px);animation-timing-function:cubic-bezier(.6,0,.4,1)}}
@keyframes rs-mr-eyes{0%,100%{transform:translateY(0)}50%{transform:translateY(36px);animation-timing-function:cubic-bezier(.6,0,.4,1)}}
@keyframes rs-mr-rear{0%,100%{transform:translateY(0)}50%{transform:translateY(-34px);animation-timing-function:cubic-bezier(.6,0,.4,1)}}
@keyframes rs-mr-end{0%,73%,79%,100%{transform:scale(0)}75%,76%{transform:scale(1)}}
@keyframes rs-mr-lobe{0%,100%{transform:rotate(0deg) scale(1,1)}25%{transform:rotate(-14deg) scale(.45,1)}35%{transform:rotate(-55deg) scale(1.1,.68)}43%{transform:rotate(-105deg) scale(1.1,.68)}52%{transform:rotate(-143deg) scale(1,.9);animation-timing-function:ease-in}74.9%{transform:rotate(-180deg) scale(1,0);animation-timing-function:steps(1)}75%{transform:rotate(0deg) scale(1,0);animation-timing-function:ease-out}}
@keyframes rs-mr-look{0%,66%,84%,100%{transform:scale(1)}73%,77%{transform:scale(0)}}
@keyframes rs-mr-tl{0%,100%{transform:scaleY(1.05)}25%{transform:scaleY(.6)}50%{transform:scaleY(-1.05);animation-timing-function:cubic-bezier(.6,0,.4,1)}}
@keyframes rs-mr-gape{0%,6%{transform:scale(1,0)}25%{transform:scale(.93,1.1)}38%,100%{transform:scale(1,0)}}
@keyframes rs-mr-w1{0%,100%{transform:skewY(0deg)}50%{transform:skewY(-5deg)}}
@keyframes rs-mr-w2{0%,100%{transform:skewY(8.5deg)}50%{transform:skewY(-7.5deg)}}
@keyframes rs-mr-bob{0%,100%{transform:translateY(2px)}50%{transform:translateY(-2px)}}
@keyframes rs-mr-sway{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-mr-b1{0%,12%,100%{transform:skewY(-10deg) scaleX(.94)}30%{transform:skewY(0deg) scaleX(1)}50%{transform:skewY(9deg) scaleX(.95)}}
@keyframes rs-mr-b2{0%,12%,100%{transform:skewY(-6deg)}50%{transform:skewY(5.5deg)}}
`;

/** The right half; the left one is its mirror image. */
const FINS = (
  <>
    <path
      className="rs-mr-lobe"
      d="M59 31C54.5 31 55.5 26 53.5 22C51.5 18 52.5 14.5 56.5 15C62 15.8 64 22 63 27C62.4 29.8 61 31 59 31Z"
    />
    <path
      className="rs-mr-body rs-mr-roll"
      d="M55 28.5C56 24 56 20.5 53.8 17C59 18.5 62 23 62 30Z"
    />
  </>
);
const WING = (
  <g className="rs-mr-w1">
    <g className="rs-mr-w2">
      <g className="rs-mr-w3">
        <g className="rs-mr-w4">
          <g className="rs-mr-w5">
            <path className="rs-mr-body rs-mr-edge" d="M89 48.7L93 50L89 51.3Z" />
            <path className="rs-mr-body rs-mr-fl" d="M89 44.5Q92.5 48 96 51.7Q92.5 51.6 89 51.5Z" />
          </g>
          <path className="rs-mr-body rs-mr-edge" d="M83 48L89 48.7L90 49.3V50.7L89 51.3L83 52Z" />
          <path
            className="rs-mr-body rs-mr-fl"
            d="M83 39.6Q86 41.6 89 44.5L89.7 45.3V50.7L89 51.5Q86 51.3 83 52Z"
          />
        </g>
        <path className="rs-mr-body rs-mr-edge" d="M76 46.6L83 48L84 48.6V51.4L83 52L76 53.4Z" />
        <path
          className="rs-mr-body rs-mr-fl"
          d="M76 36Q79.5 37.4 83 39.6L83.7 40.4V51.2L83 52Q79.5 52.7 76 54.2Z"
        />
      </g>
      <path className="rs-mr-body rs-mr-edge" d="M69 45.7L76 46.6L77 47.2V52.8L76 53.4L69 54.3Z" />
      <path
        className="rs-mr-body rs-mr-fl"
        d="M69 33.8Q72.5 34.5 76 36L76.7 36.8V53.4L76 54.2Q72.5 55.6 69 58Z"
      />
    </g>
    <path className="rs-mr-body rs-mr-edge" d="M62 45.3L69 45.7L70 46.3V53.7L69 54.3L62 54.7Z" />
    <path
      className="rs-mr-body rs-mr-fl"
      d="M62 32.4Q65.5 33.1 69 33.8L69.7 34.6V57.2L69 58Q65.5 60.5 62 62.9Z"
    />
  </g>
);
const WING_BELLY = (
  <g className="rs-mr-w1">
    <g className="rs-mr-w2">
      <g className="rs-mr-w3">
        <g className="rs-mr-w4">
          <g className="rs-mr-w5">
            <path
              className="rs-mr-belly rs-mr-fl"
              d="M89 46.4Q90.7 48.1 92.4 49.8Q90.7 49.7 89 49.6Z"
            />
          </g>
          <path
            className="rs-mr-belly rs-mr-fl"
            d="M83 41.4Q86 43.4 89 46.4L89.7 47.2V48.8L89 49.6Q86 49.3 83 49.8Z"
          />
        </g>
        <path
          className="rs-mr-belly rs-mr-fl"
          d="M76 38Q79.5 39.2 83 41.4L83.7 42.2V49L83 49.8Q79.5 50.4 76 51.9Z"
        />
      </g>
      <path
        className="rs-mr-belly rs-mr-fl"
        d="M69 35.8Q72.5 36.6 76 38L76.7 38.8V51.1L76 51.9Q72.5 53.3 69 55.6Z"
      />
    </g>
    <path
      className="rs-mr-belly rs-mr-fl"
      d="M62 34.5Q65.5 35.2 69 35.8L69.7 36.6V54.8L69 55.6Q65.5 58 62 60.4Z"
    />
  </g>
);
const HALF_BELLY = (
  <>
    <path
      className="rs-mr-gill"
      d="M55.5 39.5L62.5 37.5M55.5 42.7L63 41M55.5 45.9L62.5 45M55 49L61.5 49M54.5 52L60 52.7"
    />
    <circle className="rs-mr-spot" cx="58" cy="58" r="1.1" />
    <circle className="rs-mr-spot" cx="63" cy="55.5" r="1.3" />
    <circle className="rs-mr-spot" cx="54" cy="61" r=".9" />
  </>
);
const HALF_BACK = (
  <path
    className="rs-mr-mark"
    d="M70 38C62 34 54 34.5 53 40C52.5 45.5 55 50 58.5 52C57 46.5 61 42 70 38Z"
  />
);
const EYE = (
  <g className="rs-mr-look">
    <circle className="rs-mr-rim" cx="64" cy="32" r="2.4" />
    <circle className="rs-mr-eye" cx="64.2" cy="32" r="1.3" />
  </g>
);
const PLATES = (
  <path className="rs-mr-bars" d="M58.2 23.6L54 25.6M59.3 25.8L54.2 27.8M57.8 28.3L54.4 29.8" />
);
const MIRROR = "matrix(-1 0 0 1 100 0)";

const ART = (
  <g className="rs-mr-go">
    <g className="rs-mr-near">
      <g className="rs-mr-rear">
        <g className="rs-mr-tl">
          <path className="rs-mr-tail" d="M50 66C50 80 47 88 53 96.5" />
        </g>
      </g>
      <path
        className="rs-mr-body"
        d="M38 45.3C45 44.5 46 42.5 50 42.5S55 44.5 62 45.3L63 46V54L62 54.7C56 57 55 57.5 50 57.5S44 57 38 54.7L37 54V46Z"
      />
      {WING}
      <g transform={MIRROR}>{WING}</g>
      <g className="rs-mr-fl">
        <path
          className="rs-mr-body"
          d="M38 31.5Q38 26.5 44 26.5H56Q62 26.5 62 31.5V32.4L63 33.5V61L62 62.9C58.5 65.6 56 68.5 54 68.5H46C44 68.5 41.5 65.6 38 62.9L37 61V33.5L38 32.4Z"
        />
      </g>
      <g className="rs-mr-ven">
        {WING_BELLY}
        <g transform={MIRROR}>{WING_BELLY}</g>
      </g>
      <g className="rs-mr-fl">
        <g className="rs-mr-ven">
          <path
            className="rs-mr-belly"
            d="M41 32Q41 28.5 45 28.5H55Q59 28.5 59 32L62 34.5L63 35.5V58.7L62 60.5C58.5 63 56 66.2 53.5 66.2H46.5C44 66.2 41.5 63 38 60.5L37 58.7V35.5L38 34.5Z"
          />
          <path
            className="rs-mr-blaze"
            d="M47.5 41L49 38 50 41 51.5 37.5 53 42 52 47 50 51 48.5 46Z"
          />
          {HALF_BELLY}
          <g transform={MIRROR}>{HALF_BELLY}</g>
        </g>
        <g className="rs-mr-dor">
          <path className="rs-mr-gill" d="M50 61V67" />
          {HALF_BACK}
          <g transform={MIRROR}>{HALF_BACK}</g>
        </g>
      </g>
      <g className="rs-mr-end">
        <path className="rs-mr-body" d="M48 44L49.2 36.5 52 44Z" />
        <circle className="rs-mr-root" cx="50" cy="50" r="1.9" />
      </g>
      <g className="rs-mr-eyes">
        {EYE}
        <g transform={MIRROR}>{EYE}</g>
      </g>
      <g className="rs-mr-head">
        <g className="rs-mr-gape">
          <path
            className="rs-mr-rim"
            d="M37.5 26C37.5 21.5 43 20 50 20S62.5 21.5 62.5 26C62.5 31.5 57.5 34.8 50 34.8S37.5 31.5 37.5 26Z"
          />
          <path
            className="rs-mr-in"
            d="M40 26C40.3 22.7 44 21.7 50 21.7S59.7 22.7 60 26C60 29.6 56 31.6 50 31.6S40 29.6 40 26Z"
          />
          {PLATES}
          <g transform={MIRROR}>{PLATES}</g>
        </g>
        {FINS}
        <g transform={MIRROR}>{FINS}</g>
      </g>
    </g>
  </g>
);

/** Reef manta ray. See `REEF_MANTA_RAY_INFO` for the behaviors and the morphs. */
export function ReefMantaRaySpinner(
  props: AnimalSpinnerProps<ReefMantaRayMorph, ReefMantaRayBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="reef-manta-ray"
      prefix="mr"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
