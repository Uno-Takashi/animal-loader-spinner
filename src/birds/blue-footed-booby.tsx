import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Blue-footed booby (Sula nebouxii). Spec: specs/093-blue-footed-booby/spec.md
//
// The breast to the viewer, the head turned to the right, so that the long bill is part of the outline, and the
// white tail spread low on the left, from behind the hip.
// Behaviors: dance (lifts one blue foot after the other, high and out to the side, while the body leans over the
// foot that stands) / sky-point (lifts a foot, then points the bill to the sky, sinks a little and opens the wings,
// wrists low and tips up, with the tail raised between the left wing and the neck).

/** Species metadata. */
export const BLUE_FOOTED_BOOBY_INFO = {
  id: "blue-footed-booby",
  group: "birds",
  nameJa: "アオアシカツオドリ",
  nameEn: "Blue-footed booby",
  scientificName: "Sula nebouxii",
  behaviors: [
    {
      id: "dance",
      nameJa: "求愛のダンス",
      nameEn: "Courtship dance",
      descriptionJa:
        "青い足を左右交互に大げさに持ち上げ、水かきを見せつける。オスもメスも、足の色で相手を見定める。",
      descriptionEn:
        "Lifts its blue feet one after the other in an exaggerated way, so that the webs are easy to see. Males and females both judge a partner by the color of its feet.",
      cycleSeconds: 2.8,
    },
    {
      id: "sky-point",
      nameJa: "空を指す",
      nameEn: "Sky-pointing",
      descriptionJa:
        "くちばしを空に向け、尾を上げ、翼の先を上にして広げる。ダンスとともに見せる求愛のポーズで、オスは口笛のような声を出す。",
      descriptionEn:
        "Points its bill to the sky, raises its tail and opens its wings with the tips up. It is a courtship pose that goes with the dance, and the male whistles.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "093-blue-footed-booby",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BlueFootedBoobyMorph = (typeof BLUE_FOOTED_BOOBY_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BlueFootedBoobyBehavior = (typeof BLUE_FOOTED_BOOBY_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["dance", "sky-point"] as const;

// edge: the line around the arm, which parts it from the tail and the hand behind it. tip: the flight feathers of the
// hand. rim: the line around the white front, which would be lost on a white page. streak: also the shaded side of the
// front. skin: the bare face around the eye, and the line of the mouth. toe: the ridges on the web.
const PALETTE: Palette<
  | "body"
  | "edge"
  | "tip"
  | "belly"
  | "rim"
  | "head"
  | "streak"
  | "bill"
  | "skin"
  | "eye"
  | "pupil"
  | "foot"
  | "toe"
> = {
  color: {
    body: "#85614a",
    edge: "#5b4338",
    tip: "#6a5044",
    belly: "#fdfbf6",
    rim: "#a89c8f",
    head: "#a78663",
    streak: "#f3e7d3",
    bill: "#8199b3",
    skin: "#5c7590",
    eye: "#ffe45c",
    pupil: "#1c1a1d",
    foot: "#28b4e6",
    toe: "#1584bd",
  },
  mono: {
    body: "ink",
    edge: "paper",
    tip: "ink",
    belly: "paper",
    rim: "ink",
    head: "ink",
    streak: "paper",
    bill: "ink",
    skin: "ink",
    eye: "paper",
    pupil: "ink",
    foot: "ink",
    toe: "paper",
  },
  primary: "body",
  secondary: "foot",
};

// The artwork is drawn on both feet. The wing (arm, and hand at its end) is drawn hanging down, with the hand
// opened; folded, the arm is seen nearly edge-on, and the hand is turned in behind the front. The tail is drawn
// pointing left; its root is always out of sight, behind the hip or, raised, behind the wing. The feet are not part of
// the trunk, so that one that carries weight keeps its place while the trunk moves over it; each leg turns around its
// ankle and ends out of sight behind the belly. The left side is the right one mirrored.
const CSS = `
.rs-bf-wing{fill:var(--rs-body)}
.rs-bf-arm .rs-bf-wing{stroke:var(--rs-edge);stroke-width:.8}
.rs-bf-hand{fill:var(--rs-tip)}
.rs-bf-line{fill:none;stroke:var(--rs-streak);stroke-width:.8;stroke-linecap:round}
.rs-bf-belly{fill:var(--rs-belly);stroke:var(--rs-rim);stroke-width:1.2}
.rs-bf-neck{fill:var(--rs-head)}
.rs-bf-streak{fill:none;stroke:var(--rs-streak);stroke-width:1.1;stroke-linecap:round}
.rs-bf-shade{fill:var(--rs-streak)}
.rs-bf-vane{fill:var(--rs-belly)}
.rs-bf-quill{fill:none;stroke:var(--rs-body);stroke-width:.7}
.rs-bf-skin{fill:var(--rs-skin)}
.rs-bf-bill{fill:var(--rs-bill)}
.rs-bf-gape{fill:none;stroke:var(--rs-skin);stroke-width:.8;stroke-linecap:round}
.rs-bf-iris{fill:var(--rs-eye)}
.rs-bf-pupil{fill:var(--rs-pupil)}
.rs-bf-shank{fill:none;stroke:var(--rs-foot);stroke-width:4.4;stroke-linecap:round}
.rs-bf-web{fill:var(--rs-foot);stroke:var(--rs-foot);stroke-width:1;stroke-linejoin:round}
.rs-bf-toe{fill:none;stroke:var(--rs-toe);stroke-width:1.1;stroke-linecap:round}
.rs-bf-trunk{transform-origin:50px 82px}
.rs-bf-tail{transform-origin:44px 74px;transform:rotate(26deg)}
.rs-bf-head{transform-origin:50px 27px}
.rs-bf-arm{transform-origin:60px 49px;transform:rotate(2deg) scale(.5,.9)}
.rs-bf-hand{transform-origin:60px 71.5px;transform:rotate(172deg) scale(.3,.45)}
.rs-bf-shank,.rs-bf-foot{transform-origin:58.5px 87px}
.rs-bf-b-dance .rs-bf-trunk{transform:translate(-3px,0) rotate(-6deg);animation:rs-bf-sway calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-head{transform:rotate(32deg);animation:rs-bf-look calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-tail{animation:rs-bf-wag calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-arm{animation:rs-bf-balance calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-r .rs-bf-step{transform:translate(11.8px,-9.6px)}
.rs-bf-b-dance .rs-bf-r .rs-bf-shank,.rs-bf-b-dance .rs-bf-r .rs-bf-foot{transform:rotate(-72deg)}
.rs-bf-b-dance .rs-bf-step{animation:rs-bf-step calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-shank{animation:rs-bf-shank calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-foot{animation:rs-bf-foot calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-dance .rs-bf-l .rs-bf-step,.rs-bf-b-dance .rs-bf-l .rs-bf-shank,.rs-bf-b-dance .rs-bf-l .rs-bf-foot,.rs-bf-b-dance .rs-bf-l .rs-bf-arm{animation-delay:calc(-1.4s / var(--rs-speed))}
.rs-bf-b-sky-point .rs-bf-head{transform:translateY(2px) rotate(-64deg);animation:rs-bf-point calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-tail{transform:translate(-4px,-23px) rotate(68deg);animation:rs-bf-cock calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-arm{transform:rotate(-57.7deg);animation:rs-bf-open calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-hand{transform:none;animation:rs-bf-flick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-trunk{transform:translate(0,1.2px) rotate(0deg) scale(1.03,.975);animation:rs-bf-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-r .rs-bf-step{animation:rs-bf-lift calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-r .rs-bf-shank{animation:rs-bf-knee calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-r .rs-bf-foot{animation:rs-bf-flare calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bf-b-sky-point .rs-bf-l .rs-bf-shank{animation:rs-bf-stay calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bf-sway{0%,100%{transform:translate(-3.2px,-.8px) rotate(-6.6deg)}14%,86%{transform:translate(-2.7px,-.5px) rotate(-5.5deg)}14%,64%{animation-timing-function:ease-in}25%,75%{transform:translate(0,1px) rotate(0deg);animation-timing-function:ease-out}36%,64%{transform:translate(2.7px,-.5px) rotate(5.5deg)}50%{transform:translate(3.2px,-.8px) rotate(6.6deg)}}
@keyframes rs-bf-look{0%,100%{transform:rotate(33deg)}14%,86%{transform:rotate(30deg)}25%,75%{transform:rotate(27deg)}38%,62%{transform:rotate(13deg)}50%{transform:rotate(9deg)}}
@keyframes rs-bf-wag{0%,12%,90%,100%{transform:rotate(26deg)}40%,62%{transform:rotate(30deg)}}
@keyframes rs-bf-balance{0%,100%{transform:rotate(-4deg) scale(.56,.9)}30%,70%{transform:rotate(3deg) scale(.48,.9)}}
@keyframes rs-bf-step{0%,100%{transform:translate(11.8px,-9.6px)}9%{transform:translate(12px,-10.4px)}20%,80%{transform:translate(0,0)}91%{transform:translate(12.2px,-10.8px)}}
@keyframes rs-bf-shank{0%,100%{transform:rotate(-72deg)}9%,91%{transform:rotate(-76deg)}20%,80%{transform:rotate(-6deg)}36%,64%{transform:rotate(13deg)}50%{transform:rotate(16deg)}}
@keyframes rs-bf-foot{0%,100%{transform:rotate(-70deg)}9%{transform:rotate(-79deg)}20%,80%{transform:rotate(0deg)}85%{transform:rotate(3deg)}92%{transform:rotate(-80deg)}}
@keyframes rs-bf-point{0%,8%,80%,100%{transform:translateY(2px) rotate(-64deg)}22%{transform:translateY(0) rotate(18deg)}38%,52%{transform:translateY(0) rotate(31deg)}64%{transform:translateY(1px) rotate(14deg)}76%{transform:translateY(2px) rotate(-68deg)}}
@keyframes rs-bf-open{0%,10%,100%{transform:rotate(-57.7deg) scaleX(1)}26%,58%{transform:rotate(2deg) scale(.5,.9)}76%{transform:rotate(-61deg) scaleX(1)}}
@keyframes rs-bf-flick{0%,10%,100%{transform:rotate(0deg) scale(1)}13%{transform:rotate(25deg) scale(.42,.8)}16%{transform:rotate(85deg) scale(.45,.7)}19%,64%{transform:rotate(172deg) scale(.3,.45)}68%{transform:rotate(75deg) scale(.45,.7)}72%{transform:rotate(25deg) scale(.42,.8)}79%{transform:rotate(-3deg) scale(1)}}
@keyframes rs-bf-cock{0%,10%,78%,100%{transform:translate(-4px,-23px) rotate(68deg)}28%,58%{transform:translate(0,0) rotate(26deg)}}
@keyframes rs-bf-lean{0%,100%{transform:translate(0,1.2px) rotate(0deg) scale(1.03,.975)}10%{transform:translate(0,1.5px) rotate(0deg) scale(1.035,.97)}24%,62%{transform:translate(0,0) rotate(0deg) scale(1)}38%,50%{transform:translate(-3px,-.6px) rotate(-6deg) scale(1)}80%{transform:translate(0,.8px) rotate(0deg) scale(1.025,.98)}}
@keyframes rs-bf-lift{0%,32%,62%,100%{transform:translate(0,0)}42%,51%{transform:translate(11.8px,-9.6px)}}
@keyframes rs-bf-knee{0%,24%,66%,100%{transform:rotate(0deg)}32%{transform:rotate(-8deg)}42%,51%{transform:rotate(-72deg)}}
@keyframes rs-bf-flare{0%,33%,62%,100%{transform:rotate(0deg)}43%{transform:rotate(-78deg)}51%{transform:rotate(-70deg)}}
@keyframes rs-bf-stay{0%,24%,66%,100%{transform:rotate(0deg)}38%,50%{transform:rotate(15deg)}}
`;

const LEG = (
  <g className="rs-bf-step">
    <path className="rs-bf-shank" d="M58.5 87L57.5 71.8" />
    <g className="rs-bf-foot">
      <path
        className="rs-bf-web"
        d="M56 85.6L52 89.2Q53.4 91 54.2 94.6Q58 93.8 61.4 96.2Q65.6 92.8 71.2 93Q67.6 86.8 60.4 84.8Z"
      />
      <path
        className="rs-bf-toe"
        d="M57.2 86.6L53.4 89.4M58 87.8L55 93.2M58.8 87.4L61.4 94.6M59.8 86.8L69.4 92.2"
      />
    </g>
  </g>
);

const WING = (
  <g className="rs-bf-arm">
    <path
      className="rs-bf-hand"
      d="M54.9 73.5C57.6 78.9 64 79.6 71.3 76.2C84.2 70.4 97.6 65.4 110.8 58.3Q106.4 56.8 100.1 60.1Q103.4 57.8 104.4 56.4Q99.5 55.3 93.4 58.9Q96.2 56.9 97.1 55.3Q91.8 54.4 85.8 58Q88.1 56.1 88.4 54.7Q82.4 54.5 73.9 57.9L59.9 65.6Z"
    />
    <path
      className="rs-bf-wing"
      d="M49.6 53.2C53.1 60.5 52.2 69.3 55.4 74.4C59 79.2 64.6 78.7 70.5 75C77.5 71.1 80.7 66.7 81.1 62.9Q83.2 58.7 79.2 57Q80.9 52.8 76.9 51.4Q77.5 47.4 72.8 46.8Q70.1 42.6 61.8 44.3Z"
    />
    <path className="rs-bf-line" d="M79.2 57L67.3 66.2M76.9 51.4L65.5 61.4M72.8 46.8L63.4 56.3" />
  </g>
);

const ART = (
  <>
    <g className="rs-bf-trunk">
      <g className="rs-bf-tail">
        <path
          className="rs-bf-wing"
          d="M46 71.4L28 66.2Q20.6 64.6 16.6 67.2Q17.4 69.4 19.6 70.4Q13 70.8 9 74Q13 77.2 19.6 77.6Q17.4 78.6 16.6 80.8Q20.6 83.4 28 81.8L46 76.6Z"
        />
        <path
          className="rs-bf-vane"
          d="M46 72.6L28 67.8Q21.8 66.4 18.6 67.8Q20 69.8 24 71.4Q16.4 71.4 11.6 74Q16.4 76.6 24 76.6Q20 78.2 18.6 80.2Q21.8 81.6 28 80.2L46 75.4Z"
        />
        <path className="rs-bf-quill" d="M42 73.5L21 71.2M42 74.5L21 76.8" />
      </g>
      <g className="rs-bf-l" transform="matrix(-1 0 0 1 100 0)">
        {WING}
      </g>
      {WING}
    </g>
    <g className="rs-bf-l" transform="matrix(-1 0 0 1 100 0)">
      {LEG}
    </g>
    <g className="rs-bf-r">{LEG}</g>
    <g className="rs-bf-trunk">
      <path
        className="rs-bf-belly"
        d="M43.4 30C43.4 38 41 44 38.4 51C35.4 58.2 34 64 35.2 69.4C36 73.6 38 76.8 40.2 78.4Q41.8 79.4 43.6 78Q46.6 77.1 50 77.1Q53.4 77.1 56.4 78Q58.2 79.4 59.8 78.4C62 76.8 64 73.6 64.8 69.4C66 64 64.6 58.2 61.6 51C59 44 56.6 38 56.6 30Z"
      />
      <path
        className="rs-bf-shade"
        d="M39.4 51.4C36.4 58.6 34.9 64 36 69.2C36.8 73.4 38.8 76.4 40.8 77.7Q41.8 78.2 43.2 77.2Q45 76.4 48 76.3C43.2 73.4 40.2 68 39.6 61.6C39.2 58 39.2 55 39.4 51.4Z"
      />
      <path
        className="rs-bf-neck"
        d="M42.6 27C42.6 34 41.8 39 39.8 45.4L43.8 43L45.4 49L48 44L50.4 51.4L53 44L55.4 49L56.8 43L60.2 45.4C58.2 39 57.4 34 57.4 27A7.4 7.4 0 0 0 42.6 27Z"
      />
      <path className="rs-bf-streak" d="M46 37.6V40.6M49.6 39.4V42.4M53.2 38V41" />
      <g className="rs-bf-head">
        <circle className="rs-bf-neck" cx="50" cy="27" r="8.2" />
        <path className="rs-bf-streak" d="M43.6 26.4L45 28.8M44.6 22.4L46 24.8M47.2 20.2L48 22" />
        <path
          className="rs-bf-skin"
          d="M49.4 25C49.6 21.6 53 20 56.6 21.4L61 26L58 32C53.6 33.4 49.4 30.4 49.4 25Z"
        />
        <path
          className="rs-bf-line"
          d="M55 21C52.2 20.6 49.6 22.2 49.4 25C49.4 29.6 52.4 32 55.8 32.3"
        />
        <path
          className="rs-bf-bill"
          d="M56 22.2C63 22.4 71 26 78.4 30C79 30.8 78.2 31.6 77.4 31.4C70.4 31 62 31.6 56 31.8C57.8 28.6 57.6 25 56 22.2Z"
        />
        <path className="rs-bf-gape" d="M56.6 28.8C63 29.6 70 30.4 75.6 30.6" />
        <circle className="rs-bf-iris" cx="53.6" cy="25.4" r="2.8" />
        <circle className="rs-bf-pupil" cx="54" cy="25.4" r="1.3" />
      </g>
    </g>
  </>
);

/**
 * Blue-footed booby spinner. You can pick a behavior (dance / sky-point).
 */
export function BlueFootedBoobySpinner(
  props: AnimalSpinnerProps<BlueFootedBoobyMorph, BlueFootedBoobyBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="blue-footed-booby"
      prefix="bf"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
