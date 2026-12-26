import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Chicken (Gallus domesticus, also Gallus gallus domesticus). Spec: specs/088-chicken/spec.md
//
// A rooster of the Leghorn type from the side, facing right, on a line of ground.
// Behaviors: scratch (rakes the ground backward with one foot and then the other, four strokes, and pecks twice
// at what has turned up) / crow (dips forward, then stretches the neck and calls with the bill raised and open).
// Morphs: white, brown (the pattern of the wild ancestor) and black, colors of the same breed.

/** Species metadata. */
export const CHICKEN_INFO = {
  id: "chicken",
  group: "birds",
  nameJa: "ニワトリ",
  nameEn: "Chicken",
  scientificName: "Gallus domesticus",
  behaviors: [
    {
      id: "scratch",
      nameJa: "地面をかいてついばむ",
      nameEn: "Scratch and peck",
      descriptionJa:
        "片足ずつ交互に後ろへ蹴って地面をかき、そのあと頭を下げて、出てきたものをついばむ。ニワトリの採食行動。",
      descriptionEn:
        "Scratches the ground backward with one foot and then the other, then lowers its head and pecks at what has turned up. This is how chickens forage.",
      cycleSeconds: 4.8,
    },
    {
      id: "crow",
      nameJa: "ときをつくる",
      nameEn: "Crow",
      descriptionJa:
        "雄が首を伸ばし、くちばしを大きく開けて鳴く。縄張りを知らせる声と考えられている。夜明け前は、群れで順位が最も高い雄が最初に鳴く。",
      descriptionEn:
        "The rooster stretches its neck and calls with its bill wide open. Crowing is thought to advertise its territory; before dawn the highest-ranking rooster of a group crows first.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "white", nameJa: "白色", nameEn: "White" },
    { id: "brown", nameJa: "褐色", nameEn: "Brown" },
    { id: "black", nameJa: "黒色", nameEn: "Black" },
  ],
  spec: "088-chicken",
} as const satisfies SpeciesInfo;

/** Available morphs (plumage colors). */
export type ChickenMorph = (typeof CHICKEN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ChickenBehavior = (typeof CHICKEN_INFO)["behaviors"][number]["id"];

const MORPHS = ["white", "brown", "black"] as const;
const BEHAVIORS = ["scratch", "crow"] as const;

// hackle: the pointed feathers of neck and saddle. rim: a line around the plumage, for the white bird on a white page
// and the black one on a dark page. far: the far leg and the lower half of the bill. fold: the line that parts comb and
// bill from the face, where in color the feathers show through. crease: the same behind the wattle, in mono only. The
// plumage has so many tokens because the brown rooster has another color in every part.
const PALETTE: Palette<
  | "body"
  | "hackle"
  | "wing"
  | "tail"
  | "line"
  | "rim"
  | "comb"
  | "lobe"
  | "eye"
  | "pupil"
  | "glint"
  | "bill"
  | "far"
  | "mouth"
  | "fold"
  | "crease"
  | "grain"
  | "soil"
> = {
  color: {
    body: "#f7f2e7",
    hackle: "#fffdf7",
    wing: "#ece5d6",
    tail: "var(--rs-body)",
    line: "#c5bba9",
    rim: "#a1988a",
    comb: "#dc2f2c",
    lobe: "#fffdf7",
    eye: "#f7a823",
    pupil: "#1f1715",
    glint: "#ffffff",
    bill: "#f0b13a",
    far: "#c98a24",
    mouth: "#8f2436",
    fold: "var(--rs-hackle)",
    crease: "transparent",
    grain: "#c2701c",
    soil: "#96765a",
  },
  mono: {
    body: "ink",
    hackle: "ink",
    wing: "ink",
    tail: "ink",
    line: "paper",
    rim: "ink",
    comb: "ink",
    lobe: "ink",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    bill: "ink",
    far: "ink",
    mouth: "paper",
    fold: "paper",
    crease: "paper",
    grain: "ink",
    soil: "ink",
  },
  primary: "body",
  secondary: "comb",
  morphs: {
    brown: {
      color: {
        body: "#3d3a44",
        hackle: "#ee9d2d",
        wing: "#a8431f",
        tail: "#2f5a55",
        line: "#7a2d15",
        rim: "#8b8378",
      },
    },
    black: {
      color: {
        body: "#3c4152",
        hackle: "#4a5168",
        wing: "#4a5168",
        tail: "#343a4b",
        line: "#7f8aa6",
        rim: "#868da0",
      },
    },
  },
};

const CSS = `
.rs-cn-body{fill:var(--rs-body)}
.rs-cn-drum{fill:var(--rs-body);stroke:var(--rs-rim);stroke-width:1}
.rs-cn-hackle{fill:var(--rs-hackle)}
.rs-cn-wing{fill:var(--rs-wing)}
.rs-cn-tail{fill:var(--rs-tail)}
.rs-cn-line{fill:none;stroke:var(--rs-line);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.rs-cn-comb{fill:var(--rs-comb)}
.rs-cn-fold{fill:none;stroke:var(--rs-fold);stroke-width:1.3;stroke-linecap:round}
.rs-cn-wattle .rs-cn-fold{stroke:var(--rs-crease)}
.rs-cn-bill{fill:var(--rs-bill)}
.rs-cn-low .rs-cn-bill{fill:var(--rs-far)}
.rs-cn-mouth{fill:var(--rs-mouth)}
.rs-cn-lobe{fill:var(--rs-lobe);stroke:var(--rs-comb);stroke-width:1}
.rs-cn-eye{fill:var(--rs-eye)}
.rs-cn-pupil{fill:var(--rs-pupil)}
.rs-cn-glint{fill:var(--rs-glint)}
.rs-cn-shank{fill:none;stroke:var(--rs-bill);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.rs-cn-toe{stroke-width:2}
.rs-cn-far .rs-cn-shank{stroke:var(--rs-far)}
.rs-cn-rim path{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2;stroke-linejoin:round}
.rs-cn-ground{fill:none;stroke:var(--rs-soil);stroke-width:1.4;stroke-linecap:round}
.rs-cn-clod{fill:var(--rs-soil);transform:translate(44px,96px) scale(0)}
.rs-cn-grain{fill:var(--rs-grain);opacity:0}
.rs-cn-trunk{transform-origin:52px 64px}
.rs-cn-tail-rig{transform-origin:28px 52px}
.rs-cn-neck{transform-origin:61px 50px}
.rs-cn-nape{transform-origin:61px 60px}
.rs-cn-head{transform-origin:67px 26px}
.rs-cn-wattle{transform-origin:71.5px 31.5px}
.rs-cn-up,.rs-cn-low{transform-origin:74.6px 27.6px}
.rs-cn-thigh{transform-origin:53px 62px}
.rs-cn-shin{transform-origin:44.5px 78.5px}
.rs-cn-foot{transform-origin:50px 93.5px}
.rs-cn-b-scratch .rs-cn-trunk{animation:rs-cn-lean calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-neck{animation:rs-cn-reach calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-head{animation:rs-cn-look calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-nape{animation:rs-cn-pull calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-clod{animation:rs-cn-fling calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-g1{animation:rs-cn-g1 calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-g2{animation:rs-cn-g2 calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-low{animation:rs-cn-nip calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-trunk{animation:rs-cn-proud calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-neck{animation:rs-cn-stretch calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-nape{animation:rs-cn-grow calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-head{animation:rs-cn-chin calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-up{animation:rs-cn-up calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-low{animation:rs-cn-low calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-wattle{animation:rs-cn-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-crow .rs-cn-tail-rig{animation:rs-cn-droop calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-tail-rig{animation:rs-cn-balance calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-wattle{animation:rs-cn-dangle calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-cn-b-scratch .rs-cn-thigh{animation:rs-cn-hip calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-shin{animation:rs-cn-hock calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-foot{animation:rs-cn-toes calc(4.8s / var(--rs-speed)) linear infinite}
.rs-cn-b-scratch .rs-cn-far .rs-cn-thigh,.rs-cn-b-scratch .rs-cn-far .rs-cn-shin,.rs-cn-b-scratch .rs-cn-far .rs-cn-foot{animation-delay:calc(-4.25s / var(--rs-speed))}
@keyframes rs-cn-lean{0%,3.12%,94.79%,100%{transform:translateX(0) rotate(0deg)}13.54%{transform:translateX(2px) rotate(11deg)}25%{transform:translateX(-1px) rotate(15deg)}36.46%{transform:translateX(2px) rotate(12deg)}47.92%{transform:translateX(-1px) rotate(16deg)}54.17%{transform:translateX(0) rotate(17deg)}65.62%{transform:translateX(-4px) rotate(34deg)}70%{transform:translateX(-4px) rotate(30deg)}74.58%{transform:translateX(-5px) rotate(34deg)}77.08%{transform:translateX(-5px) rotate(33deg)}}
@keyframes rs-cn-reach{0%,3.12%,95.83%,100%{transform:rotate(0deg)}14.58%{transform:rotate(22deg)}25%,47.92%{transform:rotate(27deg)}36.46%{transform:rotate(21deg)}54.58%{transform:rotate(26deg)}65.62%{transform:rotate(85deg)}70%{transform:rotate(70deg)}74.58%{transform:rotate(88deg)}77.92%{transform:rotate(80deg)}}
@keyframes rs-cn-pull{0%,3.12%,96.88%,100%{transform:scaleY(1)}15.62%,54.17%,74.58%{transform:scaleY(.92)}65.62%{transform:scaleY(.96)}70%{transform:scaleY(.9)}}
@keyframes rs-cn-look{0%,3.12%,96.88%,100%{transform:translateY(0) rotate(0deg)}15.62%,54.17%{transform:translateY(2.7px) rotate(-26deg)}65.62%{transform:translateY(1.4px) rotate(-43deg)}70%{transform:translateY(3.4px) rotate(-40deg)}74.58%{transform:translateY(2.7px) rotate(-42deg)}}
@keyframes rs-cn-balance{0%,4.17%,95.83%,100%{transform:rotate(0deg)}14.58%{transform:rotate(-8deg)}26.04%{transform:rotate(-3deg)}37.5%{transform:rotate(-8deg)}48.96%{transform:rotate(-3deg)}66.67%,75%{transform:rotate(-20deg)}}
@keyframes rs-cn-dangle{0%,4.17%,97.92%,100%{transform:rotate(0deg)}16.67%{transform:rotate(-8deg)}54.17%{transform:rotate(-17deg)}66.25%{transform:rotate(-64deg)}71.25%{transform:rotate(-54deg)}75.42%{transform:rotate(-69deg)}82.29%{transform:rotate(-61deg)}}
@keyframes rs-cn-fling{0%,17.5%,28.96%,40.42%,51.88%,100%{transform:translate(44px,96px) scale(0)}27.08%,38.54%,50%,61.46%{transform:translate(13px,96px) scale(0)}19.79%,31.25%,42.71%,54.17%{transform:translate(34px,86px) scale(.8)}22.29%,33.75%,45.21%,56.67%{transform:translate(24px,84px) scale(1)}26.04%,37.5%,48.96%,60.42%{transform:translate(13px,96px) scale(1)}}
@keyframes rs-cn-g1{0%,49.79%{opacity:0}50%,65.21%{opacity:1}65.42%,100%{opacity:0}}
@keyframes rs-cn-g2{0%,49.79%{opacity:0}50%,74.17%{opacity:1}74.38%,100%{opacity:0}}
@keyframes rs-cn-proud{0%,5%,93.75%,100%{transform:translateX(0) rotate(0deg)}14.5%{transform:translateX(0) rotate(10deg)}25%,42.5%{transform:translateX(4px) rotate(-13deg)}72.5%{transform:translateX(5px) rotate(-6deg)}}
@keyframes rs-cn-stretch{0%,5%,96.25%,100%{transform:rotate(0deg)}15%{transform:rotate(22deg)}25.5%{transform:rotate(8deg)}42.5%{transform:rotate(13deg)}72.5%{transform:rotate(33deg)}}
@keyframes rs-cn-grow{0%,5%,95%,100%{transform:scaleY(1)}14.5%{transform:scaleY(.86)}25.5%{transform:scaleY(1.1)}30.5%{transform:scaleY(1.05)}36.25%{transform:scaleY(1.13)}40.5%{transform:scaleY(1.08)}48.75%{transform:scaleY(1.18)}72.5%{transform:scaleY(1.26)}}
@keyframes rs-cn-chin{0%,5%,95%,100%{transform:translateY(0) rotate(0deg)}14.5%{transform:translateY(4.8px) rotate(0deg)}25.5%{transform:translateY(-3.4px) rotate(-23deg)}30.5%{transform:translateY(-1.7px) rotate(-17deg)}36.25%{transform:translateY(-4.4px) rotate(-28deg)}40.5%{transform:translateY(-2.7px) rotate(-22deg)}48.75%{transform:translateY(-6.1px) rotate(-38deg)}72.5%{transform:translateY(-8.8px) rotate(-60deg)}}
@keyframes rs-cn-nip{0%,60.83%,65.62%,70.42%,74.58%,100%{transform:rotate(0deg)}63.54%,72.71%{transform:rotate(18deg)}}
@keyframes rs-cn-up{0%,20.5%,80%,100%{transform:rotate(0deg)}25%,35.5%{transform:rotate(-14deg)}30.5%,40.5%{transform:rotate(-6deg)}46.25%,71.25%{transform:rotate(-18deg)}}
@keyframes rs-cn-low{0%,20.5%,80%,100%{transform:rotate(0deg)}25%,35.5%{transform:rotate(26deg)}30.5%,40.5%{transform:rotate(10deg)}46.25%,71.25%{transform:rotate(33deg)}}
@keyframes rs-cn-sway{0%,6.25%,97.5%,100%{transform:rotate(0deg)}15.75%{transform:rotate(-24deg)}26.5%,37.5%{transform:rotate(25deg)}31.75%{transform:rotate(17deg)}41.5%{transform:rotate(18deg)}50%{transform:rotate(32deg)}72.5%{transform:rotate(33deg)}87.5%{transform:rotate(13deg)}}
@keyframes rs-cn-droop{0%,7.5%,92.5%,100%{transform:rotate(0deg)}15.5%{transform:rotate(-6deg)}26.25%,72.5%{transform:rotate(7deg)}}
@keyframes rs-cn-hip{0%,10.4%,21.7%,33.3%,44.6%,100%{transform:rotate(0deg)}11.2%,34.1%{transform:rotate(8.8deg)}12%,34.9%{transform:rotate(16.8deg)}12.8%,35.7%{transform:rotate(13deg)}13.6%,36.5%{transform:rotate(-.1deg)}14.9%,37.8%{transform:rotate(-36.9deg)}16%,39%{transform:rotate(-19.2deg)}17.6%,40.5%{transform:rotate(6.3deg)}18.9%,41.8%{transform:rotate(24.6deg)}20%,42.9%{transform:rotate(38.2deg)}20.9%,43.8%{transform:rotate(25.1deg)}}
@keyframes rs-cn-hock{0%,10.4%,21.7%,33.3%,44.6%,100%{transform:rotate(0deg)}11.2%,34.1%{transform:rotate(-18deg)}12%,34.9%{transform:rotate(-39.8deg)}12.8%,35.7%{transform:rotate(-54.9deg)}13.6%,36.5%{transform:rotate(-55.3deg)}14.9%,37.8%{transform:rotate(19.7deg)}16%,39%{transform:rotate(4.5deg)}17.6%,40.5%{transform:rotate(.3deg)}18.9%,41.8%{transform:rotate(-8.1deg)}20%,42.9%{transform:rotate(-24.1deg)}20.9%,43.8%{transform:rotate(-24.4deg)}}
@keyframes rs-cn-toes{0%,10.4%,21.7%,33.3%,44.6%,100%{transform:rotate(0deg)}11.2%,34.1%{transform:rotate(23deg)}12%,34.9%{transform:rotate(53deg)}12.8%,35.7%{transform:rotate(73deg)}13.6%,36.5%{transform:rotate(79deg)}14.9%,37.8%{transform:rotate(12deg)}16%,39%{transform:rotate(15deg)}17.6%,40.5%{transform:rotate(-1deg)}18.9%,41.8%{transform:rotate(13deg)}20%,42.9%{transform:rotate(42deg)}20.9%,43.8%{transform:rotate(25deg)}}
`;

// What shows in the outline is drawn twice: first as the rim, then in its colors.
const TAIL = (
  <g className="rs-cn-tail-rig">
    <path
      className="rs-cn-tail"
      d="M36 46C36 30 28 17 15 15C8 14 3.6 19 2.6 27C6 23 9.6 22 12.6 23.6C7.6 25 4 31 4.6 41C7.6 35.6 11 33.4 14.4 33.6C10.6 37 9.6 43 12 52C14 48 16.6 46.4 19 46.6C17.6 50 18 54 20.6 58L34 62Z"
    />
  </g>
);
const LEG = (
  <g className="rs-cn-thigh">
    <g className="rs-cn-shin">
      <path className="rs-cn-shank" d="M44.5 78.5L50 93.5" />
      <g className="rs-cn-foot">
        <path
          className="rs-cn-shank rs-cn-toe"
          d="M50 93.5L59.8 95M50 93.5L57.6 97.4M50 93.5L51.6 97.8M50 93.5L42.8 96.2"
        />
      </g>
    </g>
    <path
      className="rs-cn-drum"
      d="M43 58L64 62C62 72 53 76.6 47.2 81.6C44.2 82.6 41.6 80 42.2 77.2C43.4 71 42.6 64 43 58Z"
    />
  </g>
);
const TRUNK = (
  <path
    className="rs-cn-body"
    d="M61 39.6C53 39.6 49 47.6 27 47C18 48 18 56 24 62C31 69.4 41 73 52 72.4C66 71.6 76 64 76 53C76 46 69 39.6 61 39.6Z"
  />
);
const NECK = (
  <path
    className="rs-cn-hackle rs-cn-nape"
    d="M59.8 24C59 32 57 40 53 49L53 53.4L56 53L54.6 57.6L58.2 56.4L58.8 62L62.4 58L65.2 61.6L67.4 57.6L70.4 58.6C75 50 75.6 40 73 28C71 16 61 15 59.8 24Z"
  />
);

const ART = (
  <g transform="translate(-.3 4.4) scale(.93)">
    <path className="rs-cn-ground" d="M4 98.6H98" />
    <circle className="rs-cn-grain rs-cn-g1" cx="82.5" cy="96.2" r="1.7" />
    <circle className="rs-cn-grain rs-cn-g2" cx="78" cy="96.2" r="1.7" />
    <g className="rs-cn-rim">
      <g className="rs-cn-trunk">{TAIL}</g>
    </g>
    <g className="rs-cn-trunk">{TAIL}</g>
    <g className="rs-cn-far" transform="translate(10.5 -2)">
      {LEG}
    </g>
    <g className="rs-cn-near">{LEG}</g>
    <path
      className="rs-cn-clod"
      d="M-2.4 -1L0 -2.6L2.4 -.6L1 1.8H-1.8ZM-11.6 -7L-9 -8L-7.6 -6L-9.6 -4.4ZM3 -11L5.6 -10.6L5.2 -8L2.6 -8.4ZM-4 -14L-2.4 -14.6L-1.8 -13L-3.4 -12.4Z"
    />
    <g className="rs-cn-rim">
      <g className="rs-cn-trunk">
        {TRUNK}
        <g className="rs-cn-neck">{NECK}</g>
      </g>
    </g>
    <g className="rs-cn-trunk">
      {TRUNK}
      <path
        className="rs-cn-hackle"
        d="M61 39.6C53 39.6 49 47.6 27 47C21 47.4 19.4 51.6 20.6 56L25 54.6L26 60.6L30.6 57.6L33 60L56 56Z"
      />
      <path
        className="rs-cn-wing"
        d="M62 51C53 47 42 50 32 59.6C38 66.6 50 69.6 58 65C63 62 65 56 62 51Z"
      />
      <path
        className="rs-cn-line"
        d="M32 59.6C38 66.6 50 69.6 58 65M37.6 57.6C41.6 60.4 46 61.4 50 61"
      />
      <g className="rs-cn-neck">
        {NECK}
        <path
          className="rs-cn-line rs-cn-nape"
          d="M53 49V53.4L56 53L54.6 57.6L58.2 56.4L58.8 62L62.4 58L65.2 61.6L67.4 57.6L70.4 58.6"
        />
        <g className="rs-cn-head">
          <g className="rs-cn-wattle">
            <path
              className="rs-cn-comb"
              d="M67.6 29C66.4 35 67.4 43.4 71.6 43.6C76 43.8 77.2 36 76 29Z"
            />
            <path className="rs-cn-fold" d="M67.3 34C67.2 37.2 67.8 40.2 69 42" />
          </g>
          <path
            className="rs-cn-comb rs-cn-crest"
            d="M76.6 21.6C78.6 18 79.4 14.4 79.4 10.4C77.8 10.6 76.8 11.2 75.6 12.2C75.8 9.8 75.4 8 74.4 5.6C72.4 6.8 71 8.2 70 10.2C69.4 7.6 68.2 5.2 66.4 3.2C64.6 5 63.4 7.2 63 9.8C61.4 7.6 59.2 6 56.6 5C56.2 7.4 56.2 9.8 56.8 12.2C54.6 11.2 52.2 11 49.6 11.4C49.6 15.6 52.8 21.4 60.6 22.8Z"
          />
          <path
            className="rs-cn-comb rs-cn-face"
            d="M78.6 20.6C74.5 17.4 66 18 64 23C62.4 28 64.4 33.6 69 34C74 34.4 77.6 32.6 78.4 29Z"
          />
          <path className="rs-cn-fold" d="M59 22.4C64 18.4 72 16.8 77.4 19.8" />
          <g className="rs-cn-low">
            <path className="rs-cn-mouth" d="M74.6 27.6L80 21.4Q80 25.6 82.6 28.4Z" />
            <path
              className="rs-cn-bill"
              d="M74.6 27.6C78 27.4 82 27.2 85.6 28.2C83.6 31.6 80 33 76.2 32.4Z"
            />
            <path className="rs-cn-fold" d="M74.6 27.6L76.2 32.4" />
          </g>
          <g className="rs-cn-up">
            <path
              className="rs-cn-bill"
              d="M77 19.6C82.4 19.4 87 23 88.2 28.8C84.6 27.4 80 27.4 74.6 27.6Z"
            />
            <path className="rs-cn-fold" d="M77 19.6L74.6 27.6" />
          </g>
          <ellipse className="rs-cn-lobe" cx="65.4" cy="28.8" rx="2.5" ry="3.3" />
          <circle className="rs-cn-eye" cx="70.4" cy="23.8" r="2.9" />
          <circle className="rs-cn-pupil" cx="70.8" cy="23.8" r="1.7" />
          <circle className="rs-cn-glint" cx="71.4" cy="23.1" r=".6" />
        </g>
      </g>
    </g>
  </g>
);

/** Chicken spinner. You can pick a behavior (scratch / crow) and a morph (white / brown / black). */
export function ChickenSpinner(props: AnimalSpinnerProps<ChickenMorph, ChickenBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="chicken"
      prefix="cn"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
