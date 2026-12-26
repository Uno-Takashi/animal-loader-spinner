import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Polar bear (Ursus maritimus). Spec: specs/081-polar-bear/spec.md
//
// Seen from the side, facing right, cut through ice and water: swimming under the floes, the broad forepaws
// paddling in turn and the hind legs trailing / sitting on the ice, the long neck bent down to a breathing hole.
// Two morphs, the natural colors of the coat: white and yellowish.

/** Species metadata. */
export const POLAR_BEAR_INFO = {
  id: "polar-bear",
  group: "mammals",
  nameJa: "ホッキョクグマ",
  nameEn: "Polar bear",
  scientificName: "Ursus maritimus",
  behaviors: [
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swimming",
      descriptionJa:
        "大きな前足をオールのように使い、犬かきで進む。後ろ足は後ろに伸ばし、舵の役目をする。",
      descriptionEn:
        "Dog-paddles with its large forepaws, which work like oars. The hind legs trail behind and serve as a rudder.",
      cycleSeconds: 2.4,
    },
    {
      id: "wait",
      nameJa: "呼吸穴で待つ",
      nameEn: "Waiting at a breathing hole",
      descriptionJa:
        "氷にあいたアザラシの呼吸穴のそばで、じっと待つ。ホッキョクグマが最もよく使う狩りの方法。",
      descriptionEn:
        "Waits without moving beside a breathing hole of the seals in the ice. This is the way it hunts most often.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "white", nameJa: "白", nameEn: "White" },
    { id: "yellowish", nameJa: "黄みがかった白（夏）", nameEn: "Yellowish (summer)" },
  ],
  spec: "081-polar-bear",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PolarBearMorph = (typeof POLAR_BEAR_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PolarBearBehavior = (typeof POLAR_BEAR_INFO)["behaviors"][number]["id"];

const MORPHS = ["white", "yellowish"] as const;
const BEHAVIORS = ["swim", "wait"] as const;

// far: the legs of the far side. rim: the line around the bear, without which it is lost on a white page. edge: the
// line around the near legs, paper in mono. dark: the eye and the claws. foam: the marks in the water that pass by.
const PALETTE: Palette<
  "body" | "far" | "rim" | "edge" | "dark" | "nose" | "mouth" | "ear" | "water" | "ice" | "foam"
> = {
  color: {
    body: "#f7f4ec",
    far: "#d3d9da",
    rim: "#8fa3ad",
    edge: "var(--rs-rim)",
    dark: "#2b2a2e",
    nose: "#2b2a2e",
    mouth: "#6f7f88",
    ear: "#b9c0c0",
    water: "#3f93bd",
    ice: "#cfe8f1",
    foam: "#a9d6e6",
  },
  mono: {
    body: "ink",
    far: "ink",
    rim: "ink",
    edge: "paper",
    dark: "paper",
    nose: "ink",
    mouth: "paper",
    ear: "paper",
    water: "paper",
    ice: "ink",
    foam: "ink",
  },
  primary: "body",
  secondary: "water",
  morphs: {
    yellowish: {
      color: { body: "#f0dcae", far: "#d3ba85", rim: "#a18a5c", mouth: "#8f7547", ear: "#c0a672" },
    },
  },
};

// What shows in the outline is drawn twice, first with a stroke in the color of the rim. The near legs are joined to
// the trunk by a disc over the hip and the shoulder that hides the upper end of their line; while the bear sits, the
// disc of the hip is small and leaves the line over the thigh.
// In mono the ice is a thin line, and the water is not drawn.
// Both forelegs share the three motions of a stroke, half a cycle apart.
const CSS = `
.rs-pb-f{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:0;stroke-linecap:round;stroke-linejoin:round}
.rs-pb-f.rs-pb-lo{stroke-width:12}
.rs-pb-far .rs-pb-f{fill:var(--rs-far);stroke:var(--rs-far)}
.rs-pb-rim .rs-pb-f{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2.6}
.rs-pb-edge .rs-pb-f{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.6}
.rs-pb-rim .rs-pb-lo,.rs-pb-edge .rs-pb-lo{stroke-width:14.6}
.rs-pb-d{fill:var(--rs-dark)}
.rs-pb-ln{fill:none;stroke:var(--rs-mouth);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}
.rs-pb-claw{stroke:var(--rs-dark)}
.rs-pb-in{fill:var(--rs-ear)}
.rs-pb-nose{fill:var(--rs-nose)}
.rs-pb-water{fill:var(--rs-water);display:none}
[data-variant=color] .rs-pb-water{display:inline}
.rs-pb-ice,.rs-pb-foam{fill:none;stroke:var(--rs-ice);stroke-width:2;stroke-dasharray:32 12}
.rs-pb-foam{stroke:var(--rs-foam);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:5 39}
.rs-pb-all{transform-origin:27px 50px;transform:translate(7.7px,2.5px) rotate(-8deg) scale(.74)}
.rs-pb-neck{transform-origin:62px 47px}
.rs-pb-head{transform-origin:84px 39px;transform:rotate(9deg)}
.rs-pb-a1{transform-origin:60px 52px;transform:rotate(-30deg)}
.rs-pb-a2{transform-origin:60px 69px;transform:rotate(-10deg)}
.rs-pb-a3{transform-origin:60px 84px;transform:rotate(50deg)}
.rs-pb-fa .rs-pb-a1{transform:rotate(30deg)}
.rs-pb-h1{transform-origin:27px 50px;transform:rotate(54deg)}
.rs-pb-h2{transform-origin:30px 67px;transform:rotate(12deg)}
.rs-pb-h3{transform-origin:26px 82px;transform:rotate(56deg)}
.rs-pb-eye{transform-origin:91.6px 36.2px}
.rs-pb-lid{opacity:0}
.rs-pb-ear{transform-origin:81px 33px}
[data-variant=color] .rs-pb-ice{stroke-width:9}
.rs-pb-slab{fill:none;stroke:var(--rs-ice);stroke-width:1.4}
[data-variant=color] .rs-pb-slab{fill:var(--rs-ice);stroke-width:0}
.rs-pb-b-wait .rs-pb-hip{transform:translate(-5.6px,2.6px) rotate(-10deg) scale(.44,.7)}
.rs-pb-b-wait .rs-pb-fa .rs-pb-claw{display:none}
.rs-pb-hip{transform-origin:27px 50px}
.rs-pb-fa{transform:translate(6px,-1px)}
.rs-pb-b-wait .rs-pb-fa{transform:translate(4px,3px)}
.rs-pb-b-swim .rs-pb-floe,.rs-pb-b-wait .rs-pb-sea{display:none}
.rs-pb-b-wait .rs-pb-all{transform:translate(-4px,18.2px) rotate(-40deg) scale(.94)}
.rs-pb-b-wait .rs-pb-a1{transform:rotate(81deg)}
.rs-pb-b-wait .rs-pb-a2{transform:rotate(-82deg)}
.rs-pb-b-wait .rs-pb-a3{transform:rotate(42deg)}
.rs-pb-b-wait .rs-pb-h1{transform:rotate(-59deg)}
.rs-pb-b-wait .rs-pb-h2{transform:rotate(100deg)}
.rs-pb-b-wait .rs-pb-h3{transform:rotate(-14deg)}
.rs-pb-b-wait .rs-pb-neck{transform:translate(2px,3px) rotate(103deg)}
.rs-pb-b-wait .rs-pb-head{transform:rotate(6deg)}
.rs-pb-b-swim .rs-pb-ice,.rs-pb-b-swim .rs-pb-foam{animation:rs-pb-pass calc(2.4s / var(--rs-speed)) linear infinite}
.rs-pb-b-swim .rs-pb-all{animation:rs-pb-bob calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-neck{animation:rs-pb-nod calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-h1{animation:rs-pb-steer calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-h3{animation:rs-pb-fin calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-a1{animation:rs-pb-row calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-a2{animation:rs-pb-elbow calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-a3{animation:rs-pb-wrist calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-swim .rs-pb-far .rs-pb-a1,.rs-pb-b-swim .rs-pb-far .rs-pb-a2,.rs-pb-b-swim .rs-pb-far .rs-pb-a3,.rs-pb-b-swim .rs-pb-far .rs-pb-h1,.rs-pb-b-swim .rs-pb-far .rs-pb-h3{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-pb-b-wait .rs-pb-neck{animation:rs-pb-stoop calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-wait .rs-pb-head{animation:rs-pb-peer calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-wait .rs-pb-ear{animation:rs-pb-ear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pb-b-wait .rs-pb-eye{animation:rs-pb-open calc(6s / var(--rs-speed)) linear infinite}
.rs-pb-b-wait .rs-pb-lid{animation:rs-pb-lid calc(6s / var(--rs-speed)) linear infinite}
.rs-pb-b-wait .rs-pb-ripple{animation:rs-pb-ripple calc(3s / var(--rs-speed)) ease-out infinite}
.rs-pb-ripple{transform-origin:79px 85.4px}
@keyframes rs-pb-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:44px}}
@keyframes rs-pb-bob{0%,100%{transform:translate(7.2px,3.6px) rotate(-7deg) scale(.74)}50%{transform:translate(8.2px,1.6px) rotate(-9deg) scale(.74)}}
@keyframes rs-pb-nod{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(2deg)}}
@keyframes rs-pb-steer{0%,100%{transform:rotate(48deg)}50%{transform:rotate(60deg)}}
@keyframes rs-pb-fin{0%,100%{transform:rotate(62deg)}50%{transform:rotate(48deg)}}
@keyframes rs-pb-row{0%,100%{transform:rotate(-50deg)}50%{transform:rotate(40deg)}75%{transform:rotate(0deg)}}
@keyframes rs-pb-elbow{0%,100%{transform:rotate(-14deg)}25%{transform:rotate(-6deg)}50%{transform:rotate(-16deg)}75%{transform:rotate(-96deg)}}
@keyframes rs-pb-wrist{0%,100%{transform:rotate(45deg)}25%{transform:rotate(60deg)}50%{transform:rotate(80deg)}75%{transform:rotate(120deg)}}
@keyframes rs-pb-stoop{0%,8%,94%,100%{transform:translate(0px,0px) rotate(40deg)}30%,74%{transform:translate(2px,3px) rotate(103deg)}}
@keyframes rs-pb-peer{0%,8%,94%,100%{transform:rotate(4deg)}34%,72%{transform:rotate(6deg)}}
@keyframes rs-pb-ear{0%,46%,56%,100%{transform:rotate(0deg)}49%,53%{transform:rotate(-24deg)}}
@keyframes rs-pb-open{0%,62%,66%,100%{opacity:1}62.01%,65.99%{opacity:0}}
@keyframes rs-pb-lid{0%,62%,66%,100%{opacity:0}62.01%,65.99%{opacity:1}}
@keyframes rs-pb-ripple{0%{transform:scaleX(.2);opacity:0}25%{opacity:1}80%,100%{transform:scaleX(1);opacity:0}}
`;

const ARM = (
  <g className="rs-pb-a1">
    <path
      className="rs-pb-f"
      d="M50.4 52C50.4 60 52.4 66 54 69A6 6 0 0 0 66 69C67.6 66 69.6 60 69.6 52A9.6 9.6 0 0 0 50.4 52Z"
    />
    <g className="rs-pb-a2">
      <path className="rs-pb-f rs-pb-lo" d="M60 69V84" />
      <g className="rs-pb-a3">
        <path
          className="rs-pb-f"
          d="M57.5 89.9A6.4 6.4 0 0 1 62.2 78L72 79.1A8.4 8.4 0 0 1 66.6 95Z"
        />
        <path
          className="rs-pb-ln rs-pb-claw"
          d="M74.8 83.9L77.6 82.3M75.7 86.5L78.9 86.3M75.3 89.3L78.3 90.4M73.8 91.6L76.1 93.9"
        />
      </g>
    </g>
  </g>
);

const LEG = (
  <g className="rs-pb-h1">
    <path
      className="rs-pb-f"
      d="M16 50C16 58 20 65 24 68.6A6 6 0 0 0 36 68C38 63 38.4 57 38 50A11 11 0 0 0 16 50Z"
    />
    <g className="rs-pb-h2">
      <path className="rs-pb-f rs-pb-lo" d="M30 67L26 82" />
      <g className="rs-pb-h3">
        <path
          className="rs-pb-f"
          d="M24.7 87.9A6 6 0 0 1 27.3 76.1L43.2 80A5.6 5.6 0 0 1 40.8 91Z"
        />
        <path
          className="rs-pb-ln rs-pb-claw"
          d="M45.8 84.1L48.5 83.1M46 85.8L48.9 86.1M45.5 87.5L48 89"
        />
      </g>
    </g>
  </g>
);

const TRUNK = (
  <path
    className="rs-pb-f"
    d="M13 50C13 40 22 34.5 33 35C44 35.5 52 33 60 33.6C69 34.6 74 41 74 50C72 59 64 64 54 63.5C44 63 36 65 27 63C18 61 13 57 13 50ZM17 46C15 47.6 12 48 10.6 46C9.4 43.4 11 40 16 41Z"
  />
);

const HEAD = (
  <g className="rs-pb-neck">
    <path
      className="rs-pb-f"
      d="M49.3 47A12.7 12.7 0 0 1 60 34.5L83 30.6L86 47.4C79 50 73 56 66 59A12.7 12.7 0 0 1 49.3 47Z"
    />
    <g className="rs-pb-head">
      <circle className="rs-pb-f" cx="86.6" cy="29.6" r="2.8" />
      <circle className="rs-pb-f rs-pb-ear" cx="81" cy="30.4" r="3.4" />
      <path
        className="rs-pb-f"
        d="M75.4 39C75.4 32 81 28.6 87 29.6C91 30.4 93 32.8 96 33.8C100 34.4 104.6 35.6 105 39C105.4 43 102.6 45 98.6 45.4C93 46.4 90 48.6 84.6 48.2C79 47.6 75.4 45 75.4 39Z"
      />
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-pb-sea">
      <path className="rs-pb-water" d="M2 8.5H98V82Q98 97 83 97H17Q2 97 2 82Z" />
      <path className="rs-pb-foam" d="M8 24H92M22 90H86" />
      <svg x="2" width="96" height="20">
        <path className="rs-pb-ice" d="M-6 12H102" />
      </svg>
    </g>
    <g className="rs-pb-floe">
      <path className="rs-pb-water" d="M5 83H95V90Q95 98 87 98H13Q5 98 5 90Z" />
      <path
        className="rs-pb-slab"
        d="M5 82H70L67 91H7Q2 91 2 86.4Q2 82 5 82ZM87 82H95Q98 82 98 86.4Q98 91 93.5 91H89.5Z"
      />
      <path className="rs-pb-foam rs-pb-ripple" d="M75 85.4H83" />
    </g>
    <g className="rs-pb-all">
      <g className="rs-pb-rim">
        {TRUNK}
        {HEAD}
      </g>
      <g className="rs-pb-far">
        <g transform="translate(5 -1)">
          <g className="rs-pb-rim">{LEG}</g>
          {LEG}
        </g>
        <g className="rs-pb-fa">
          <g className="rs-pb-rim">{ARM}</g>
          {ARM}
        </g>
      </g>
      {TRUNK}
      {HEAD}
      <g className="rs-pb-neck">
        <g className="rs-pb-head">
          <circle className="rs-pb-in rs-pb-ear" cx="81" cy="30.8" r="1.7" />
          <ellipse className="rs-pb-nose" cx="103.4" cy="37" rx="2.6" ry="2.2" />
          <circle className="rs-pb-d rs-pb-eye" cx="91.6" cy="36.2" r="1.9" />
          <circle className="rs-pb-f rs-pb-eye" cx="92.2" cy="35.6" r=".7" />
          <path className="rs-pb-ln rs-pb-claw rs-pb-lid" d="M89.8 36.2Q91.6 37.6 93.4 36.2" />
          <path className="rs-pb-ln" d="M103.4 39.4Q102.6 42 96.4 42" />
        </g>
      </g>
      <g className="rs-pb-edge">{LEG}</g>
      {LEG}
      <circle className="rs-pb-f rs-pb-hip" cx="27" cy="50" r="13.4" />
      <g className="rs-pb-edge">{ARM}</g>
      {ARM}
      <circle className="rs-pb-f" cx="60" cy="52" r="12.1" />
    </g>
  </>
);

/**
 * Polar bear spinner. You can pick a behavior (swimming / waiting at a breathing hole) and a morph.
 */
export function PolarBearSpinner(props: AnimalSpinnerProps<PolarBearMorph, PolarBearBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="polar-bear"
      prefix="pb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
