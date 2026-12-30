import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Domestic goat (Capra hircus). Spec: specs/132-domestic-goat/spec.md
//
// The whole animal from the side, facing right. Each hind leg is built up from its hoof, which stays where it
// stands: pastern to hock, hock to hip, then the trunk, and on the trunk the neck, the head and the forelegs. With
// no turn at all this is the goat on all fours. Every piece ends in a full circle at its joint.
// The goat is drawn twice, first with a wide line and then without one: one outline, and no line at a joint.
// The leaf in the mouth is in the first of the two only, so that the line around the head parts it from the lips.
// The inner <svg> is a clip that ends at the lips: what the goat has drawn in of its leaf is in the mouth.
// Behaviors: reach-up (rears at a tree, pulls off a leaf, comes down) / feed-in-tree (on a limb of the same tree,
// moved behind the goat: lowers its neck to a leaf and raises its head). Morphs: four coats of Swiss breeds of one
// build.

/** Species metadata. */
export const DOMESTIC_GOAT_INFO = {
  id: "domestic-goat",
  group: "mammals",
  nameJa: "ヤギ",
  nameEn: "Domestic goat",
  scientificName: "Capra hircus",
  behaviors: [
    {
      id: "reach-up",
      nameJa: "立ち上がって葉を食べる",
      nameEn: "Reach up for leaves",
      descriptionJa:
        "後ろ脚で立ち上がり、前脚を木の幹にかけて枝の葉をちぎり、前脚を下ろして食べる。四つ足のままでは届かない高い葉を食べるための行動で、足元に食べものがあるときにもする。",
      descriptionEn:
        "Rises on its hind legs, sets its forefeet against the trunk, pulls a leaf off the branch, comes down again and eats it. Goats do this to get leaves too high to reach on all fours, even when there is food lower down.",
      cycleSeconds: 6,
    },
    {
      id: "feed-in-tree",
      nameJa: "木の上で葉を食べる",
      nameEn: "Feed in a tree",
      descriptionJa:
        "木の太い枝の上に立ち、首を下げて葉をちぎり、頭を上げてかむ。ヤギは反すう動物としてはめずらしく木に登り、地上からは届かない葉を食べる。",
      descriptionEn:
        "Stands on a thick limb of a tree, lowers its neck, pulls off a leaf and raises its head to chew. Goats climb trees, which is rare among ruminants, to eat leaves they cannot reach from the ground.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "white", nameJa: "白", nameEn: "White" },
    { id: "chamois", nameJa: "茶と黒", nameEn: "Chamois-colored (brown and black)" },
    {
      id: "toggenburg",
      nameJa: "トッケンブルグ（灰褐色と白）",
      nameEn: "Toggenburg (gray-brown and white)",
    },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "132-domestic-goat",
} as const satisfies SpeciesInfo;

/** Available morphs (coats of breeds). */
export type DomesticGoatMorph = (typeof DOMESTIC_GOAT_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type DomesticGoatBehavior = (typeof DOMESTIC_GOAT_INFO)["behaviors"][number]["id"];

const MORPHS = ["white", "chamois", "toggenburg", "black"] as const;
const BEHAVIORS = ["reach-up", "feed-in-tree"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "mark"
  | "shin"
  | "stripe"
  | "horn"
  | "hoof"
  | "pink"
  | "eye"
  | "leaf"
  | "vein"
  | "bark"
> = {
  color: {
    body: "#fbf6ec",
    far: "#dccfbd",
    edge: "#8d8078",
    mark: "var(--rs-body)",
    shin: "var(--rs-far)",
    stripe: "var(--rs-body)",
    horn: "#8f7a60",
    hoof: "#352b28",
    pink: "#eab6a4",
    eye: "#e0a63a",
    leaf: "#5f9c3c",
    vein: "#a9d07f",
    bark: "#8a6a4d",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "paper",
    mark: "ink",
    shin: "ink",
    stripe: "ink",
    horn: "ink",
    hoof: "ink",
    pink: "paper",
    eye: "paper",
    leaf: "ink",
    vein: "paper",
    bark: "ink",
  },
  primary: "body",
  secondary: "horn",
  morphs: {
    chamois: {
      color: {
        body: "#b8743c",
        far: "#8f5a30",
        mark: "#3d302c",
        shin: "#30251f",
        stripe: "#3d302c",
      },
    },
    toggenburg: {
      color: { edge: "#6b594e", body: "#a08c7c", far: "#7b6a5d", mark: "#f3ebdd", shin: "#d3c6b4" },
    },
    black: {
      color: { body: "#4c4447", far: "#393236" },
    },
  },
};

const CSS = `
.rs-ga-f{fill:var(--rs-body)}
.rs-ga-z .rs-ga-f{fill:var(--rs-far)}
.rs-ga-z .rs-ga-l{fill:var(--rs-shin)}
.rs-ga-n{fill:var(--rs-horn)}
.rs-ga-l{fill:var(--rs-mark)}
.rs-ga-i{fill:var(--rs-pink)}
.rs-ga-y{fill:var(--rs-eye)}
.rs-ga-h{fill:var(--rs-hoof)}
.rs-ga-s{fill:var(--rs-stripe)}
.rs-ga-o{stroke:var(--rs-edge);stroke-width:2.8;stroke-linejoin:round}
.rs-ga-q{display:none;transform:rotate(70deg)}
.rs-ga-o .rs-ga-q{display:inline}
.rs-ga-d,.rs-ga-t,.rs-ga-ve{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ga-d{stroke:var(--rs-edge);stroke-width:.9}
.rs-ga-t{stroke:var(--rs-bark);stroke-width:1.6}
.rs-ga-tb{stroke-width:2.6;stroke-linecap:butt}
[data-variant=color] .rs-ga-o{stroke-width:2}
[data-variant=color] .rs-ga-t{stroke-width:6}
[data-variant=color] .rs-ga-t2{stroke-width:2.2}
.rs-ga-le{fill:var(--rs-leaf);stroke:none}
.rs-ga-ve{stroke:var(--rs-vein);stroke-width:.8}
.rs-ga-g{transform:translate(4px,6.5px) scale(.93)}
.rs-ga-b-feed-in-tree .rs-ga-g{transform:translate(11.5px,-13.7px) scale(.9)}
.rs-ga-b-feed-in-tree .rs-ga-bw{transform:translate(140.6px,36.9px) scale(-.9,.9)}
.rs-ga-b-reach-up .rs-ga-cl{display:none}
.rs-ga-b-feed-in-tree .rs-ga-tr{transform:translateX(-62px)}
[data-variant=color] .rs-ga-cl{transform:translateY(2.8px)}
.rs-ga-w{transform-origin:5px 74px}
.rs-ga-k{transform-origin:0px 93px}
.rs-ga-bo{transform-origin:69.4px 34px}
.rs-ga-lf{transform:rotate(129deg)}
.rs-ga-f2{transform:rotate(66deg)}
.rs-ga-in{transform:translateX(-4px) scaleX(-1)}
.rs-ga-j{transform-origin:0px 3px}
.rs-ga-pu{transform-origin:7.6px -1.6px;transform:rotate(10deg)}
@keyframes rs-ga-r-a{0%,42%,96%,100%{transform:none}21%{transform:rotate(-1deg)}25%,82%{transform:rotate(-14deg)}28%{transform:rotate(-17deg)}31%{transform:rotate(-12deg)}34%{transform:rotate(-6deg)}37%,92%{transform:rotate(-3deg)}76%{transform:rotate(1deg)}79%{transform:rotate(-7deg)}85%{transform:rotate(-21deg)}88%{transform:rotate(-26deg)}}
.rs-ga-b-reach-up .rs-ga-a{transform:rotate(1deg);animation:rs-ga-r-a calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-b{0%,96%,100%{transform:none}21%{transform:rotate(1deg)}25%,31%{transform:rotate(20deg)}28%{transform:rotate(25deg)}34%,79%{transform:rotate(15deg)}37%{transform:rotate(11deg)}42%{transform:rotate(8deg)}76%{transform:rotate(7deg)}82%{transform:rotate(22deg)}85%{transform:rotate(32deg)}88%{transform:rotate(36deg)}92%{transform:rotate(4deg)}}
.rs-ga-b-reach-up .rs-ga-b{transform:rotate(7deg);animation:rs-ga-r-b calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-c{0%,96%,100%{transform:none}21%{transform:rotate(-1deg)}25%{transform:rotate(-19deg)}28%{transform:rotate(-36deg)}31%{transform:rotate(-49deg)}34%{transform:rotate(-59deg)}37%{transform:rotate(-63deg)}42%,76%{transform:rotate(-66deg)}79%{transform:rotate(-60deg)}82%{transform:rotate(-47deg)}85%{transform:rotate(-32deg)}88%{transform:rotate(-20deg)}92%{transform:rotate(1deg)}}
.rs-ga-b-reach-up .rs-ga-c{transform:rotate(-66deg);animation:rs-ga-r-c calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-u{0%,96%,100%{transform:none}21%{transform:rotate(3deg)}25%{transform:rotate(-28deg)}28%{transform:rotate(-59deg)}31%{transform:rotate(-85deg)}34%{transform:rotate(-80deg)}37%{transform:rotate(-41deg)}42%{transform:rotate(-35deg)}76%{transform:rotate(-34deg)}79%{transform:rotate(-64deg)}82%{transform:rotate(-40deg)}85%{transform:rotate(-12deg)}88%{transform:rotate(10deg)}92%{transform:rotate(-18deg)}}
.rs-ga-b-reach-up .rs-ga-u{transform:rotate(-34deg);animation:rs-ga-r-u calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-v{0%,96%,100%{transform:rotate(1deg)}21%{transform:rotate(-5deg)}25%{transform:rotate(70deg)}28%{transform:rotate(98deg)}31%{transform:rotate(139deg)}34%{transform:rotate(131deg)}37%,76%{transform:rotate(-10deg)}79%{transform:rotate(87deg)}82%{transform:rotate(85deg)}85%{transform:rotate(41deg)}88%{transform:rotate(3deg)}92%{transform:rotate(26deg)}}
.rs-ga-b-reach-up .rs-ga-v{transform:rotate(-10deg);animation:rs-ga-r-v calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-n1{0%,100%{transform:none}10%{transform:rotate(1deg)}18%{transform:rotate(-18deg)}22%{transform:rotate(-16deg)}32%{transform:rotate(31deg)}38%,62%{transform:rotate(47deg)}43%{transform:rotate(53deg)}50%{transform:rotate(50deg)}52%,77%{transform:rotate(48deg)}57%{transform:rotate(33deg)}80%{transform:rotate(39deg)}86%{transform:rotate(12deg)}90%{transform:rotate(4deg)}}
.rs-ga-b-reach-up .rs-ga-n1{transform:rotate(48deg);animation:rs-ga-r-n1 calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-r-hd{0%,100%{transform:none}21%{transform:rotate(-1deg)}32%{transform:rotate(-14deg)}52%{transform:rotate(-17deg)}57%{transform:rotate(1deg)}90%{transform:rotate(11deg)}}
.rs-ga-b-reach-up .rs-ga-hd{transform:rotate(-17deg);animation:rs-ga-r-hd calc(6s / var(--rs-speed)) linear infinite}
.rs-ga-b-reach-up .rs-ga-z .rs-ga-u,.rs-ga-b-reach-up .rs-ga-z .rs-ga-v{animation-delay:calc(-.1s / var(--rs-speed))}
@keyframes rs-ga-r-bo{0%,52%,74%,100%{transform:none}57%{transform:rotate(-10deg)}60%{transform:rotate(6deg)}63%{transform:rotate(-4deg)}67%{transform:rotate(2deg)}}
.rs-ga-b-reach-up .rs-ga-bo{animation:rs-ga-r-bo calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-r-lf{0%,52%,70%,100%{transform:rotate(129deg)}52.01%,58%{transform:rotate(66deg)}65%{transform:rotate(137deg)}}
.rs-ga-b-reach-up .rs-ga-lf{animation:rs-ga-r-lf calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-r-q{52.01%,57%{transform:rotate(-14deg)}62%{transform:rotate(98deg)}66%{transform:rotate(65deg)}70%,78%{transform:rotate(78deg)}87%{transform:rotate(78deg)}92%{transform:rotate(42deg)}0%,12%,97%,100%{transform:rotate(70deg)}}
.rs-ga-b-reach-up .rs-ga-q{animation:rs-ga-r-q calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-in{52.01%,68%{transform:translateX(11.1px) scaleX(-1)}72%,82%{transform:translateX(8px) scaleX(-1)}0%,88%,100%{transform:translateX(4px) scale(-1,.8)}12%,52%{transform:translateX(-4px) scale(-1,.8)}}
.rs-ga-b-reach-up .rs-ga-in{animation:rs-ga-in calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ga-b-feed-in-tree .rs-ga-in{transform:translateX(8px) scaleX(-1);animation:rs-ga-in calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-j{4%,10%,14%,49%,52%,60%,68%,74%,82%,90%,97%{transform:none}2%,7%,12%,50.6%,64%,71%,78%,86%,94%,99%{transform:rotate(8deg)}}
.rs-ga-b-reach-up .rs-ga-j{animation:rs-ga-j calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ga-b-feed-in-tree .rs-ga-j{animation:rs-ga-j calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-r-be{0%,9%,100%{transform:none}20%{transform:rotate(10deg)}28%{transform:rotate(16deg)}35%{transform:rotate(31deg)}52%{transform:rotate(27deg)}57%{transform:rotate(18deg)}62%{transform:rotate(16deg)}70%{transform:rotate(6deg)}86%{transform:rotate(-18deg)}93%{transform:rotate(-2deg)}}
.rs-ga-b-reach-up .rs-ga-be{transform:rotate(27deg);animation:rs-ga-r-be calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-ta{0%,8%,22%,92%,100%{transform:none}4%,12%,88%{transform:rotate(-14deg)}36%,64%,78%{transform:rotate(40deg)}60%,68%{transform:rotate(24deg)}}
.rs-ga-b-reach-up .rs-ga-ta{transform:rotate(40deg);animation:rs-ga-ta calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ga-b-feed-in-tree .rs-ga-ta{animation:rs-ga-ta calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-e{0%,12%,96%,100%{transform:none}24%,60%{transform:rotate(12deg)}36%,52%,86%{transform:rotate(-14deg)}92%{transform:rotate(14deg)}}
.rs-ga-b-reach-up .rs-ga-e{transform:rotate(-14deg);animation:rs-ga-e calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ga-b-feed-in-tree .rs-ga-e{animation:rs-ga-e calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-r-pu{0%,10%,100%{transform:rotate(10deg)}21%,56%{transform:rotate(33deg)}66%,80%{transform:rotate(14deg)}92%{transform:none}}
.rs-ga-b-reach-up .rs-ga-pu{transform:rotate(33deg);animation:rs-ga-r-pu calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ga-b-feed-in-tree .rs-ga-lf{transform:rotate(66deg)}
.rs-ga-b-feed-in-tree .rs-ga-f2{transform:rotate(129deg)}
@keyframes rs-ga-t-n1{0%,100%{transform:none}19%{transform:rotate(-2deg)}28%{transform:rotate(6deg)}37%{transform:rotate(47deg)}43%{transform:rotate(66deg)}48%{transform:rotate(73deg)}52%{transform:rotate(72deg)}57%{transform:rotate(71deg)}59%{transform:rotate(63deg)}62%{transform:rotate(42deg)}68%{transform:rotate(15deg)}75%{transform:rotate(1deg)}93%{transform:rotate(-1deg)}}
.rs-ga-b-feed-in-tree .rs-ga-n1{animation:rs-ga-t-n1 calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-t-hd{0%,100%{transform:none}28%,75%{transform:rotate(-1deg)}35%{transform:rotate(-17deg)}52%,57%{transform:rotate(-18deg)}64%{transform:rotate(-13deg)}91%{transform:rotate(5deg)}}
.rs-ga-b-feed-in-tree .rs-ga-hd{animation:rs-ga-t-hd calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-t-k{0%,52%,71%,100%{transform:none}57%{transform:skewX(5deg)}63%{transform:skewX(-1deg)}}
.rs-ga-b-feed-in-tree .rs-ga-k{animation:rs-ga-t-k calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-t-bo{0%,52%,74%,100%{transform:none}57%{transform:rotate(7deg)}60%{transform:rotate(-6deg)}63%{transform:rotate(4deg)}67%{transform:rotate(-2deg)}}
.rs-ga-b-feed-in-tree .rs-ga-bo{animation:rs-ga-t-bo calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-t-lf{0%,52%,70%,100%{transform:rotate(66deg)}52.01%,58%{transform:rotate(129deg)}65%{transform:rotate(58deg)}}
.rs-ga-b-feed-in-tree .rs-ga-lf{animation:rs-ga-t-lf calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-t-q{52.01%,57%{transform:rotate(-110deg)}62%{transform:rotate(72deg)}66%{transform:rotate(43deg)}70%{transform:rotate(75deg)}0%,12%,78%,100%{transform:rotate(70deg)}}
.rs-ga-b-feed-in-tree .rs-ga-q{animation:rs-ga-t-q calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-ga-t-be{0%,100%{transform:none}28%{transform:rotate(-5deg)}35%{transform:rotate(-33deg)}52%{transform:rotate(-54deg)}57%{transform:rotate(-61deg)}62%{transform:rotate(-14deg)}70%{transform:rotate(-13deg)}78%{transform:rotate(-1deg)}}
.rs-ga-b-feed-in-tree .rs-ga-be{animation:rs-ga-t-be calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-t-pu{0%,28%,70%,100%{transform:rotate(10deg)}45%,57%{transform:rotate(-44deg)}}
.rs-ga-b-feed-in-tree .rs-ga-pu{animation:rs-ga-t-pu calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ga-t-w{0%,89%,100%{transform:none}52%{transform:rotate(1.6deg)}62%{transform:rotate(-1.4deg)}70%{transform:rotate(.9deg)}79%{transform:rotate(-.5deg)}}
.rs-ga-b-feed-in-tree .rs-ga-w{animation:rs-ga-t-w calc(5s / var(--rs-speed)) ease-in-out infinite}
`;

const LEAF = (
  <>
    <path className="rs-ga-le" d="M0 0C3 -5 9 -5 14 0C9 5 3 5 0 0Z" />
    <path className="rs-ga-ve" d="M1 0H10" />
  </>
);
const HOOF = (
  <>
    <path className="rs-ga-h" d="M-2 -1H2L3.6 4H-2.4Z" />
    <path className="rs-ga-d" d="M1 1.4L1.7 3.8" />
  </>
);
// From the fetlock, which stays over its hoof, up to the hock, and from there to the hip
const CANNON = (
  <path className="rs-ga-l" d="M-1.8 0L-2.5 -9A2.5 2.5 0 0 1 2.5 -9L1.8 0A1.8 1.8 0 0 1 -1.8 0Z" />
);
const SHANK = (
  <path
    className="rs-ga-f"
    d="M-2.5 0C-3 -3 -5 -7 -6.6 -10C-9 -16 -8 -26 0 -26C8 -26 10 -17 7 -11C5 -7 2.6 -4 2.5 0A2.5 2.5 0 0 1 -2.5 0Z"
  />
);
const FORELEG = (
  <g transform="rotate(-8)">
    <g className="rs-ga-u">
      <path
        className="rs-ga-f"
        d="M-5 -1C-5 -8 5 -8 5 -1C5 3 3 6 2.3 10.4A2.3 2.3 0 0 1 -2.3 10.4C-2.4 6 -5 3 -5 -1Z"
      />
      <g transform="translate(0 10.4) rotate(15)">
        <g className="rs-ga-v">
          <path className="rs-ga-l" d="M-2.3 0A2.3 2.3 0 0 1 2.3 0L1.9 8H-1.8Z" />
          <g transform="translate(0 7.4)">{HOOF}</g>
        </g>
      </g>
    </g>
  </g>
);

const FAR = (
  <g className="rs-ga-z">
    <g transform="translate(27 89) rotate(-31)">
      <g className="rs-ga-a">
        <g transform="translate(0 -9) rotate(36)">
          <g className="rs-ga-b">{SHANK}</g>
        </g>
        {CANNON}
      </g>
    </g>
    <g transform="translate(27 89)">{HOOF}</g>
    <g transform="translate(17 89) rotate(-17)">
      <g className="rs-ga-a">
        <g transform="translate(0 -9) rotate(36)">
          <g className="rs-ga-b">
            <g transform="translate(0 -19) rotate(-19)">
              <g className="rs-ga-c">
                <g transform="translate(28 9) rotate(-5)">{FORELEG}</g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const NEAR = (
  <>
    <g transform="translate(17 89) rotate(-17)">
      <g className="rs-ga-a">
        <g transform="translate(0 -9) rotate(36)">
          <g className="rs-ga-b">
            <g transform="translate(0 -19) rotate(-19)">
              <g className="rs-ga-c">
                <g transform="translate(-5 -5)">
                  <path
                    className="rs-ga-l rs-ga-ta"
                    d="M-3 2C-6.4 .6 -8.6 -2.4 -9.4 -7.6C-5.6 -7.4 -.4 -6 2.6 -2Z"
                  />
                </g>
                <g transform="translate(25.5 -1) rotate(22)">
                  <g className="rs-ga-n1">
                    <g transform="translate(0 -18) rotate(-32)">
                      <g className="rs-ga-hd">
                        <g transform="translate(4.6 -5.4) rotate(12)">
                          <path
                            className="rs-ga-n"
                            d="M-2.6 1C-3 -5 -5.6 -10 -11 -12C-14.4 -13 -17.6 -11.6 -20 -8.6C-18.4 -14.6 -13.4 -17.6 -8 -16C-1.6 -14 2 -7 1.6 1Z"
                          />
                        </g>
                        <g transform="translate(19 4)">
                          <g className="rs-ga-q">
                            <svg x="-3" y="-7" width="20" height="14" viewBox="-3 -7 20 14">
                              <g className="rs-ga-in">{LEAF}</g>
                            </svg>
                          </g>
                        </g>
                        <g className="rs-ga-j">
                          <g transform="translate(13.4 5.6) rotate(14)">
                            <path
                              className="rs-ga-f rs-ga-be"
                              d="M-3.4 -1L2.6 0C3.4 3 1.6 8.4 -2.4 12.4C-2.4 8 -4.6 4 -3.4 -1Z"
                            />
                          </g>
                          <path
                            className="rs-ga-f"
                            d="M-1 1L17.6 3.6C18.4 6.4 16 7.4 13.4 7.4C9 7.6 4 9.6 -1 7Z"
                          />
                          <path
                            className="rs-ga-l"
                            d="M12.4 3L17.6 3.6C18.4 6.4 16 7.4 13.4 7.4Z"
                          />
                        </g>
                        <path
                          className="rs-ga-f"
                          d="M-4.6 0C-5 -4.6 -1.6 -7 3 -6.6C8 -6 13 -3.4 17.6 -1.4C20 -.4 21 2 19.6 4C15 5 11 4.4 7.6 5.6C4 7.4 1 8 -1.6 7C-4 5.6 -4.6 3 -4.6 0Z"
                        />
                        <path
                          className="rs-ga-l"
                          d="M.6 -5C5 -6 13 -3.4 17.6 -1.4C20 -.4 21 2 19.6 4C17 4.8 15 4.8 13.6 4.6C14 1.4 5 1 .6 -5Z"
                        />
                        <path className="rs-ga-d rs-ga-mo" d="M19 4C16 5 13 4.6 11 3" />
                        <circle className="rs-ga-h" cx="18" cy=".6" r=".7" />
                        <g transform="translate(-1 -3.4)">
                          <g className="rs-ga-e">
                            <path
                              className="rs-ga-l"
                              d="M1.6 -1C-3 -5 -10 -4.6 -14 -.4C-10 3.4 -3 4 1.4 2Z"
                            />
                            <path
                              className="rs-ga-i"
                              d="M-1 -.4C-4.6 -2.4 -8.6 -2 -11.4 -.4C-8.6 1.4 -4.6 2 -1 -.4Z"
                            />
                          </g>
                        </g>
                        <circle className="rs-ga-y" cx="7.6" cy="-1.6" r="2.5" />
                        <ellipse className="rs-ga-h rs-ga-pu" cx="7.6" cy="-1.6" rx="2" ry="1" />
                      </g>
                    </g>
                    <path
                      className="rs-ga-f"
                      d="M-9 0C-8 -6 -5.6 -10 -5 -17.6A5 5 0 0 1 5 -18C5.2 -11 8.4 -6 9 0A9 9 0 0 1 -9 0Z"
                    />
                  </g>
                </g>
                <path
                  className="rs-ga-f"
                  d="M-9 2C-10 -5 -5 -9 1 -9.4C8 -9.6 14 -8 20 -9.4C28 -11 35.4 -5 34.6 2C34 8 29 11.4 22 11.4C16 12.4 10 13 4 10C-3 9 -8 7 -9 2Z"
                />
                <path
                  className="rs-ga-s"
                  d="M-9 2C-10 -5 -5 -9 1 -9.4C8 -9.6 14 -8 20 -9.4C14 -6 8 -8 1 -7.6C-4 -7 -8 -4 -9 2Z"
                />
                <path className="rs-ga-s" d="M22 11.4C16 12.4 10 13 4 10C10 10 16 9.6 24 8Z" />
                <g transform="translate(21 9)">{FORELEG}</g>
              </g>
            </g>
            {SHANK}
          </g>
        </g>
        {CANNON}
      </g>
    </g>
    <g transform="translate(17 89)">{HOOF}</g>
  </>
);

const ART = (
  <>
    <g className="rs-ga-tr">
      <path className="rs-ga-t rs-ga-tb" d="M71.6 93.6C67 78 65.4 64 66.6 50C68 32 74 20 84 13" />
      <path className="rs-ga-t rs-ga-t2" d="M75 23C79 24 83 24 86 22" />
      <g transform="translate(80 15.4) rotate(-24)">{LEAF}</g>
      <g transform="translate(82 14) rotate(-85) scale(.8)">{LEAF}</g>
      <g transform="translate(85.6 22.4) rotate(20) scale(.8)">{LEAF}</g>
    </g>
    <g className="rs-ga-w">
      <g className="rs-ga-bw">
        <g className="rs-ga-bo">
          <path className="rs-ga-t rs-ga-t2" d="M69.4 34C68.6 26 67 18 63.6 12.4" />
          <g transform="translate(63.6 12.4)">
            <g className="rs-ga-lf">{LEAF}</g>
            <g className="rs-ga-f2">{LEAF}</g>
          </g>
        </g>
      </g>
      <g className="rs-ga-g">
        <g className="rs-ga-k">
          <g className="rs-ga-o">{FAR}</g>
          {FAR}
          <g className="rs-ga-o">{NEAR}</g>
          {NEAR}
        </g>
      </g>
      <g className="rs-ga-cl">
        <path className="rs-ga-t" d="M5 71.8C20 69.6 50 70.2 62 70.8C70 70.8 75 68.8 78.4 64.6" />
        <g transform="translate(66 70.2) rotate(80)">{LEAF}</g>
      </g>
    </g>
    <path className="rs-ga-t rs-ga-t2" d="M5 94H76M82 94H95" />
  </>
);

/** Domestic goat spinner. */
export function DomesticGoatSpinner(
  props: AnimalSpinnerProps<DomesticGoatMorph, DomesticGoatBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="domestic-goat"
      prefix="ga"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
