import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Sheep (Ovis aries), a Suffolk lamb of about two months. Spec: specs/104-sheep/spec.md
//
// From the side on a meadow, facing right: a white fleece, a bare black head, black legs from knee and hock down.
// Behaviors: spring (crouches, throws the front up, pushes off with the hind legs, all legs hang, lands on the
// forelegs) / graze (nips off grass with five jerks of the head, then lifts it for a moment and chews).
// Morphs: the black face, the all-white White Suffolk, a black fleece. The outline is the same for all.

/** Species metadata. */
export const SHEEP_INFO = {
  id: "sheep",
  group: "mammals",
  nameJa: "ヒツジ（サフォーク）",
  nameEn: "Sheep (Suffolk)",
  scientificName: "Ovis aries",
  behaviors: [
    {
      id: "spring",
      nameJa: "ぴょんぴょん跳ねる",
      nameEn: "Springing",
      descriptionJa: "子ヒツジの遊び。体をあまり曲げずに、脚のばねで何度も続けて跳び上がる。",
      descriptionEn:
        "How lambs play: the body held rather stiff, their legs spring them off the ground several times in a row.",
      cycleSeconds: 2,
    },
    {
      id: "graze",
      nameJa: "草を食べる",
      nameEn: "Graze",
      descriptionJa:
        "頭を下げ、下の前歯と上あごのかたい歯ぐきで草をはさんでかみ切る。頭を下げても、横長の瞳は地面とほぼ平行のまま。",
      descriptionEn:
        "Lowers its head and nips off grass between its lower front teeth and a hard pad above. Even then its elongated pupils stay almost parallel to the ground.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "black-faced", nameJa: "黒い顔", nameEn: "Black-faced" },
    { id: "white", nameJa: "白", nameEn: "White" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "104-sheep",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SheepMorph = (typeof SHEEP_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SheepBehavior = (typeof SHEEP_INFO)["behaviors"][number]["id"];

const MORPHS = ["black-faced", "white", "black"] as const;
const BEHAVIORS = ["spring", "graze"] as const;

// mark: head, ears and lower legs. shade: the fleece of the legs on the far side. edge: the line around the
// fleece. rim: around the marks, with nostril and the cleft of the hoof; in mono it is the paper line that parts
// ink from ink. curl: the locks in the fleece.
const PALETTE: Palette<
  | "body"
  | "mark"
  | "shade"
  | "edge"
  | "rim"
  | "curl"
  | "ear"
  | "eye"
  | "pupil"
  | "glint"
  | "meadow"
  | "grass"
> = {
  color: {
    body: "#f7f2e8",
    mark: "#3f3a41",
    shade: "#d9d1c4",
    edge: "#8f878c",
    rim: "#827a85",
    curl: "#d3c8b8",
    ear: "#77656c",
    eye: "#a56d2f",
    pupil: "#17141a",
    glint: "#ffffff",
    meadow: "#a5cd6e",
    grass: "#6b9e46",
  },
  mono: {
    body: "paper",
    mark: "ink",
    shade: "paper",
    edge: "ink",
    rim: "paper",
    curl: "ink",
    ear: "ink",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    meadow: "ink",
    grass: "ink",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    white: {
      color: {
        body: "#fbf8f1",
        mark: "#efe0cf",
        shade: "#dcd5c9",
        rim: "var(--rs-edge)",
        ear: "#e8b9ab",
      },
      mono: { mark: "paper", rim: "ink", ear: "paper" },
    },
    black: {
      color: {
        body: "#6f5f56",
        mark: "#2b272d",
        shade: "#544740",
        curl: "#a89a8e",
      },
      mono: { body: "ink", shade: "ink", edge: "paper", curl: "paper" },
    },
  },
};

const CSS = `
.rs-se-w{fill:var(--rs-body);stroke:var(--rs-edge)}
.rs-se-m{fill:var(--rs-mark);stroke:var(--rs-rim);stroke-width:1.2}
.rs-se-w,.rs-se-m{stroke-linejoin:round}
.rs-se-l{fill:none;stroke:var(--rs-edge);stroke-linecap:round;stroke-linejoin:round}
.rs-se-w,.rs-se-l{stroke-width:1.7}
[data-variant=color] .rs-se-w,[data-variant=color] .rs-se-l{stroke-width:1.2}
.rs-se-c.rs-se-l{stroke:var(--rs-curl);stroke-width:1.2}
.rs-se-s.rs-se-l{stroke:var(--rs-rim);stroke-width:.9}
.rs-se-o{stroke-width:.7}
.rs-se-i{fill:var(--rs-ear)}
.rs-se-e{fill:var(--rs-eye)}
.rs-se-p{fill:var(--rs-pupil)}
.rs-se-g{fill:var(--rs-glint)}
.rs-se-far{--rs-body:var(--rs-shade)}
.rs-se-b-spring .rs-se-gz,.rs-se-b-graze .rs-se-ns{display:none}
.rs-se-md{fill:none}
.rs-se-fe{display:none}
[data-variant=color] .rs-se-fe{display:inline}
[data-variant=color] .rs-se-md{fill:var(--rs-meadow)}
.rs-se-gl{stroke:var(--rs-meadow)}
[data-variant=color] .rs-se-gl{stroke:none}
.rs-se-sh{fill:var(--rs-grass);transform-origin:43px 89.4px}
.rs-se-gr.rs-se-l{stroke:var(--rs-grass);stroke-width:1.6}
.rs-se-body{transform-origin:43px 56px}
.rs-se-f0{transform-origin:60px 88px}
.rs-se-f1{transform-origin:57px 84.6px}
.rs-se-f2{transform-origin:57.2px 75.6px}
.rs-se-h0{transform-origin:30px 88px}
.rs-se-h1{transform-origin:27px 84.6px}
.rs-se-h2{transform-origin:25.6px 75.7px}
.rs-se-nk{transform-origin:58px 51px}
.rs-se-hd{transform-origin:68px 36.5px}
.rs-se-er{transform-origin:69px 33.6px}
.rs-se-t1{transform-origin:23px 51.4px}
.rs-se-t2{transform-origin:17.8px 63px}
.rs-se-p{transform-origin:75px 36px}
.rs-se-jw{transform-origin:70px 42px}
.rs-se-b-spring .rs-se-body{transform:translateY(-20px) rotate(-3deg);animation:rs-se-body calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-f0{transform:translate(1px,-20.5px) rotate(19deg);animation:rs-se-f0 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-f1{transform:rotate(-14deg);animation:rs-se-f1 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-f2{transform:rotate(-17deg);animation:rs-se-f2 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-h0{transform:translate(-1px,-18px) rotate(28deg);animation:rs-se-h0 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-h1{transform:rotate(-29deg);animation:rs-se-h1 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-h2{transform:rotate(-2deg);animation:rs-se-h2 calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-spring .rs-se-nk{transform:rotate(2deg);animation:rs-se-toss calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-hd{transform:rotate(4deg);animation:rs-se-nod calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-er{transform:rotate(10deg);animation:rs-se-flap calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-p{animation:rs-se-level calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-t1{transform:rotate(38deg);animation:rs-se-t1 calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-t2{transform:rotate(14deg);animation:rs-se-t2 calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-spring .rs-se-far g{animation-delay:calc(-1.96s / var(--rs-speed))}
.rs-se-b-spring .rs-se-sh{transform:scaleX(.55);animation:rs-se-shade calc(2s / var(--rs-speed)) linear infinite}
.rs-se-b-graze .rs-se-body{transform:translate(-8px,-2px) rotate(4deg);animation:rs-se-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-sh{transform:translate(-5px)}
.rs-se-b-graze .rs-se-f0{transform:translate(-3px)}
.rs-se-b-graze .rs-se-f1{transform:rotate(-8deg)}
.rs-se-b-graze .rs-se-h0{transform:translate(-7px)}
.rs-se-b-graze .rs-se-far .rs-se-h0{transform:translate(-3px)}
.rs-se-b-graze .rs-se-far .rs-se-h1{transform:rotate(-6deg)}
.rs-se-b-graze .rs-se-nk{transform:rotate(-8deg);animation:rs-se-dip calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-hd{transform:translate(8px,27px) rotate(47deg);animation:rs-se-nip calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-er{transform:rotate(-44deg);animation:rs-se-ear calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-p{transform:rotate(-48deg)}
.rs-se-b-graze .rs-se-jw{animation:rs-se-chew calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-bl{animation:rs-se-blade calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-tu{animation:rs-se-tug calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-cu{transform:scaleY(.65);animation:rs-se-cut calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-t1{animation:rs-se-wag calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-se-b-graze .rs-se-t2{animation:rs-se-wag calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3.85s / var(--rs-speed))}
.rs-se-bl{transform-origin:82px 44px}
.rs-se-tu,.rs-se-cu{transform-origin:75px 91px}
@keyframes rs-se-body{0%,100%{transform:translateY(4px) rotate(-8deg)}8%{transform:translateY(5px) rotate(-10deg)}11%{transform:translateY(4px) rotate(-14deg)}17%{transform:translateY(1px) rotate(-20deg)}28%{transform:translateY(-6px) rotate(-23deg)}32%{transform:translateY(-12px) rotate(-20deg)}37%{transform:translateY(-17px) rotate(-14deg)}45%{transform:translateY(-20px) rotate(-4deg)}49%{transform:translateY(-19px)}54%{transform:translateY(-16px) rotate(3deg)}59%{transform:translateY(-10px) rotate(7deg)}64%{transform:translateY(-2px) rotate(9deg)}72%{transform:translateY(5px) rotate(4deg)}89%{transform:translateY(3px) rotate(-3deg)}}
@keyframes rs-se-f0{0%,6%,64%,100%{transform:rotate(0)}14%{transform:rotate(14deg)}18%{transform:translateY(-4px) rotate(24deg)}26%{transform:translateY(-16px) rotate(42deg)}32%{transform:translate(1px,-21px) rotate(38deg)}38%{transform:translate(2px,-23px) rotate(29deg)}48%{transform:translate(1px,-19.5px) rotate(17deg)}53%{transform:translate(1px,-16px) rotate(11deg)}58%{transform:translate(1px,-10px) rotate(5deg)}}
@keyframes rs-se-f1{0%,100%{transform:rotate(30deg)}8%{transform:rotate(31deg)}11%{transform:rotate(15deg)}13%{transform:rotate(-10deg)}17%{transform:rotate(-18deg)}20%{transform:rotate(-2deg)}25%{transform:rotate(3deg)}46%{transform:rotate(-14deg)}64%{transform:rotate(-6deg)}69%{transform:rotate(33deg)}72%{transform:rotate(42deg)}91%{transform:rotate(27deg)}}
@keyframes rs-se-f2{0%,9%,100%{transform:rotate(-49deg)}11%{transform:rotate(-33deg)}13%,60%,64%{transform:rotate(2deg)}14%{transform:rotate(3deg)}17%{transform:rotate(-1deg)}18%{transform:rotate(-24deg)}21%{transform:rotate(-58deg)}24%{transform:rotate(-80deg)}27%{transform:rotate(-88deg)}37%{transform:rotate(-60deg)}45%{transform:rotate(-20deg)}68%{transform:rotate(-56deg)}72%{transform:rotate(-81deg)}91%{transform:rotate(-46deg)}}
@keyframes rs-se-h0{0%,20%,71%,100%{transform:rotate(0)}28%{transform:rotate(34deg)}34%{transform:translate(-4px,-10.5px) rotate(39deg)}37%{transform:translate(-5px,-14.5px) rotate(40deg)}42%{transform:translate(-3px,-17.5px) rotate(35deg)}49%{transform:translateY(-18px) rotate(24deg)}53%{transform:translate(2px,-17.5px) rotate(19deg)}57%{transform:translate(3px,-15.5px) rotate(13deg)}65%{transform:translate(4px,-6.5px) rotate(4deg)}}
@keyframes rs-se-h1{0%,71%,100%{transform:rotate(-26deg)}9%{transform:rotate(-27deg)}21%{transform:rotate(-1deg)}25%{transform:rotate(-13deg)}31%{transform:rotate(-14deg)}34%{transform:rotate(-24deg)}47%{transform:rotate(-29deg)}61%{transform:rotate(-47deg)}65%{transform:rotate(-45deg)}89%{transform:rotate(-21deg)}}
@keyframes rs-se-h2{0%,13%,100%{transform:rotate(56deg)}9%{transform:rotate(62deg)}24%{transform:rotate(7deg)}27%,28%{transform:rotate(-29deg)}31%{transform:rotate(-27deg)}35%{transform:rotate(-3deg)}47%{transform:rotate(-1deg)}55%{transform:rotate(28deg)}62%{transform:rotate(40deg)}73%{transform:rotate(47deg)}89%{transform:rotate(41deg)}}
@keyframes rs-se-toss{0%,8%,100%{transform:rotate(6deg)}18%{transform:rotate(-6deg)}28%{transform:rotate(2deg)}45%{transform:rotate(2deg)}62%{transform:rotate(-2deg)}73%{transform:rotate(16deg)}88%{transform:rotate(4deg)}}
@keyframes rs-se-nod{0%,8%,100%{transform:rotate(4deg)}18%{transform:rotate(2deg)}28%{transform:rotate(16deg)}45%{transform:rotate(4deg)}62%{transform:rotate(-4deg)}73%{transform:rotate(12deg)}88%{transform:rotate(0)}}
@keyframes rs-se-level{0%,8%,30%,62%,90%,100%{transform:rotate(0)}18%{transform:rotate(22deg)}73%{transform:rotate(-30deg)}}
@keyframes rs-se-flap{0%,100%{transform:rotate(0)}16%{transform:rotate(-6deg)}30%{transform:rotate(-24deg)}46%{transform:rotate(10deg)}64%{transform:rotate(25deg)}74%{transform:rotate(-14deg)}86%{transform:rotate(6deg)}}
@keyframes rs-se-t1{0%,100%{transform:rotate(6deg)}18%{transform:rotate(12deg)}28%{transform:rotate(14deg)}45%,71%{transform:rotate(38deg)}84%{transform:rotate(-2deg)}}
@keyframes rs-se-t2{0%,100%{transform:rotate(0)}18%{transform:rotate(-6deg)}28%{transform:rotate(-12deg)}45%{transform:rotate(14deg)}64%{transform:rotate(16deg)}74%{transform:rotate(30deg)}88%{transform:rotate(-8deg)}}
@keyframes rs-se-shade{0%,14%,68%,100%{transform:scaleX(1)}28%,64%{transform:scaleX(.9)}36%,55%{transform:scaleX(.67)}45%{transform:scaleX(.55)}}
@keyframes rs-se-lean{0%,71%,100%{transform:translate(-8px,-2px) rotate(4deg)}84%{transform:translate(-9.4px,-2.4px) rotate(2deg)}}
@keyframes rs-se-dip{0%,100%{transform:rotate(-2deg)}7%,23%,39%,55%,71%{transform:rotate(4deg)}11%,27%,43%,59%{transform:rotate(-8deg)}80%,90%{transform:rotate(-17deg)}}
@keyframes rs-se-nip{0%,7%,23%,39%,55%,71%,100%{transform:translate(8px,27px) rotate(53deg)}11%,27%,43%,59%,80%,90%{transform:translate(8px,27px) rotate(47deg)}}
@keyframes rs-se-ear{0%,7%,23%,39%,55%,71%,72%,84%,100%{transform:rotate(-48deg)}11%,27%,43%,59%{transform:rotate(-38deg)}78%{transform:rotate(-24deg)}}
@keyframes rs-se-chew{0%,7%,23%,39%,55%,71%,75%,82%,89%,100%{transform:rotate(0)}4%,20%,36%,52%,68%,79%,86%,93%{transform:rotate(13deg)}}
@keyframes rs-se-blade{0%,7%,100%{transform:scale(0)}8%,72%{transform:scale(1)}96%{transform:scale(0)}}
@keyframes rs-se-tug{0%,7%,16%,23%,32%,39%,48%,55%,64%,71%,100%{transform:rotate(0)}10%,26%,42%,58%,74%{transform:rotate(8deg)}13%,29%,45%,61%,77%{transform:rotate(-4deg)}}
@keyframes rs-se-cut{0%,8%,100%{transform:scaleY(1)}10%,86%{transform:scaleY(.65)}}
@keyframes rs-se-wag{0%,70%,100%{transform:rotate(0)}75%,85%{transform:rotate(14deg)}80%,90%{transform:rotate(-4deg)}}
`;

const HOOF = (
  <>
    <path
      className="rs-se-m rs-se-o"
      d="M55 84.6Q57 83 59 84.6L60 87.2Q60 88 59.2 88H55.2Q54.4 88 54.6 87.2Z"
    />
    <path className="rs-se-l rs-se-s" d="M57.6 86L57.9 87.4" />
  </>
);

const FORE = (
  <g className="rs-se-f0">
    <g className="rs-se-f1">
      <path className="rs-se-m" d="M55 85.4L54.8 75.6Q57 72.8 59.6 75.6L59 85.4Q57 87 55 85.4Z" />
      <g className="rs-se-f2">
        <path className="rs-se-w" d="M54.4 75.4L51.6 62H61.4L59.8 75.6Q57 78 54.4 75.4Z" />
      </g>
    </g>
    {HOOF}
  </g>
);

const HIND = (
  <g className="rs-se-h0">
    <g className="rs-se-h1">
      <path className="rs-se-m" d="M25 85.4L23.2 76Q24.6 72.6 27.8 75.4L29 85.4Q27 87 25 85.4Z" />
      <g className="rs-se-h2">
        <path className="rs-se-w" d="M23 75.4Q24 68 23.4 62H36Q34 70 28 76Q25 78 23 75.4Z" />
      </g>
    </g>
    <g transform="translate(-30)">{HOOF}</g>
  </g>
);

const EAR = (
  <g className="rs-se-er">
    <path className="rs-se-m" d="M69.6 32C64.6 30.6 58.6 33 56 38.8C60.6 41 67 39.6 70 35.6Z" />
    <path className="rs-se-i" d="M67.4 34C64 33.6 60.6 35 58.6 38C61.6 38.6 65.4 37.8 67.4 34Z" />
  </g>
);

const ART = (
  <>
    <path
      className="rs-se-md"
      d="M4 90Q4 84.6 14 84.6H86Q96 84.6 96 90Q96 95.4 84 95.4H16Q4 95.4 4 90Z"
    />
    <path className="rs-se-l rs-se-gl" d="M5 89.4H95" />
    <g transform="translate(5)">
      <ellipse className="rs-se-sh" cx="43" cy="89.4" rx="24" ry="1.7" />
      <g className="rs-se-far">
        <g transform="translate(7.4 -1.4)">{HIND}</g>
        <g transform="translate(-7.4 -1.4)">{FORE}</g>
      </g>
      <g className="rs-se-body">
        <g className="rs-se-t1">
          <g className="rs-se-t2">
            <path
              className="rs-se-w"
              d="M15.4 61.6Q13.4 64.6 14.6 68Q13.2 71 14.8 74Q14.8 77 16.8 77Q19 76.6 18.8 73.6Q19.8 68 19.8 62.4"
            />
          </g>
          <path
            className="rs-se-w"
            d="M19.6 65Q20.6 58.6 26 53L21 49.6Q18 51.6 18 54.6Q15.4 56.6 16 59.4Q14.2 61.6 15.6 64.4"
          />
        </g>
      </g>
      {HIND}
      {FORE}
      <g className="rs-se-body">
        <path
          className="rs-se-w"
          d="M60 46A4.5 4.5 0 0 1 64.5 52A4.2 4.2 0 0 1 64 59A4.7 4.7 0 0 1 59 65A4.7 4.7 0 0 1 51.5 67.5A4.8 4.8 0 0 1 43.5 67A4.5 4.5 0 0 1 36 67.5A4.9 4.9 0 0 1 28 66A4.5 4.5 0 0 1 22 61.5A4.4 4.4 0 0 1 20 54.5A4.3 4.3 0 0 1 23 48A4.4 4.4 0 0 1 29.5 44.5A4.5 4.5 0 0 1 37 43.5A4.8 4.8 0 0 1 45 43.5A4.8 4.8 0 0 1 53 43A4.6 4.6 0 0 1 60 46Z"
        />
        <path
          className="rs-se-l rs-se-c"
          d="M31 52a3 3 0 0 0 5.4 .6M40 58a3 3 0 0 0 5.4 .6M28 59.6a3 3 0 0 0 5.4 .6M42 49a3 3 0 0 0 5.4 .6"
        />
        <g className="rs-se-nk">
          <path
            className="rs-se-w rs-se-ns"
            d="M52 45A4.6 4.6 0 0 1 55.5 38.5A4.4 4.4 0 0 1 60 33A4 4 0 0 1 66 30.5L72 38L71 44A4.4 4.4 0 0 1 69.5 51A4.4 4.4 0 0 1 64.5 56"
          />
          <path
            className="rs-se-w rs-se-gz"
            d="M52 43A4.6 4.6 0 0 1 60 45.4A4.6 4.6 0 0 1 66.6 51A4.6 4.6 0 0 1 72 57.6L78 63L73 69A4.6 4.6 0 0 1 66 70.4A4.4 4.4 0 0 1 59.4 66"
          />
          <g className="rs-se-hd">
            <path
              className="rs-se-m rs-se-er rs-se-fe"
              d="M70.2 31C67.1 28.9 62.5 29.8 59.7 33.5C62.5 36 66.7 35.8 70 34Z"
            />
            <path
              className="rs-se-m rs-se-jw"
              d="M70 43L83 43C84.2 45.6 82.4 47.6 79.6 47.6C75.4 47.8 71.6 46.8 70 43Z"
            />
            <path
              className="rs-se-m"
              d="M65.4 35.6C65 31.4 67.6 28.8 71.4 29C75.4 29.2 78.6 32.4 82 35.6C84.8 38 86 40.6 85.2 43C84.2 45.2 81 45 78.4 45.4C74.6 46.2 70.4 46.6 67.6 43.4C66.2 41.6 65.6 38.6 65.4 35.6Z"
            />
            <path className="rs-se-l rs-se-s" d="M82.6 38.8Q81.6 39 82 40.2" />
            <ellipse className="rs-se-e" cx="75" cy="36" rx="2.9" ry="2.4" />
            <rect className="rs-se-p" x="73" y="34.9" width="4" height="2.2" rx="1.1" />
            <circle className="rs-se-g" cx="76" cy="35.8" r=".6" />
            <path
              className="rs-se-l rs-se-gr rs-se-gz rs-se-bl"
              d="M83 44.6L88.6 46.4M82 45L86.6 49.4"
            />
            {EAR}
          </g>
        </g>
      </g>
    </g>
    <path className="rs-se-l rs-se-gr rs-se-ns" d="M89 91l-1-4M91 91v-5M93 91l1.4-4" />
    <g className="rs-se-gz rs-se-tu">
      <path className="rs-se-l rs-se-gr" d="M68 91l-3-9M82 91l3-9" />
      <path className="rs-se-l rs-se-gr rs-se-cu" d="M72 91l-1.4-7.4M75 91v-8.4M78 91l1.4-7.4" />
    </g>
  </>
);

/** Sheep spinner. You can pick a behavior (spring / graze) and a morph (black-faced / white / black). */
export function SheepSpinner(props: AnimalSpinnerProps<SheepMorph, SheepBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="sheep"
      prefix="se"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
