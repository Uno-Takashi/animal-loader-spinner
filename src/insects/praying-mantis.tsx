import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// European mantis (Mantis religiosa). Spec: specs/075-praying-mantis/spec.md
//
// Standing on a twig, head and raised prothorax turned to the viewer, the abdomen running back to the right.
// Behaviors: peer (the upper body sways from side to side while the head stays level and looks straight
// ahead) / threat (the forelegs open and show the spot on each coxa, the wings are raised).
// Morphs: the green, brown and yellow color forms of the wild species.

/** Species metadata. */
export const PRAYING_MANTIS_INFO = {
  id: "praying-mantis",
  group: "insects",
  nameJa: "ウスバカマキリ",
  nameEn: "European mantis",
  scientificName: "Mantis religiosa",
  behaviors: [
    {
      id: "peer",
      nameJa: "体を左右に揺らす",
      nameEn: "Peer from side to side",
      descriptionJa:
        "頭を正面に向けたまま、上半身を左右に揺らす。動いたときの見え方のずれから、草の茎などまでの距離を測る。",
      descriptionEn:
        "Sways its upper body from side to side while the head keeps looking straight ahead. From how the view shifts it judges the distance to a stem or another object.",
      cycleSeconds: 4,
    },
    {
      id: "threat",
      nameJa: "威嚇",
      nameEn: "Threat display",
      descriptionJa:
        "危険を感じると、前脚を開いて付け根の黒い斑紋を見せ、翅を立てる。後翅と腹をこすり合わせて音も出す。",
      descriptionEn:
        "When threatened, it opens its forelegs to show the black spot at the base of each and raises its wings. It also hisses by rubbing its hindwings against the abdomen.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "green", nameJa: "緑色型", nameEn: "Green" },
    { id: "brown", nameJa: "褐色型", nameEn: "Brown" },
    { id: "yellow", nameJa: "黄色型", nameEn: "Yellow" },
  ],
  spec: "075-praying-mantis",
} as const satisfies SpeciesInfo;

/** Available morphs (natural color forms). */
export type PrayingMantisMorph = (typeof PRAYING_MANTIS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PrayingMantisBehavior = (typeof PRAYING_MANTIS_INFO)["behaviors"][number]["id"];

const MORPHS = ["green", "brown", "yellow"] as const;
const BEHAVIORS = ["peer", "threat"] as const;

// neck: the prothorax, darker than the forelegs in front of it. leg: the two legs of the far side. edge: the
// mouth and the line along a forewing. gap: only for mono, what parts the folded forelegs and the hind leg
// from the body behind them. fan and vein: the hindwing, an outline with veins in mono.
const PALETTE: Palette<
  | "body"
  | "wing"
  | "neck"
  | "leg"
  | "edge"
  | "gap"
  | "fan"
  | "vein"
  | "tibia"
  | "spine"
  | "spot"
  | "dot"
  | "eye"
  | "pupil"
  | "feeler"
  | "twig"
> = {
  color: {
    body: "#7db83f",
    wing: "#5a9633",
    neck: "#64a035",
    leg: "#4d8430",
    edge: "var(--rs-leg)",
    gap: "transparent",
    fan: "#dcebb6",
    vein: "#8fb75a",
    tibia: "#e79b3c",
    spine: "#3b6421",
    spot: "#26222b",
    dot: "#fbf8ee",
    eye: "#d3e87c",
    pupil: "#26331a",
    feeler: "#a8683a",
    twig: "#9a7350",
  },
  mono: {
    body: "ink",
    wing: "ink",
    neck: "ink",
    leg: "ink",
    edge: "paper",
    gap: "paper",
    fan: "paper",
    vein: "ink",
    tibia: "ink",
    spine: "paper",
    spot: "paper",
    dot: "ink",
    eye: "paper",
    pupil: "ink",
    feeler: "ink",
    twig: "ink",
  },
  primary: "body",
  secondary: "wing",
  morphs: {
    brown: {
      color: {
        body: "#b0855a",
        wing: "#8b6239",
        neck: "#94693f",
        leg: "#74502f",
        fan: "#eadcc0",
        vein: "#b99a70",
        tibia: "#d8a25a",
        spine: "#5b3f25",
        eye: "#e6cd98",
      },
    },
    yellow: {
      color: {
        body: "#dfbd58",
        wing: "#bd9636",
        neck: "#c4a03e",
        leg: "#9d7b2d",
        fan: "#f3e9c0",
        vein: "#c9ad60",
        tibia: "#e89a3a",
        spine: "#7d6224",
        eye: "#f5e7a4",
      },
    },
  },
};

// k: prothorax, forelegs and head turn on the base of the prothorax. d: the head turns back on the neck by the
// same angle; the small shift of k keeps it on a level line. A foreleg is coxa (u), femur (e) and tibia (w); both
// are one drawing, mirrored. g1 and g2: near and far forewing, h: the hindwing, squeezed and hidden between them
// when folded. While they swing up the wings are foreshortened, which also keeps them in the frame. j: the part
// of the thorax that carries the wings; it stays while the prothorax turns. The gaps of the forelegs move with the
// near one, and all gaps go in one step, or a pale copy of what has left them would hang there.
const CSS = `
.rs-mn-f{fill:var(--rs-body)}
.rs-mn-n{fill:var(--rs-neck)}
.rs-mn-l,.rs-mn-se,.rs-mn-gap,.rs-mn-ve,.rs-mn-ed,.rs-mn-sn,.rs-mn-an,.rs-mn-tw{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-mn-l{stroke:var(--rs-body);stroke-width:2.6}
.rs-mn-far{stroke:var(--rs-leg)}
.rs-mn-se{stroke:var(--rs-leg);stroke-width:1}
.rs-mn-wi{fill:var(--rs-wing)}
.rs-mn-ve{stroke:var(--rs-vein);stroke-width:1}
.rs-mn-fan{fill:var(--rs-fan)}
.rs-mn-ed{stroke:var(--rs-edge);stroke-width:1.2}
.rs-mn-gap{stroke:var(--rs-gap);stroke-width:2.6}
.rs-mn-under{stroke-width:5.2}
.rs-mn-w{fill:var(--rs-tibia)}
.rs-mn-sn{stroke:var(--rs-spine);stroke-width:1}
.rs-mn-sp{fill:var(--rs-spot)}
.rs-mn-do{fill:var(--rs-dot)}
.rs-mn-ey{fill:var(--rs-eye);stroke:var(--rs-body);stroke-width:1.4}
.rs-mn-pu{fill:var(--rs-pupil)}
.rs-mn-an{stroke:var(--rs-feeler);stroke-width:1.2;transform-origin:34px 12px}
.rs-mn-tw{stroke:var(--rs-twig);stroke-width:2.6}
.rs-mn-k{transform-origin:52px 66px}
.rs-mn-d{transform-origin:34px 32px}
.rs-mn-e{transform-origin:-7px 19px}
.rs-mn-w{transform-origin:-3px -3px}
.rs-mn-u{transform:rotate(-6deg)}
.rs-mn-g1,.rs-mn-g2,.rs-mn-h{transform-origin:62px 63px}
.rs-mn-ab{transform-origin:58px 67px}
.rs-mn-h{transform:rotate(34deg) scaleY(.08)}
.rs-mn-b-peer .rs-mn-k{animation:rs-mn-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-peer .rs-mn-d{animation:rs-mn-level calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-peer .rs-mn-an{animation:rs-mn-trail calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-k{transform:rotate(5deg);animation:rs-mn-rear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-d{transform:rotate(-5deg);animation:rs-mn-face calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-u{transform:rotate(38deg);animation:rs-mn-coxa calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-e{transform:rotate(-54deg);animation:rs-mn-femur calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-w{transform:rotate(-30deg);animation:rs-mn-claw calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-g1{transform:rotate(-69deg);animation:rs-mn-near calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-g2{transform:rotate(-95deg);animation:rs-mn-back calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-h{transform:none;animation:rs-mn-open calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-ab{animation:rs-mn-rub calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-mn-b-threat .rs-mn-gap{opacity:0;animation:rs-mn-gone calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-mn-sway{0%,8%,74%,100%{transform:translateY(0) rotate(0)}17%,45%{transform:translateY(-4.5px) rotate(-13deg)}31%,60%{transform:translateY(3.6px) rotate(13deg)}}
@keyframes rs-mn-level{0%,8%,74%,100%{transform:rotate(0)}17%,45%{transform:rotate(13deg)}31%,60%{transform:rotate(-13deg)}}
@keyframes rs-mn-trail{0%,8%,81%,92%,100%{transform:rotate(0)}13%,41%{transform:rotate(7deg)}26%,55%{transform:rotate(-7deg)}70%{transform:rotate(5deg)}86%{transform:rotate(-4deg)}}
@keyframes rs-mn-rear{0%,8%,92%,100%{transform:rotate(0)}18%{transform:rotate(8deg)}24%,68%{transform:rotate(5deg)}40%{transform:rotate(2deg)}54%{transform:rotate(7deg)}}
@keyframes rs-mn-face{0%,8%,92%,100%{transform:rotate(0)}18%{transform:rotate(-8deg)}24%,68%{transform:rotate(-5deg)}40%{transform:rotate(-2deg)}54%{transform:rotate(-7deg)}}
@keyframes rs-mn-coxa{0%,8%,92%,100%{transform:rotate(-6deg)}18%{transform:rotate(43deg)}24%,68%{transform:rotate(38deg)}}
@keyframes rs-mn-femur{0%,8%,92%,100%{transform:rotate(0)}18%{transform:rotate(-58deg)}24%,68%{transform:rotate(-54deg)}}
@keyframes rs-mn-claw{0%,8%,92%,100%{transform:rotate(0)}18%{transform:rotate(-37deg)}24%,68%{transform:rotate(-30deg)}}
@keyframes rs-mn-near{0%,94%,100%{transform:rotate(0) scale(1)}8%{transform:rotate(0) scale(1);animation-timing-function:ease-in}12%{transform:rotate(-24deg) scale(.88);animation-timing-function:ease-out}19%{transform:rotate(-74deg) scale(1)}25%{transform:rotate(-69deg) scale(1)}70%{transform:rotate(-69deg) scale(1);animation-timing-function:ease-in}84%{transform:rotate(-24deg) scale(.88);animation-timing-function:ease-out}}
@keyframes rs-mn-back{0%,94%,100%{transform:rotate(0) scale(1)}8%{transform:rotate(0) scale(1);animation-timing-function:ease-in}12%{transform:rotate(-34deg) scale(.88);animation-timing-function:ease-out}19%{transform:rotate(-100deg) scale(1)}25%{transform:rotate(-95deg) scale(1)}70%{transform:rotate(-95deg) scale(1);animation-timing-function:ease-in}84%{transform:rotate(-34deg) scale(.88);animation-timing-function:ease-out}}
@keyframes rs-mn-open{0%,94%,100%{transform:rotate(34deg) scale(1,.08)}8%{transform:rotate(34deg) scale(1,.08);animation-timing-function:ease-in}12%{transform:rotate(18deg) scale(.86,.3);animation-timing-function:ease-out}19%{transform:rotate(-2deg) scale(1)}25%{transform:rotate(0) scale(1)}70%{transform:rotate(0) scale(1);animation-timing-function:ease-in}84%{transform:rotate(18deg) scale(.86,.3);animation-timing-function:ease-out}}
@keyframes rs-mn-rub{0%,20%,72%,100%{transform:rotate(0)}26%,38%,50%,62%{transform:rotate(-7deg)}32%,44%,56%,68%{transform:rotate(2deg)}}
@keyframes rs-mn-gone{0%,87%,100%{opacity:1;animation-timing-function:steps(1)}13%{opacity:0;animation-timing-function:steps(1)}}
`;

const ARM = (
  <g className="rs-mn-u">
    <path className="rs-mn-f" d="M-1 -4C3 -4 4 0 2.6 3L-4.6 20.4A2.6 2.6 0 0 1 -9.4 18.4L-4 -2Z" />
    <ellipse className="rs-mn-sp" cx="-1.6" cy="5" rx="2" ry="4.2" transform="rotate(20 -1.6 5)" />
    <circle className="rs-mn-do" cx="-2.2" cy="6" r="1" />
    <g className="rs-mn-e">
      <path
        className="rs-mn-f"
        d="M-4.6 20C0 13 1.4 4 -.4 -4A2.3 2.3 0 0 0 -5 -4.4C-10 3 -12.4 12 -9.6 19A2.8 2.8 0 0 0 -4.6 20Z"
      />
      <path className="rs-mn-sn" d="M-1 6L-4 7M-1.6 10L-4.6 11M-3 14L-5.6 14.6" />
      <path className="rs-mn-w" d="M-4.8 -4.4C-2 -6.4 .6 -4.6 1 -1L.2 11.4L-2.6 1Z" />
    </g>
  </g>
);

const WING = (
  <>
    <path
      className="rs-mn-wi"
      d="M61 60C71 59.6 91 69 98 86C82 86 66 79 59 69C56 65 57 60.4 61 60Z"
    />
    <path className="rs-mn-ed" d="M69.6 73.4C72.6 75.6 75.6 77.2 79 78.6" />
  </>
);

const ART = (
  <g transform="translate(.6 4.8) scale(.95)">
    <path className="rs-mn-tw" d="M6 95H94" />
    <g className="rs-mn-g2">{WING}</g>
    <path className="rs-mn-l rs-mn-far" d="M50 67L31 65L16 93.4H12M62 69L73 82L70 93.4H74" />
    <g className="rs-mn-ab">
      <path className="rs-mn-f" d="M50 61C60 60 82 74 90 88C76 90 54 83 47 69Z" />
      <path
        className="rs-mn-se"
        d="M63.4 75.6Q61.4 78.6 58 80M71 79.4Q69.6 82.4 66.6 84.4M78.4 83Q77.4 85.4 75.4 87"
      />
    </g>
    <g className="rs-mn-h">
      <path
        className="rs-mn-ve rs-mn-fan"
        d="M62 63C65 40 76 24 86 22C95 31 99 46 98 60C92 66 74 68 62 63Z"
      />
      <path className="rs-mn-ve" d="M62 63L91.5 30M62 63L96 39M62 63L98 50" />
    </g>
    <g className="rs-mn-g1">{WING}</g>
    <ellipse
      className="rs-mn-n rs-mn-j"
      cx="57.4"
      cy="65"
      rx="7"
      ry="5.6"
      transform="rotate(26 57.4 65)"
    />
    <path className="rs-mn-gap rs-mn-under" d="M67 67.1L82 63L87 84.4" />
    <path className="rs-mn-l" d="M52 68L40 79L43 93.4H39M60 69L82 63L89 93.4H93" />
    <g className="rs-mn-k">
      <path
        className="rs-mn-n"
        d="M31 28C27 34 27 42 33 48C38 54 43 62 46 68C50 72 58 72 61 67C61 61 54 58 49 54C44 50 42 48 41 44C43 38 41 32 37 28Z"
      />
      <g transform="translate(38.1 38) scale(-1 1)">
        <g className="rs-mn-u">
          <path className="rs-mn-gap" d="M4.2 -.6L3.1 9.4" />
          <g className="rs-mn-e">
            <path
              className="rs-mn-gap"
              d="M-11.2 13.5C-10.7 16.6 -10.1 18.8 -9.1 20.6Q-7.7 22.3 -5.6 21.3"
            />
          </g>
        </g>
      </g>
      <g transform="translate(29.9 38)">{ARM}</g>
      <g transform="translate(38.1 38) scale(-1 1)">{ARM}</g>
      <g className="rs-mn-d">
        <path
          className="rs-mn-an"
          d="M31 11C29.4 4.4 25 .6 16.6 -1.6M37 11C38.6 4.4 43 .6 51.4 -1.6"
        />
        <path
          className="rs-mn-f"
          d="M22.5 11C28.5 8.6 39.5 8.6 45.5 11C46.5 18 41.5 25 37.9 30Q34 34 30.1 30C26.5 25 21.5 18 22.5 11Z"
        />
        <path className="rs-mn-ed" d="M31.3 28.4Q34 30 36.7 28.4" />
        <ellipse
          className="rs-mn-ey"
          cx="22.9"
          cy="14.6"
          rx="4.8"
          ry="7"
          transform="rotate(-18 22.9 14.6)"
        />
        <ellipse
          className="rs-mn-ey"
          cx="45.1"
          cy="14.6"
          rx="4.8"
          ry="7"
          transform="rotate(18 45.1 14.6)"
        />
        <circle className="rs-mn-pu" cx="24.3" cy="15.6" r="1.7" />
        <circle className="rs-mn-pu" cx="43.7" cy="15.6" r="1.7" />
      </g>
    </g>
  </g>
);

/**
 * European mantis spinner. You can pick a behavior (peer from side to side / threat display) and a morph
 * (green / brown / yellow).
 */
export function PrayingMantisSpinner(
  props: AnimalSpinnerProps<PrayingMantisMorph, PrayingMantisBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="praying-mantis"
      prefix="mn"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
