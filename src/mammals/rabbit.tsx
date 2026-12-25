import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Pet rabbit (Oryctolagus cuniculus). Spec: specs/039-rabbit/spec.md
//
// Sitting on the ground, seen from the side: the ears, the round back and the big hind feet read in profile.
// Behaviors: binky (a jump on the spot; in the air the head turns one way and the hindquarters the other) /
// standing up (rises on the hind legs, listens, and comes down).
// Morphs: six colors of the Netherland Dwarf. The outline is the same for all.

/** Species metadata. */
export const RABBIT_INFO = {
  id: "rabbit",
  group: "mammals",
  nameJa: "ウサギ",
  nameEn: "Rabbit",
  scientificName: "Oryctolagus cuniculus",
  behaviors: [
    {
      id: "binky",
      nameJa: "ビンキー",
      nameEn: "Binky",
      descriptionJa:
        "跳び上がり、空中で頭と体を逆向きにひねって着地する。楽しいときに見られる遊びの動き。",
      descriptionEn:
        "Jumps into the air and twists its head and body in opposite directions before it lands. A play movement of a happy rabbit.",
      cycleSeconds: 3,
    },
    {
      id: "stand-up",
      nameJa: "立ち上がり",
      nameEn: "Standing up",
      descriptionJa: "耳を立てて後ろ足で立ち上がり、前足を地面から離して周囲をうかがう。",
      descriptionEn:
        "Stands up on its hind legs with its ears erect and its forepaws off the ground, to explore its surroundings.",
      cycleSeconds: 3.6,
    },
  ],
  morphs: [
    { id: "chestnut", nameJa: "チェスナット（野生色）", nameEn: "Chestnut agouti" },
    { id: "orange", nameJa: "オレンジ", nameEn: "Orange" },
    { id: "black", nameJa: "ブラック", nameEn: "Black" },
    { id: "blue", nameJa: "ブルー", nameEn: "Blue" },
    { id: "himalayan", nameJa: "ヒマラヤン", nameEn: "Himalayan" },
    { id: "ruby-eyed-white", nameJa: "ルビーアイドホワイト", nameEn: "Ruby-eyed white" },
  ],
  spec: "039-rabbit",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RabbitMorph = (typeof RABBIT_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RabbitBehavior = (typeof RABBIT_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["chestnut", "orange", "black", "blue", "himalayan", "ruby-eyed-white"] as const;
const BEHAVIORS = ["binky", "stand-up"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "light"
  | "point"
  | "inner"
  | "line"
  | "eye"
  | "iris"
  | "shine"
  | "ground"
> = {
  color: {
    body: "#a67c54",
    far: "#86623f",
    edge: "transparent",
    light: "#efe3cf",
    point: "var(--rs-body)",
    inner: "#dba99a",
    line: "#6b4a30",
    eye: "#2b1b12",
    iris: "#2b1b12",
    shine: "#fdf9f3",
    ground: "#9db183",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "ink",
    light: "ink",
    point: "ink",
    inner: "paper",
    line: "paper",
    eye: "paper",
    iris: "paper",
    shine: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "light",
  morphs: {
    orange: {
      color: {
        body: "#e2a05c",
        far: "#c07f3e",
        light: "#fbf3e6",
        line: "#a0602a",
        inner: "#efb9a4",
      },
    },
    black: {
      color: {
        body: "#3d393e",
        far: "#2d2a2f",
        edge: "#787279",
        light: "var(--rs-body)",
        line: "#8b858d",
        inner: "#8a6f72",
        eye: "#1d1310",
        iris: "#8a5a3c",
      },
    },
    blue: {
      color: {
        body: "#7b8596",
        far: "#5f6878",
        light: "var(--rs-body)",
        line: "#4a5160",
        inner: "#b9a3ab",
        eye: "#2b303a",
        iris: "#a9bacb",
      },
    },
    himalayan: {
      color: {
        body: "#faf7f2",
        far: "#ddd6cc",
        edge: "#b5aca1",
        light: "var(--rs-body)",
        point: "#4a3d3d",
        line: "#a59b90",
        inner: "#8f7272",
        eye: "#c2505d",
        iris: "#eb9aa2",
      },
    },
    "ruby-eyed-white": {
      color: {
        body: "#faf7f2",
        far: "#ddd6cc",
        edge: "#b5aca1",
        light: "var(--rs-body)",
        line: "#a59b90",
        inner: "#f3bfba",
        eye: "#a3243b",
        iris: "#ee9aa2",
      },
    },
  },
};

// The silhouette is drawn twice: first with a stroke in the color of the rim, then filled.
// The keyframes are poses, a few hundredths of a second apart where something happens, and run in straight
// lines between them. Trunk and tail turn about the middle of the rump, whose outline is a circle, so that no
// joint opens. A hind leg bends at the hip, the knee and the heel; while its toes carry weight, the three angles
// keep them in one place. The head, and the forelegs once they are off the ground, follow the trunk. A foreleg
// that stands slides up into the chest when the chest sinks.
// In the binky the face moves across the head (rs-rt-y, the nose further) and the far eye opens out from the
// edge of the head (rs-rt-o), while the hindquarters turn the other way: both hind legs show, one above the other.
const CSS = `
.rs-rt-f{fill:var(--rs-body)}
.rs-rt-far{fill:var(--rs-far)}
.rs-rt-lt{fill:var(--rs-light)}
.rs-rt-pt{fill:var(--rs-point)}
.rs-rt-m-himalayan .rs-rt-ff{fill:var(--rs-point)}
.rs-rt-in{fill:var(--rs-inner)}
.rs-rt-ln,.rs-rt-s{fill:none;stroke:var(--rs-line);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.rs-rt-s{stroke:var(--rs-body);stroke-width:8}
.rs-rt-l{stroke-width:6.6}
.rs-rt-sf{stroke:var(--rs-far)}
.rs-rt-eye{fill:var(--rs-eye);stroke:var(--rs-iris);stroke-width:1.2}
.rs-rt-gl{fill:var(--rs-shine)}
.rs-rt-gr{fill:var(--rs-ground)}
.rs-rt-edge path,.rs-rt-edge ellipse{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.4}
.rs-rt-edge .rs-rt-s{fill:none;stroke-width:10.4}
.rs-rt-edge .rs-rt-l{stroke-width:9}
.rs-rt-edge .rs-rt-ln{display:none}
.rs-rt-t,.rs-rt-r{transform-origin:66px 71.5px}
.rs-rt-h{transform-origin:33px 54px}
.rs-rt-l1{transform-origin:41px 76px}
.rs-rt-l2{transform-origin:41px 84px}
.rs-rt-a,.rs-rt-q{transform-origin:66px 75px}
.rs-rt-k{transform-origin:57px 84.3px}
.rs-rt-c{transform-origin:75px 90px}
.rs-rt-e1,.rs-rt-e2{transform-origin:37px 46px}
.rs-rt-o{transform-origin:21px 53px;transform:scaleX(0)}
.rs-rt-b-binky .rs-rt-j{animation:rs-rt-bj calc(3s / var(--rs-speed)) linear infinite}
.rs-rt-b-binky .rs-rt-t{animation:rs-rt-bt calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-h{animation:rs-rt-bh calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-l1{animation:rs-rt-bf calc(3s / var(--rs-speed)) linear infinite}
.rs-rt-b-binky .rs-rt-l2{animation:rs-rt-bw calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-a{animation:rs-rt-ba calc(3s / var(--rs-speed)) linear infinite}
.rs-rt-b-binky .rs-rt-k{animation:rs-rt-bb calc(3s / var(--rs-speed)) linear infinite}
.rs-rt-b-binky .rs-rt-c{animation:rs-rt-bc calc(3s / var(--rs-speed)) linear infinite}
.rs-rt-b-binky .rs-rt-e1{animation:rs-rt-be calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-e2{animation:rs-rt-bg calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-r{animation:rs-rt-bs calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-y,.rs-rt-b-binky .rs-rt-n{animation:rs-rt-by calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-q{animation:rs-rt-bq calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-binky .rs-rt-o{animation:rs-rt-bo calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-stand-up .rs-rt-j{animation:rs-rt-uj calc(3.6s / var(--rs-speed)) linear infinite}
.rs-rt-b-stand-up .rs-rt-t{animation:rs-rt-ut calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-stand-up .rs-rt-h{animation:rs-rt-uh calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-stand-up .rs-rt-l1{animation:rs-rt-uf calc(3.6s / var(--rs-speed)) linear infinite}
.rs-rt-b-stand-up .rs-rt-l2{animation:rs-rt-uw calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-stand-up .rs-rt-a{animation:rs-rt-ua calc(3.6s / var(--rs-speed)) linear infinite}
.rs-rt-b-stand-up .rs-rt-k{animation:rs-rt-ub calc(3.6s / var(--rs-speed)) linear infinite}
.rs-rt-b-stand-up .rs-rt-c{animation:rs-rt-uc calc(3.6s / var(--rs-speed)) linear infinite}
.rs-rt-b-stand-up .rs-rt-e1{animation:rs-rt-ue calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rt-b-stand-up .rs-rt-e2{animation:rs-rt-ug calc(3.6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rt-bj{0%,71%,100%{transform:translate(0,0)}19%{transform:translate(0,0.5px)}27%{transform:translate(0,3px)}29%{transform:translate(0,2px)}31%{transform:translate(0,-0.5px)}32%{transform:translate(0,-2.5px)}34%{transform:translate(-2px,-10px)}37%{transform:translate(-4.5px,-17.5px)}39%{transform:translate(-6px,-21.5px)}42%,45%{transform:translate(-7.5px,-24px)}48%{transform:translate(-5.5px,-21.5px)}50%{transform:translate(-4px,-17px)}52%{transform:translate(-1.5px,-11px)}54%{transform:translate(0,-4px)}55%{transform:translate(0,-1px)}58%,62%{transform:translate(0,2.5px)}}
@keyframes rs-rt-bf{0%,73%,100%{transform:translate(0,0) rotate(0deg)}19%{transform:translate(0,-0.5px) rotate(0deg)}27%{transform:translate(0,-4.5px) rotate(3deg)}28%{transform:translate(0,-4px) rotate(2deg)}29%{transform:translate(0,-1.5px) rotate(-1deg)}30%{transform:translate(0,0) rotate(-9deg)}34%{transform:translate(0,0) rotate(-55deg)}36%{transform:translate(0,0) rotate(-68deg)}43%{transform:translate(0,0) rotate(-45deg)}45%{transform:translate(0,0) rotate(-25deg)}48%{transform:translate(0,0) rotate(20deg)}50%{transform:translate(0,0) rotate(24deg)}51%{transform:translate(-0.5px,4px) rotate(19deg)}52%{transform:translate(-1px,4.5px) rotate(13deg)}54%{transform:translate(-1px,-0.5px) rotate(9deg)}55%{transform:translate(-0.5px,-2px) rotate(7deg)}59%{transform:translate(0,-2.5px) rotate(-1deg)}}
@keyframes rs-rt-ba{0%,76%,100%{transform:rotate(0deg)}21%{transform:rotate(1.5deg)}29%{transform:rotate(4deg)}31%{transform:rotate(11.5deg)}32%{transform:rotate(23deg)}33%{transform:rotate(58deg)}34%{transform:rotate(66.5deg)}35%{transform:rotate(23deg)}36%{transform:rotate(-25deg)}38%{transform:rotate(-61.5deg)}43%{transform:rotate(-105.5deg)}45%{transform:rotate(-103deg)}48%{transform:rotate(-79.5deg)}51%{transform:rotate(-51deg)}52%{transform:rotate(-43.5deg)}53%{transform:rotate(-26.5deg)}54%{transform:rotate(0deg)}55%{transform:rotate(16deg)}56%{transform:rotate(18.5deg)}58%{transform:rotate(6deg)}60%{transform:rotate(3.5deg)}}
@keyframes rs-rt-bb{0%,72%,100%{transform:rotate(0deg)}19%{transform:rotate(-1.5deg)}27%{transform:rotate(-11deg)}29%{transform:rotate(-10.5deg)}31%{transform:rotate(-18.5deg)}32%{transform:rotate(-27.5deg)}33%{transform:rotate(-42deg)}34%{transform:rotate(-38.5deg)}35%{transform:rotate(-44deg)}37%{transform:rotate(1.5deg)}39%{transform:rotate(17deg)}44%{transform:rotate(33deg)}48%{transform:rotate(18.5deg)}51%{transform:rotate(-9.5deg)}53%{transform:rotate(-32deg)}54%{transform:rotate(-38.5deg)}56%{transform:rotate(-28.5deg)}57%{transform:rotate(-24deg)}58%{transform:rotate(-15.5deg)}59%{transform:rotate(-11deg)}66%{transform:rotate(-4.5deg)}}
@keyframes rs-rt-bc{0%,73%,100%{transform:rotate(0deg)}20%{transform:rotate(1.5deg)}28%{transform:rotate(7deg)}30%{transform:rotate(1deg)}31%{transform:rotate(-5deg)}32%{transform:rotate(-17.5deg)}33%{transform:rotate(-54.5deg)}34%{transform:rotate(-76deg)}35%{transform:rotate(-40deg)}36%{transform:rotate(-44deg)}38%{transform:rotate(-97deg)}41%{transform:rotate(-133deg)}44%{transform:rotate(-147.5deg)}47%{transform:rotate(-130.5deg)}51%{transform:rotate(-41.5deg)}52%{transform:rotate(-10deg)}53%{transform:rotate(9deg)}54%{transform:rotate(5deg)}55%{transform:rotate(-3.5deg)}56%{transform:rotate(-5.5deg)}58%{transform:rotate(6deg)}63%{transform:rotate(5.5deg)}}
@keyframes rs-rt-bt{0%,17%,70%,100%{transform:rotate(0deg)}27%{transform:rotate(-3deg)}35%{transform:rotate(20deg)}51%{transform:rotate(-14deg)}59%{transform:rotate(1deg)}}
@keyframes rs-rt-bh{0%,17%,70%,100%{transform:translate(0,0) rotate(0deg)}27%{transform:translate(2.5px,2.5px) rotate(7deg)}43%{transform:translate(1px,2px) rotate(-16deg)}51%{transform:translate(5px,1px) rotate(2deg)}59%{transform:translate(0,4px) rotate(1deg)}}
@keyframes rs-rt-bw{0%,29%,48%,100%{transform:rotate(0deg)}36%{transform:rotate(78deg)}42%{transform:rotate(72deg)}}
@keyframes rs-rt-be{0%,18%,77%,100%{transform:rotate(0deg)}39%{transform:rotate(42deg)}56%{transform:rotate(-20deg)}62%{transform:rotate(16deg)}68%{transform:rotate(-5deg)}}
@keyframes rs-rt-bg{0%,18%,77%,100%{transform:rotate(0deg)}35%{transform:rotate(38deg)}43%{transform:rotate(-24deg)}52%{transform:rotate(-30deg)}62%{transform:rotate(14deg)}68%{transform:rotate(-5deg)}}
@keyframes rs-rt-bs{0%,27%,60%,100%{transform:rotate(0deg)}44%{transform:rotate(-50deg)}}
@keyframes rs-rt-by{0%,34%,53%,100%{transform:translateX(0)}40%,47%{transform:translateX(5.5px)}}
@keyframes rs-rt-bq{0%,36%,53%,100%{transform:rotate(0deg)}42%,47%{transform:rotate(26deg)}}
@keyframes rs-rt-bo{0%,34%,53%,100%{transform:scaleX(0)}40%,47%{transform:scaleX(0.72)}}
@keyframes rs-rt-uj{0%,95%,100%{transform:translate(0,0)}13%{transform:translate(0,0.5px)}17%{transform:translate(-1px,2px)}23%{transform:translate(-3px,0.5px)}32%{transform:translate(-5px,-3px)}75%{transform:translate(-4.5px,-2.5px)}86%{transform:translate(-0.5px,2px)}90%{transform:translate(0,1.5px)}}
@keyframes rs-rt-uf{0%,12%,95%,100%{transform:translate(0,0) rotate(0deg)}17%{transform:translate(1px,-3.5px) rotate(3deg)}19%{transform:translate(1.5px,-2px) rotate(0deg)}21%{transform:translate(1px,0.5px) rotate(-6deg)}23%{transform:translate(0,0) rotate(-14deg)}33%{transform:translate(0,0) rotate(-45deg)}75%{transform:translate(0,0) rotate(-38deg)}84%{transform:translate(0.5px,0) rotate(-3deg)}87%{transform:translate(0,-3px) rotate(2deg)}}
@keyframes rs-rt-ua{0%,100%{transform:rotate(0deg)}16%{transform:rotate(-1deg)}31%,74%{transform:rotate(-25deg)}80%{transform:rotate(-13.5deg)}86%{transform:rotate(0.5deg)}90%{transform:rotate(2deg)}}
@keyframes rs-rt-ub{0%,94%,100%{transform:rotate(0deg)}13%{transform:rotate(-1.5deg)}17%{transform:rotate(-5.5deg)}22%{transform:rotate(3deg)}31%{transform:rotate(24deg)}40%{transform:rotate(26deg)}74%{transform:rotate(24.5deg)}80%{transform:rotate(9deg)}86%{transform:rotate(-6deg)}89%{transform:rotate(-7deg)}}
@keyframes rs-rt-uc{0%,97%,100%{transform:rotate(0deg)}13%{transform:rotate(1.5deg)}19%{transform:rotate(8deg)}36%{transform:rotate(0deg)}76%{transform:rotate(1.5deg)}87%{transform:rotate(5.5deg)}}
@keyframes rs-rt-ut{0%,11%,93%,100%{transform:rotate(0deg)}17%{transform:rotate(-3deg)}34%{transform:rotate(66deg)}39%,72%{transform:rotate(63deg)}87%{transform:rotate(-2deg)}}
@keyframes rs-rt-uh{0%,11%,93%,100%{transform:translate(0,0) rotate(0deg)}17%{transform:translate(0.5px,2.5px) rotate(4deg)}34%{transform:translate(-7px,13px) rotate(-65deg)}39%,53%{transform:translate(-7px,13px) rotate(-63deg)}58%,67%{transform:translate(-7px,13px) rotate(-68deg)}72%{transform:translate(-7px,13px) rotate(-63deg)}87%{transform:translate(0,2.5px) rotate(0deg)}}
@keyframes rs-rt-uw{0%,20%,87%,100%{transform:rotate(0deg)}33%,72%{transform:rotate(-30deg)}}
@keyframes rs-rt-ue{0%,14%,97%,100%{transform:rotate(0deg)}25%{transform:rotate(14deg)}35%{transform:rotate(-10deg)}41%,45%{transform:rotate(-3deg)}50%,61%{transform:rotate(18deg)}66%,75%{transform:rotate(-3deg)}84%{transform:rotate(8deg)}90%{transform:rotate(-5deg)}}
@keyframes rs-rt-ug{0%,14%,97%,100%{transform:rotate(0deg)}25%{transform:rotate(14deg)}35%{transform:rotate(-10deg)}41%,75%{transform:rotate(-3deg)}84%{transform:rotate(8deg)}90%{transform:rotate(-5deg)}}
`;

const FOOT =
  "M78 87.5C79.5 90.5 78 93 75 93H53.5C48.5 93 49 87.5 54 87C61 87 68 86.5 73 85.5Q77 85 78 87.5Z";
const PAW = "M37.5 87H44.5V90Q44.5 93 41.5 93H36.5C33 93 33.5 88.5 37.5 87Z";
const EAR = "M34.5 48C31 40 30 31 33.5 24.5Q35 21.5 37.5 24C42 30 43 39 41 48Z";

const FAR = (
  <g className="rs-rt-t">
    <g className="rs-rt-h">
      <g transform="translate(-2.65 -9.25) scale(1.15)">
        <g className="rs-rt-e2">
          <path className="rs-rt-pt" transform="translate(-5 .6) rotate(-7 37 46)" d={EAR} />
        </g>
      </g>
    </g>
    <g transform="translate(-4 0)">
      <g className="rs-rt-l1">
        <path className="rs-rt-s rs-rt-l rs-rt-sf" d="M41 72.5V84" />
        <g className="rs-rt-l2">
          <path className="rs-rt-s rs-rt-l rs-rt-sf" d="M41 84V88" />
          <path className="rs-rt-far rs-rt-ff" d={PAW} />
        </g>
      </g>
    </g>
  </g>
);
const HIND_FAR = (
  <g className="rs-rt-q">
    <g className="rs-rt-a">
      <g className="rs-rt-k">
        <path className="rs-rt-s rs-rt-sf" d="M57 84.5L75 88.5" />
        <g className="rs-rt-c">
          <path className="rs-rt-far rs-rt-ff" d={FOOT} />
        </g>
      </g>
    </g>
  </g>
);
const TAIL = (
  <g className="rs-rt-r">
    <ellipse className="rs-rt-lt" cx="84.4" cy="76" rx="6" ry="5.6" />
    <path
      className="rs-rt-pt"
      d="M78 77C77 70 85 68.5 88.5 71.5C90.5 73.5 91 76 90 77.5C87 75.5 82 75 78 77Z"
    />
  </g>
);
const TRUNK = (
  <path
    className="rs-rt-f"
    d="M41 58C46 51.5 54 49.5 63 50.5C75 52 84 60.5 84 71.5C84 81.5 76 89.5 66 89.5C58 89.5 52 87.5 47 86C37 86.5 30 80 30 71C30 63 35 59 42 57Z"
  />
);
const HIND = (
  <g className="rs-rt-a">
    <g className="rs-rt-k">
      <path className="rs-rt-s" d="M57 84.5L75 88.5" />
    </g>
    <path
      className="rs-rt-f"
      d="M64 67C73 66 78.5 72 77.5 79C76.5 86 71 90.5 63 90.5C55 90.5 50.5 86.5 51 81C51.5 74 57 68 64 67Z"
    />
    <path className="rs-rt-ln" d="M66 67.5C57 67 51.5 74 51 80.5" />
    <g className="rs-rt-k">
      <g className="rs-rt-c">
        <path className="rs-rt-pt" d={FOOT} />
        <path
          className="rs-rt-ln"
          d="M74 86.5C68 87.5 60 87 54 87.5M52 92V90.5M54.5 92V90M57 92V90.5"
        />
      </g>
    </g>
  </g>
);
const NEAR = (
  <g className="rs-rt-l1">
    <path className="rs-rt-s rs-rt-l" d="M41 72.5V84" />
    <g className="rs-rt-l2">
      <path className="rs-rt-s rs-rt-l" d="M41 84V88" />
      <path className="rs-rt-pt" d={PAW} />
      <path className="rs-rt-ln" d="M36 92V90.5M38 92V90.5M40.5 92V90.5" />
    </g>
  </g>
);
const HEAD = (
  <>
    <g className="rs-rt-e1">
      <path className="rs-rt-pt" d={EAR} />
      <path className="rs-rt-in" d="M35 45C33 39 33 32.5 35 28C38 33 39 39 38 45Z" />
    </g>
    <path
      className="rs-rt-f"
      d="M32 43C40 43 45.5 48.5 45.5 56C45.5 63.5 40 68 31 68C23 68 18.5 63.5 18.5 57C18.5 49 24 43 32 43Z"
    />
    <g className="rs-rt-y">
      <path
        className="rs-rt-f"
        d="M24 53C18 53 15.5 57 16 60.5C16 65 20 67.5 25 67.5C31 67.5 33 64 33 60C33 56 29 53 24 53Z"
      />
    </g>
  </>
);

const ART = (
  <g transform="translate(5.4 12) scale(.87)">
    <path className="rs-rt-gr" d="M8 93H92A1.6 1.6 0 0 1 92 96.2H8A1.6 1.6 0 0 1 8 93Z" />
    <g className="rs-rt-j">
      <g className="rs-rt-edge">
        {FAR}
        {TAIL}
        {HIND_FAR}
        <g className="rs-rt-t">{TRUNK}</g>
        {HIND}
        <g className="rs-rt-t">
          {NEAR}
          <g className="rs-rt-h">
            <g transform="translate(-2.65 -9.25) scale(1.15)">{HEAD}</g>
          </g>
        </g>
      </g>
      {FAR}
      {TAIL}
      {HIND_FAR}
      <g className="rs-rt-t">
        {TRUNK}
        <path
          className="rs-rt-lt"
          d="M30 73C35 78 46 78 57 81.5C63 84 67 86.5 68 89.5C58 90 52 87.5 47 86C38 86.5 31 81 30 73Z"
        />
      </g>
      {HIND}
      <g className="rs-rt-t">
        {NEAR}
        <g className="rs-rt-h">
          <g transform="translate(-2.65 -9.25) scale(1.15)">
            {HEAD}
            <path className="rs-rt-ln" d="M43.5 62C41.5 65.5 38 67.5 33.5 68" />
            <g className="rs-rt-y">
              <ellipse className="rs-rt-pt rs-rt-n" cx="20.6" cy="58.6" rx="4.6" ry="4.4" />
              <path
                className="rs-rt-lt"
                d="M16.5 62.5C17.5 66 20.5 67.5 25 67.5C28 67.5 30 66.5 31.5 65C26 66 20.5 65.5 16.5 62.5Z"
              />
              <circle className="rs-rt-lt" cx="28.6" cy="53" r="5" />
              <circle className="rs-rt-eye" cx="28.6" cy="53" r="3.5" />
              <circle className="rs-rt-gl" cx="27.4" cy="51.8" r="1" />
              <g className="rs-rt-n">
                <path
                  className="rs-rt-in"
                  d="M16 57.5C17.5 56.5 19.5 57 19.5 58C19.5 59.5 17.5 60.5 16 60.5Q15.5 59 16 57.5Z"
                />
                <path className="rs-rt-ln" d="M17 60.5Q18 62.5 20 62.5" />
              </g>
            </g>
            <g className="rs-rt-o">
              <circle className="rs-rt-lt" cx="23" cy="53" r="4.6" />
              <circle className="rs-rt-eye" cx="23" cy="53" r="3.2" />
              <circle className="rs-rt-gl" cx="22" cy="51.8" r="1" />
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Rabbit spinner. You can pick a behavior (binky / standing up) and a morph (chestnut agouti / orange / black /
 * blue / Himalayan / ruby-eyed white).
 */
export function RabbitSpinner(props: AnimalSpinnerProps<RabbitMorph, RabbitBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="rabbit"
      prefix="rt"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
