import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Red panda (Ailurus fulgens). Spec: specs/044-red-panda/spec.md
//
// Seen from the side, facing left, with the face turned to the viewer.
// Behaviors: standing up on the hind legs with the forepaws raised to the ears / resting on a branch, belly
// down, the legs hanging on both sides / walking.
// Morphs: the two forms, Chinese (styani) and Himalayan (fulgens).

/** Species metadata. */
export const RED_PANDA_INFO = {
  id: "red-panda",
  group: "mammals",
  nameJa: "レッサーパンダ",
  nameEn: "Red panda",
  scientificName: "Ailurus fulgens",
  behaviors: [
    {
      id: "stand-up",
      nameJa: "立ち上がる",
      nameEn: "Standing up",
      descriptionJa:
        "後ろ足で立ち上がり、前足を耳のあたりまで上げる。尾は地面につける。遊びに誘うときや、体を大きく見せるときの姿勢。",
      descriptionEn:
        "Stands up on its hind legs and raises its forepaws toward its ears, with the tail on the ground. It does so to invite play, or to look bigger.",
      cycleSeconds: 4.2,
    },
    {
      id: "branch-rest",
      nameJa: "枝の上で休む",
      nameEn: "Resting on a branch",
      descriptionJa: "枝に腹ばいになり、足を両側に垂らし、あごを枝にのせて休む。",
      descriptionEn:
        "Rests belly down along a branch, its legs hanging on both sides and its chin on the branch.",
      cycleSeconds: 5,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walking",
      descriptionJa:
        "尾を水平に保ち、同じ側の前足と後ろ足をほぼ一緒に動かして歩く。前足が内向きなので、よちよちした歩き方になる。",
      descriptionEn:
        "Walks with its tail held level, moving the legs of the same side mostly together. Its front legs are angled inward, which gives it a waddling gait.",
      cycleSeconds: 2.8,
    },
  ],
  morphs: [
    { id: "styani", nameJa: "シセンレッサーパンダ", nameEn: "Chinese red panda" },
    { id: "fulgens", nameJa: "ネパールレッサーパンダ", nameEn: "Himalayan red panda" },
  ],
  spec: "044-red-panda",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RedPandaMorph = (typeof RED_PANDA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedPandaBehavior = (typeof RED_PANDA_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["styani", "fulgens"] as const;
const BEHAVIORS = ["stand-up", "branch-rest", "walk"] as const;

// far: the limbs of the far side. ring and pale: the tail. mark: the stripe from the eye to the mouth.
// edge: seams that show in mono only. lash: the closed eye.
const PALETTE: Palette<
  | "body"
  | "limb"
  | "far"
  | "ring"
  | "pale"
  | "face"
  | "mark"
  | "light"
  | "eye"
  | "lash"
  | "edge"
  | "bough"
> = {
  color: {
    body: "#a8481f",
    limb: "#4a3630",
    far: "#654e48",
    ring: "#8c3516",
    pale: "#e9c79b",
    face: "#b9582c",
    mark: "#7c2c12",
    light: "#f7eee0",
    eye: "#241612",
    lash: "#241612",
    edge: "transparent",
    bough: "#9a8563",
  },
  mono: {
    body: "ink",
    limb: "ink",
    far: "ink",
    ring: "ink",
    pale: "paper",
    face: "ink",
    mark: "ink",
    light: "paper",
    eye: "ink",
    lash: "paper",
    edge: "paper",
    bough: "ink",
  },
  primary: "body",
  secondary: "ring",
  morphs: {
    fulgens: {
      color: {
        body: "#c4703a",
        ring: "#b8622f",
        pale: "#e3b47c",
        face: "#d8a06a",
        mark: "#a34f22",
      },
    },
  },
};

// Drawn on all fours. To stand up, the trunk (b) turns about the hips, and with it go the tail, the forelegs
// and the head, which turns back to stay level. The legs are chains of two bones and a paw; their angles were
// computed so that a foot on the ground stays where it is (stand-up) or moves with the ground (walk).
// The belly is a strip that widens as the animal turns its front to the viewer. The shoulders (p) move apart
// at the same time.
// The static rules under stand-up are the pose with the arms up, which is also the one of reduced motion.
const CSS = `
.rs-rp-f{fill:var(--rs-body)}
.rs-rp-face{fill:var(--rs-face)}
.rs-rp-limb{fill:var(--rs-limb);stroke:var(--rs-limb)}
.rs-rp-far{fill:var(--rs-far);stroke:var(--rs-far)}
.rs-rp-solid{stroke:none}
.rs-rp-belly,.rs-rp-back{transform-origin:45px 79px}
.rs-rp-ear{transform-origin:-9px -9px}
.rs-rp-scene{stroke-linecap:round}
.rs-rp-lash,.rs-rp-ln,.rs-rp-fold{fill:none}
.rs-rp-th{stroke-width:12}
.rs-rp-up{stroke-width:9}
.rs-rp-sh{stroke-width:8}
.rs-rp-fold,.rs-rp-hem{stroke:var(--rs-edge);stroke-width:1.3}
.rs-rp-hem{stroke-width:11}
.rs-rp-belly .rs-rp-fold{stroke-width:.8}
.rs-rp-ring{fill:var(--rs-ring)}
.rs-rp-pale{fill:var(--rs-pale)}
.rs-rp-mk{fill:var(--rs-mark)}
.rs-rp-lt{fill:var(--rs-light)}
.rs-rp-eye{fill:var(--rs-eye);stroke:var(--rs-edge);stroke-width:1.2}
.rs-rp-nose{fill:var(--rs-eye)}
.rs-rp-ln{stroke:var(--rs-eye);stroke-width:1.1}
.rs-rp-lash{stroke:var(--rs-lash);stroke-width:1.4;display:none}
.rs-rp-bough{fill:var(--rs-bough);stroke:var(--rs-edge);stroke-width:1.6}
.rs-rp-bark{stroke:var(--rs-pale);stroke-width:1.2}
.rs-rp-ground{stroke:var(--rs-bough);stroke-width:1.8;stroke-dasharray:9 13.42}
.rs-rp-rest,.rs-rp-ground,.rs-rp-far .rs-rp-fold,.rs-rp-far .rs-rp-hem{display:none}
.rs-rp-b{transform-origin:54px 68px}
.rs-rp-h{transform:translateY(0px) rotate(35deg)}
.rs-rp-k{transform:rotate(-70deg)}
.rs-rp-q{transform:rotate(125deg)}
.rs-rp-far .rs-rp-s{transform:rotate(-24deg)}
.rs-rp-far .rs-rp-w{transform:rotate(61deg)}
.rs-rp-s{transform:rotate(-26deg)}
.rs-rp-e{transform:rotate(53deg)}
.rs-rp-w{transform:rotate(64deg)}
.rs-rp-t0{transform:rotate(14deg)}
.rs-rp-ta{transform:translateX(3.1px) rotate(-2.5deg)}
.rs-rp-tb{transform:translateX(3.1px) rotate(-1.2deg)}
.rs-rp-b-stand-up .rs-rp-b{transform:translate(-2px,-5px) rotate(86deg);animation:rs-rp-rise calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-belly{transform:scaleY(1.8);animation:rs-rp-turn calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-head{transform:translate(1.2px,10.4px) rotate(-86deg);animation:rs-rp-level calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-h{transform:translateY(-2.6px) rotate(21deg);animation:rs-rp-h calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-k{transform:rotate(-41deg);animation:rs-rp-k calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-q{transform:rotate(111deg);animation:rs-rp-q calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-far .rs-rp-s{transform:rotate(26deg);animation:rs-rp-s1 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-far .rs-rp-e{transform:rotate(43deg);animation:rs-rp-e1 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-far .rs-rp-w{transform:rotate(14deg);animation:rs-rp-w1 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-s{transform:rotate(-204deg);animation:rs-rp-s2 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-e{transform:rotate(-39deg);animation:rs-rp-e2 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-w{transform:rotate(-13deg);animation:rs-rp-w2 calc(4.2s / var(--rs-speed)) linear infinite}
.rs-rp-b-stand-up .rs-rp-far .rs-rp-p{transform:translate(8px,5px);animation:rs-rp-p1 calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-p{transform:translate(4px,-9px);animation:rs-rp-p2 calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-t0{transform:rotate(-36deg);animation:rs-rp-t0 calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-tb{transform:translateX(3.1px) rotate(-6.2deg);animation:rs-rp-tb calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-stand-up .rs-rp-eye{animation:rs-rp-blink calc(4.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-branch-rest .rs-rp-scene{transform:translateY(-24px)}
.rs-rp-b-walk .rs-rp-ground,.rs-rp-b-branch-rest .rs-rp-rest,.rs-rp-b-branch-rest .rs-rp-lash{display:inline}
.rs-rp-b-branch-rest .rs-rp-eye{display:none}
.rs-rp-b-branch-rest .rs-rp-head{transform:translateY(9px)}
.rs-rp-b-branch-rest .rs-rp-k,.rs-rp-b-branch-rest .rs-rp-e{transform:rotate(4deg)}
.rs-rp-b-branch-rest .rs-rp-q,.rs-rp-b-branch-rest .rs-rp-w{transform:rotate(18deg)}
.rs-rp-b-branch-rest .rs-rp-t0{transform:rotate(30deg)}
.rs-rp-b-branch-rest .rs-rp-h,.rs-rp-b-branch-rest .rs-rp-s{transform:rotate(0)}
.rs-rp-b-branch-rest .rs-rp-ta,.rs-rp-b-branch-rest .rs-rp-tb{transform:translateX(3.1px) rotate(6deg)}
.rs-rp-b-branch-rest .rs-rp-h,.rs-rp-b-branch-rest .rs-rp-s{animation:rs-rp-dangle calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-branch-rest .rs-rp-s{animation-delay:calc(-4.4s / var(--rs-speed))}
.rs-rp-b-branch-rest .rs-rp-ear{animation:rs-rp-twitch calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-branch-rest .rs-rp-ta,.rs-rp-b-branch-rest .rs-rp-tb{animation:rs-rp-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-walk .rs-rp-h{animation:rs-rp-wh calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-k{animation:rs-rp-wk calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-q{animation:rs-rp-wq calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-s{animation:rs-rp-ws calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-e{animation:rs-rp-we calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-w{animation:rs-rp-ww calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-s,.rs-rp-b-walk .rs-rp-e,.rs-rp-b-walk .rs-rp-w{animation-delay:calc(-1.162s / var(--rs-speed))}
.rs-rp-b-walk .rs-rp-far .rs-rp-h,.rs-rp-b-walk .rs-rp-far .rs-rp-k,.rs-rp-b-walk .rs-rp-far .rs-rp-q{animation-delay:calc(-.7s / var(--rs-speed))}
.rs-rp-b-walk .rs-rp-far .rs-rp-s,.rs-rp-b-walk .rs-rp-far .rs-rp-e,.rs-rp-b-walk .rs-rp-far .rs-rp-w{animation-delay:calc(-.462s / var(--rs-speed))}
.rs-rp-b-walk .rs-rp-ground{animation:rs-rp-ground calc(1.4s / var(--rs-speed)) linear infinite}
.rs-rp-b-walk .rs-rp-head,.rs-rp-b-walk .rs-rp-back{animation:rs-rp-waddle calc(1.4s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-walk .rs-rp-ta,.rs-rp-b-walk .rs-rp-tb{animation:rs-rp-sway calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-rp-b-branch-rest .rs-rp-back{animation:rs-rp-breath calc(2.5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rp-rise{0%,9%,96%,100%{transform:rotate(0deg)}14%,89%{transform:translateY(1px) rotate(-3deg)}32%{transform:translate(-2px,-5.4px) rotate(88deg)}39%,70%{transform:translate(-2px,-5px) rotate(86deg)}55%{transform:translate(-2px,-5px) rotate(85deg)}}
@keyframes rs-rp-turn{0%,11%,90%,100%{transform:scaleY(1)}33%,70%{transform:scaleY(1.8)}}
@keyframes rs-rp-level{0%,9%,96%,100%{transform:rotate(0deg)}14%,89%{transform:rotate(3deg)}32%{transform:translate(1.2px,10.4px) rotate(-88deg)}39%,70%{transform:translate(1.2px,10.4px) rotate(-86deg)}55%{transform:translate(1.2px,10.4px) rotate(-82deg)}}
@keyframes rs-rp-h{0%,9%,96%,100%{transform:translateY(0px) rotate(35deg)}14%,89%{transform:translateY(1px) rotate(39deg)}32%,39%,55%,70%{transform:translateY(-2.6px) rotate(21deg)}}
@keyframes rs-rp-k{0%,9%,96%,100%{transform:rotate(-70deg)}14%,89%{transform:rotate(-79deg)}32%,39%,55%,70%{transform:rotate(-41deg)}}
@keyframes rs-rp-q{0%,9%,96%,100%{transform:rotate(125deg)}14%,89%{transform:rotate(129deg)}32%,39%,55%,70%{transform:rotate(111deg)}}
@keyframes rs-rp-p1{0%,11%,90%,100%{transform:translate(0,0)}33%,70%{transform:translate(8px,5px)}}
@keyframes rs-rp-p2{0%,11%,90%,100%{transform:translate(0,0)}33%,70%{transform:translate(4px,-9px)}}
@keyframes rs-rp-s1{0%,9%,96%,100%{transform:rotate(-24deg);animation-timing-function:ease-in-out}14%{transform:rotate(-30deg)}17%{transform:rotate(-31deg)}22%{transform:rotate(-28deg)}30%{transform:rotate(-64deg)}35%,74%{transform:rotate(-24deg)}43%,67%{transform:rotate(26deg);animation-timing-function:ease-in-out}55%{transform:rotate(34deg);animation-timing-function:ease-in-out}79%{transform:rotate(-24deg)}84%{transform:rotate(-40deg)}89%{transform:rotate(-31deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-e1{0%,9%,96%,100%{transform:rotate(53deg);animation-timing-function:ease-in-out}14%{transform:rotate(74deg)}17%{transform:rotate(71deg)}22%{transform:rotate(28deg)}30%,79%{transform:rotate(40deg)}35%,74%{transform:rotate(66deg)}43%,67%{transform:rotate(43deg)}55%{transform:rotate(44deg)}84%{transform:rotate(76deg)}89%{transform:rotate(73deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-w1{0%,9%,96%,100%{transform:rotate(61deg);animation-timing-function:ease-in-out}14%{transform:rotate(49deg)}17%{transform:rotate(42deg)}22%{transform:rotate(10deg)}30%,79%{transform:rotate(8deg)}35%,74%{transform:rotate(22deg)}43%,55%,67%{transform:rotate(14deg)}84%{transform:rotate(25deg)}89%{transform:rotate(50deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-s2{0%,9%,96%,100%{transform:rotate(-26deg);animation-timing-function:ease-in-out}14%{transform:rotate(-31deg)}17%{transform:rotate(-27deg)}22%{transform:rotate(-44deg)}30%{transform:rotate(-102deg)}35%,74%{transform:rotate(-146deg)}43%,67%{transform:rotate(-204deg);animation-timing-function:ease-in-out}55%{transform:rotate(-206deg);animation-timing-function:ease-in-out}79%{transform:rotate(-62deg)}84%{transform:rotate(-38deg)}89%{transform:rotate(-33deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-e2{0%,9%,96%,100%{transform:rotate(53deg);animation-timing-function:ease-in-out}14%{transform:rotate(68deg)}17%{transform:rotate(53deg)}22%{transform:rotate(22deg)}30%,79%{transform:rotate(-28deg)}35%,74%{transform:rotate(-68deg)}43%,67%{transform:rotate(-39deg)}55%{transform:rotate(-43deg)}84%{transform:rotate(62deg)}89%{transform:rotate(71deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-w2{0%,9%,96%,100%{transform:rotate(64deg);animation-timing-function:ease-in-out}14%{transform:rotate(56deg)}17%{transform:rotate(55deg)}22%{transform:rotate(8deg)}30%,79%{transform:rotate(4deg)}35%,74%{transform:rotate(-22deg)}43%,55%,67%{transform:rotate(-13deg)}84%{transform:rotate(36deg)}89%{transform:rotate(55deg);animation-timing-function:ease-in-out}}
@keyframes rs-rp-t0{0%,11%,90%,100%{transform:rotate(14deg)}31%,70%{transform:rotate(-36deg)}}
@keyframes rs-rp-tb{0%,11%,90%,100%{transform:translateX(3.1px) rotate(-1.2deg)}31%,70%{transform:translateX(3.1px) rotate(-6.2deg)}}
@keyframes rs-rp-blink{0%,46%,51.5%,100%{transform:translateY(0) scaleY(1)}48%,49%{transform:translateY(1.2px) scaleY(.2)}}
@keyframes rs-rp-wh{0%,100%{transform:rotate(50deg)}16%{transform:rotate(45deg)}33%{transform:rotate(35deg)}50%{transform:rotate(21deg)}66%{transform:rotate(5deg)}76%{transform:rotate(30deg)}88%{transform:rotate(63deg)}}
@keyframes rs-rp-wk{0%,66%,100%{transform:rotate(-56deg)}16%,50%{transform:rotate(-66deg)}33%{transform:rotate(-70deg)}76%{transform:rotate(-94deg)}88%{transform:rotate(-99deg)}}
@keyframes rs-rp-wq{0%,100%{transform:rotate(95deg)}16%{transform:rotate(111deg)}33%{transform:rotate(125deg)}50%{transform:rotate(135deg)}66%{transform:rotate(140deg)}76%{transform:rotate(133deg)}88%{transform:rotate(118deg)}}
@keyframes rs-rp-ws{0%,100%{transform:rotate(1deg)}16%{transform:rotate(-14deg)}33%{transform:rotate(-26deg)}50%{transform:rotate(-34deg)}66%{transform:rotate(-37deg)}76%{transform:rotate(-53deg)}88%{transform:rotate(-32deg)}}
@keyframes rs-rp-we{0%,66%,100%{transform:rotate(36deg)}16%,50%{transform:rotate(48deg)}33%{transform:rotate(52deg)}76%{transform:rotate(80deg)}88%{transform:rotate(84deg)}}
@keyframes rs-rp-ww{0%,100%{transform:rotate(53deg)}16%{transform:rotate(56deg)}33%{transform:rotate(64deg)}50%{transform:rotate(76deg)}66%{transform:rotate(91deg)}76%{transform:rotate(43deg)}88%{transform:rotate(29deg)}}
@keyframes rs-rp-waddle{0%,100%{transform:rotate(-2deg)}25%,75%{transform:translateY(-1.5px)}50%{transform:rotate(2deg)}}
@keyframes rs-rp-sway{0%,100%{transform:translateX(3.1px) rotate(-2deg)}50%{transform:translateX(3.1px) rotate(-1deg)}}
@keyframes rs-rp-breath{0%,100%{transform:translateY(0) scaleY(1)}45%{transform:scaleY(1.07)}}
@keyframes rs-rp-dangle{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes rs-rp-hang{0%,100%{transform:translateX(3.1px) rotate(7deg)}50%{transform:translateX(3.1px) rotate(5.4deg)}}
@keyframes rs-rp-twitch{0%,62%,70%,100%{transform:rotate(0)}64%{transform:rotate(9deg)}67%{transform:rotate(-3deg)}}
@keyframes rs-rp-ground{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-22.42}}
`;

const PAW = "M4 0V5.5C4 8.2 2.6 8.8 .8 8.6C-2 8.3 -3.6 5.5 -4 1V0A4 4 0 0 1 4 0Z";

// The tail, from the root to the dark tip: twelve rings, each hanging on the one before.
const RING = "M-1.2 -6H3.4V6H-1.2Z";
const TAIL = (
  <g className="rs-rp-t0">
    <path className="rs-rp-pale" d="M-1 -3Q1.4 -5 3.4 -5.3V5.3Q1.4 5 -1 3Z" />
    <g className="rs-rp-ta">
      <path className="rs-rp-ring" d="M-1.2 -5.3L3.4 -6V6L-1.2 5.3Z" />
      <g className="rs-rp-ta">
        <path className="rs-rp-pale" d={RING} />
        <g className="rs-rp-ta">
          <path className="rs-rp-ring" d={RING} />
          <g className="rs-rp-tb">
            <path className="rs-rp-pale" d={RING} />
            <g className="rs-rp-tb">
              <path className="rs-rp-ring" d={RING} />
              <g className="rs-rp-tb">
                <path className="rs-rp-pale" d={RING} />
                <g className="rs-rp-tb">
                  <path className="rs-rp-ring" d={RING} />
                  <g className="rs-rp-tb">
                    <path className="rs-rp-pale" d={RING} />
                    <g className="rs-rp-tb">
                      <path className="rs-rp-ring" d={RING} />
                      <g className="rs-rp-tb">
                        <path className="rs-rp-pale" d="M-1.2 -6L3.4 -5V5L-1.2 6Z" />
                        <g className="rs-rp-tb">
                          <path
                            className="rs-rp-ring"
                            d="M-1.2 -5C2 -5 5.4 -3 5.4 0C5.4 3 2 5 -1.2 5Z"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const BELLY = "M24 69.5C24.2 74.2 28.2 79 35 79H52C60 79 66 75 66 68C60 72.6 36 72.5 24 69.5Z";

// The left half of what is on both sides of the head: the ear, behind the face, and its markings.
const EAR = (
  <>
    <path
      className="rs-rp-f"
      d="M-15.4 -3C-17.6 -10 -17.8 -16 -16.6 -20.4Q-15.8 -22.6 -13.6 -21.4C-9 -19 -5 -15.4 -2.6 -10.6Z"
    />
    <path
      className="rs-rp-lt"
      d="M-13.8 -6C-15.4 -11 -15.6 -15 -14.8 -18.6C-11.4 -17 -8 -14 -5.8 -10Z"
    />
  </>
);

const SIDE = (
  <>
    <path
      className="rs-rp-lt"
      d="M-15.3 1C-13 -.8 -11 .6 -10.4 3.6C-10 6.4 -10.4 8 -11 8.8C-12.4 8 -13.4 7 -14 5.8L-16 3.7Z"
    />
    <path
      className="rs-rp-mk"
      d="M-9.6 1.6C-8 .8 -6 1.6 -5.6 3.4C-5.4 7 -5.6 9.4 -7 11.8C-9 11.4 -10.4 10.4 -11.2 9.8C-10.4 7 -10 4 -9.6 1.6Z"
    />
    <ellipse className="rs-rp-lt" cx="-7" cy="-5" rx="3.2" ry="2" />
    <circle className="rs-rp-eye" cx="-7.4" cy="0" r="2.3" />
    <path className="rs-rp-lash" d="M-10 -.6Q-7.4 2.2 -4.8 -.6" />
  </>
);

// A hind leg and a foreleg, each a chain of two bones and a paw. Drawn once for each side.
const HIND = (
  <g className="rs-rp-h">
    <path className="rs-rp-rest rs-rp-hem" d="M0 9V28" />
    <path className="rs-rp-th" d="M0 0V11" />
    <path className="rs-rp-fold" d="M-6 5C-7 0 -4 -5.4 0 -6" />
    <g transform="translate(0 11)">
      <g className="rs-rp-k">
        <path className="rs-rp-sh" d="M0 0V11" />
        <g transform="translate(0 11)">
          <path className="rs-rp-solid rs-rp-q" d={PAW} />
        </g>
      </g>
    </g>
  </g>
);

const FORE = (
  <g className="rs-rp-p">
    <g className="rs-rp-s">
      <path className="rs-rp-rest rs-rp-hem" d="M0 13V30" />
      <path className="rs-rp-up" d="M0 0V12" />
      <path className="rs-rp-fold" d="M4.5 6V0C4.5 -3 2.6 -4.5 0 -4.5" />
      <g transform="translate(0 12)">
        <g className="rs-rp-e">
          <path className="rs-rp-sh" d="M0 0V12" />
          <g transform="translate(0 12)">
            <path className="rs-rp-solid rs-rp-w" d={PAW} />
          </g>
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <g transform="translate(1.6 4.4) scale(.95)">
    <g className="rs-rp-scene">
      <g className="rs-rp-b">
        <g transform="translate(62 62)">{TAIL}</g>
      </g>
      <g className="rs-rp-far" transform="translate(50.4 70)">
        {HIND}
      </g>
      <g className="rs-rp-b">
        <g className="rs-rp-far" transform="translate(30 66.5)">
          {FORE}
        </g>
      </g>
      <g className="rs-rp-rest">
        <path
          className="rs-rp-bough"
          d="M3 78Q50 74.6 97 78Q100 78.4 100 82.4Q100 86.8 97 87Q50 83.4 3 87Q0 86.8 0 82.4Q0 78.4 3 78Z"
        />
        <path className="rs-rp-bark" d="M5 82.6L12 82.2M42 81.4H47.5M82 81.4L90 82" />
      </g>
      <path className="rs-rp-ground" d="M2 94.6H98" />
      <g className="rs-rp-b">
        <g className="rs-rp-back">
          <path
            className="rs-rp-f"
            d="M28 61C32 57 41 56.5 51 57C60 57.5 66 61 66 68C66 75 60 79 52 79H35C28 79 24 74 24 69C24 66 25.6 63.4 28 61Z"
          />
          <g className="rs-rp-limb">
            <path className="rs-rp-solid" d={BELLY} />
            <g className="rs-rp-belly">
              <path className="rs-rp-solid" d={BELLY} />
              <path className="rs-rp-fold" d="M38 72C46 72.6 50 72.4 54 72.2" />
            </g>
          </g>
        </g>
      </g>
      <g className="rs-rp-limb" transform="translate(57.4 70)">
        {HIND}
      </g>
      <g className="rs-rp-b">
        <g className="rs-rp-limb" transform="translate(35 66.5)">
          {FORE}
        </g>
        <g transform="translate(21 54)">
          <g className="rs-rp-head">
            {EAR}
            <g transform="scale(-1 1)">
              <g className="rs-rp-ear">{EAR}</g>
            </g>
            <path
              className="rs-rp-face"
              d="M0 -12.4C9 -12.4 15.6 -7.4 16.4 .4L17.4 4L14.6 6.6C12 10.6 7 13 0 13C-7 13 -12 10.6 -14.6 6.6L-17.4 4L-16.4 .4C-15.6 -7.4 -9 -12.4 0 -12.4Z"
            />
            {SIDE}
            <g transform="scale(-1 1)">{SIDE}</g>
            <ellipse className="rs-rp-lt" cx="0" cy="7" rx="6.4" ry="5.2" />
            <path className="rs-rp-nose" d="M-2.6 3.4Q0 2.2 2.6 3.4Q2.4 6 0 6.6Q-2.4 6 -2.6 3.4Z" />
            <path className="rs-rp-ln" d="M0 6.6V7.8M-3 8Q-1.4 9.8 0 7.8Q1.4 9.8 3 8" />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Red panda spinner. You can pick a behavior (standing up / resting on a branch / walking) and a morph
 * (Chinese / Himalayan red panda).
 */
export function RedPandaSpinner(props: AnimalSpinnerProps<RedPandaMorph, RedPandaBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="red-panda"
      prefix="rp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
