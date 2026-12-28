import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Goldfish (Carassius auratus). Spec: specs/113-goldfish/spec.md
//
// The plain, single-tailed fish seen from the side, facing right.
// Behaviors: sift (it sucks up gravel head down, works it in its mouth, spits it out in a cloud that sinks, and swims
// on) / surface-feed (it rises nose up to a flake on the water, takes it, sinks back and levels out).
// Morphs: orange / red-and-white / calico / wild, the olive bronze of the wild fish.

/** Species metadata. */
export const GOLDFISH_INFO = {
  id: "goldfish",
  group: "fishes",
  nameJa: "キンギョ",
  nameEn: "Goldfish",
  scientificName: "Carassius auratus",
  behaviors: [
    {
      id: "sift",
      nameJa: "砂利をより分ける",
      nameEn: "Sift gravel",
      descriptionJa:
        "頭を下に向けて、餌のまじった砂利をひと口吸いこみ、口の中で動かす。餌だけを残して砂利を吐き出すと、砂利は小さな雲のようになって沈む。",
      descriptionEn:
        "Nose down, it sucks up a mouthful of gravel with food in it and works it in its mouth. It keeps the food and spits out the gravel, which sinks in a small cloud.",
      cycleSeconds: 5,
    },
    {
      id: "surface-feed",
      nameJa: "水面の餌を食べる",
      nameEn: "Feed at the surface",
      descriptionJa:
        "頭を上に向けて、水に浮いた餌まで上がり、フレークをひとつ口でとる。そのあと下がって、体を水平に戻す。",
      descriptionEn:
        "Nose up, it rises to food that floats on the water and picks off a single flake with its mouth. Then it sinks back and levels out.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "orange", nameJa: "オレンジ", nameEn: "Orange" },
    { id: "red-and-white", nameJa: "更紗（紅白）", nameEn: "Red and white" },
    { id: "calico", nameJa: "キャリコ", nameEn: "Calico" },
    { id: "wild", nameJa: "野生色（フナ色）", nameEn: "Wild type" },
  ],
  spec: "113-goldfish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GoldfishMorph = (typeof GOLDFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GoldfishBehavior = (typeof GOLDFISH_INFO)["behaviors"][number]["id"];

const MORPHS = ["orange", "red-and-white", "calico", "wild"] as const;
const BEHAVIORS = ["sift", "surface-feed"] as const;

// ray: the rays, the gill cover and the edge of the fins on the body, which part them from it in mono. edge: the rest of
// the outline, ink in mono, as are the scales: at 32 px their lines would turn the body gray.
// The patch of red-and-white is smaller in mono: as large as in color, it leaves a ring at 16 px.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "fin"
  | "edge"
  | "ray"
  | "scale"
  | "mark"
  | "speck"
  | "lip"
  | "mouth"
  | "iris"
  | "pupil"
  | "glint"
  | "stone"
  | "bed"
  | "water"
  | "food"
> = {
  color: {
    body: "#f26419",
    belly: "#ffb03b",
    fin: "#ff9838",
    edge: "#e2601a",
    ray: "#d64c0e",
    scale: "var(--rs-ray)",
    mark: "var(--rs-body)",
    speck: "var(--rs-body)",
    lip: "#ffc987",
    mouth: "#8c2d1a",
    iris: "#ffd66e",
    pupil: "#1a1720",
    glint: "#ffffff",
    stone: "#c9a679",
    bed: "#8d7150",
    water: "#5fb0da",
    food: "#a8432e",
  },
  mono: {
    body: "ink",
    belly: "ink",
    fin: "ink",
    edge: "ink",
    ray: "paper",
    scale: "ink",
    mark: "ink",
    speck: "ink",
    lip: "ink",
    mouth: "paper",
    iris: "paper",
    pupil: "ink",
    glint: "paper",
    stone: "ink",
    bed: "ink",
    water: "ink",
    food: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    "red-and-white": {
      color: {
        body: "#e83a1c",
        mark: "var(--rs-belly)",
        belly: "#fbf1e6",
        iris: "#e3e7ec",
        fin: "#f9d9c8",
        edge: "#d98a70",
        ray: "#bf4a33",
        scale: "var(--rs-body)",
      },
      mono: { mark: "paper" },
    },
    calico: {
      color: {
        body: "#93aac4",
        mark: "#ef7a2d",
        speck: "#2b2a33",
        belly: "#e9e2dc",
        fin: "#c9d3de",
        edge: "#7d8ca3",
        ray: "#6f83a0",
        scale: "var(--rs-body)",
      },
      mono: { speck: "paper" },
    },
    wild: {
      color: {
        body: "#8b7a33",
        belly: "#dcc98a",
        fin: "#a8935a",
        edge: "#6d5d2b",
        ray: "#63561f",
      },
    },
  },
};

const CSS = `
.rs-go-body{fill:var(--rs-body)}
.rs-go-belly{fill:var(--rs-belly)}
.rs-go-fin{fill:var(--rs-fin);stroke:var(--rs-edge);stroke-width:1.2;stroke-linejoin:round;stroke-linecap:round}
.rs-go-near{stroke:var(--rs-ray)}
.rs-go-rim{fill:none;stroke:var(--rs-edge);stroke-width:1.2}
.rs-go-web{fill:var(--rs-fin)}
.rs-go-ray,.rs-go-scale,.rs-go-gill,.rs-go-water,.rs-go-speck,.rs-go-grain{fill:none;stroke:var(--rs-ray);stroke-width:1.2;stroke-linecap:round}
.rs-go-scale{stroke:var(--rs-scale)}
.rs-go-gill{stroke-width:1.6}
.rs-go-mark{fill:var(--rs-mark);transform:translate(44px,47.6px) scale(.62,.5) translate(-43px,-49.4px)}
[data-variant=color] .rs-go-mark{transform:none}
.rs-go-m-orange .rs-go-mark,.rs-go-m-wild .rs-go-mark,.rs-go-speck{display:none}
.rs-go-m-calico .rs-go-speck{display:inline}
.rs-go-m-calico .rs-go-tail .rs-go-ray,.rs-go-m-calico .rs-go-back{stroke:var(--rs-speck)}
.rs-go-speck{stroke:var(--rs-speck);stroke-width:2.4}
.rs-go-lip{fill:var(--rs-lip);stroke:var(--rs-ray)}
.rs-go-mouth{fill:var(--rs-mouth)}
.rs-go-iris{fill:var(--rs-iris)}
.rs-go-pupil{fill:var(--rs-pupil)}
.rs-go-glint{fill:var(--rs-glint)}
.rs-go-stone{fill:var(--rs-stone)}
.rs-go-bed{fill:var(--rs-bed)}
.rs-go-grain{stroke:var(--rs-bed);stroke-width:3}
.rs-go-big{stroke-width:4}
.rs-go-next{transform:translateX(34px)}
.rs-go-water{stroke:var(--rs-water);stroke-width:2}
.rs-go-food{fill:var(--rs-food);stroke:var(--rs-food);stroke-linejoin:round}
.rs-go-pond,.rs-go-b-surface-feed .rs-go-gravel{display:none}
.rs-go-b-surface-feed .rs-go-pond{display:inline;transform:translateX(-6px)}
.rs-go-fish{transform-origin:54px 50px;transform:translate(-.5px,-2px) rotate(20deg) scale(.92)}
.rs-go-b-surface-feed .rs-go-fish{transform:translate(0,-3.6px) rotate(-55deg) scale(.92)}
.rs-go-tail,.rs-go-lobe{transform-origin:24px 49px}
.rs-go-pec{transform-origin:62.4px 56.8px}
.rs-go-throat{transform-origin:78px 55.6px;transform:scaleY(.3)}
.rs-go-tail{animation:rs-go-tail calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-go-lobe{animation:rs-go-lobe calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-go-low{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-go-pec{animation:rs-go-pec calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-go-tail{0%,100%{transform:scaleX(1) skewY(4deg)}50%{transform:scaleX(.78) skewY(-5deg)}}
@keyframes rs-go-lobe{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(1deg)}}
@keyframes rs-go-pec{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(22deg) scaleX(.8)}}
.rs-go-b-sift .rs-go-fish{animation:rs-go-dive calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-snout{animation:rs-go-snout calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-throat{animation:rs-go-throat calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-floor{animation:rs-go-bed calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-ga{animation:rs-go-ga calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-gb{animation:rs-go-gb calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-sift .rs-go-gc{animation:rs-go-gc calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-go-ga{transform:translate(91.5px,65px) scale(1.05) rotate(75deg)}
.rs-go-gb{transform:translate(90px,60px) scale(1.15) rotate(-28deg)}
.rs-go-gc{transform:translate(86.5px,63px) scale(1.05) rotate(20deg)}
.rs-go-lid{transform-origin:66px 50px}
.rs-go-b-sift .rs-go-lid{animation:rs-go-lid calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-go-lid{0%,10%,28%,38%,46%,54%,64%,100%{transform:none}17%,34%,42%,50%,58%{transform:scaleX(1.7)}}
@keyframes rs-go-dive{0%,100%{transform:translate(0,4px) rotate(27deg) scale(.92);animation-timing-function:ease-out}12%{transform:translate(.8px,15px) rotate(50deg) scale(.92)}17%{transform:translate(.4px,14.2px) rotate(48deg) scale(.92)}22%{transform:translate(.8px,15px) rotate(51deg) scale(.92)}34%{transform:translate(0,-3px) rotate(13deg) scale(.92)}46%{transform:translate(0,-1.4px) rotate(14deg) scale(.92)}57%{transform:translate(-2px,-3.4px) rotate(9deg) scale(.92)}63%{transform:translate(.6px,-1.4px) rotate(23deg) scale(.92)}69%{transform:translate(-3px,-2.6px) rotate(16deg) scale(.92)}84%{transform:translate(-1px,-1px) rotate(12deg) scale(.92);animation-timing-function:ease-in}}
.rs-go-b-surface-feed .rs-go-fish{animation:rs-go-rise calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-surface-feed .rs-go-snout{animation:rs-go-peck calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-surface-feed .rs-go-throat{animation:rs-go-gulp calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-go-b-surface-feed .rs-go-pond{animation:rs-go-drift calc(4s / var(--rs-speed)) linear infinite}
.rs-go-b-surface-feed .rs-go-f1{animation:rs-go-bite calc(4s / var(--rs-speed)) linear infinite}
.rs-go-f1{transform-origin:82px 21px}
@keyframes rs-go-rise{0%,100%{transform:translate(3px,4px) rotate(-18deg) scale(.92)}32%{transform:translate(-.6px,-1.6px) rotate(-50deg) scale(.92)}40%{transform:translate(.4px,-5.2px) rotate(-56deg) scale(.92)}46%{transform:translate(0,-4px) rotate(-53deg) scale(.92)}66%{transform:translate(1.4px,8px) rotate(-9deg) scale(.92)}84%{transform:translate(1.4px,7px) rotate(-10deg) scale(.92)}}
@keyframes rs-go-peck{0%,30%,48%,56%,64%,72%,80%,100%{transform:translate(-3.6px,-.5px)}38%,42%{transform:translate(0,0)}52%,60%,68%,76%{transform:translate(-2.2px,-.3px)}}
@keyframes rs-go-gulp{0%,40%,82%,100%{transform:scaleY(.3)}50%,58%,66%,74%{transform:scaleY(.8)}54%,62%,70%{transform:scaleY(.4)}}
@keyframes rs-go-drift{0%{transform:translateX(0)}100%{transform:translateX(-16px)}}
@keyframes rs-go-bite{0%,38%{transform:none}43%,100%{transform:translate(-3.4px,4.2px) scale(0)}}
@keyframes rs-go-snout{0%,6%,30%,59%,70%,100%{transform:translate(-3.6px,-.5px)}12%,22%{transform:translate(0,0)}62%,66%{transform:translate(0,0)}}
@keyframes rs-go-throat{0%,14%,66%,100%{transform:scaleY(.3)}26%,34%,42%,50%,58%{transform:none}30%,38%,46%,54%{transform:scaleY(.4)}}
@keyframes rs-go-bed{0%,20%{transform:translateX(0)}56%,82%{transform:translateX(-17px)}100%{transform:translateX(-34px)}}
@keyframes rs-go-ga{0%,17%,100%{transform:translate(71px,88.6px)}21%{transform:translate(70px,86px) scale(0)}62%{transform:translate(79px,60.6px) scale(0) rotate(75deg);animation-timing-function:cubic-bezier(.1,.6,.4,1)}68%{transform:translate(91.5px,65px) scale(1.05) rotate(75deg);animation-timing-function:ease-in}77%,82%{transform:translate(88px,88.6px)}}
@keyframes rs-go-gb{0%,15%,100%{transform:translate(71px,88.6px)}20%{transform:translate(70px,86px) scale(0)}63%{transform:translate(79px,61px) scale(0) rotate(-28deg);animation-timing-function:cubic-bezier(.1,.6,.4,1)}70%{transform:translate(90px,60px) scale(1.15) rotate(-28deg);animation-timing-function:ease-in}79%,82%{transform:translate(88px,88.6px)}}
@keyframes rs-go-gc{0%,13%,100%{transform:translate(71px,88.6px)}18%{transform:translate(70px,86px) scale(0)}63.5%{transform:translate(79px,61px) scale(0) rotate(20deg);animation-timing-function:cubic-bezier(.1,.6,.4,1)}71%{transform:translate(86.5px,63px) scale(1.05) rotate(20deg);animation-timing-function:ease-in}81%,82%{transform:translate(88px,88.6px)}}
`;

// The upper lobe of the tail; the lower one is its mirror image.
const LOBE = (
  <>
    <path d="M27 45C21 42.6 16.6 36.6 11 33C7.4 30.7 3.4 29.6 2 31.4C.8 33.4 2.4 37.6 5 41.6C7.4 44.8 9 47 9.6 49.4L26 51Z" />
    <path
      className="rs-go-ray"
      d="M20.6 45.6C17.4 42.8 12 37.6 7 35M15.6 45.4C13 44 10.2 42 7.8 40"
    />
  </>
);

// The tail is painted twice, with its edge and without, and so is the trunk with the throat: no line parts the two.
const LOBES = (
  <>
    <g transform="matrix(1 0 0 -1 0 98)">
      <g className="rs-go-lobe rs-go-low">{LOBE}</g>
    </g>
    <g className="rs-go-lobe">{LOBE}</g>
  </>
);

const TRUNK = (
  <path d="M80 49.6C77.4 44.8 72.6 39.8 66 37C60 34.6 53 34 46 35.8C38 37.8 31 42.8 23 44C20.6 46.4 20.6 51.4 23 53.8C30 54.6 36 59 44 62C52 64.8 62 64.8 69 61.8C74.6 59.2 78.6 56.4 80.6 53.4C81.3 52.2 80.9 51 80 49.6Z" />
);

const THROAT = (
  <g transform="rotate(-18 78 55.6)">
    <path className="rs-go-throat" d="M51 55.6C58 64.6 73 63.6 78 55.6Z" />
  </g>
);

const FISH = (
  <g className="rs-go-fish">
    <g className="rs-go-tail">
      <g className="rs-go-fin">{LOBES}</g>
      <g className="rs-go-web">{LOBES}</g>
    </g>
    <path
      className="rs-go-fin rs-go-anal"
      d="M37.4 58.8C37 63 35.6 67.6 33.2 70.4C29.6 70 26 66.6 24.6 62.4C24.8 59.6 25.6 56.6 27 53.6Z"
    />
    <path
      className="rs-go-fin rs-go-dorsal"
      d="M54 37C52.8 31 50.4 25.4 46.4 23C42.6 23.4 39.4 28.6 35.2 32.8C32.6 35 30 36.8 28 38.4L31 45L52 42Z"
    />
    <path
      className="rs-go-ray rs-go-back"
      d="M49.2 34.6L46.6 27.4M44.6 34.6L43.2 29.4M40.6 36L39 32.4M36.2 38L34.8 35.6"
    />
    <g className="rs-go-snout">
      <path
        className="rs-go-lip"
        d="M72 48.4L82 49C84.6 48.8 85.4 50 85 51.6L83.8 56.4C83.4 58 82 58.4 80.4 57.8L72 57Z"
      />
      <ellipse
        className="rs-go-mouth"
        cx="83.6"
        cy="53.4"
        rx="1.1"
        ry="3"
        transform="rotate(14 83.6 53.4)"
      />
    </g>
    <g className="rs-go-rim">
      {TRUNK}
      {THROAT}
    </g>
    <g className="rs-go-body">{TRUNK}</g>
    <g className="rs-go-belly">{THROAT}</g>
    <path
      className="rs-go-belly"
      d="M80.4 53.6C74 55 64 57.6 54 57.4C44 57.2 33 54.6 21.6 51.4L23 53.8C30 54.6 36 59 44 62C52 64.8 62 64.8 69 61.8C74.6 59.2 78.6 56.4 80.4 53.6Z"
    />
    <path
      className="rs-go-scale"
      d="M56 41.6q-2.6 2.5 0 5M49 41.6q-2.6 2.5 0 5M42 41.6q-2.6 2.5 0 5M52.5 46.6q-2.6 2.5 0 5M45.5 46.6q-2.6 2.5 0 5M38.5 46.6q-2.6 2.5 0 5M31.5 46.6q-2.6 2.2 0 4.4"
    />
    <path
      className="rs-go-mark"
      d="M60 56.4C59 53 60 50.6 58.4 48C57 45.6 55.6 49.8 53.4 48.6C49.6 47 51.6 40.4 47.6 39C43.4 38 43.8 45.4 40.6 47.8C37.4 50 35.4 45.8 32.4 44.8C29.6 44 27 45.6 26.4 49L27.6 54C36 57.4 45 59.4 54 59.4C56 59.4 58 59 60.6 58Z"
    />
    <path
      className="rs-go-speck"
      d="M57 39.6h.1M46 39.6h.1M44.6 48h.1M36 49h.1M53.6 51h.1M51.6 46h.1M28 47.6h.1"
    />
    <path className="rs-go-gill rs-go-lid" d="M65 40.6C60.2 45.4 60.2 54 65.2 59.4" />
    <path className="rs-go-gill" d="M80.8 53.2Q78.4 54.8 76 54.2" />
    <path
      className="rs-go-fin rs-go-near rs-go-pelvic"
      d="M52.6 63C53 67 51.8 71.6 49.4 74.8C45.8 74.6 42 72.4 40 69.4C41.6 66 43.6 63 45.6 61.6ZM49.4 65L47.6 70"
    />
    <path
      className="rs-go-fin rs-go-near rs-go-pec"
      d="M62.6 56.4C58 55.2 51.8 57.6 49 62.4C48.4 65.4 51.6 67.6 55.4 66.8C60 65.6 63 61.4 62.6 56.4ZM58.4 59.2L53 61.6M58.8 61L55 63.8"
    />
    <circle className="rs-go-iris" cx="71.6" cy="47.4" r="4.8" />
    <circle className="rs-go-pupil" cx="72" cy="47.4" r="3.5" />
    <circle className="rs-go-glint" cx="73.3" cy="46" r="1.2" />
  </g>
);

// One length of the gravel; it lies there four times
const PEBBLES = (
  <>
    <path
      className="rs-go-stone"
      d="M0 95a4.4 3.6 0 0 1 8.8 0a4.4 2.6 0 0 1-8.8 0M14.6 95.4a2.6 2.6 0 0 1 5.2 0a2.6 2.2 0 0 1-5.2 0M25.4 95a3.4 4.2 0 0 1 6.8 0a3.4 2.6 0 0 1-6.8 0"
    />
    <path
      className="rs-go-bed"
      d="M9.2 95.8a2.4 2.2 0 0 1 4.8 0a2.4 1.8 0 0 1-4.8 0M20.2 95.6a2.4 3 0 0 1 4.8 0a2.4 2 0 0 1-4.8 0M32.4 96a.8 1.4 0 0 1 1.6 0a.8 1 0 0 1-1.6 0"
    />
  </>
);

const ART = (
  <>
    <g className="rs-go-gravel">
      <g className="rs-go-ga">
        <path
          className="rs-go-grain rs-go-big"
          d="M-6.2 -.8h.1M-2.9 1.3h.1M.6 -3.2h.1M4.1 1.8h.1M4.3 -1.6h.1"
        />
      </g>
      <g className="rs-go-gb">
        <path
          className="rs-go-grain"
          d="M-8.8 1.5h.1M-6.9 1.7h.1M2.3 1.8h.1M1.2 -.7h.1M5.2 1.8h.1M5.9 -1.8h.1"
        />
      </g>
      <g className="rs-go-gc">
        <path
          className="rs-go-grain"
          d="M-7.9 0h.1M-1.8 -1.7h.1M-1.4 -4.3h.1M-.5 1.8h.1M5.1 -2.9h.1M7.2 .9h.1"
        />
      </g>
      <g className="rs-go-floor">
        {PEBBLES}
        <g className="rs-go-next">
          {PEBBLES}
          <g className="rs-go-next">
            {PEBBLES}
            <g className="rs-go-next">{PEBBLES}</g>
          </g>
        </g>
      </g>
    </g>
    <g className="rs-go-pond">
      <path
        className="rs-go-water"
        d="M-20 21q4 -1.8 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0"
      />
      <path className="rs-go-food rs-go-f1" d="M78.4 20.6L81 18.4L85.4 19.6L84.4 22.4L80 22.8Z" />
      <path
        className="rs-go-food"
        d="M94.4 20.6L97 18.4L101.4 19.6L100.4 22.4L96 22.8ZM110.4 20.6L113 18.4L117.4 19.6L116.4 22.4L112 22.8Z"
      />
    </g>
    {FISH}
  </>
);

/** Goldfish spinner. */
export function GoldfishSpinner(props: AnimalSpinnerProps<GoldfishMorph, GoldfishBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="goldfish"
      prefix="go"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
