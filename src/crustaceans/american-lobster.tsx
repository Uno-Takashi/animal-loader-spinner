import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// American lobster (Homarus americanus). Spec: specs/131-american-lobster/spec.md
//
// Seen from above, the claws up and the tail down: the broad crusher claw on the left, the slim cutter claw on the
// right. It lives under the rock at the bottom, whose two sides stand beside the dark entrance.
// Behaviors: bulldoze (brings sand out from under the rock, pushes it ahead between its claws, opens them, and walks
// backward while the heap lies flat on the ground) / claw-spread (stands before its shelter, both claws wide apart).
// Morphs: colorings found in nature.

/** Species metadata. */
export const AMERICAN_LOBSTER_INFO = {
  id: "american-lobster",
  group: "crustaceans",
  nameJa: "アメリカンロブスター",
  nameEn: "American lobster",
  scientificName: "Homarus americanus",
  behaviors: [
    {
      id: "bulldoze",
      nameJa: "巣穴の砂を押し出す",
      nameEn: "Push out sand",
      descriptionJa:
        "夜、巣穴にたまった砂やごみを、ブルドーザーのように外へ押し出す。嵐のあとに特によく見られる。押すのは、口の周りのあしと、前のほうの歩くあし。",
      descriptionEn:
        "At night it bulldozes sand and debris out of its shelter, especially after storms. The legs around its mouth and the front walking legs do the pushing.",
      cycleSeconds: 5,
    },
    {
      id: "claw-spread",
      nameJa: "はさみを広げて威嚇する",
      nameEn: "Claw spread",
      descriptionJa:
        "体を持ち上げ、大きなはさみを左右に広げて相手を威嚇する。ほかのロブスターが近づくと、巣穴の外に出て行うこともある。",
      descriptionEn:
        "Raises its body and spreads its large claws wide to threaten an opponent. It may do so outside its shelter when another lobster comes near.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "blue", nameJa: "青", nameEn: "Blue" },
    { id: "yellow", nameJa: "黄", nameEn: "Yellow" },
    { id: "calico", nameJa: "キャリコ", nameEn: "Calico" },
    { id: "split", nameJa: "左右2色", nameEn: "Split-colored" },
  ],
  spec: "131-american-lobster",
} as const satisfies SpeciesInfo;

/** Available morphs (colorings found in nature). */
export type AmericanLobsterMorph = (typeof AMERICAN_LOBSTER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AmericanLobsterBehavior = (typeof AMERICAN_LOBSTER_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "blue", "yellow", "calico", "split"] as const;
const BEHAVIORS = ["bulldoze", "claw-spread"] as const;

// half: the right half of the split-colored lobster, in every other one the color of the body. trim: the inner edge of
// the claws. feel: the antennae. spot: the mottling. hole: the dark under the rock.
const PALETTE: Palette<
  | "body"
  | "half"
  | "seam"
  | "leg"
  | "fan"
  | "trim"
  | "feel"
  | "spot"
  | "eye"
  | "glint"
  | "sand"
  | "grain"
  | "rock"
  | "hole"
> = {
  color: {
    body: "#827a38",
    half: "var(--rs-body)",
    seam: "#433f1b",
    leg: "#9d8844",
    fan: "#c89240",
    trim: "#ec7a30",
    feel: "#b04a2e",
    spot: "#645d2b",
    eye: "#1f1b16",
    glint: "#ffffff",
    sand: "#dcbc7e",
    grain: "#a98146",
    rock: "#6f6979",
    hole: "#332d3d",
  },
  mono: {
    body: "ink",
    half: "ink",
    seam: "paper",
    leg: "ink",
    fan: "ink",
    trim: "ink",
    feel: "ink",
    spot: "ink",
    eye: "ink",
    glint: "paper",
    sand: "ink",
    grain: "ink",
    rock: "ink",
    hole: "ink",
  },
  primary: "body",
  secondary: "trim",
  morphs: {
    blue: {
      color: {
        body: "#2f66d8",
        seam: "#1b3d8f",
        leg: "#3f7be6",
        fan: "#4f8cf0",
        trim: "#c4d8ff",
        feel: "#2a55b0",
        spot: "#2857bd",
      },
    },
    yellow: {
      color: {
        body: "#f1b72f",
        seam: "#a9690f",
        leg: "#e9a93a",
        fan: "#f4c95a",
        trim: "#c4601d",
        feel: "#d2702a",
        spot: "#dc9826",
      },
    },
    calico: {
      color: {
        body: "#ea9032",
        seam: "#8a4a14",
        leg: "#e09a4a",
        fan: "#efa650",
        trim: "#f6d9a8",
        feel: "#b9542a",
        spot: "#2f2722",
      },
      mono: { spot: "paper" },
    },
    split: {
      color: {
        body: "#6b6346",
        half: "#ea8a2e",
        seam: "#2b2618",
        leg: "#7d7350",
        fan: "#766c4c",
        trim: "#f6d9a8",
        spot: "transparent",
      },
    },
  },
};

// The feet of the two leg sets (s, t) move by a skew, which shifts them along the way of the body only, and with the same
// easing as the body (go): what stands on the ground stays there. The heap (pile) sinks onto the same drawing on the
// ground (strewn), fades while it lies there, unseen, and starts again under the rock. The inner svg cuts off what is
// under the rock.
const CSS = `
.rs-lo-body{fill:var(--rs-body)}
.rs-lo-fan{fill:var(--rs-fan)}
.rs-lo-r .rs-lo-body,.rs-lo-m-split .rs-lo-r .rs-lo-fan{fill:var(--rs-half)}
.rs-lo-eye{fill:var(--rs-eye)}
.rs-lo-glint{fill:var(--rs-glint)}
.rs-lo-line{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-lo-spot{stroke:var(--rs-spot);stroke-width:2.6}
.rs-lo-tail .rs-lo-spot{opacity:0}
.rs-lo-seam{stroke:var(--rs-seam);stroke-width:1.1}
.rs-lo-trim{stroke:var(--rs-trim);stroke-width:2}
.rs-lo-leg{stroke:var(--rs-leg);stroke-width:2.3}
.rs-lo-m-split .rs-lo-r .rs-lo-leg{stroke:var(--rs-half)}
.rs-lo-feel{stroke:var(--rs-feel);stroke-width:1.4}
.rs-lo-heap{stroke:var(--rs-grain);stroke-width:1.6;stroke-dasharray:0 3}
.rs-lo-grain{stroke:var(--rs-grain);stroke-width:2.6}
.rs-lo-rock{stroke:var(--rs-rock);stroke-width:1.8}
.rs-lo-hole{fill:none}
[data-variant=color] .rs-lo-spot{stroke-width:3.4;opacity:1}
[data-variant=color] .rs-lo-grain{stroke-width:1.7}
[data-variant=color] .rs-lo-strewn{opacity:.75}
[data-variant=color] .rs-lo-heap{fill:var(--rs-sand);stroke:none}
[data-variant=color] .rs-lo-rock{fill:var(--rs-rock);stroke:none}
[data-variant=color] .rs-lo-hole{fill:var(--rs-hole)}
.rs-lo-arm{transform-origin:45px 39px}
.rs-lo-tail{transform-origin:50px 55px;animation:rs-lo-sway calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-fin{transform-origin:50px 74px}
.rs-lo-s,.rs-lo-t{transform-origin:43.5px 0px}
.rs-lo-pile,.rs-lo-strewn{transform-origin:50px 15px}
.rs-lo-strewn{transform:translateY(-2.5px) scale(1.15,.6)}
.rs-lo-s{transform:skewY(-8.52deg)}
.rs-lo-t{transform:skewY(4.97deg)}
.rs-lo-back,.rs-lo-ahead{transform-origin:45.4px 35.4px}
.rs-lo-back{animation:rs-lo-sweep calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-r .rs-lo-back{animation-delay:calc(-1.7s / var(--rs-speed))}
.rs-lo-ahead{animation:rs-lo-point calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-r .rs-lo-ahead{animation-delay:calc(-.3s / var(--rs-speed))}
.rs-lo-b-bulldoze .rs-lo-go,.rs-lo-b-bulldoze .rs-lo-pile{transform:translateY(3.3px)}
.rs-lo-b-bulldoze .rs-lo-go{animation:rs-lo-go calc(5s / var(--rs-speed)) linear infinite}
.rs-lo-b-bulldoze .rs-lo-s{animation:rs-lo-s calc(5s / var(--rs-speed)) linear infinite}
.rs-lo-b-bulldoze .rs-lo-t{animation:rs-lo-t calc(5s / var(--rs-speed)) linear infinite}
.rs-lo-b-bulldoze .rs-lo-pile{animation:rs-lo-pile calc(5s / var(--rs-speed)) linear infinite}
.rs-lo-b-bulldoze .rs-lo-claw{transform:rotate(-17deg);animation:rs-lo-claw calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-bulldoze .rs-lo-fin{animation:rs-lo-fin calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-bulldoze .rs-lo-ahead,.rs-lo-b-claw-spread .rs-lo-back,.rs-lo-b-claw-spread .rs-lo-pile,.rs-lo-b-claw-spread .rs-lo-strewn{opacity:0}
.rs-lo-b-claw-spread .rs-lo-t{transform:skewY(-1.81deg)}
.rs-lo-b-claw-spread .rs-lo-go{animation:rs-lo-rear calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-claw-spread .rs-lo-s{animation:rs-lo-brace calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-claw-spread .rs-lo-t{animation:rs-lo-hold calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-claw-spread .rs-lo-arm{transform:rotate(-14deg);animation:rs-lo-raise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-claw-spread .rs-lo-claw{transform:rotate(-48deg);animation:rs-lo-wide calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-lo-b-claw-spread .rs-lo-finger{transform:rotate(26deg);animation:rs-lo-gape calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-lo-sweep{0%,100%{transform:skewX(-6deg) skewY(-3deg)}22%{transform:skewX(3deg) skewY(10deg)}48%{transform:skewX(9deg) skewY(-2deg)}76%{transform:skewX(-2deg) skewY(-13deg)}}
@keyframes rs-lo-point{0%,100%{transform:rotate(9deg)}17%{transform:rotate(-5deg)}30%{transform:rotate(6deg)}46%{transform:rotate(-2deg)}68%,84%{transform:rotate(19deg)}}
@keyframes rs-lo-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes rs-lo-go{0%,100%{transform:translateY(6.72px)}6%{transform:translateY(3.3px);animation-timing-function:ease-out}16%,34%{transform:translateY(0);animation-timing-function:ease-in}44%{transform:translateY(4.83px)}54%{transform:translateY(13.17px);animation-timing-function:ease-out}64%,76%{transform:translateY(18px);animation-timing-function:ease-in}86%{transform:translateY(14.7px)}96%{transform:translateY(9px)}}
@keyframes rs-lo-s{0%,100%{transform:skewY(1.72deg)}6%{transform:skewY(-8.52deg);animation-timing-function:ease-out}16%,34%{transform:skewY(-7.25deg);animation-timing-function:ease-in}44%{transform:skewY(7.25deg)}54%{transform:skewY(-9.95deg);animation-timing-function:ease-out}64%,76%{transform:skewY(4.51deg);animation-timing-function:ease-in}86%{transform:skewY(-5.42deg)}96%{transform:skewY(8.52deg)}}
@keyframes rs-lo-t{0%,100%{transform:skewY(-3.16deg)}6%{transform:skewY(4.97deg);animation-timing-function:ease-out}16%,34%{transform:skewY(-4.97deg);animation-timing-function:ease-in}44%{transform:skewY(-12.37deg)}54%{transform:skewY(12.37deg);animation-timing-function:ease-out}64%,76%{transform:skewY(-4.51deg);animation-timing-function:ease-in}86%{transform:skewY(8.52deg)}96%{transform:skewY(-8.52deg)}}
@keyframes rs-lo-pile{0%,100%{transform:translateY(7.5px) scale(.9)}6%{transform:translateY(3.7px) scale(.95);animation-timing-function:ease-out}16%,22%{transform:translateY(0) scale(1);animation-timing-function:ease-in}34%,60%{transform:translateY(-2.5px) scale(1.15,.6)}36%{opacity:1}60%{opacity:0}60.01%{opacity:1;transform:translateY(83px) scale(.8)}76%{transform:translateY(33px) scale(.8)}86%{transform:translateY(17.3px) scale(.8)}96%{transform:translateY(10.2px) scale(.87)}}
@keyframes rs-lo-claw{0%,100%{transform:rotate(-16deg)}14%{transform:rotate(-19deg)}27%,50%{transform:rotate(-31deg)}66%,74%{transform:rotate(4deg)}87%{transform:rotate(-14deg)}}
@keyframes rs-lo-fin{0%,10%,100%{transform:scaleX(1.06)}22%,70%{transform:scaleX(.9)}}
@keyframes rs-lo-rear{0%,100%{transform:translateY(1.5px)}16%,46%{transform:translateY(0)}68%,86%{transform:translateY(3px)}}
@keyframes rs-lo-brace{0%,100%{transform:skewY(-4.05deg)}16%,46%{transform:skewY(-8.52deg)}68%,86%{transform:skewY(.46deg)}}
@keyframes rs-lo-hold{0%,100%{transform:skewY(2.71deg)}16%,46%{transform:skewY(-1.81deg)}68%,86%{transform:skewY(7.2deg)}}
@keyframes rs-lo-raise{0%,100%{transform:rotate(-6deg)}14%,24%{transform:rotate(-16deg)}19%,46%{transform:rotate(-13deg)}66%,84%{transform:rotate(2deg)}}
@keyframes rs-lo-wide{0%,100%{transform:rotate(-16deg)}16%,34%{transform:rotate(-52deg)}25%,48%{transform:rotate(-45deg)}68%,86%{transform:rotate(-4deg)}}
@keyframes rs-lo-gape{0%,100%{transform:rotate(8deg)}18%,46%{transform:rotate(28deg)}32%{transform:rotate(22deg)}62%,88%{transform:rotate(0)}}
`;

const LEGS_ODD = (
  <path
    className="rs-lo-line rs-lo-leg"
    d="M44 42.4L34.6 41L27 37.8L24 36.6M27 37.8L25 35.2M44 49.8L33 51.4L23.8 57.4"
  />
);
const LEGS_EVEN = (
  <path
    className="rs-lo-line rs-lo-leg"
    d="M44 46.2L33.4 46.2L26.2 47.2L23.4 48.6M26.2 47.2L23.2 46.4M44 52.8L34 58.2L24.8 67.2"
  />
);

const ANTENNA = (
  <g className="rs-lo-line rs-lo-feel">
    <path d="M48.4 31Q47 26 47.2 20.6M49 30Q49.2 26 48.8 22" />
    <path className="rs-lo-back" d="M45.4 35.4C37 30.4 26 30 18 36C12 41 9.6 46 9.4 52" />
    <path className="rs-lo-ahead" d="M45.4 35.4C42 28 37 14 28 5" />
  </g>
);
const ARM = (
  <path
    className="rs-lo-body"
    d="M47 36.4L40 32.6C39 28.6 32 27.4 29.8 31C28 34.6 31 38.4 35 38.4L45 43Z"
  />
);

const FAN = (
  <path
    className="rs-lo-fan"
    d="M50.2 72C46 72 39 72.4 36 75.6C34 78 35.6 82 39.8 82C40.8 85.2 44.8 86.2 47 84.8Q48.4 86.2 50.2 86.2Z"
  />
);
const ABDOMEN = (
  <path
    className="rs-lo-body"
    d="M50.2 52H43.6C42.6 55 42.6 56.8 43.3 58C42.4 59.8 42.6 61 43.4 61.8C42.6 63.6 42.8 64.8 43.6 65.6C42.8 67.2 43 68.4 43.8 69.2C43.2 70.6 43.4 71.8 44.2 72.6C44 74.6 45 76.4 50.2 76.4Z"
  />
);
const CARAPACE = (
  <path
    className="rs-lo-body"
    d="M50.2 26.4L47.6 33C44.4 34.6 42.2 38.6 42.2 44.6C42.2 48.6 42.8 51.8 44 54.4Q47 55.4 50.2 55.4Z"
  />
);
const BLOTS = (
  <path
    className="rs-lo-line rs-lo-spot"
    d="M-4.6 -11.6l-.4 1.8M-1.2 -3.6l1.6 -.6M-3.4 -18.2l.4 -1M1.6 -8.4h.2"
  />
);
const HEAP = (
  <>
    <path
      className="rs-lo-line rs-lo-heap"
      d="M36.4 16C35 12 39 11 41 8.6C44 5 50 4.6 54 6.2C58 7.4 64.8 9 64 14.6C63.6 19 59 19.6 56 22.4C53 25 47 24 43 22.4C39.4 21 37.4 19 36.4 16Z"
    />
    <path
      className="rs-lo-line rs-lo-grain"
      d="M41.4 14h.1M46 9.4h.1M50.4 13.4h.1M55.6 9.2h.1M59 14.2h.1M45.6 18.6h.1M54.2 18.4h.1"
    />
  </>
);

const ART = (
  <>
    <svg y="2" width="100" height="88">
      <ellipse className="rs-lo-hole" cx="50" cy="88" rx="26" ry="11" />
      <g className="rs-lo-strewn">
        {HEAP}
        <path
          className="rs-lo-line rs-lo-grain"
          d="M33 8h.1M34.6 26h.1M30 18h.1M41.6 1h.1M59.6 .6h.1M68 9.6h.1M66.4 24h.1M58.4 30h.1"
        />
      </g>
      <g className="rs-lo-pile">{HEAP}</g>
      <g className="rs-lo-go">
        <g className="rs-lo-s">{LEGS_ODD}</g>
        <g className="rs-lo-t">{LEGS_EVEN}</g>
        <g className="rs-lo-r" transform="matrix(-1 0 0 1 100 0)">
          <g className="rs-lo-t">{LEGS_ODD}</g>
          <g className="rs-lo-s">{LEGS_EVEN}</g>
        </g>
        <path
          className="rs-lo-line rs-lo-leg"
          d="M46.8 34C45 31 44.4 28.6 45 26M53.2 34C55 31 55.6 28.6 55 26"
        />
        <g className="rs-lo-tail">
          <g className="rs-lo-fin">
            {FAN}
            <g className="rs-lo-r" transform="matrix(-1 0 0 1 100 0)">
              {FAN}
            </g>
            <path
              className="rs-lo-line rs-lo-seam"
              d="M46 77L41 80.6M48.4 77.6L47.2 83.2M51.6 77.6L52.8 83.2M54 77L59 80.6"
            />
          </g>
          {ABDOMEN}
          <g className="rs-lo-r" transform="matrix(-1 0 0 1 100 0)">
            {ABDOMEN}
          </g>
          <path
            className="rs-lo-line rs-lo-spot"
            d="M46.6 60l1.6 .4M53.6 63.8h.6M46.6 67.6h1M52.6 71.2h.4M53.8 56l-1 .4"
          />
          <path
            className="rs-lo-line rs-lo-seam"
            d="M45 57.8Q50 59.2 55 57.8M45 61.6Q50 63 55 61.6M45.2 65.4Q50 66.8 54.8 65.4M45.4 69Q50 70.3 54.6 69M45.8 72.4Q50 73.6 54.2 72.4"
          />
        </g>
        <g className="rs-lo-arm">
          {ARM}
          <g transform="translate(33 31) rotate(12) scale(1.1)">
            <g className="rs-lo-claw">
              <g transform="translate(4.4 -9.4)">
                <path
                  className="rs-lo-body rs-lo-finger"
                  d="M-2.4 -2C-2 -5 -2.6 -7 -2.2 -9.4C-1.4 -12.6 -.4 -14.6 -.6 -17.6C3.6 -14.6 5 -7.6 3.2 -.4C2.4 1.8 -1.4 1.4 -2.4 -2Z"
                />
              </g>
              <path
                className="rs-lo-body"
                d="M-3.4 1.5C-10 -1 -11.8 -9 -9.8 -15.5C-8.2 -21 -4 -25.5 2.2 -27.4C2.4 -24.6 0 -22 -1 -19C-1.8 -16.4 -.6 -14 .4 -12.6L2 -10.6L6 -9C6.4 -5 5 -.6 3 1.6Z"
              />
              {BLOTS}
              <path
                className="rs-lo-line rs-lo-trim"
                d="M.4 -24.6C-.4 -22.4 -2 -20.4 -2.2 -17.8C-2.2 -15.6 -1.2 -13.6 .2 -11.8"
              />
            </g>
          </g>
        </g>
        <g className="rs-lo-r" transform="matrix(-1 0 0 1 100 0)">
          <g className="rs-lo-arm">
            {ARM}
            <g transform="translate(33 31) rotate(12)">
              <g className="rs-lo-claw">
                <g transform="translate(3.8 -9.4)">
                  <path
                    className="rs-lo-body rs-lo-finger"
                    d="M-2.2 -2C-1.6 -8 -1.4 -14 -1.4 -19.4C1.8 -16 3.6 -8 2.6 -1C1.8 1.4 -1.2 1.2 -2.2 -2Z"
                  />
                </g>
                <path
                  className="rs-lo-body"
                  d="M-2.8 1.5C-7 -1 -7.8 -9 -6.6 -15C-5.4 -21 -2.8 -26.4 1.4 -29.6C1.6 -26 .4 -21 .2 -17.4L.4 -11.4L5 -9C5.4 -5 4.4 -.6 2.6 1.6Z"
                />
                {BLOTS}
                <path className="rs-lo-line rs-lo-trim" d="M.2 -26C-.6 -22 -1 -17 -.8 -12.6" />
              </g>
            </g>
          </g>
          {ANTENNA}
        </g>
        {ANTENNA}
        {CARAPACE}
        <g className="rs-lo-r" transform="matrix(-1 0 0 1 100 0)">
          {CARAPACE}
        </g>
        <path
          className="rs-lo-line rs-lo-spot"
          d="M47.4 38.6l1.4 .6M53.8 42l.6 1M46 50.4l1 .6M54.6 49.4h.4M45 43h.2"
        />
        <path className="rs-lo-line rs-lo-seam" d="M43.8 45Q50 48.4 56.2 45M50 49.4V53" />
        <circle className="rs-lo-eye" cx="45.2" cy="34.4" r="2.4" />
        <circle className="rs-lo-eye" cx="54.8" cy="34.4" r="2.4" />
        <circle className="rs-lo-glint" cx="44.8" cy="33.6" r=".9" />
        <circle className="rs-lo-glint" cx="54.4" cy="33.6" r=".9" />
      </g>
    </svg>
    <path
      className="rs-lo-line rs-lo-rock"
      d="M3 97L5 85L12 79L20 81.4L28 89.6H71L79 81.6L88 77L95 84L97 97"
    />
  </>
);

/**
 * American lobster spinner. You can pick a behavior (bulldoze / claw-spread) and a morph (the olive-brown one, or
 * one of four rare colorings).
 */
export function AmericanLobsterSpinner(
  props: AnimalSpinnerProps<AmericanLobsterMorph, AmericanLobsterBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="american-lobster"
      prefix="lo"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
