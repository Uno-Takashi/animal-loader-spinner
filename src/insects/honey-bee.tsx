import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Western honey bee (Apis mellifera). Spec: specs/060-honey-bee/spec.md
//
// A worker seen from above. Behaviors: waggle dance (a run up the comb with the body swinging, round to the
// right, the run again, round to the left; the feet hold on to the comb) / flower visit (she hovers over a
// flower with full pollen baskets, lands, works on it and takes off).
// Morphs: three subspecies, Italian, Carniolan and dark bee. Only colors differ.

/** Species metadata. */
export const HONEY_BEE_INFO = {
  id: "honey-bee",
  group: "insects",
  nameJa: "セイヨウミツバチ",
  nameEn: "Western honey bee",
  scientificName: "Apis mellifera",
  behaviors: [
    {
      id: "waggle-dance",
      nameJa: "8の字ダンス",
      nameEn: "Waggle dance",
      descriptionJa:
        "巣板の上で体を左右に振りながらまっすぐ進み、右回りと左回りで交互に元の位置へ戻る。仲間に花のある方角と距離を伝えるダンス。",
      descriptionEn:
        "Runs straight over the comb swinging her body from side to side, then circles back, right and left in turn. The dance tells her nestmates the direction and the distance of a food source.",
      cycleSeconds: 6,
    },
    {
      id: "flower-visit",
      nameJa: "花にとまる",
      nameEn: "Flower visit",
      descriptionJa:
        "花の上でホバリングしてから降り立ち、花粉を集める。集めた花粉は、後ろあしの花粉かごに団子にして運ぶ。",
      descriptionEn:
        "Hovers over a flower before she touches down, and gathers pollen. She carries it packed into the baskets on her hind legs.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "italian", nameJa: "イタリアミツバチ", nameEn: "Italian" },
    { id: "carniolan", nameJa: "カーニオランミツバチ", nameEn: "Carniolan" },
    { id: "dark", nameJa: "ヨーロッパクロミツバチ", nameEn: "European dark bee" },
  ],
  spec: "060-honey-bee",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HoneyBeeMorph = (typeof HONEY_BEE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HoneyBeeBehavior = (typeof HONEY_BEE_INFO)["behaviors"][number]["id"];

// Kept apart from the metadata, so that the descriptions stay out of the bundle.
const MORPHS = ["italian", "carniolan", "dark"] as const;
const BEHAVIORS = ["waggle-dance", "flower-visit"] as const;

// body: the front of the abdomen. band: the rings across it. tail: its dark end, with rings of pale hair.
// fuzz: the furry thorax. dark: head, legs and antennae.
const PALETTE: Palette<
  | "body"
  | "band"
  | "tail"
  | "hair"
  | "fuzz"
  | "back"
  | "dark"
  | "eye"
  | "glint"
  | "wing"
  | "vein"
  | "pollen"
  | "comb"
  | "petal"
  | "disc"
> = {
  color: {
    body: "#f0a92e",
    band: "#5b3a22",
    tail: "#68432a",
    hair: "#ecc98a",
    fuzz: "#d8ab63",
    back: "#bd8c48",
    dark: "#80593a",
    eye: "#2a1b12",
    glint: "#ffffff",
    wing: "#c9dbe8",
    vein: "#8ba5b8",
    pollen: "#ff8a1f",
    comb: "#d1942f",
    petal: "#e0459f",
    disc: "#e8a800",
  },
  mono: {
    body: "ink",
    band: "paper",
    tail: "ink",
    hair: "paper",
    fuzz: "ink",
    back: "ink",
    dark: "ink",
    eye: "paper",
    glint: "paper",
    wing: "ink",
    vein: "paper",
    pollen: "ink",
    comb: "ink",
    petal: "ink",
    disc: "ink",
  },
  primary: "body",
  secondary: "band",
  morphs: {
    carniolan: {
      color: {
        body: "#9a8468",
        band: "#4f4033",
        tail: "#4f4033",
        hair: "#d9ccb4",
        fuzz: "#ab9675",
        back: "#6d5c48",
        dark: "#7a6653",
      },
    },
    dark: {
      color: {
        body: "#574740",
        band: "#1f1714",
        tail: "#4d3f37",
        hair: "#cdb79c",
        fuzz: "#84694f",
        back: "#4a3b32",
        dark: "#857062",
      },
    },
  },
};

// The bee is drawn head up, with the middle of the thorax at (0, 0). rs-hy-go carries her over the comb.
//
// A leg is one piece that turns and stretches about its hip. The keyframes rs-hy-step-* are worked out so
// that a foot that carries weight stays on its spot while rs-hy-dance moves the body: a change of the one
// needs the other worked out again. The right legs are the left ones mirrored, half a cycle later, because
// the second half of the dance is the mirror image of the first. The hips do not take part in the waggle:
// it turns the trunk above them.
const CSS = `
.rs-hy-body{fill:var(--rs-body)}
.rs-hy-tail{fill:var(--rs-tail)}
.rs-hy-l{fill:none;stroke:var(--rs-dark);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.rs-hy-thick{stroke-width:2.7}
.rs-hy-band{stroke:var(--rs-band);stroke-width:2.2}
.rs-hy-hair{stroke:var(--rs-hair);stroke-width:1.5}
.rs-hy-fuzz{fill:var(--rs-fuzz);stroke:var(--rs-fuzz);stroke-width:3;stroke-linecap:round;stroke-dasharray:0 2.845}
.rs-hy-back{fill:var(--rs-back)}
.rs-hy-head{fill:var(--rs-dark)}
.rs-hy-eye{fill:var(--rs-eye)}
.rs-hy-glint{fill:var(--rs-glint)}
.rs-hy-wing{fill:var(--rs-wing);fill-opacity:.75;stroke:var(--rs-vein);stroke-width:.7}
.rs-hy-vein{stroke:var(--rs-vein);stroke-width:.6}
.rs-hy-pollen{fill:var(--rs-pollen)}
.rs-hy-comb{stroke:var(--rs-comb);stroke-width:1.5;opacity:.55}
.rs-hy-petal{fill:var(--rs-petal);fill-opacity:.25;stroke:var(--rs-petal);stroke-width:1.5}
.rs-hy-disc{fill:var(--rs-disc);fill-opacity:.6}
.rs-hy-bloom{opacity:.6}
.rs-hy-b-waggle-dance .rs-hy-bloom,.rs-hy-b-waggle-dance .rs-hy-pollen,.rs-hy-b-flower-visit .rs-hy-comb{display:none}
.rs-hy-go{transform:translate(50px,45px)}
.rs-hy-trunk{transform-origin:0px -6px}
.rs-hy-a{transform-origin:-4.5px -4px}
.rs-hy-b{transform-origin:-6px 0px}
.rs-hy-c{transform-origin:-5px 4px}
.rs-hy-wings{transform-origin:-6px -2px;transform:rotate(24deg)}
.rs-hy-abdomen{transform-origin:0px 7px}
.rs-hy-top{transform-origin:0px -8px}
.rs-hy-feeler{transform-origin:-2px -17px}
.rs-hy-feeler{animation:rs-hy-feel calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-waggle-dance .rs-hy-go{animation:rs-hy-dance calc(6s / var(--rs-speed)) linear infinite}
.rs-hy-b-waggle-dance .rs-hy-trunk{animation:rs-hy-waggle calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-waggle-dance .rs-hy-abdomen{animation:rs-hy-bend calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-waggle-dance .rs-hy-top{animation:rs-hy-look calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-waggle-dance .rs-hy-wings{animation:rs-hy-buzz calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-waggle-dance .rs-hy-a{animation:rs-hy-step-a calc(6s / var(--rs-speed)) linear infinite}
.rs-hy-b-waggle-dance .rs-hy-b{animation:rs-hy-step-b calc(6s / var(--rs-speed)) linear infinite}
.rs-hy-b-waggle-dance .rs-hy-c{animation:rs-hy-step-c calc(6s / var(--rs-speed)) linear infinite}
.rs-hy-b-waggle-dance .rs-hy-r .rs-hy-leg{animation-delay:calc(-3s / var(--rs-speed))}
.rs-hy-b-flower-visit .rs-hy-go{transform:translate(50px,47px) rotate(-20deg);animation:rs-hy-visit calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-trunk{animation:rs-hy-work calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-abdomen{animation:rs-hy-pump calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-wings{transform:rotate(7deg);animation:rs-hy-hover calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-a{animation:rs-hy-reach calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-b{animation:rs-hy-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hy-b-flower-visit .rs-hy-c{transform:rotate(17deg);animation:rs-hy-land calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hy-dance{0%{transform:translate(50px,58.5px) rotate(0deg)}20%{transform:translate(50px,37.5px) rotate(0deg)}22.5%{transform:translate(52.1px,35.1px) rotate(34.7deg)}25%{transform:translate(55.7px,33.6px) rotate(71deg)}27.5%{transform:translate(59.9px,33.8px) rotate(105.7deg)}30%{transform:translate(63.6px,36.4px) rotate(135.3deg)}32.5%{transform:translate(65.6px,40.3px) rotate(161.1deg)}35%{transform:translate(66px,45px) rotate(184.9deg)}37.5%{transform:translate(65.4px,49.6px) rotate(208.9deg)}40%{transform:translate(63.7px,53.9px) rotate(234.7deg)}42.5%{transform:translate(61px,57.5px) rotate(263deg)}45%{transform:translate(56.8px,59.4px) rotate(295.5deg)}47.5%{transform:translate(53px,59.6px) rotate(328.1deg)}50%{transform:translate(50px,58.5px) rotate(360deg)}50.001%{transform:translate(50px,58.5px) rotate(0deg)}70%{transform:translate(50px,37.5px) rotate(0deg)}72.5%{transform:translate(47.9px,35.1px) rotate(-34.7deg)}75%{transform:translate(44.3px,33.6px) rotate(-71deg)}77.5%{transform:translate(40.1px,33.8px) rotate(-105.7deg)}80%{transform:translate(36.4px,36.4px) rotate(-135.3deg)}82.5%{transform:translate(34.4px,40.3px) rotate(-161.1deg)}85%{transform:translate(34px,45px) rotate(-184.9deg)}87.5%{transform:translate(34.6px,49.6px) rotate(-208.9deg)}90%{transform:translate(36.3px,53.9px) rotate(-234.7deg)}92.5%{transform:translate(39px,57.5px) rotate(-263deg)}95%{transform:translate(43.2px,59.4px) rotate(-295.5deg)}97.5%{transform:translate(47px,59.6px) rotate(-328.1deg)}100%{transform:translate(50px,58.5px) rotate(-360deg)}}
@keyframes rs-hy-step-a{0%,100%{transform:rotate(0deg) scale(1.07)}2.5%{transform:rotate(-6deg) scale(.93)}5%,15%{transform:rotate(-8deg) scale(1.06)}7.5%,17.5%{transform:rotate(-15deg) scale(.94)}10%,57.5%,62.5%,67.5%{transform:rotate(-7deg) scale(1.06)}12.5%,60%,65%,70%{transform:rotate(-13deg) scale(.94)}20%{transform:rotate(26deg) scale(1.08)}22.5%{transform:rotate(-32deg) scale(.93)}25%{transform:rotate(18deg) scale(1.15)}27.5%{transform:rotate(-41deg) scale(.95)}30%{transform:rotate(13deg) scale(1.13)}32.5%{transform:rotate(-35deg) scale(.93)}35%{transform:rotate(10deg) scale(1.15)}37.5%,47.5%{transform:rotate(-33deg) scale(.89)}40%{transform:rotate(10deg) scale(1.17)}42.5%{transform:rotate(-32deg) scale(.87)}45%{transform:rotate(11deg) scale(1.15)}50%{transform:rotate(-16deg) scale(1.1)}52.5%{transform:rotate(-23deg) scale(1)}55%{transform:rotate(-32deg) scale(.92)}72.5%{transform:rotate(-16deg) scale(1.09)}75%{transform:rotate(30deg) scale(.93)}77.5%{transform:rotate(-7deg) scale(1.11)}80%{transform:rotate(27deg) scale(.92)}82.5%{transform:rotate(-14deg) scale(1.11)}85%{transform:rotate(9deg) scale(.89)}87.5%{transform:rotate(-22deg) scale(1.05)}90%{transform:rotate(-2deg) scale(.93)}92.5%{transform:rotate(-27deg) scale(1.01)}95%{transform:rotate(1deg) scale(.96)}97.5%{transform:rotate(-33deg) scale(1.03)}}
@keyframes rs-hy-step-b{0%,100%{transform:rotate(25deg) scale(1)}2.5%{transform:rotate(15deg) scale(.99)}5%{transform:rotate(6deg) scale(1.01)}7.5%,12.5%,17.5%,55%,60%,65%{transform:rotate(19deg) scale(1)}10%,15%,20%,57.5%,62.5%,67.5%{transform:rotate(9deg) scale(1.01)}22.5%{transform:rotate(42deg) scale(1)}25%{transform:rotate(-20deg) scale(1.11)}27.5%{transform:rotate(38deg) scale(1)}30%{transform:rotate(-18deg) scale(1.08)}32.5%{transform:rotate(34deg) scale(.99)}35%{transform:rotate(-15deg) scale(1.06)}37.5%{transform:rotate(28deg) scale(1)}40%{transform:rotate(-24deg) scale(1.01)}42.5%{transform:rotate(29deg) scale(1.01)}45%{transform:rotate(-32deg) scale(1)}47.5%{transform:rotate(32deg) scale(1.04)}50%{transform:rotate(-21deg) scale(.94)}52.5%{transform:rotate(-28deg) scale(1.05)}70%{transform:rotate(-13deg) scale(1.05)}72.5%{transform:rotate(23deg) scale(.96)}75%{transform:rotate(-19deg) scale(1)}77.5%{transform:rotate(13deg) scale(.99)}80%{transform:rotate(-7deg) scale(1)}82.5%{transform:rotate(13deg) scale(1)}85%{transform:rotate(7deg) scale(.96)}87.5%{transform:rotate(23deg) scale(1.02)}90%{transform:rotate(-15deg) scale(.92)}92.5%{transform:rotate(13deg) scale(1.08)}95%{transform:rotate(-30deg) scale(.95)}97.5%{transform:rotate(9deg) scale(1.08)}}
@keyframes rs-hy-step-c{0%,100%{transform:rotate(16deg) scale(1.02)}2.5%{transform:rotate(11deg) scale(1.09)}5%,10%,15%,57.5%,62.5%,67.5%{transform:rotate(11deg) scale(.96)}7.5%,12.5%,17.5%,60%,65%,70%{transform:rotate(6deg) scale(1.04)}20%{transform:rotate(33deg) scale(.95)}22.5%{transform:rotate(-14deg) scale(1.09)}25%{transform:rotate(33deg) scale(.93)}27.5%{transform:rotate(-19deg) scale(1.09)}30%{transform:rotate(31deg) scale(.94)}32.5%{transform:rotate(-10deg) scale(1.09)}35%{transform:rotate(32deg) scale(.96)}37.5%{transform:rotate(-9deg) scale(1.07)}40%{transform:rotate(32deg) scale(.99)}42.5%{transform:rotate(-16deg) scale(1.04)}45%{transform:rotate(32deg) scale(1)}47.5%{transform:rotate(-20deg) scale(1.01)}50%{transform:rotate(32deg) scale(.97)}52.5%{transform:rotate(26deg) scale(1.01)}55%{transform:rotate(20deg) scale(1.06)}72.5%{transform:rotate(-22deg) scale(.97)}75%{transform:rotate(16deg) scale(1.04)}77.5%{transform:rotate(-15deg) scale(.94)}80%,85%{transform:rotate(15deg) scale(1.06)}82.5%{transform:rotate(-7deg) scale(.93)}87.5%{transform:rotate(-22deg) scale(.93)}90%{transform:rotate(8deg) scale(1.09)}92.5%{transform:rotate(-30deg) scale(.94)}95%{transform:rotate(12deg) scale(1.09)}97.5%{transform:rotate(-28deg) scale(.93)}}
@keyframes rs-hy-waggle{0%,20%,50%,70%,100%{transform:rotate(0deg)}1%,5%,9%,13%,17%,53%,57%,61%,65%,69%{transform:rotate(10deg)}3%,7%,11%,15%,19%,51%,55%,59%,63%,67%{transform:rotate(-10deg)}}
@keyframes rs-hy-bend{0%,20%,50%,70%,100%{transform:rotate(0deg)}26%,45%{transform:rotate(-9deg)}76%,95%{transform:rotate(9deg)}}
@keyframes rs-hy-look{0%,20%,50%,70%,100%{transform:rotate(0deg)}25%,45%{transform:rotate(9deg)}75%,95%{transform:rotate(-9deg)}}
@keyframes rs-hy-buzz{0%,42%,100%{transform:rotate(24deg)}5%,9%,20%,24%{transform:rotate(34deg)}7%,11%,18%,22%{transform:rotate(26deg)}}
@keyframes rs-hy-visit{0%,100%{transform:translate(55px,37px) rotate(-12deg) scale(1.1)}9%{transform:translate(53px,39px) rotate(-15deg) scale(1.1)}22%,78%{transform:translate(50px,47px) rotate(-20deg) scale(1)}91%{transform:translate(54px,40px) rotate(-10deg) scale(1.1)}}
@keyframes rs-hy-hover{30%,70%{transform:rotate(7deg)}0%,4%,8%,12%,16%,20%,24%,76%,80%,84%,88%,92%,96%,100%{transform:rotate(58deg)}2%,6%,10%,14%,18%,22%,78%,82%,86%,90%,94%,98%{transform:rotate(98deg)}}
@keyframes rs-hy-reach{0%,17%,85%,100%{transform:rotate(50deg) scale(.55)}22%,30%,42%,54%,66%,78%{transform:rotate(0deg) scale(1)}36%,48%,60%,72%{transform:rotate(16deg) scale(.86)}}
@keyframes rs-hy-hang{0%,17%,85%,100%{transform:rotate(-34deg) scale(.7)}22%,78%{transform:rotate(0deg) scale(1)}}
@keyframes rs-hy-land{0%,12%,87%,100%{transform:rotate(-4deg) scale(.82)}20%,79%{transform:rotate(17deg) scale(1)}}
@keyframes rs-hy-work{0%,22%,78%,100%{transform:translate(0px,0px) rotate(0deg)}27%{transform:translate(0px,1.4px) rotate(0deg)}38%,62%{transform:translate(0px,-2px) rotate(5deg)}50%{transform:translate(0px,-1.2px) rotate(-6deg)}73%{transform:translate(0px,1px) rotate(0deg)}}
@keyframes rs-hy-pump{0%,24%,34%,44%,54%,64%,76%,100%{transform:scaleY(1)}29%,39%,49%,59%,69%{transform:scaleY(.94)}}
@keyframes rs-hy-feel{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg)}}
`;

const LEGS = (
  <>
    <g className="rs-hy-leg rs-hy-a">
      <path className="rs-hy-l" d="M-4.5 -4L-11 -9L-13 -17" />
    </g>
    <g className="rs-hy-leg rs-hy-b">
      <path className="rs-hy-l" d="M-6 0L-14 -1L-21 4.5" />
    </g>
    <g className="rs-hy-leg rs-hy-c">
      <path className="rs-hy-l" d="M-5 4L-13 8.5L-19 21" />
      <path className="rs-hy-l rs-hy-thick" d="M-13 8.5L-15.6 14" />
      <ellipse
        className="rs-hy-pollen"
        cx="-15.4"
        cy="12.6"
        rx="3.2"
        ry="4.6"
        transform="rotate(24 -15.4 12.6)"
      />
    </g>
  </>
);

const WING = (
  <g className="rs-hy-wings">
    <path className="rs-hy-wing" d="M-4 1C-1 5 2 15 -1.5 20C-5 22 -8 16 -7 3Z" />
    <path
      className="rs-hy-wing"
      d="M-6 -2C-11 4 -14 15 -12.5 23C-11.5 28 -7.5 28 -5.5 23C-3.5 17 -4 6 -5 -2Z"
    />
    <path
      className="rs-hy-l rs-hy-vein"
      d="M-7 3C-9 10 -9.5 16 -9 22M-6.4 3C-6.6 10 -6.5 14 -7.2 18"
    />
  </g>
);

const FEELER = <path className="rs-hy-l rs-hy-feeler" d="M-2 -16.5L-4.5 -20.5L-10 -24.5" />;

const ART = (
  <>
    <path
      className="rs-hy-l rs-hy-comb"
      d="M18.5 26l10.5 -6l10.5 6v12l-10.5 6l-10.5 -6zM39.5 26l10.5 -6l10.5 6v12l-10.5 6l-10.5 -6M60.5 26l10.5 -6l10.5 6v12l-10.5 6l-10.5 -6M18.5 38l-10.5 6v12l10.5 6l10.5 -6v-12M29 56l10.5 6l10.5 -6v-12M50 56l10.5 6l10.5 -6v-12M71 56l10.5 6l10.5 -6v-12l-10.5 -6M18.5 62v12l10.5 6l10.5 -6v-12M39.5 74l10.5 6l10.5 -6v-12M60.5 74l10.5 6l10.5 -6v-12"
    />
    <g className="rs-hy-bloom">
      <path
        className="rs-hy-petal"
        d="M68.1 46.5A14 7.5 0 0 1 68.1 61.5A14 7.5 45 0 1 57.5 72.1A14 7.5 90 0 1 42.5 72.1A14 7.5 135 0 1 31.9 61.5A14 7.5 0 0 1 31.9 46.5A14 7.5 45 0 1 42.5 35.9A14 7.5 90 0 1 57.5 35.9A14 7.5 135 0 1 68.1 46.5M68.1 61.5L31.9 46.5M57.5 72.1L42.5 35.9M42.5 72.1L57.5 35.9M31.9 61.5L68.1 46.5"
      />
      <circle className="rs-hy-disc" cx="50" cy="54" r="10" />
    </g>
    <g className="rs-hy-go">
      {LEGS}
      <g className="rs-hy-r" transform="scale(-1 1)">
        {LEGS}
      </g>
      <g className="rs-hy-trunk">
        <g className="rs-hy-abdomen">
          <path
            className="rs-hy-body"
            d="M-5.5 5C-8.8 8.5 -9.2 16 -8.6 21.5C-7.8 28 -4 33 0 34.5C4 33 7.8 28 8.6 21.5C9.2 16 8.8 8.5 5.5 5Z"
          />
          <path
            className="rs-hy-tail"
            d="M-8.5 22C-7.6 28.5 -4 33 0 34.5C4 33 7.6 28.5 8.5 22Q0 25 -8.5 22Z"
          />
          <path
            className="rs-hy-l rs-hy-band"
            d="M-7 13.2Q0 15.6 7 13.2M-7.2 18.2Q0 20.8 7.2 18.2"
          />
          <path className="rs-hy-l rs-hy-hair" d="M-6 26Q0 28.4 6 26M-3.6 30Q0 31.6 3.6 30" />
        </g>
        <g className="rs-hy-top">
          {FEELER}
          <g transform="scale(-1 1)">{FEELER}</g>
          <ellipse className="rs-hy-head" cy="-13" rx="8.1" ry="4.9" />
          <ellipse
            className="rs-hy-eye"
            cx="-4.3"
            cy="-13"
            rx="1.9"
            ry="3.3"
            transform="rotate(14 -4.3 -13)"
          />
          <ellipse
            className="rs-hy-eye"
            cx="4.3"
            cy="-13"
            rx="1.9"
            ry="3.3"
            transform="rotate(-14 4.3 -13)"
          />
          <path className="rs-hy-glint" d="M-4.8 -15.2h1.2v1.2h-1.2zM3.6 -15.2h1.2v1.2h-1.2z" />
        </g>
        <circle className="rs-hy-fuzz" r="8.6" />
        <ellipse className="rs-hy-back" cy="1.2" rx="5" ry="4.2" />
        {WING}
        <g transform="scale(-1 1)">{WING}</g>
      </g>
    </g>
  </>
);

/**
 * Western honey bee spinner. You can pick a behavior (waggle dance / flower visit) and a subspecies as the
 * morph (Italian / Carniolan / European dark bee).
 */
export function HoneyBeeSpinner(props: AnimalSpinnerProps<HoneyBeeMorph, HoneyBeeBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="honey-bee"
      prefix="hy"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      <g transform="translate(-4 -4) scale(1.08)">{ART}</g>
    </SpinnerFrame>
  );
}
