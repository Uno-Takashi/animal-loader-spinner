import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// White stork (Ciconia ciconia). Spec: specs/118-white-stork/spec.md
//
// Seen from the side, facing right. The neck is a chain of short pieces that turn a little each, so that it keeps
// its length and stays one smooth curve; its last three joints share the turn of the head. It is drawn twice, its
// outline under the white, and widens to the rear toward the round breast.
// Behaviors: clatter (on the nest, the head thrown back onto the back and lowered in front again, the bill
// rattling) / walk (over a meadow, one leg after the other).
// Morphs: the adult and the juvenile with its dark bill.

/** Species metadata. */
export const WHITE_STORK_INFO = {
  id: "white-stork",
  group: "birds",
  nameJa: "シュバシコウ",
  nameEn: "White stork",
  scientificName: "Ciconia ciconia",
  behaviors: [
    {
      id: "clatter",
      nameJa: "クラッタリング",
      nameEn: "Bill clattering",
      descriptionJa:
        "頭を勢いよくのけぞらせて背中につけ、また前へ下ろす。そのあいだ上下のくちばしを打ち合わせて、カタカタと鳴らす。巣でつがいの相手を迎えるときに行う。",
      descriptionEn:
        "Throws its head back until it touches the back, then lowers it in front again, and all the while claps the two halves of its bill together. It greets its partner at the nest in this way.",
      cycleSeconds: 4,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "草地や畑をゆっくりと歩きながら、地面にいる小さな生き物を探す。",
      descriptionEn:
        "Walks slowly over meadows and fields and looks for small animals on the ground.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
  ],
  spec: "118-white-stork",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type WhiteStorkMorph = (typeof WHITE_STORK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type WhiteStorkBehavior = (typeof WHITE_STORK_INFO)["behaviors"][number]["id"];

const MORPHS = ["adult", "juvenile"] as const;
const BEHAVIORS = ["clatter", "walk"] as const;

// rim: the outline that holds the white body on a white page and the black feathers on a dark one. In mono the white
// feathers are paper inside it. jaw: the lower half of the bill.
const PALETTE: Palette<
  | "body"
  | "wing"
  | "rim"
  | "bill"
  | "jaw"
  | "leg"
  | "far"
  | "eye"
  | "glint"
  | "stick"
  | "twig"
  | "grass"
> = {
  color: {
    body: "#faf8f3",
    wing: "#2d2f39",
    rim: "#8d919b",
    bill: "#e4452a",
    jaw: "#b43322",
    leg: "#e4452a",
    far: "#b43322",
    eye: "#24222a",
    glint: "#ffffff",
    stick: "#8b6844",
    twig: "#b98f5f",
    grass: "#6f9a4c",
  },
  mono: {
    body: "paper",
    wing: "ink",
    rim: "ink",
    bill: "ink",
    jaw: "ink",
    leg: "ink",
    far: "ink",
    eye: "ink",
    glint: "paper",
    stick: "ink",
    twig: "ink",
    grass: "ink",
  },
  primary: "body",
  secondary: "wing",
  morphs: {
    juvenile: {
      color: { wing: "#463a38", bill: "#6a5850", jaw: "#57463f", leg: "#b9695a", far: "#8f4f44" },
    },
  },
};

const CSS = `
.rs-wt-body{fill:var(--rs-body)}
.rs-wt-coat{stroke:var(--rs-rim);stroke-width:5;stroke-linejoin:round;paint-order:stroke}
.rs-wt-wing{fill:var(--rs-wing);stroke:var(--rs-rim);stroke-width:1.2;stroke-linejoin:round}
.rs-wt-quill{fill:none;stroke:var(--rs-rim);stroke-width:.9;stroke-linecap:round}
.rs-wt-hem .rs-wt-body{fill:none;stroke:var(--rs-rim);stroke-width:5;stroke-linejoin:round}
[data-variant=color] .rs-wt-coat,[data-variant=color] .rs-wt-hem .rs-wt-body{stroke-width:4.4}
.rs-wt-bill{fill:var(--rs-bill);stroke:var(--rs-bill);stroke-width:.6;stroke-linejoin:round}
.rs-wt-jaw{fill:var(--rs-jaw);stroke:var(--rs-jaw);stroke-width:.6;stroke-linejoin:round}
.rs-wt-eye{fill:var(--rs-eye)}
.rs-wt-glint{fill:var(--rs-glint)}
.rs-wt-hem .rs-wt-face{opacity:0}
.rs-wt-leg{fill:none;stroke:var(--rs-leg);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.rs-wt-far .rs-wt-leg{stroke:var(--rs-far)}
.rs-wt-stick{fill:none;stroke:var(--rs-stick);stroke-width:1.3;stroke-linecap:round}
.rs-wt-twig{fill:none;stroke:var(--rs-twig);stroke-width:1.3;stroke-linecap:round}
[data-variant=color] .rs-wt-stick{stroke-width:2}
.rs-wt-ground{fill:none;stroke:var(--rs-grass);stroke-width:1.4;stroke-linecap:round}
.rs-wt-line{stroke-dasharray:13 5}
.rs-wt-meadow{opacity:0}
.rs-wt-b-walk .rs-wt-meadow{opacity:1}
.rs-wt-b-walk .rs-wt-nest{opacity:0}
.rs-wt-b-walk .rs-wt-far{transform:translate(39px,57px)}
.rs-wt-bird{transform:translate(.4px,4.4px) scale(.96)}
.rs-wt-b-walk .rs-wt-bird{transform:translate(1px,-2.21px);animation:rs-wt-bob calc(1.2s / var(--rs-speed)) linear infinite}
.rs-wt-b-walk .rs-wt-ground{animation:rs-wt-pass calc(2.4s / var(--rs-speed)) linear infinite}
.rs-wt-up,.rs-wt-lo{transform-origin:7px .2px}
.rs-wt-b-clatter .rs-wt-up{transform:rotate(-8deg);animation:rs-wt-up calc(.25s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-lo{transform:rotate(18deg);animation:rs-wt-lo calc(.25s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-toe{opacity:0}
.rs-wt-b-clatter .rs-wt-shank{stroke-dasharray:9 99}
.rs-wt-trunk{transform-origin:40px 57px;transform:rotate(.8deg)}
.rs-wt-k{transform-origin:-3.1px 0px;transform:translate(52.7px,51px) rotate(-31deg)}
.rs-wt-l{transform:translateX(2.2px) rotate(-24.7deg)}
.rs-wt-u{transform:translateX(2.2px) rotate(15.6deg)}
.rs-wt-v{transform:translateX(2.2px) rotate(1.5deg)}
.rs-wt-tib{transform-origin:0px 0px;transform:rotate(5deg)}
.rs-wt-sha{transform-origin:0px 20.7px;transform:rotate(-12deg)}
.rs-wt-toe{transform-origin:0px 41.4px;stroke-width:1.7}
.rs-wt-far .rs-wt-tib{transform:rotate(9deg)}
.rs-wt-far .rs-wt-sha{transform:rotate(-15deg)}
.rs-wt-b-clatter .rs-wt-trunk{animation:rs-wt-tilt calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-k{animation:rs-wt-k calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-l{animation:rs-wt-l calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-u{animation:rs-wt-u calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-v{animation:rs-wt-v calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-clatter .rs-wt-trunk,.rs-wt-b-clatter .rs-wt-k,.rs-wt-b-clatter .rs-wt-l,.rs-wt-b-clatter .rs-wt-u,.rs-wt-b-clatter .rs-wt-v{animation-delay:calc(-1.75s / var(--rs-speed))}
.rs-wt-b-walk .rs-wt-trunk{transform:rotate(-15deg);animation:rs-wt-wt calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-walk .rs-wt-k{transform:translate(52.7px,51px) rotate(-35deg);animation:rs-wt-wk calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-walk .rs-wt-l{transform:translateX(2.2px) rotate(-6.5deg)}
.rs-wt-b-walk .rs-wt-u{transform:translateX(2.2px) rotate(7.5deg)}
.rs-wt-b-walk .rs-wt-v{transform:translateX(2.2px) rotate(34.7deg);animation:rs-wt-wv calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-wt-b-walk .rs-wt-tib{transform:rotate(3.8deg);animation:rs-wt-tib calc(2.4s / var(--rs-speed)) linear infinite}
.rs-wt-b-walk .rs-wt-sha{transform:rotate(-12.7deg);animation:rs-wt-sha calc(2.4s / var(--rs-speed)) linear infinite}
.rs-wt-b-walk .rs-wt-toe{transform:rotate(8.9deg);animation:rs-wt-toe calc(2.4s / var(--rs-speed)) linear infinite}
.rs-wt-b-walk .rs-wt-far .rs-wt-tib{transform:rotate(57.7deg);animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-wt-b-walk .rs-wt-far .rs-wt-sha{transform:rotate(-95.6deg);animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-wt-b-walk .rs-wt-far .rs-wt-toe{transform:rotate(86.5deg);animation-delay:calc(-1.2s / var(--rs-speed))}
@keyframes rs-wt-tilt{0%,30%,100%{transform:rotate(-8deg)}14%{transform:rotate(-9.5deg)}56%,79%{transform:rotate(8deg)}68%{transform:rotate(11deg)}93%{transform:rotate(-9deg)}}
@keyframes rs-wt-k{0%,32%,93%,100%{transform:translate(52.7px,51px) rotate(-40deg)}57%,79%{transform:translate(52.7px,51px) rotate(-20deg)}68%{transform:translate(52.7px,51px) rotate(-15deg)}}
@keyframes rs-wt-l{0%,30%,95%,100%{transform:translateX(2.2px) rotate(-16deg)}44%{transform:translateX(2.2px) rotate(-24.7deg)}62%,78%{transform:translateX(2.2px) rotate(-5.3deg)}89%{transform:translateX(2.2px) rotate(-22.7deg)}}
@keyframes rs-wt-u{0%,29%,95%,100%{transform:translateX(2.2px) rotate(-21deg)}45%,86%{transform:translateX(2.2px) rotate(16deg)}}
@keyframes rs-wt-v{0%,28%,100%{transform:translateX(2.2px) rotate(22deg)}14%{transform:translateX(2.2px) rotate(23.3deg)}41%{transform:translateX(2.2px) rotate(.7deg)}55%,79%{transform:translateX(2.2px) rotate(11.3deg)}68%{transform:translateX(2.2px) rotate(12.7deg)}88%{transform:translateX(2.2px) rotate(4.7deg)}95%{transform:translateX(2.2px) rotate(22.7deg)}}
@keyframes rs-wt-wt{0%,100%{transform:rotate(-15deg)}50%{transform:rotate(-13deg)}}
@keyframes rs-wt-wk{0%,100%{transform:translate(52.7px,51px) rotate(-35deg)}50%{transform:translate(52.7px,51px) rotate(-27deg)}}
@keyframes rs-wt-wv{0%,100%{transform:translateX(2.2px) rotate(34.7deg)}50%{transform:translateX(2.2px) rotate(32.3deg)}}
@keyframes rs-wt-tib{0%,100%{transform:rotate(-11.8deg)}5%{transform:rotate(-2.6deg)}10%{transform:rotate(1.5deg)}20%{transform:rotate(3.9deg)}30%{transform:rotate(4.9deg)}40%{transform:rotate(14deg)}50%{transform:rotate(21.9deg)}55%{transform:rotate(22.9deg)}60%{transform:rotate(18.5deg)}64%{transform:rotate(39deg)}68%{transform:rotate(51.7deg)}73%{transform:rotate(58.2deg)}78%{transform:rotate(53.8deg)}84%{transform:rotate(38.3deg)}90%{transform:rotate(19.5deg)}95%{transform:rotate(3.5deg)}}
@keyframes rs-wt-sha{0%,60%,100%{transform:rotate(-6.7deg)}5%,55%{transform:rotate(-20.2deg)}10%,50%{transform:rotate(-23.4deg)}20%,40%{transform:rotate(-18deg)}30%{transform:rotate(-9.8deg)}64%{transform:rotate(-43.9deg)}68%{transform:rotate(-69.4deg)}73%{transform:rotate(-90.5deg)}78%{transform:rotate(-99.3deg)}84%{transform:rotate(-92.2deg)}90%{transform:rotate(-68.8deg)}95%{transform:rotate(-40.1deg)}}
@keyframes rs-wt-toe{0%,100%{transform:rotate(18.5deg)}5%{transform:rotate(22.9deg)}10%{transform:rotate(21.9deg)}20%{transform:rotate(14deg)}30%{transform:rotate(4.9deg)}40%{transform:rotate(3.9deg)}50%{transform:rotate(1.5deg)}55%{transform:rotate(-2.6deg)}60%{transform:rotate(-11.8deg)}64%{transform:rotate(21.6deg)}68%{transform:rotate(50.2deg)}73%{transform:rotate(78.1deg)}78%{transform:rotate(95.4deg)}84%{transform:rotate(97.1deg)}90%{transform:rotate(76.7deg)}95%{transform:rotate(48.4deg)}}
@keyframes rs-wt-bob{0%,20%,100%{transform:translate(1px,-.99px)}10%{transform:translate(1px,-.85px)}30%,90%{transform:translate(1px,-1.37px)}40%,80%{transform:translate(1px,-1.83px)}50%,70%{transform:translate(1px,-2.21px)}60%{transform:translate(1px,-2.35px)}}
@keyframes rs-wt-pass{0%{transform:translateX(0px)}100%{transform:translateX(-36px)}}
@keyframes rs-wt-up{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(0deg)}}
@keyframes rs-wt-lo{0%,100%{transform:rotate(18deg)}50%{transform:rotate(0deg)}}
`;

// The hip is at (0, 0) and the sole 41.4 below it.
const LEG = (
  <g className="rs-wt-tib">
    <path className="rs-wt-leg" d="M0 0V20.7" />
    <g className="rs-wt-sha">
      <path className="rs-wt-leg rs-wt-shank" d="M0 20.7V41.4" />
      <path className="rs-wt-leg rs-wt-toe" d="M-2.2 41.6L0 41.4L6 41.8M0 41.4L4 42.8" />
    </g>
  </g>
);

const NECK = (
  <g className="rs-wt-l">
    <path
      className="rs-wt-body"
      d="M5.5 -9.53L7.15 -8.57A9.9 9.9 0 0 1 11.13 -4.28L8.42 2.98A6.9 6.9 0 0 1 5.65 5.98L4 6.93"
    />
    <g className="rs-wt-l">
      <path
        className="rs-wt-body"
        d="M4.95 -8.57L6.6 -7.62A8.8 8.8 0 0 1 10.13 -3.81L7.28 3.29A6.05 6.05 0 0 1 4.54 5.58L2.67 6.36"
      />
      <g className="rs-wt-l">
        <path
          className="rs-wt-body"
          d="M4 -7.84L5.75 -6.95A7.8 7.8 0 0 1 9.05 -3.73L6.43 3.36A5.4 5.4 0 0 1 3.8 5.16L1.79 5.78"
        />
        <g className="rs-wt-l">
          <path
            className="rs-wt-body"
            d="M3.19 -7.12L5.02 -6.3A6.9 6.9 0 0 1 8.08 -3.6L5.81 3.31A4.9 4.9 0 0 1 3.31 4.77L1.23 5.26"
          />
          <g className="rs-wt-l">
            <path
              className="rs-wt-body"
              d="M2.82 -6.3L4.65 -5.47A6 6 0 0 1 7.32 -3.13L5.37 3.19A4.5 4.5 0 0 1 3.02 4.42L.89 4.82"
            />
            <g className="rs-wt-l">
              <path
                className="rs-wt-body"
                d="M2.18 -5.59L4.09 -4.84A5.2 5.2 0 0 1 6.5 -2.93L5.02 3.11A4.2 4.2 0 0 1 2.77 4.16L.61 4.46"
              />
              <g className="rs-wt-u">
                <path
                  className="rs-wt-body"
                  d="M1.42 -5L3.45 -4.43A4.6 4.6 0 0 1 5.73 -2.94L4.75 3.08A4 4 0 0 1 2.56 3.98L.38 4.18"
                />
                <g className="rs-wt-u">
                  <path
                    className="rs-wt-body"
                    d="M.84 -4.52L2.96 -4.13A4.2 4.2 0 0 1 5.16 -2.98L4.62 2.93A3.8 3.8 0 0 1 2.55 3.78L.36 3.98"
                  />
                  <g className="rs-wt-u">
                    <path
                      className="rs-wt-body"
                      d="M.57 -4.16L2.73 -3.86A3.9 3.9 0 0 1 4.82 -2.89L4.46 2.86A3.65 3.65 0 0 1 2.45 3.64L.26 3.79"
                    />
                    <g className="rs-wt-u">
                      <path
                        className="rs-wt-body"
                        d="M.53 -3.86L2.69 -3.57A3.6 3.6 0 0 1 4.62 -2.67L4.37 2.75A3.5 3.5 0 0 1 2.44 3.49L.25 3.64"
                      />
                      <g className="rs-wt-v">
                        <path
                          className="rs-wt-body"
                          d="M.33 -3.59L2.51 -3.39A3.4 3.4 0 0 1 2.35 3.4L.16 3.5"
                        />
                        <g className="rs-wt-v">
                          <path
                            className="rs-wt-body"
                            d="M0 -3.4L2.2 -3.4A3.4 3.4 0 0 1 2.2 3.4L0 3.4"
                          />
                          <g className="rs-wt-v rs-wt-head">
                            <g className="rs-wt-face">
                              <path className="rs-wt-jaw" d="M7 .2L12.4 -.8Q13.4 .6 12.4 2.3Z" />
                              <path
                                className="rs-wt-jaw rs-wt-lo"
                                d="M7 .2L25.4 .3C19.2 1.4 13 2.5 8 2.7Z"
                              />
                              <path
                                className="rs-wt-bill rs-wt-up"
                                d="M7 .2L8 -2.6C13 -2.3 20 -1 26.1 .2Z"
                              />
                            </g>
                            <path
                              className="rs-wt-body rs-wt-skull"
                              d="M4.74 3.96A4.6 4.6 0 0 1 2.69 4.01L-.67 3.33A3.4 3.4 0 0 1 -1.55 -3.02L1.5 -4.59A4.6 4.6 0 0 1 6.29 -4.23L9.06 -2.23A3 3 0 0 1 8.05 3.11Z"
                            />
                            <g className="rs-wt-face">
                              <path
                                className="rs-wt-eye"
                                d="M2.8 -1.7C3 -3.8 5.6 -3.8 10.4 -.9C6.8 -.2 6 .1 4.8 .2C3.6 .2 2.8 -.6 2.8 -1.7Z"
                              />
                              <circle className="rs-wt-glint" cx="5" cy="-2" r=".7" />
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-wt-meadow">
      <g className="rs-wt-ground">
        <path className="rs-wt-line" d="M-8 97.6H150" />
        <path d="M12 97L10 92M12.4 97L13 90.4M13 97L16 92.6M48 97L46 92M48.4 97L49 90.4M49 97L52 92.6M84 97L82 92M84.4 97L85 90.4M85 97L88 92.6M120 97L118 92M120.4 97L121 90.4M121 97L124 92.6M31 97L30 93.6M31.6 97L33.4 93M67 97L66 93.6M67.6 97L69.4 93M103 97L102 93.6M103.6 97L105.4 93M139 97L138 93.6M139.6 97L141.4 93" />
      </g>
    </g>
    <g className="rs-wt-bird">
      <g className="rs-wt-far" transform="translate(36 57)">
        {LEG}
      </g>
      <g transform="translate(43 57)">{LEG}</g>
      <g className="rs-wt-trunk">
        <path
          className="rs-wt-body rs-wt-coat"
          d="M14 66.6C19 56 27 46 38 41.7C42 40 46 39.2 49.6 39.2A11.8 11.8 0 0 1 61.4 51A11.8 11.8 0 0 1 50.83 62.74C44 63.6 30 64.6 20 66Z"
        />
        <g className="rs-wt-hem">
          <g className="rs-wt-k">
            <path
              className="rs-wt-body"
              d="M1.15 -11.29L3.86 -10.87A11 11 0 0 1 9.71 -8.04L10.08 1.36A8 8 0 0 1 7.94 5.58L5.36 8.23"
            />
            {NECK}
          </g>
        </g>
        <g className="rs-wt-neck">
          <g className="rs-wt-k">
            <path
              className="rs-wt-body"
              d="M.07 -11.46L3.86 -10.87A11 11 0 0 1 9.71 -8.04L10.08 1.36A8 8 0 0 1 7.94 5.58L4.94 8.66A12 12 0 0 1 .07 -11.46Z"
            />
            {NECK}
          </g>
        </g>
        <path
          className="rs-wt-wing"
          d="M53 58C47 61.4 33 61 26 63C18 65.5 13 69.5 7.6 70.5C6.6 70.6 6.4 69.6 7 69C12 62 19 51 30 44.6Q32 47.5 34.5 47.4Q36.5 51 39 50.6Q41 54 43.5 53.2Q46.5 57.4 53 58Z"
        />
        <path
          className="rs-wt-quill"
          d="M15 65.5C21 59 26 56 33 54.6M22 63C28 59 34 57.6 41 57.6"
        />
      </g>
    </g>
    <g className="rs-wt-nest">
      <path
        className="rs-wt-stick"
        d="M4 86.4L56 88.2M28 88.6L96 85.8M8 91.4L66 88.4M42 91.6L94 89.4M6 93L50 92M34 94.6L91 91.6M12 95.2L60 97.2M44 96.4L86 94.4M22 97.8L52 95.6"
      />
      <path
        className="rs-wt-twig"
        d="M3 81.6L25 91M97 81.4L76 92M12 96.6L33 85.4M19 83L40 97M62 97.4L83 82.6M88 96.4L64 86M47 86L31 97.4M52 86L72 96.8M8 88L17 97.6M93 88L79 98M70 83.6L90 91.4"
      />
    </g>
  </>
);

/**
 * White stork spinner. You can pick a behavior (clatter / walk) and a morph (the adult / the juvenile with its dark
 * bill).
 */
export function WhiteStorkSpinner(props: AnimalSpinnerProps<WhiteStorkMorph, WhiteStorkBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="white-stork"
      prefix="wt"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
