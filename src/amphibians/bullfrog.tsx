import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// American bullfrog (Lithobates catesbeianus). Spec: specs/119-bullfrog/spec.md
//
// Seen from the side, facing right, the far eye showing behind the near one. A male: yellow throat, eardrum larger
// than the eye.
// Behaviors: call (it floats, the throat swells with every note while the mouth stays shut, and rings run over the
// water) / leap (on land; the view follows it and the ground passes below).
// The inner <svg> is a clip that ends at the water in call; the wave line lies over its edge.
// Morphs: colors that occur in nature. The outline is the same for all.

/** Species metadata. */
export const BULLFROG_INFO = {
  id: "bullfrog",
  group: "amphibians",
  nameJa: "ウシガエル",
  nameEn: "American bullfrog",
  scientificName: "Lithobates catesbeianus",
  behaviors: [
    {
      id: "call",
      nameJa: "鳴く",
      nameEn: "Call",
      descriptionJa:
        "オスが水面に浮かび、ウシのような低い声で鳴く。口は閉じたままで、声を出すたびに黄色いのどがふくらみ、水面に小さな波が広がる。",
      descriptionEn:
        "A male floats on the water and calls in a deep voice like that of a bull. His mouth stays shut: the yellow throat swells with every note and sends small waves over the water.",
      cycleSeconds: 6,
    },
    {
      id: "leap",
      nameJa: "ジャンプ",
      nameEn: "Leap",
      descriptionJa:
        "体の前を起こし、長い後ろあしで地面をけって跳ぶ。空中では後ろあしをまっすぐ伸ばし、前あしから着地する。",
      descriptionEn:
        "It raises the front of its body and pushes off with its long hind legs. In the air they are stretched out behind, and it lands on its front legs.",
      cycleSeconds: 3.2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "brown", nameJa: "茶色", nameEn: "Brown" },
    { id: "blue", nameJa: "ブルー（アザンティック）", nameEn: "Blue (Axanthic)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "119-bullfrog",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BullfrogMorph = (typeof BULLFROG_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BullfrogBehavior = (typeof BULLFROG_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "brown", "blue", "albino"] as const;
const BEHAVIORS = ["call", "leap"] as const;

const PALETTE: Palette<
  | "body"
  | "lip"
  | "spot"
  | "throat"
  | "belly"
  | "edge"
  | "rim"
  | "ear"
  | "eye"
  | "pupil"
  | "glint"
  | "water"
  | "ripple"
  | "ground"
> = {
  color: {
    body: "#6f9440",
    lip: "#e3e3b0",
    spot: "#4d6630",
    throat: "#f5d04a",
    belly: "#e9e2b4",
    edge: "#47602a",
    rim: "#d0a127",
    ear: "#6b6a36",
    eye: "#edbd3e",
    pupil: "#1d1a14",
    glint: "#ffffff",
    water: "#7fbccb",
    ripple: "#d8f0f5",
    ground: "#b89f70",
  },
  mono: {
    body: "ink",
    lip: "ink",
    spot: "ink",
    throat: "ink",
    belly: "ink",
    edge: "paper",
    rim: "paper",
    ear: "ink",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    water: "ink",
    ripple: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "throat",
  morphs: {
    brown: {
      color: {
        body: "#93703f",
        lip: "#e0d6a4",
        spot: "#5e4322",
        edge: "#553c1f",
        rim: "#b98a35",
        ear: "#5d4327",
      },
    },
    blue: {
      color: {
        body: "#4c8fc2",
        lip: "#dfe8e2",
        spot: "#33566b",
        belly: "#d9e4e2",
        edge: "#315a70",
        ear: "#3f6f8a",
        eye: "#c9c56a",
      },
    },
    albino: {
      color: {
        body: "#f0d275",
        lip: "#f8e7a8",
        spot: "#dfb75a",
        throat: "#fbeeb0",
        belly: "#fbf1d2",
        edge: "#b98f3d",
        rim: "#d9bb62",
        ear: "#a683a6",
        eye: "#e5533f",
        pupil: "#8f1d1a",
      },
    },
  },
};

const CSS = `
.rs-bu-g{fill:var(--rs-body)}
.rs-bu-lip{fill:var(--rs-lip)}
.rs-bu-belly{fill:var(--rs-belly)}
.rs-bu-bag{fill:var(--rs-throat);stroke:var(--rs-rim);stroke-width:1.8;transform-origin:66px 57px}
.rs-bu-ln,.rs-bu-l,.rs-bu-spot,.rs-bu-fold,.rs-bu-w,.rs-bu-gr{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-bu-ln{stroke:var(--rs-edge);stroke-width:1.6}
.rs-bu-l{stroke:var(--rs-body);stroke-width:7}
.rs-bu-toe{stroke-width:3.4}
.rs-bu-ua{stroke-width:9}
.rs-bu-far .rs-bu-l{stroke:var(--rs-spot)}
.rs-bu-far .rs-bu-g{fill:var(--rs-spot)}
.rs-bu-far .rs-bu-spot,.rs-bu-far .rs-bu-ln{display:none}
.rs-bu-spot{stroke:var(--rs-spot);stroke-width:3.6}
.rs-bu-fold{stroke:var(--rs-spot);stroke-width:1.6}
.rs-bu-ear{fill:var(--rs-ear);stroke:var(--rs-edge);stroke-width:1.5}
.rs-bu-dot{fill:var(--rs-edge)}
.rs-bu-eye{fill:var(--rs-eye)}
.rs-bu-pupil{fill:var(--rs-pupil)}
.rs-bu-glint{fill:var(--rs-glint)}
.rs-bu-lid{opacity:0}
.rs-bu-pool{fill:var(--rs-water);opacity:0}
[data-variant=color] .rs-bu-pool{opacity:1}
.rs-bu-w{stroke:var(--rs-ripple);stroke-width:1.7}
.rs-bu-gr{stroke:var(--rs-ground);stroke-width:2.6;stroke-dasharray:24 12 8 16}
.rs-bu-z{transform:translate(-1px,-5px)}
.rs-bu-b-call .rs-bu-dry{display:none}
.rs-bu-b-leap .rs-bu-wet{display:none}
.rs-bu-b-leap .rs-bu-cut{overflow:visible}
.rs-bu-b-call .rs-bu-th{transform:rotate(12deg)}
.rs-bu-b-call .rs-bu-s{transform:rotate(-27deg)}
.rs-bu-b-leap .rs-bu-z{transform:translate(20px,38px) scale(.56)}
.rs-bu-b-leap .rs-bu-bag{transform:translateY(-7px) scale(.9,.62)}
.rs-bu-k,.rs-bu-th{transform-origin:18px 62px}
.rs-bu-s{transform-origin:45px 60.5px}
.rs-bu-f{transform-origin:4.8px 72.5px}
.rs-bu-u{transform-origin:60px 60px}
.rs-bu-e{transform-origin:49px 72px}
.rs-bu-h{transform-origin:61px 81px}
.rs-bu-d{transform-origin:52px 50px}
.rs-bu-t{transform-origin:30px 77px}
.rs-bu-r{transform:scale(.75);transform-origin:70px 74px}
.rs-bu-r2,.rs-bu-r3{opacity:0}
.rs-bu-b-call .rs-bu-bag{animation:rs-bu-note calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-call .rs-bu-t{animation:rs-bu-lung calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-call .rs-bu-d{animation:rs-bu-nod calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-call .rs-bu-r{animation:rs-bu-ring calc(6s / var(--rs-speed)) ease-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-bu-b-call .rs-bu-r2{animation-delay:calc(-4.8s / var(--rs-speed))}
.rs-bu-b-call .rs-bu-r3{animation-delay:calc(-3.3s / var(--rs-speed))}
.rs-bu-b-call .rs-bu-o{animation:rs-bu-duck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-call .rs-bu-lid{animation:rs-bu-blink calc(6s / var(--rs-speed)) linear infinite}
.rs-bu-b-call .rs-bu-calm{animation:rs-bu-sway calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-bag{animation:rs-bu-gulp calc(.8s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bu-sway{0%,100%{transform:translateX(0)}50%{transform:translateX(1px)}}
@keyframes rs-bu-gulp{0%,100%{transform:translateY(-7px) scale(.9,.62)}50%{transform:translateY(-6px) scale(.91,.65)}}
@keyframes rs-bu-duck{0%,53%,75%,100%{transform:translateY(0)}61%,68%{transform:translateY(4px)}}
@keyframes rs-bu-note{0%,3%,22%,28%,47%,53%,98%,100%{transform:translateY(0) scale(1,1)}9%,14%,34%,39%,59%,89%{transform:translateY(-7px) scale(.9,.62)}}
@keyframes rs-bu-lung{0%,3%,22%,28%,47%,53%,98%,100%{transform:scaleY(1)}9%,14%,34%,39%,59%,89%{transform:scaleY(1.09)}}
@keyframes rs-bu-nod{0%,3%,22%,28%,47%,53%,98%,100%{transform:translateY(0) rotate(0)}9%,14%,34%,39%,59%,89%{transform:translateY(1.5px) rotate(1.5deg)}}
@keyframes rs-bu-ring{0%{transform:scale(.5);opacity:0}3%,26%{opacity:1}46%,100%{transform:scale(1);opacity:0}}
@keyframes rs-bu-blink{0%,61%,69.01%,100%{opacity:0}61.01%,69%{opacity:1}}
.rs-bu-b-leap .rs-bu-x{animation:rs-bu-l-x calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-y{animation:rs-bu-l-y calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-k{animation:rs-bu-l-k calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-d{animation:rs-bu-l-d calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-gr{animation:rs-bu-l-g calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-th{animation:rs-bu-l-th calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-s{animation:rs-bu-l-s calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-f{animation:rs-bu-l-f calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-u{animation:rs-bu-l-u calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-e{animation:rs-bu-l-e calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-h{animation:rs-bu-l-h calc(3.2s / var(--rs-speed)) linear infinite}
.rs-bu-b-leap .rs-bu-o{animation:rs-bu-l-o calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bu-b-leap .rs-bu-lid{animation:rs-bu-l-b calc(3.2s / var(--rs-speed)) linear infinite}
@keyframes rs-bu-l-x{0%,12%,80.7%,100%{transform:translate(0px)}26%{transform:translate(-5px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}38.7%{transform:translate(16.8px);animation-timing-function:cubic-bezier(.33,.67,.67,1)}50%{transform:translate(36px)}64%{transform:translate(36px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}69.5%{transform:translate(24.1px);animation-timing-function:cubic-bezier(.33,.67,.67,1)}}
@keyframes rs-bu-l-y{0%,12%,78%,100%{transform:translateY(0px)}26%{transform:translateY(5.5px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}50%{transform:translateY(-36px);animation-timing-function:cubic-bezier(.33,.67,.67,1)}54.7%{transform:translateY(-44.2px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}64%{transform:translateY(-13px);animation-timing-function:cubic-bezier(.33,.67,.67,1)}67.5%{transform:translateY(-9px)}71%{transform:translateY(-8.5px)}}
@keyframes rs-bu-l-k{0%,12%,78%,100%{transform:rotate(0deg)}26%{transform:rotate(3deg)}36%{transform:rotate(-14deg)}58%,68%{transform:rotate(14deg)}}
@keyframes rs-bu-l-d{0%,12%,82%,100%{transform:rotate(0deg)}36%{transform:rotate(5deg)}64%{transform:rotate(-7deg)}74%{transform:rotate(3deg)}}
@keyframes rs-bu-l-g{0%{transform:translate(0px)}38.7%{transform:translate(0px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}50%{transform:translate(-36.2px)}64%{transform:translate(-126.3px);animation-timing-function:cubic-bezier(.33,.67,.67,1)}80.7%,100%{transform:translate(-180px)}}
@keyframes rs-bu-l-th{0%,12%,78%,100%{transform:rotate(0deg)}16%{transform:rotate(-4deg)}24%{transform:rotate(-38deg)}27%{transform:rotate(-37deg)}29%{transform:rotate(-26deg)}34%{transform:rotate(38deg)}37%{transform:rotate(68deg)}40%{transform:rotate(90deg)}42%,70%{transform:rotate(102deg)}46%{transform:rotate(119deg)}48%{transform:rotate(129deg)}50%{transform:rotate(145deg)}57%{transform:rotate(141deg)}65%{transform:rotate(148deg)}67%{transform:rotate(135deg)}72%{transform:rotate(66deg)}75%{transform:rotate(4deg)}}
@keyframes rs-bu-l-s{0%,16%,78%,100%{transform:rotate(0deg)}24%,27%{transform:rotate(8deg)}29%{transform:rotate(7deg)}34%{transform:rotate(-8deg)}37%{transform:rotate(-22deg)}40%{transform:rotate(-39deg)}42%{transform:rotate(-52deg)}46%{transform:rotate(-83deg)}48%{transform:rotate(-105deg)}50%{transform:rotate(-138deg)}57%{transform:rotate(-130deg)}65%{transform:rotate(-98deg)}67%{transform:rotate(-77deg)}70%{transform:rotate(-47deg)}72%{transform:rotate(-27deg)}75%{transform:rotate(-7deg)}}
@keyframes rs-bu-l-f{0%,12%,75%,100%{transform:rotate(0deg)}16%{transform:rotate(2deg)}24%{transform:rotate(19deg)}27%{transform:rotate(18deg)}29%{transform:rotate(12deg)}34%{transform:rotate(-18deg)}37%,40%{transform:rotate(-27deg)}42%{transform:rotate(-23deg)}46%{transform:rotate(-4deg)}48%{transform:rotate(11deg)}50%{transform:rotate(33deg)}57%{transform:rotate(57deg)}65%{transform:rotate(25deg)}67%{transform:rotate(-29deg)}70%{transform:rotate(-49deg)}72%{transform:rotate(-43deg)}}
@keyframes rs-bu-l-u{0%,16%,78%,100%{transform:rotate(0deg)}23%{transform:rotate(-10deg)}27%{transform:rotate(-11deg)}30%{transform:rotate(-2deg)}34%{transform:rotate(-8deg)}43%{transform:rotate(12deg)}50%{transform:rotate(11deg)}57%{transform:rotate(-40deg)}64%{transform:rotate(-85deg)}65%{transform:rotate(-55deg)}66%{transform:rotate(-38deg)}68%{transform:rotate(-17deg)}73%{transform:rotate(-12deg)}75%{transform:rotate(-5deg)}}
@keyframes rs-bu-l-e{0%,12%,78%,100%{transform:rotate(0deg)}16%{transform:rotate(-6deg)}23%{transform:rotate(-27deg)}27%{transform:rotate(-28deg)}30%{transform:rotate(-10deg)}34%{transform:rotate(55deg)}43%{transform:rotate(15deg)}50%{transform:rotate(12deg)}57%{transform:rotate(23deg)}64%{transform:rotate(73deg)}65%{transform:rotate(26deg)}66%{transform:rotate(7deg)}68%{transform:rotate(-5deg)}73%{transform:rotate(10deg)}75%{transform:rotate(6deg)}}
@keyframes rs-bu-l-h{0%,12%,78%,100%{transform:rotate(0deg)}16%{transform:rotate(5deg)}23%{transform:rotate(34deg)}27%{transform:rotate(36deg)}30%,65%{transform:rotate(15deg)}34%{transform:rotate(-33deg)}43%{transform:rotate(35deg)}50%{transform:rotate(24deg)}57%{transform:rotate(50deg)}64%{transform:rotate(-2deg)}66%{transform:rotate(17deg)}68%{transform:rotate(8deg)}73%{transform:rotate(-5deg)}75%{transform:rotate(-4deg)}}
@keyframes rs-bu-l-o{0%,26%,72%,100%{transform:translateY(0)}33%,66%{transform:translateY(4px)}}
@keyframes rs-bu-l-b{0%,33%,66.01%,100%{opacity:0}33.01%,66%{opacity:1}}
`;

const RING = "M43 74A27 11 0 0 0 97 74M52 74A18 7 0 0 0 88 74";

const LEG = (
  <g className="rs-bu-th">
    <g className="rs-bu-s">
      <g className="rs-bu-f rs-bu-dry">
        <path className="rs-bu-l" d="M4.8 72.5L25 80" />
        <path className="rs-bu-g" d="M24 79L41 78.5L43 82L40 85L34 87L28 87Z" />
        <path
          className="rs-bu-l rs-bu-toe"
          d="M25 80L48 78M25 80L50 82M25 80L47 85.5M25 80L39 88M25 80L30 88.5"
        />
      </g>
    </g>
    <path
      className="rs-bu-g"
      d="M18 52C29 50 38 52 46 55A5.6 5.6 0 0 1 46 66C39 70 28 72 18 72A10 10 0 0 1 18 52Z"
    />
    <path
      className="rs-bu-ln"
      d="M22 52.4C31 51.4 39 53 46 55A5.6 5.6 0 0 1 46 66C40 69.4 33 70.8 27 71.6"
    />
    <g className="rs-bu-s">
      <path
        className="rs-bu-g"
        d="M43.4 55.8A5 5 0 0 1 46.7 65.2C35 72 20 76.6 6.2 76.7A4.3 4.3 0 0 1 3.4 68.4C16 64 29 57.6 43.4 55.8Z"
      />
      <path className="rs-bu-ln" d="M39 57.3C28 59.6 17 64.8 6 68.6M8 76.6C21 76.2 34 72.8 44 67" />
      <path className="rs-bu-spot" d="M32 62.4L34.4 67.6M19.5 67.4L21.2 72" />
    </g>
  </g>
);

const ARM = (
  <g className="rs-bu-u rs-bu-dry">
    <g className="rs-bu-e">
      <path className="rs-bu-l" d="M49 72L61 81" />
      <path
        className="rs-bu-l rs-bu-toe rs-bu-h"
        d="M61 81L72 79.5M61 81L73 83.5M61 81L69 87.5M61 81L62 88.5"
      />
    </g>
    <path className="rs-bu-l rs-bu-ua" d="M60 60L49 72" />
  </g>
);

const ART = (
  <g className="rs-bu-z">
    <g className="rs-bu-wet">
      <ellipse className="rs-bu-pool" cx="51" cy="74" rx="49.5" ry="14" />
      <path className="rs-bu-w rs-bu-r" d={RING} />
      <path className="rs-bu-w rs-bu-r rs-bu-r2" d={RING} />
      <path className="rs-bu-w rs-bu-r rs-bu-r3" d={RING} />
    </g>
    <path className="rs-bu-gr rs-bu-dry" d="M-300 86H400" />
    <svg className="rs-bu-cut" width="100" height="73">
      <g className="rs-bu-x">
        <g className="rs-bu-y">
          <g className="rs-bu-far" transform="translate(5 -2)">
            <g className="rs-bu-k">
              {LEG}
              {ARM}
            </g>
          </g>
          <g className="rs-bu-k">
            <g className="rs-bu-t">
              <path
                className="rs-bu-g"
                d="M58 36C48 33 37 27 28 31C16 37 5 54 4 67C4 74 8 77 16 77C30 79.4 46 79.4 60 77C72 77 77 67 75.5 57L70 40Z"
              />
              <path
                className="rs-bu-belly"
                d="M75.5 57C77 67 72 77 60 77.4C52 79 45 79.2 38 79C50 74 57 65 59 56Z"
              />
              <path
                className="rs-bu-spot"
                d="M27 40L30 39M38 37L39.4 37.6M18 50L19 48.5M34 47L37 48M28 50L28.5 50"
              />
            </g>
            {ARM}
            <g className="rs-bu-d">
              <path className="rs-bu-bag" d="M50 54C43 60 42 79 57 79H85C99 79 102 63 91 50Z" />
              <g className="rs-bu-o">
                <circle className="rs-bu-g" cx="85" cy="31" r="7.5" />
                <circle className="rs-bu-eye" cx="86.5" cy="31" r="4.8" />
                <ellipse className="rs-bu-pupil" cx="87.8" cy="31.6" rx="2.9" ry="2.1" />
                <path
                  className="rs-bu-g"
                  d="M80 29.5C82 25 90 24.5 92.2 29.6C88 28.6 84 28.6 80 29.5Z"
                />
                <g className="rs-bu-lid">
                  <circle className="rs-bu-g" cx="86" cy="31" r="6" />
                  <path className="rs-bu-ln" d="M81.6 29.4C84.6 32 88 32 91 29.2" />
                </g>
              </g>
              <path
                className="rs-bu-g"
                d="M44 44C47 35 57 31 66 31C78 30 90 38 95 47C97 52 95 57 90 58C78 60 64 62 53 62.5C43 63 41 52 44 44Z"
              />
              <path
                className="rs-bu-lip"
                d="M95.6 51C84 54 70 55 59 56.5C55 57 53 56 51.5 54C52 57 54 59.5 58 60.6C70 61.5 80 60 90 58C94 57 96 54 95.6 50Z"
              />
              <path
                className="rs-bu-ln"
                d="M95 51C84 54 70 55 59 56.5C56 57 54 56 52.5 54.5M54 61C66 62 80 61 91 58.4"
              />
              <g className="rs-bu-o">
                <circle className="rs-bu-g" cx="69" cy="33" r="10" />
                <circle className="rs-bu-eye" cx="70" cy="32.8" r="7" />
                <ellipse className="rs-bu-pupil" cx="71" cy="33.4" rx="4.4" ry="3" />
                <circle className="rs-bu-glint" cx="73" cy="32" r="1.2" />
                <path className="rs-bu-g" d="M61 31.5C64 24 75 23 78.5 30.5C73 29 66 29 61 31.5Z" />
                <g className="rs-bu-lid">
                  <circle className="rs-bu-g" cx="70" cy="33" r="8" />
                  <path className="rs-bu-ln" d="M64 34.6C67.6 38 73 38 76.6 34.6" />
                </g>
              </g>
              <path
                className="rs-bu-fold"
                d="M60 36.5C52 33.5 43 37 42.4 46C42.2 51 43.6 55 47 58"
              />
              <circle className="rs-bu-ear" cx="52.5" cy="45.5" r="7.8" />
              <circle className="rs-bu-g" cx="52.5" cy="45.5" r="2.8" />
              <ellipse className="rs-bu-dot" cx="89" cy="44" rx="1.4" ry="1.1" />
            </g>
            {LEG}
          </g>
        </g>
      </g>
    </svg>
    <path
      className="rs-bu-w rs-bu-wet rs-bu-calm"
      d="M2 73C9 71.8 14 74.2 24 73.6S41 72 51 73S66 74.2 76 73S91 72.2 98.4 73M13 79H24M27 83.4H40"
    />
  </g>
);

/** American bullfrog spinner. You can pick a behavior (call / leap) and a morph (normal / brown / blue / albino). */
export function BullfrogSpinner(props: AnimalSpinnerProps<BullfrogMorph, BullfrogBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="bullfrog"
      prefix="bu"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
