import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Horse (Equus caballus). Spec: specs/076-horse/spec.md
//
// Seen from the side, facing right; in the gallop the view follows it and the ground passes below.
// Behaviors: gallop (four feet one after another, then all four in the air) / graze (muzzle in the grass).
// Morphs: six coat colors. The outline is the same for all of them.

/** Species metadata. */
export const HORSE_INFO = {
  id: "horse",
  group: "mammals",
  nameJa: "ウマ",
  nameEn: "Horse",
  scientificName: "Equus caballus",
  behaviors: [
    {
      id: "gallop",
      nameJa: "ギャロップ",
      nameEn: "Gallop",
      descriptionJa:
        "いちばん速い走り方。後ろ足、前足の順に4本の足を1本ずつ地面につき、そのあと4本とも宙に浮く瞬間がある。",
      descriptionEn:
        "Its fastest gait. The four feet strike the ground one after another, the hind feet first, and then there is a moment with all four in the air.",
      cycleSeconds: 2.4,
    },
    {
      id: "graze",
      nameJa: "草を食べる",
      nameEn: "Graze",
      descriptionJa:
        "頭を下げて草を食べる。自由に草を食べて暮らすウマは、1日の半分以上を食べて過ごす。",
      descriptionEn:
        "Lowers its head and eats grass. Free-ranging horses that graze spend more than half of the day feeding.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "bay", nameJa: "鹿毛", nameEn: "Bay" },
    { id: "chestnut", nameJa: "栗毛", nameEn: "Chestnut" },
    { id: "black", nameJa: "青毛", nameEn: "Black" },
    { id: "grey", nameJa: "芦毛", nameEn: "Grey" },
    { id: "palomino", nameJa: "月毛", nameEn: "Palomino" },
    { id: "pinto", nameJa: "駁毛", nameEn: "Pinto" },
  ],
  spec: "076-horse",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HorseMorph = (typeof HORSE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HorseBehavior = (typeof HORSE_INFO)["behaviors"][number]["id"];

const MORPHS = ["bay", "chestnut", "black", "grey", "palomino", "pinto"] as const;
const BEHAVIORS = ["gallop", "graze"] as const;

// far, shin: body and lower legs of the far side; far is the mouth too. nose: the muzzle. patch, saddle: the white of
// the pinto; the saddle crosses the back, so that it stays ink in mono, where it would cut the horse in two.
const PALETTE: Palette<
  | "body"
  | "far"
  | "mane"
  | "leg"
  | "shin"
  | "hoof"
  | "nose"
  | "patch"
  | "saddle"
  | "eye"
  | "glint"
  | "ground"
  | "grass"
> = {
  color: {
    body: "#a8602f",
    far: "#7f4522",
    mane: "#554347",
    leg: "#4d3c40",
    shin: "#67545a",
    hoof: "#85757a",
    nose: "#5d3d35",
    patch: "transparent",
    saddle: "transparent",
    eye: "#241613",
    glint: "#ffffff",
    ground: "#b9a77c",
    grass: "#6fa33c",
  },
  mono: {
    body: "ink",
    far: "ink",
    mane: "ink",
    leg: "ink",
    shin: "ink",
    hoof: "ink",
    nose: "ink",
    patch: "ink",
    saddle: "ink",
    eye: "paper",
    glint: "ink",
    ground: "ink",
    grass: "ink",
  },
  primary: "body",
  secondary: "mane",
  morphs: {
    chestnut: {
      color: {
        body: "#c4672d",
        far: "#97491d",
        mane: "#a4501f",
        leg: "var(--rs-body)",
        shin: "var(--rs-far)",
        nose: "#8a4a34",
      },
    },
    black: {
      color: {
        body: "#5b5868",
        far: "#474453",
        mane: "#403d4b",
        leg: "#4f4c5b",
        shin: "#474453",
        nose: "#403d4b",
        eye: "#17151b",
      },
    },
    grey: {
      color: {
        body: "#c3c6cc",
        far: "#959aa3",
        mane: "#8b9099",
        leg: "#8f949d",
        shin: "#747983",
        nose: "#6f727b",
      },
    },
    palomino: {
      color: {
        body: "#d9982f",
        far: "#ae7420",
        mane: "#f0dba9",
        leg: "var(--rs-body)",
        shin: "var(--rs-far)",
        nose: "#a8765a",
      },
    },
    pinto: {
      color: {
        body: "#8f5031",
        far: "#693820",
        mane: "#4d3a3b",
        leg: "#ebe0d0",
        shin: "#c9bba8",
        patch: "#ebe0d0",
        saddle: "#ebe0d0",
      },
      mono: { patch: "paper" },
    },
  },
};

// Without motion the horse stands, and in "graze" its head is down in the grass.
// "sink" holds one pose: the gallop runs lower, on bent legs, and without motion the feet are on the ground.
// A leg is hip (h) or shoulder (u), stifle or elbow (s, e), hock or knee (m, c) and fetlock (p, q), one in the other.
// All legs hang from points that do not rock with the trunk (k), so that a hoof on the ground keeps its speed.
// Both hind legs share one motion and both forelegs another; the delays (a1 to a4) make the order of the feet. The
// angles were solved from the timetable in the plan.
const CSS = `
.rs-hr-f{fill:var(--rs-body)}
.rs-hr-far .rs-hr-f{fill:var(--rs-far)}
.rs-hr-l{fill:none;stroke:var(--rs-leg);stroke-width:4.2;stroke-linecap:round}
.rs-hr-far .rs-hr-l{stroke:var(--rs-shin)}
.rs-hr-j{fill:var(--rs-leg)}
.rs-hr-far .rs-hr-j{fill:var(--rs-shin)}
.rs-hr-hf{fill:var(--rs-hoof);stroke:var(--rs-hoof);stroke-width:1.8;stroke-linejoin:round}
.rs-hr-ma{fill:var(--rs-mane)}
.rs-hr-no{fill:var(--rs-nose)}
.rs-hr-pa{fill:var(--rs-patch)}
.rs-hr-sa{fill:var(--rs-saddle)}
.rs-hr-ey{fill:var(--rs-eye)}
.rs-hr-gl{fill:var(--rs-glint)}
.rs-hr-ln,.rs-hr-gr,.rs-hr-gs{fill:none;stroke:var(--rs-far);stroke-linecap:round}
.rs-hr-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:16 8 5 3}
.rs-hr-gs{stroke:var(--rs-grass);stroke-width:1.5}
.rs-hr-cr{transform-origin:71px 85px}
.rs-hr-bi{transform-origin:20px 2px;transform:scale(0)}
.rs-hr-h{transform-origin:34px 42px}
.rs-hr-s{transform-origin:39px 50px}
.rs-hr-m{transform-origin:30.5px 65.5px}
.rs-hr-p{transform-origin:31px 78.5px}
.rs-hr-u,.rs-hr-n{transform-origin:60px 40px}
.rs-hr-e{transform-origin:57.5px 50.5px}
.rs-hr-c{transform-origin:59px 66px}
.rs-hr-q{transform-origin:59px 78.5px}
.rs-hr-a1 .rs-hr-h,.rs-hr-a3 .rs-hr-u{transform:rotate(-5deg)}
.rs-hr-a2 .rs-hr-h,.rs-hr-a4 .rs-hr-u{transform:rotate(9deg)}
.rs-hr-a2 .rs-hr-p,.rs-hr-a4 .rs-hr-q{transform:rotate(-9deg)}
.rs-hr-k{transform-origin:47px 41px}
.rs-hr-d{transform-origin:74.4px 20.2px}
.rs-hr-r{transform-origin:-1px -5px}
.rs-hr-t{transform:rotate(-80deg)}
.rs-hr-t1,.rs-hr-t2{transform:translateX(-7px) rotate(0)}
.rs-hr-w{transform:rotate(-96deg)}
.rs-hr-b-gallop .rs-hr-gs{display:none}
.rs-hr-b-gallop .rs-hr-z{transform:translateX(2px);animation:rs-hr-sink calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-gr{animation:rs-hr-pass calc(2.4s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-h{animation:rs-hr-h1 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-s{animation:rs-hr-h2 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-m{animation:rs-hr-h3 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-p{animation:rs-hr-h4 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-u{animation:rs-hr-f1 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-e{animation:rs-hr-f2 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-c{animation:rs-hr-f3 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-q{animation:rs-hr-f4 calc(.8s / var(--rs-speed)) linear infinite}
.rs-hr-b-gallop .rs-hr-a2 g{animation-delay:calc(-.664s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-a3 g{animation-delay:calc(-.56s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-a4 g{animation-delay:calc(-.408s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-k{animation:rs-hr-rock calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-gallop .rs-hr-n{animation:rs-hr-neck calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-gallop .rs-hr-t{animation:rs-hr-fly calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-gallop .rs-hr-t1{animation:rs-hr-wave calc(.8s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.65s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-t2{animation:rs-hr-wave calc(.8s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.5s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-w{animation:rs-hr-mane calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-gallop .rs-hr-w2{animation-delay:calc(-.65s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-w3{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-hr-b-gallop .rs-hr-w4{animation-delay:calc(-.35s / var(--rs-speed))}
.rs-hr-b-graze .rs-hr-z{transform:translateX(-4px)}
.rs-hr-b-graze .rs-hr-k{transform:rotate(3deg)}
.rs-hr-b-graze .rs-hr-n{transform:rotate(107deg);animation:rs-hr-dip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-d{transform:rotate(-66deg);animation:rs-hr-nip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-r{animation:rs-hr-ear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-bi{animation:rs-hr-bite calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-cr{animation:rs-hr-crop calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-w{transform:rotate(-150deg)}
.rs-hr-b-graze .rs-hr-t{animation:rs-hr-swish calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hr-b-graze .rs-hr-t1{animation:rs-hr-lash calc(3s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-2.85s / var(--rs-speed))}
.rs-hr-b-graze .rs-hr-t2{animation:rs-hr-lash calc(3s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-2.7s / var(--rs-speed))}
@keyframes rs-hr-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:384}}
@keyframes rs-hr-sink{0%,100%{transform:translate(2px,2.5px)}}
@keyframes rs-hr-h1{0%,100%{transform:rotate(-26.5deg)}4%{transform:rotate(-23.7deg)}8%{transform:rotate(-17.7deg)}16%{transform:rotate(-.9deg)}22%{transform:rotate(7deg)}23%{transform:rotate(9.2deg)}29%{transform:rotate(31.1deg)}36%{transform:rotate(34.6deg)}43%{transform:rotate(29deg)}51%{transform:rotate(13.2deg)}69%{transform:rotate(-45.5deg)}75%{transform:rotate(-55.2deg)}81%{transform:rotate(-54.4deg)}96%{transform:rotate(-29.5deg)}}
@keyframes rs-hr-h2{0%,100%{transform:rotate(-.3deg)}3%{transform:rotate(8.9deg)}6%{transform:rotate(14.4deg)}9%{transform:rotate(17.2deg)}23%{transform:rotate(16deg)}29%{transform:rotate(3.9deg)}54%{transform:rotate(67.9deg)}62%{transform:rotate(78.5deg)}68%{transform:rotate(76deg)}75%{transform:rotate(59.8deg)}91%{transform:rotate(1deg)}95%{transform:rotate(-5.7deg)}98%{transform:rotate(-4.8deg)}}
@keyframes rs-hr-h3{0%,100%{transform:rotate(0)}4%{transform:rotate(-11deg)}9%{transform:rotate(-17deg)}23%{transform:rotate(-16deg)}29%{transform:rotate(-4deg)}55%{transform:rotate(-70deg)}64%{transform:rotate(-79deg)}72%{transform:rotate(-68deg)}92%{transform:rotate(1deg)}97%{transform:rotate(6deg)}}
@keyframes rs-hr-h4{0%,100%{transform:rotate(27deg)}16%{transform:rotate(5deg)}25%{transform:rotate(29deg)}69%{transform:rotate(52deg)}}
@keyframes rs-hr-f1{0%,100%{transform:rotate(-10.1deg)}2%{transform:rotate(.4deg)}5%{transform:rotate(12.1deg)}8%{transform:rotate(20.6deg)}19%{transform:rotate(40.2deg)}21%{transform:rotate(41.6deg)}26%{transform:rotate(33.1deg)}32%{transform:rotate(50.6deg)}40%{transform:rotate(58.9deg)}45%{transform:rotate(56deg)}58%{transform:rotate(24.7deg)}64%{transform:rotate(13deg)}91%{transform:rotate(-20.7deg)}96%{transform:rotate(-22.7deg)}98%{transform:rotate(-18.7deg)}}
@keyframes rs-hr-f2{0%,100%{transform:rotate(-10.8deg)}2%{transform:rotate(-19.7deg)}5%{transform:rotate(-27.3deg)}8%{transform:rotate(-30.5deg)}14%{transform:rotate(-28.6deg)}21%{transform:rotate(-37.5deg)}25%{transform:rotate(-27.7deg)}26%{transform:rotate(-28.3deg)}32%{transform:rotate(-64.4deg)}42%{transform:rotate(-101.5deg)}48%{transform:rotate(-110deg)}57%{transform:rotate(-103.1deg)}72%{transform:rotate(-77.9deg)}79%{transform:rotate(-60.2deg)}89%{transform:rotate(-21.1deg)}96%{transform:rotate(-2.6deg)}98%{transform:rotate(-3.9deg)}}
@keyframes rs-hr-f3{0%,13%,100%{transform:rotate(-5deg)}18%{transform:rotate(-2deg)}20%{transform:rotate(2deg)}29%{transform:rotate(55deg)}36%{transform:rotate(77deg)}46%{transform:rotate(85deg)}59%{transform:rotate(71deg)}86%{transform:rotate(3deg)}}
@keyframes rs-hr-f4{0%,100%{transform:rotate(25deg)}14%{transform:rotate(6deg)}23%{transform:rotate(34deg)}67%{transform:rotate(49deg)}}
@keyframes rs-hr-rock{0%,100%{transform:translateY(-1px) rotate(-1.5deg)}18%{transform:translateY(.8px) rotate(-3deg)}58%{transform:translateY(.8px) rotate(3deg)}84%{transform:translateY(-2px) rotate(1deg)}}
@keyframes rs-hr-neck{0%,100%{transform:rotate(7deg)}20%{transform:rotate(5deg)}55%{transform:rotate(14deg)}}
@keyframes rs-hr-fly{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(-2deg)}}
@keyframes rs-hr-wave{0%,100%{transform:translateX(-7px) rotate(-14deg)}50%{transform:translateX(-7px) rotate(14deg)}}
@keyframes rs-hr-mane{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(12deg)}}
@keyframes rs-hr-dip{0%,8%,16%,24%,32%,40%,48%,96%,100%{transform:rotate(107deg)}4%,12%,20%,28%,36%,44%{transform:rotate(104deg)}62%,82%{transform:rotate(42deg)}}
@keyframes rs-hr-nip{0%,8%,16%,24%,32%,40%,48%,96%,100%{transform:rotate(-66deg)}4%,12%,20%,28%,36%,44%{transform:rotate(-59deg)}62%,70%,78%{transform:rotate(-38deg)}66%,74%,82%{transform:rotate(-35deg)}}
@keyframes rs-hr-ear{0%,20%,28%,66%,74%,100%{transform:rotate(0)}24%,70%{transform:rotate(-28deg)}}
@keyframes rs-hr-bite{0%,40%,80%,100%{transform:scale(0)}48%,62%{transform:scale(1)}}
@keyframes rs-hr-crop{0%,40%,90%,100%{transform:scaleY(1)}48%,64%{transform:scaleY(.3)}}
@keyframes rs-hr-swish{0%,40%,100%{transform:rotate(-84deg)}15%{transform:rotate(-52deg)}28%{transform:rotate(-98deg)}}
@keyframes rs-hr-lash{0%,45%,100%{transform:translateX(-7px) rotate(0)}15%{transform:translateX(-7px) rotate(18deg)}30%{transform:translateX(-7px) rotate(-16deg)}}
`;

const HIND = (
  <g className="rs-hr-h">
    <path
      className="rs-hr-f"
      d="M26.4 41C26.4 35 40 34 41 38C42.8 42 43.2 46 42.6 50.4A3.6 3.6 0 0 1 37.4 53.2C32 54.4 26.4 49 26.4 41Z"
    />
    <g className="rs-hr-s">
      <path
        className="rs-hr-f"
        d="M42.1 51.8A3.6 3.6 0 0 0 36.2 47.6Q31.4 54.4 29.3 60.6L36 61Q39.4 56.2 42.1 51.8Z"
      />
      <path
        className="rs-hr-j"
        d="M29.7 59.2Q32 61.6 36.6 59.9Q33.8 63.6 32.4 66.8A2.3 2.3 0 0 1 28.2 65Z"
      />
      <g className="rs-hr-m">
        <path className="rs-hr-l" d="M30.5 65.5L31 78.5" />
        <g className="rs-hr-p">
          <path className="rs-hr-hf" d="M31.2 81L34.4 80L35.5 83.1H31.8Z" />
          <path className="rs-hr-l" d="M31 78.5L32.6 80" />
        </g>
      </g>
    </g>
  </g>
);

const FORE = (
  <g className="rs-hr-u">
    <path
      className="rs-hr-f"
      d="M54 40A6 6 0 0 1 66 40C66 45 63.4 48 61.1 50.8A3.6 3.6 0 0 1 53.9 50.5Z"
    />
    <g className="rs-hr-e">
      <path className="rs-hr-f" d="M53.9 50.5A3.6 3.6 0 0 1 61.1 50.5V58L56 62Z" />
      <path className="rs-hr-j" d="M55.7 60.6Q59.4 60.4 61.2 56.6L61.3 66A2.3 2.3 0 0 1 56.7 66Z" />
      <g className="rs-hr-c">
        <path className="rs-hr-l" d="M59 66V78.5" />
        <g className="rs-hr-q">
          <path className="rs-hr-hf" d="M59.2 81L62.4 80L63.5 83.1H59.8Z" />
          <path className="rs-hr-l" d="M59 78.5L60.6 80" />
        </g>
      </g>
    </g>
  </g>
);

const LOCK = <path className="rs-hr-ma" d="M0 -2C-4 -3.8 -9 -3 -14.5 .6C-9.6 .8 -5 4 0 3Z" />;

const ART = (
  <>
    <path className="rs-hr-gr" d="M-4 85.2H106" />
    <g className="rs-hr-z">
      <g className="rs-hr-far" transform="translate(3 -.8)">
        <g className="rs-hr-a1">{HIND}</g>
        <g className="rs-hr-a3">{FORE}</g>
      </g>
      <g className="rs-hr-k">
        <g transform="translate(27 37)">
          <g className="rs-hr-ma rs-hr-t">
            <path d="M0 -2.6L-7 -3.4A3.4 3.4 0 0 0 -7 3.4L0 2.6A2.6 2.6 0 0 0 0 -2.6Z" />
            <g className="rs-hr-t1">
              <path d="M0 -3.4C-4 -4.4 -6 -4 -7 -3.8A3.8 3.8 0 0 0 -7 3.8L0 3.4A3.4 3.4 0 0 0 0 -3.4Z" />
              <g className="rs-hr-t2">
                <path d="M0 -3.8C-5 -3.8 -10 -1 -14 3C-8 2.4 -5 4.4 0 3.8A3.8 3.8 0 0 0 0 -3.8Z" />
              </g>
            </g>
          </g>
        </g>
        <path
          className="rs-hr-f"
          d="M25.4 42C24.8 35 29.6 31.8 36 31.8C42 31.8 47 33.8 51 33.2C55 32.4 57 30.6 60 30.6C66 31 69.6 36 69.2 42C68.6 48 64 51.8 57 52.4C50 53 45 53 40 52.6C33 51.8 25 49.6 25.4 42Z"
        />
      </g>
      <g className="rs-hr-a2">{HIND}</g>
      <g className="rs-hr-a4">{FORE}</g>
      <g className="rs-hr-k">
        <path
          className="rs-hr-sa"
          d="M38 31.8C42 31.9 46.6 33.6 50.4 33.3C49 37 52.4 40.6 51 45C50 48.6 46.6 48.6 43.4 47.2C39.6 45.6 40.8 41 38 38.6C36 36.6 36.4 33.4 38 31.8Z"
        />
        <path
          className="rs-hr-pa"
          d="M28 37.4C30 35.6 32.6 36.8 32.4 39.4C32.2 41.6 35.8 42.6 35.4 45.6C35 48.4 31 48.8 29.4 46C28 43.6 26.4 39.6 28 37.4Z"
        />
        <g className="rs-hr-n">
          <path
            className="rs-hr-f"
            d="M52 34.6C57 27.6 61 19.6 69.6 14.8A6 6 0 0 1 79.8 23C76.4 28.6 73 35 69.6 41A9.6 9.6 0 0 1 52 34.6Z"
          />
        </g>
        <path
          className="rs-hr-pa"
          d="M56.4 36.4C58.6 34 60.4 36.4 62.6 35.6C66 34.6 67.6 38 66.4 41C65.4 43.6 63 43.4 61.6 45.6C60 48 56.6 46.8 56.6 43.6C56.6 41 54.6 38.6 56.4 36.4Z"
        />
        <g className="rs-hr-n">
          <g transform="translate(57 29) rotate(-14)">
            <g className="rs-hr-w rs-hr-w4">{LOCK}</g>
          </g>
          <g transform="translate(60.4 24.6) rotate(-6)">
            <g className="rs-hr-w rs-hr-w3">{LOCK}</g>
          </g>
          <g transform="translate(64.8 20.4)">
            <g className="rs-hr-w rs-hr-w2">{LOCK}</g>
          </g>
          <g transform="translate(70 16.6) rotate(6)">
            <g className="rs-hr-w">{LOCK}</g>
          </g>
          <path
            className="rs-hr-ma"
            d="M52.6 33.4C56.4 27.4 60 18.6 69.4 13.8L73.6 18.2C67.6 22.4 63 27.4 59.4 33.6Q55 36 52.6 33.4Z"
          />
          <g className="rs-hr-d">
            <g transform="translate(74.4 20.2) rotate(38)">
              <g className="rs-hr-far">
                <path className="rs-hr-f" d="M0 -4C-.6 -8 0 -11 1.6 -13.4C3.6 -11 4.8 -8 4.6 -5Z" />
              </g>
              <path
                className="rs-hr-gs rs-hr-bi"
                d="M19.6 2L24 .4M19.6 2.4L24.6 3.4M19 2.6L22.6 6"
              />
              <path
                className="rs-hr-f"
                d="M-3.4 -3C-2.4 -6 1 -6.8 6 -6L15.6 -4.4C19.4 -3.8 21.4 -2 21.4 .8C21.4 3.4 19.6 4.8 17 4.6C14 4.4 12 4.6 10 5.8C7 7.8 2.6 8 0 6.4C-3.4 4.4 -4.6 0 -3.4 -3Z"
              />
              <path
                className="rs-hr-no"
                d="M15.6 -4.4C19.4 -3.8 21.4 -2 21.4 .8C21.4 3.4 19.6 4.8 17 4.6L14.8 4.5C13.6 1.6 13.8 -1.8 15.6 -4.4Z"
              />
              <path
                className="rs-hr-r rs-hr-f"
                d="M-3.4 -3C-5 -7 -4.8 -10.4 -3.4 -13.4C-.6 -11.4 1.6 -8.6 1.8 -4.4Z"
              />
              <path className="rs-hr-ln" d="M20.4 2.2C18.6 3 17 2.8 15.6 2.2" />
              <circle className="rs-hr-ey" cx="18.6" cy="-1.2" r=".8" />
              <path
                className="rs-hr-ma"
                d="M-1.6 -6.4C1.4 -9 6.4 -8.4 9.6 -4.8C6 -5.4 3 -5 .4 -4.4Z"
              />
              <circle className="rs-hr-ey" cx="6" cy="-1.6" r="2" />
              <circle className="rs-hr-gl" cx="6.8" cy="-2.3" r=".7" />
            </g>
          </g>
        </g>
      </g>
    </g>
    <path
      className="rs-hr-gs rs-hr-cr"
      d="M67.6 85L66 79.4M70 85L69.6 78M72.4 85L73.2 79.2M74.8 85L76.4 78"
    />
    <path className="rs-hr-gs" d="M78.6 85L78 77.4M81 85L83.4 79M90.4 85L89 81.4M92 85L93.6 80.6" />
  </>
);

/**
 * Horse spinner. You can pick a behavior (gallop / graze) and a morph (bay / chestnut / black / grey /
 * palomino / pinto).
 */
export function HorseSpinner(props: AnimalSpinnerProps<HorseMorph, HorseBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="horse"
      prefix="hr"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
