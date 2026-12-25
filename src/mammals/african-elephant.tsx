import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// African elephant (Loxodonta africana). Spec: specs/057-african-elephant/spec.md
//
// Seen from the side, facing right; while it walks the view follows it and the ground passes below.
// Behaviors: dust bath (the trunk scoops up soil, swings up and throws it over the back) / ear flap (cooling) /
// walk (each hind foot is followed by the forefoot of the same side).
// Morphs: the three colors the soil gives the skin: gray, the red of Tsavo and the white of Etosha.

/** Species metadata. */
export const AFRICAN_ELEPHANT_INFO = {
  id: "african-elephant",
  group: "mammals",
  nameJa: "アフリカゾウ",
  nameEn: "African elephant",
  scientificName: "Loxodonta africana",
  behaviors: [
    {
      id: "dust-bath",
      nameJa: "砂浴び",
      nameEn: "Dust bath",
      descriptionJa:
        "鼻で土をすくい上げ、体の上に投げて吹きかける。土の膜が、日ざしと虫から皮膚を守る。",
      descriptionEn:
        "Scoops up soil with its trunk, then throws and blows it over its body. The coat of dust protects the skin from sun and insects.",
      cycleSeconds: 4,
    },
    {
      id: "ear-flap",
      nameJa: "耳をあおぐ",
      nameEn: "Ear flap",
      descriptionJa: "暑いときに大きな耳をあおぐ。耳を流れる血液が冷えて、体の熱が逃げる。",
      descriptionEn:
        "Flaps its large ears when it is hot. The blood that flows through them cools down and carries heat out of the body.",
      cycleSeconds: 3.2,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "柱のような脚を振り子のように振って歩く。後ろ足の次に、同じ側の前足が出る。",
      descriptionEn:
        "Walks on legs like pillars that swing as pendulums. Each hind foot is followed by the forefoot of the same side.",
      cycleSeconds: 3.2,
    },
  ],
  morphs: [
    { id: "gray", nameJa: "灰色", nameEn: "Gray" },
    { id: "tsavo-red", nameJa: "ツァボの赤", nameEn: "Tsavo red" },
    { id: "etosha-white", nameJa: "エトーシャの白", nameEn: "Etosha white" },
  ],
  spec: "057-african-elephant",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AfricanElephantMorph = (typeof AFRICAN_ELEPHANT_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AfricanElephantBehavior = (typeof AFRICAN_ELEPHANT_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["gray", "tsavo-red", "etosha-white"] as const;
const BEHAVIORS = ["dust-bath", "ear-flap", "walk"] as const;

// far: the legs of the far side, the tail and the veins of the ear, which mono leaves out. line: the edges of the ear
// and of the raised trunk, the wrinkles, the mouth. dust: the grains, the heap and the ground; coat: the lighter puffs
// and what of them lies on the back. rim: the back edge of the ear, seen when it swings out. edge: only for mono, the
// line that keeps the tusk apart from the trunk.
const PALETTE: Palette<
  "body" | "ear" | "far" | "line" | "tusk" | "nail" | "eye" | "dust" | "coat" | "rim" | "edge"
> = {
  color: {
    body: "#929aa5",
    ear: "#7d8692",
    far: "#6d7682",
    line: "#646d79",
    tusk: "#efe0bd",
    nail: "#d9d2c6",
    eye: "#262a31",
    dust: "#b98648",
    coat: "#d4ab76",
    rim: "#b6bdc6",
    edge: "transparent",
  },
  mono: {
    body: "ink",
    ear: "ink",
    far: "ink",
    line: "paper",
    tusk: "ink",
    nail: "paper",
    eye: "paper",
    dust: "ink",
    coat: "ink",
    rim: "paper",
    edge: "paper",
  },
  primary: "body",
  secondary: "ear",
  morphs: {
    "tsavo-red": {
      color: {
        body: "#b8755a",
        ear: "#a05f47",
        far: "#8b503b",
        line: "#7f4733",
        dust: "#c2653c",
        coat: "#dc9670",
        rim: "#d59c84",
      },
    },
    "etosha-white": {
      color: {
        body: "#c3c0b6",
        ear: "#aba89d",
        far: "#918e84",
        line: "#86837a",
        dust: "#aba189",
        coat: "#dcd6c4",
        rim: "#dddad1",
      },
    },
  },
};

// Without motion the elephant stands on its four feet with the trunk hanging down.
// The trunk is a chain: t0 turns at the face; three ta, three tb and four tc each turn at the end of the piece before.
// While it swings up it is rolled up at the end (tc before t0), so that it stays inside the frame.
// The head (n) carries trunk, tusk, eye and ear; the ear turns out at its front edge (w), and its tip lags (v).
// Every puff (p) flies along the same keyframes; the group around it starts them at the tip of the trunk and bends and
// stretches them to a place of its own on the back. The patches of the coat (q) grow where the first puffs land.
// A leg is built from the ground up: the foot (r) is placed, then shank (s) and thigh (h) turn on it. A foot that
// carries weight can therefore keep exactly the speed of the ground, and what is rounded ends inside the trunk.
// The keyframes of the legs were solved for a stance of 72 % of the stride.
const CSS = `
.rs-ae-f{fill:var(--rs-body)}
.rs-ae-far .rs-ae-f,.rs-ae-tf{fill:var(--rs-far)}
.rs-ae-e{fill:var(--rs-ear)}
.rs-ae-ln,.rs-ae-gr,.rs-ae-tl{fill:none;stroke-linecap:round}
.rs-ae-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-ae-vn{stroke:var(--rs-far)}
.rs-ae-ed{fill:none;stroke:var(--rs-edge);stroke-width:1.4}
.rs-ae-tl{stroke:var(--rs-far);stroke-width:2.6}
.rs-ae-tk{fill:var(--rs-tusk)}
.rs-ae-na{fill:var(--rs-nail)}
.rs-ae-far .rs-ae-na{display:none}
.rs-ae-ey{fill:var(--rs-eye);transform-origin:63.8px 43.4px}
.rs-ae-gl{fill:var(--rs-tusk)}
.rs-ae-d{fill:var(--rs-dust)}
.rs-ae-c{fill:var(--rs-coat)}
.rs-ae-p,.rs-ae-q,.rs-ae-hl{transform:scale(0)}
.rs-ae-rg{opacity:0}
.rs-ae-ri{fill:var(--rs-rim);transform:scale(.96);transform-origin:58px 44px}
.rs-ae-gr{stroke:var(--rs-dust);stroke-width:2;stroke-dasharray:11 5 4 6.1}
.rs-ae-hp{display:none}
.rs-ae-b-dust-bath .rs-ae-hp{display:inline}
.rs-ae-r{transform-origin:54px 94px}
.rs-ae-s{transform-origin:51px 88px}
.rs-ae-h{transform-origin:51px 76px}
.rs-ae-k{transform-origin:30px 60px}
.rs-ae-n{transform-origin:54px 50px}
.rs-ae-w,.rs-ae-v{transform-origin:58px 44px}
.rs-ae-t{transform-origin:8px 47px}
.rs-ae-t0{transform:rotate(-10deg)}
.rs-ae-ta{transform:translateY(4.85px) rotate(1deg) scale(.932)}
.rs-ae-tb{transform:translateY(4.85px) scale(.932)}
.rs-ae-tc{transform:translateY(4.85px) rotate(-7deg) scale(.932)}
.rs-ae-b-dust-bath .rs-ae-t0{animation:rs-ae-dt calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-ta{animation:rs-ae-da calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-tb{animation:rs-ae-db calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-tc{animation:rs-ae-dc calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-n{animation:rs-ae-dn calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-w{animation:rs-ae-dw calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-t{animation:rs-ae-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-ey{animation:rs-ae-shut calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-p{animation:rs-ae-puff calc(4s / var(--rs-speed)) linear infinite}
.rs-ae-b-dust-bath .rs-ae-p2{animation-delay:calc(-3.94s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p3{animation-delay:calc(-3.88s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p4{animation-delay:calc(-3.82s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p5{animation-delay:calc(-3.76s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p6{animation-delay:calc(-3.7s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p7{animation-delay:calc(-3.64s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p8{animation-delay:calc(-3.58s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p9{animation-delay:calc(-3.52s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-p10{animation-delay:calc(-3.46s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-q{animation:rs-ae-coat calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-dust-bath .rs-ae-q2{animation-delay:calc(-3.93s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-q3{animation-delay:calc(-3.87s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-q4{animation-delay:calc(-3.8s / var(--rs-speed))}
.rs-ae-b-dust-bath .rs-ae-rg{animation:rs-ae-ridge calc(4s / var(--rs-speed)) linear infinite}
.rs-ae-b-dust-bath .rs-ae-hl{animation:rs-ae-hold calc(4s / var(--rs-speed)) linear infinite}
.rs-ae-b-ear-flap .rs-ae-w{animation:rs-ae-flap calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-v{animation:rs-ae-lag calc(1.6s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.4s / var(--rs-speed))}
.rs-ae-b-ear-flap .rs-ae-ri{animation:rs-ae-rim calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-n{animation:rs-ae-wn calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-t0{animation:rs-ae-wt calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-tc{animation:rs-ae-ec calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-t{animation:rs-ae-sway calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-ear-flap .rs-ae-ey{animation:rs-ae-blink calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-gr{animation:rs-ae-pass calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-k{animation:rs-ae-bob calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-n{animation:rs-ae-wn calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-w{animation:rs-ae-ww calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-t0{animation:rs-ae-wt calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-tb,.rs-ae-b-walk .rs-ae-ta{animation:rs-ae-wa calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-tb{animation-delay:calc(-2.8s / var(--rs-speed))}
.rs-ae-b-walk .rs-ae-t{animation:rs-ae-sway calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-ey{animation:rs-ae-blink calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ae-b-walk .rs-ae-fo .rs-ae-r{animation:rs-ae-fore-r calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-fo .rs-ae-s{animation:rs-ae-fore-s calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-fo .rs-ae-h{animation:rs-ae-fore-h calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-hi .rs-ae-r{animation:rs-ae-hind-r calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-hi .rs-ae-s{animation:rs-ae-hind-s calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-hi .rs-ae-h{animation:rs-ae-hind-h calc(3.2s / var(--rs-speed)) linear infinite}
.rs-ae-b-walk .rs-ae-fo .rs-ae-l{animation-delay:calc(-2.56s / var(--rs-speed))}
.rs-ae-b-walk .rs-ae-far .rs-ae-fo .rs-ae-l{animation-delay:calc(-.96s / var(--rs-speed))}
.rs-ae-b-walk .rs-ae-far .rs-ae-hi .rs-ae-l{animation-delay:calc(-1.6s / var(--rs-speed))}
@keyframes rs-ae-dt{0%,100%{transform:rotate(-10deg)}8%,19%,89%{transform:rotate(-14deg)}46%{transform:rotate(-157deg)}52%{transform:rotate(-151deg)}60%{transform:rotate(-153deg)}77%{transform:rotate(-66deg)}}
@keyframes rs-ae-da{0%,100%{transform:translateY(4.85px) rotate(2deg) scale(.932)}6%{transform:translateY(4.85px) rotate(3deg) scale(.932)}9%{transform:translateY(4.85px) rotate(3deg) scale(.932)}32%{transform:translateY(4.85px) rotate(-13deg) scale(.932)}38%,60%{transform:translateY(4.85px) rotate(-10deg) scale(.932)}48%{transform:translateY(4.85px) rotate(-9deg) scale(.932)}75%{transform:translateY(4.85px) rotate(-17deg) scale(.932)}90%{transform:translateY(4.85px) rotate(-2deg) scale(.932)}}
@keyframes rs-ae-db{0%,100%{transform:translateY(4.85px) rotate(0) scale(.932)}5%,9%{transform:translateY(4.85px) rotate(5deg) scale(.932)}22%,76%{transform:translateY(4.85px) rotate(-23deg) scale(.932)}38%{transform:translateY(4.85px) rotate(-13deg) scale(.932)}48%{transform:translateY(4.85px) rotate(-9deg) scale(.932)}61%{transform:translateY(4.85px) rotate(-12deg) scale(.932)}91%{transform:translateY(4.85px) rotate(-5deg) scale(.932)}}
@keyframes rs-ae-dc{0%,100%{transform:translateY(4.85px) rotate(-8deg) scale(.932)}4%{transform:translateY(4.85px) rotate(6deg) scale(.932)}9%{transform:translateY(4.85px) rotate(18deg) scale(.932)}30%{transform:translateY(4.85px) rotate(-22deg) scale(.932)}39%,92%{transform:translateY(4.85px) rotate(-16deg) scale(.932)}49%{transform:translateY(4.85px) rotate(-7deg) scale(.932)}62%{transform:translateY(4.85px) rotate(-12deg) scale(.932)}77%{transform:translateY(4.85px) rotate(-24deg) scale(.932)}}
@keyframes rs-ae-dn{0%,100%{transform:rotate(0)}12%{transform:rotate(3deg)}44%,59%{transform:rotate(-10deg)}84%{transform:rotate(-1deg)}}
@keyframes rs-ae-dw{0%,30%,95%,100%{transform:rotate(0)}44%{transform:rotate(3deg) scaleX(.75)}58%{transform:rotate(1deg) scaleX(1.03)}70%,82%{transform:rotate(0)}87%{transform:rotate(6deg) scaleX(.72)}91%{transform:scaleX(1.04)}}
@keyframes rs-ae-shut{0%,38%,66%,100%{transform:scaleY(1)}44%,58%{transform:scaleY(.12)}}
@keyframes rs-ae-blink{0%,60%,72%,100%{transform:scaleY(1)}66%{transform:scaleY(.1)}}
@keyframes rs-ae-puff{0%,42.5%,100%{transform:translate(2px,0) scale(0)}43.5%{transform:translate(-2px,-.4px) scale(.45)}47%{transform:translate(-11px,-2.6px) scale(.7)}52%{transform:translate(-19px,-2px) scale(.9)}57.5%{transform:translate(-25px,4px) scale(1.05)}63%{transform:translate(-28.4px,14px) scale(1)}67%{transform:translate(-30px,24px) scale(.75)}68.5%{transform:translate(-30px,25px) scale(0)}}
@keyframes rs-ae-hold{0%,5%,47%,100%{transform:scale(0)}12%,40%{transform:scale(1)}}
@keyframes rs-ae-coat{0%,67%,94%,100%{transform:translateY(16px) scale(0)}67.01%{transform:scale(0)}76%,85%{transform:scale(1)}88%{transform:translateY(3.5px) scale(.65,.6)}}
@keyframes rs-ae-ridge{0%,38%,65%,100%{opacity:0}42%,61%{opacity:1}}
@keyframes rs-ae-flap{0%,100%{transform:rotate(0) scale(1.02,1)}48%{transform:rotate(11deg) scale(.58,1.08)}}
@keyframes rs-ae-rim{0%,100%{transform:scale(.96)}48%{transform:scale(1.26,1)}}
@keyframes rs-ae-lag{0%,100%{transform:skewX(6deg)}50%{transform:skewX(-6deg)}}
@keyframes rs-ae-ec{0%,100%{transform:translateY(4.85px) rotate(-8deg) scale(.932)}60%{transform:translateY(4.85px) rotate(-16deg) scale(.932)}}
@keyframes rs-ae-sway{0%,100%{transform:rotate(-10deg)}25%{transform:rotate(3deg)}50%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
@keyframes rs-ae-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:26.1}}
@keyframes rs-ae-bob{0%,100%{transform:translateY(.3px)}36%{transform:translateY(-1px)}86%{transform:translateY(1px)}}
@keyframes rs-ae-wn{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(2deg)}}
@keyframes rs-ae-ww{0%,100%{transform:scaleX(1)}50%{transform:rotate(2deg) scaleX(.88)}}
@keyframes rs-ae-wt{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(-7deg)}}
@keyframes rs-ae-wa{0%,100%{transform:translateY(4.85px) rotate(-1deg) scale(.932)}50%{transform:translateY(4.85px) rotate(3deg) scale(.932)}}
@keyframes rs-ae-fore-r{0%{transform:translate(9.4px,0) rotate(0)}60%{transform:translate(-6.3px,0) rotate(0)}66%{transform:translate(-7.8px,0) rotate(8deg)}72%{transform:translate(-9.4px,0) rotate(16deg)}76%{transform:translate(-9px,-1.9px) rotate(33deg)}80%{transform:translate(-6.3px,-3.4px) rotate(42deg)}84%{transform:translate(-2.3px,-4px) rotate(37deg)}88%{transform:translate(2.3px,-3.6px) rotate(23deg)}92%{transform:translate(6.3px,-2.5px) rotate(7deg)}96%{transform:translate(9px,-1.1px) rotate(0)}100%{transform:translate(9.4px,0) rotate(0)}}
@keyframes rs-ae-fore-s{0%,96%,100%{transform:rotate(-17deg)}60%{transform:rotate(11deg)}66%{transform:rotate(4deg)}72%,76%{transform:rotate(-2deg)}80%{transform:rotate(-9deg)}84%{transform:rotate(-10deg)}88%{transform:rotate(-5deg)}92%{transform:rotate(-6deg)}}
@keyframes rs-ae-fore-h{0%,60%,66%,72%,96%,100%{transform:rotate(0)}76%{transform:rotate(-34deg)}80%{transform:rotate(-48deg)}84%{transform:rotate(-52deg)}88%{transform:rotate(-46deg)}92%{transform:rotate(-24deg)}}
@keyframes rs-ae-hind-r{0%{transform:translate(9.4px,0) rotate(0)}60%{transform:translate(-6.3px,0) rotate(0)}66%{transform:translate(-7.8px,0) rotate(8deg)}72%{transform:translate(-9.4px,0) rotate(16deg)}76%{transform:translate(-9px,-1.4px) rotate(25deg)}80%{transform:translate(-6.3px,-2.6px) rotate(30deg)}84%{transform:translate(-2.3px,-3px) rotate(27deg)}88%{transform:translate(2.3px,-2.7px) rotate(16deg)}92%{transform:translate(6.3px,-1.9px) rotate(5deg)}96%{transform:translate(9px,-.8px) rotate(0)}100%{transform:translate(9.4px,0) rotate(0)}}
@keyframes rs-ae-hind-s{0%,96%,100%{transform:rotate(-17deg)}60%{transform:rotate(11deg)}66%{transform:rotate(4deg)}72%,88%{transform:rotate(-2deg)}76%{transform:rotate(2deg)}80%{transform:rotate(1deg)}84%{transform:rotate(-1deg)}92%{transform:rotate(-16deg)}}
@keyframes rs-ae-hind-h{0%,60%,66%,72%,96%,100%{transform:rotate(0)}76%{transform:rotate(-24deg)}80%{transform:rotate(-40deg)}84%{transform:rotate(-44deg)}88%{transform:rotate(-36deg)}92%{transform:rotate(-4deg)}}
`;

const LEG = (
  <g className="rs-ae-l rs-ae-r">
    <path
      className="rs-ae-f"
      d="M45.8 88A5.2 5.2 0 0 1 56.2 88C56.4 90 57.2 91.4 57.3 92.8A1.5 1.5 0 0 1 55.8 94.4H46.4A1.5 1.5 0 0 1 44.9 92.8C45 91.4 45.6 90 45.8 88Z"
    />
    <path
      className="rs-ae-na"
      d="M57.3 94.4Q57.5 91.2 56 91.2T54.6 94.4ZM53.8 94.4Q54 91 52.3 91T50.8 94.4ZM49.6 94.4Q49.8 91.2 48.4 91.2T47 94.4Z"
    />
    <g className="rs-ae-l rs-ae-s">
      <path className="rs-ae-f" d="M45.8 88A5.2 5.2 0 0 0 56.2 88L56.4 76H45.6Z" />
      <g className="rs-ae-l rs-ae-h">
        <path
          className="rs-ae-f"
          d="M45.6 76A5.4 5.4 0 0 0 56.4 76L58.4 56A7.4 7.4 0 0 0 43.6 56Z"
        />
      </g>
    </g>
  </g>
);

/** One of the eleven pieces of the trunk; each is smaller than the one before. */
const LINK = <path d="M-6.5 0A6.5 6.5 0 0 1 6.5 0L6.06 4.85A6.06 6.06 0 0 1 -6.06 4.85Z" />;
/** A piece with a wrinkle across the front. */
const RING = (
  <>
    {LINK}
    <path className="rs-ae-ln" d="M4.6 -2.2Q1.4 -1.8 -2.4 -3.4" />
  </>
);
/** The edge of the raised trunk against the face. */
const RIDGE = <path className="rs-ae-ln rs-ae-rg" d="M6.1 -.4L5.6 5.2" />;

/** A puff of dust with a few grains around it. */
const PUFF = (
  <>
    <path className="rs-ae-c" d="M.6 1.8A2.5 2.5 0 1 1 -.2 -1.8A1.9 1.9 0 1 1 .6 1.8Z" />
    <path d="M2.5 -2.6a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM-3.2 -3.4a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0ZM-4 2.8a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0ZM-.4 4.2a1 1 0 1 0 2 0a1 1 0 1 0 -2 0ZM4 1.6a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0Z" />
  </>
);
/** What of the dust lies on one place of the back. */
const COAT = <path d="M-7.4 .8Q0 -2.6 7.4 .8Q6 2.8 4 2Q2 4.6 0 2.4Q-3 4.4 -4 2Q-6 3 -7.4 .8Z" />;

const ART = (
  <g transform="translate(.8 4.2) scale(.955)">
    <path className="rs-ae-gr" d="M-2 95.6H106" />
    <path
      className="rs-ae-d rs-ae-hp"
      d="M60 96.6Q66 95 69 91.6Q72.5 88.4 76 91.2Q80 95 87 96.6Z"
    />
    <g className="rs-ae-far" transform="translate(6.5 -1.4)">
      <g className="rs-ae-hi" transform="translate(-34)">
        {LEG}
      </g>
      <g className="rs-ae-fo">{LEG}</g>
    </g>
    <g className="rs-ae-k">
      <g className="rs-ae-t">
        <path className="rs-ae-tl" d="M9 46Q4.6 50 5 58V66" />
        <path className="rs-ae-tf" d="M3.5 64H6.5L8.2 72.6Q5.4 77 2 72.6Z" />
      </g>
      <path
        className="rs-ae-f"
        d="M54 37C47 37.4 41 41.4 34 41C27 40.6 24 37 17.6 38C9.4 39.6 6 49 7 59C7.8 68 12 73.4 20 74C32 76.4 44 75 52 72C60 68 64 50 60 42Z"
      />
    </g>
    <g className="rs-ae-hi" transform="translate(-34)">
      {LEG}
    </g>
    <g className="rs-ae-fo">{LEG}</g>
    <g className="rs-ae-k">
      <g className="rs-ae-c">
        <g transform="translate(20 38.43)">
          <g className="rs-ae-q">{COAT}</g>
        </g>
        <g transform="translate(26 39.67) rotate(20)">
          <g className="rs-ae-q rs-ae-q2">{COAT}</g>
        </g>
        <g transform="translate(14 39.94) rotate(-29)">
          <g className="rs-ae-q rs-ae-q3">{COAT}</g>
        </g>
        <g transform="translate(32 41.39) rotate(9)">
          <g className="rs-ae-q rs-ae-q4">{COAT}</g>
        </g>
      </g>
      <g className="rs-ae-n">
        <path
          className="rs-ae-f"
          d="M49 38C51 31 57 27.4 63 28.6C70 30 75 37 75.8 46C76 52 75 57 72 60C71.6 64 70 69 66.4 68.6C61 68 56 64 52 60Z"
        />
        <g className="rs-ae-f" transform="translate(69.4 52.4)">
          <g className="rs-ae-t0">
            {LINK}
            <g className="rs-ae-ta">
              {LINK}
              <g className="rs-ae-ta">
                {RING}
                <g className="rs-ae-ta">
                  {LINK}
                  <g className="rs-ae-tb">
                    {RING}
                    <g className="rs-ae-tb">
                      {LINK}
                      <g className="rs-ae-tb">
                        {RING}
                        <g className="rs-ae-tc">
                          {LINK}
                          <g className="rs-ae-tc">
                            {RING}
                            <g className="rs-ae-tc">
                              {LINK}
                              <g className="rs-ae-tc">
                                <g transform="translate(0 11)">
                                  <path
                                    className="rs-ae-d rs-ae-hl"
                                    d="M-6 3A5 5 0 0 1 -4 -4A5 5 0 0 1 5 -4A5 5 0 0 1 6 4A5 5 0 0 1 -6 3Z"
                                  />
                                </g>
                                <path d="M-6.5 0A6.5 6.5 0 0 1 6.5 0L6.6 8Q7 13.6 3.6 13.6Q1.4 13.4 0 10.4Q-1.4 13.4 -3.6 13.6Q-7 13.6 -6.6 8Z" />
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                      {RIDGE}
                    </g>
                    {RIDGE}
                  </g>
                  {RIDGE}
                </g>
                {RIDGE}
              </g>
            </g>
          </g>
        </g>
        <path className="rs-ae-ln" d="M69.6 65.6Q65.6 66.4 62.6 63.8" />
        <path className="rs-ae-ed" d="M64 56C67 58.4 70 59.6 73 60" />
        <path
          className="rs-ae-tk"
          d="M64 57C71 61.6 80 62.6 89 56.6C83 66.4 72 68.4 63 62.6Q61.6 59 64 57Z"
        />
        <g className="rs-ae-ey">
          <circle cx="63.8" cy="43.4" r="2.4" />
          <circle className="rs-ae-gl" cx="64.6" cy="42.6" r=".8" />
        </g>
        <g className="rs-ae-w">
          <g className="rs-ae-v">
            <path
              className="rs-ae-ri"
              d="M48 31.4C43.6 31 40 32.2 36.6 35C30.6 40 30.4 49 33.4 56C36 62 40 66 43.6 71Q45 72.6 46.6 71L49 64L46 44Z"
            />
            <path
              className="rs-ae-e"
              d="M58.6 37C54 30.6 43 30 36.6 35C30.6 40 30.4 49 33.4 56C36 62 40 66 43.6 71Q45 72.6 46.6 71C50 67 52 62 55.4 58.4C58.4 55 60 49 59.6 43Z"
            />
            <path
              className="rs-ae-ln"
              d="M33.2 39.6C30.8 44.6 31 50.4 33.4 56C36 62 40 66 43.6 71"
            />
            <path className="rs-ae-ln rs-ae-vn" d="M55 47Q48 43.6 40 45.6M54 53Q48.4 53 43 57" />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-ae-d">
      <g transform="translate(51.3 23) rotate(15) scale(.88)">
        <g className="rs-ae-p">{PUFF}</g>
      </g>
      <g transform="translate(50.9 20.9) rotate(5) scale(.78)">
        <g className="rs-ae-p rs-ae-p2">
          <g transform="rotate(67)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(50.9 18.9) rotate(12) scale(1.07)">
        <g className="rs-ae-p rs-ae-p3">
          <g transform="rotate(134)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(51.8 17.2) rotate(-9) scale(.78)">
        <g className="rs-ae-p rs-ae-p4">
          <g transform="rotate(201)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(53 16.1) rotate(4) scale(.95)">
        <g className="rs-ae-p rs-ae-p5">
          <g transform="rotate(268)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(54.4 15.4) rotate(9) scale(1.11)">
        <g className="rs-ae-p rs-ae-p6">
          <g transform="rotate(335)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(54.2 15.9) rotate(-3) scale(.88)">
        <g className="rs-ae-p rs-ae-p7">
          <g transform="rotate(42)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(53.7 16.8) rotate(10) scale(1.26)">
        <g className="rs-ae-p rs-ae-p8">
          <g transform="rotate(109)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(52.7 18.1) rotate(-10) scale(.74)">
        <g className="rs-ae-p rs-ae-p9">
          <g transform="rotate(176)">{PUFF}</g>
        </g>
      </g>
      <g transform="translate(51.7 19.6) rotate(10) scale(.91)">
        <g className="rs-ae-p rs-ae-p10">
          <g transform="rotate(243)">{PUFF}</g>
        </g>
      </g>
    </g>
  </g>
);

/** African elephant spinner. You can pick a behavior (dust bath / ear flap / walk) and a morph (gray / Tsavo red / Etosha white). */
export function AfricanElephantSpinner(
  props: AnimalSpinnerProps<AfricanElephantMorph, AfricanElephantBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="african-elephant"
      prefix="ae"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
