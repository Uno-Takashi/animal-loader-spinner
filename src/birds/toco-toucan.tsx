import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Toco toucan (Ramphastos toco). Spec: specs/083-toco-toucan/spec.md
//
// Perched on a branch, from the side, facing right; berries hang in front of it.
// Behaviors: berry-toss (takes a berry with the tip of the bill and throws it into its throat with a toss of the
// head) / sleep (turns the head around past the viewer, lays the bill on its back and folds the tail up over the bill).
// Morphs: normal.

/** Species metadata. */
export const TOCO_TOUCAN_INFO = {
  id: "toco-toucan",
  group: "birds",
  nameJa: "オニオオハシ",
  nameEn: "Toco toucan",
  scientificName: "Ramphastos toco",
  behaviors: [
    {
      id: "berry-toss",
      nameJa: "木の実を放りこむ",
      nameEn: "Berry toss",
      descriptionJa:
        "大きなくちばしの先で木の実をつまみ、頭を振り上げてのどの奥へ放りこむ。木の実を運ぶのに舌は使わない。",
      descriptionEn:
        "Takes a berry with the tip of its huge bill and throws it back into the throat with an upward toss of the head. The tongue does not carry it.",
      cycleSeconds: 4,
    },
    {
      id: "sleep",
      nameJa: "くちばしを背中にのせて眠る",
      nameEn: "Sleep with the bill on the back",
      descriptionJa:
        "頭をうしろへ回して長いくちばしを背中にのせ、尾を上に折り返してくちばしにかぶせて眠る。",
      descriptionEn:
        "Turns its head around until the long bill rests on its back, and folds its tail up over the bill to sleep.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "083-toco-toucan",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type TocoToucanMorph = (typeof TOCO_TOUCAN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type TocoToucanBehavior = (typeof TOCO_TOUCAN_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["berry-toss", "sleep"] as const;

// line: the edge of the wing. rim: holds the white throat on a white page. edge: the line between the halves of the bill.
// seam: the upper edge of the bill, in the color of the bill and in mono the paper line that parts it from the tail.
const PALETTE: Palette<
  | "body"
  | "line"
  | "bib"
  | "rim"
  | "bill"
  | "jaw"
  | "edge"
  | "seam"
  | "tip"
  | "band"
  | "skin"
  | "ring"
  | "eye"
  | "vent"
  | "leg"
  | "wood"
  | "leaf"
  | "berry"
> = {
  color: {
    body: "#474c63",
    line: "#6d7390",
    bib: "#fdfcf6",
    rim: "#c9ccd6",
    bill: "#fb9a1c",
    jaw: "#f0701f",
    edge: "#b9480f",
    seam: "var(--rs-bill)",
    tip: "#262834",
    band: "#262834",
    skin: "#ffb52e",
    ring: "#3f7fd6",
    eye: "#1b1a22",
    vent: "#d93a33",
    leg: "#6aaed0",
    wood: "#8c6547",
    leaf: "#5b9c4a",
    berry: "#b5306b",
  },
  mono: {
    body: "ink",
    line: "paper",
    bib: "paper",
    rim: "ink",
    bill: "ink",
    jaw: "ink",
    edge: "paper",
    seam: "paper",
    tip: "paper",
    band: "ink",
    skin: "paper",
    ring: "ink",
    eye: "ink",
    vent: "ink",
    leg: "ink",
    wood: "ink",
    leaf: "ink",
    berry: "ink",
  },
  primary: "body",
  secondary: "bill",
};

const CSS = `
.rs-tu-body{fill:var(--rs-body)}
.rs-tu-nape{fill:none;stroke:var(--rs-body);stroke-width:20;stroke-linecap:round}
.rs-tu-wing{fill:none;stroke:var(--rs-line);stroke-width:1.3;stroke-linecap:round}
.rs-tu-bib{fill:var(--rs-bib)}
.rs-tu-rim{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2;stroke-linejoin:round}
.rs-tu-vent{fill:var(--rs-vent)}
.rs-tu-leg{fill:none;stroke:var(--rs-leg);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.rs-tu-wood{fill:none;stroke:var(--rs-wood);stroke-width:4;stroke-linecap:round}
.rs-tu-stem{fill:none;stroke:var(--rs-wood);stroke-width:1.2;stroke-linecap:round}
.rs-tu-leaf{fill:var(--rs-leaf)}
.rs-tu-berry{fill:var(--rs-berry)}
.rs-tu-top{fill:var(--rs-bill)}
.rs-tu-low{fill:var(--rs-jaw)}
.rs-tu-edge{fill:none;stroke:var(--rs-edge);stroke-width:.9;stroke-linecap:round}
.rs-tu-tip{fill:var(--rs-tip)}
.rs-tu-dark{fill:var(--rs-band)}
.rs-tu-band{fill:none;stroke:var(--rs-band);stroke-width:2.2;stroke-linecap:round}
.rs-tu-skin{fill:var(--rs-skin)}
.rs-tu-ring{fill:var(--rs-ring)}
.rs-tu-eye{fill:var(--rs-eye)}
.rs-tu-glint{fill:var(--rs-bib)}
.rs-tu-trunk{transform-origin:39px 80px}
.rs-tu-neck{transform-origin:42px 60px}
.rs-tu-head{transform-origin:48px 41px}
.rs-tu-tail{transform-origin:23px 79px}
.rs-tu-puff{transform-origin:38px 84px}
.rs-tu-up,.rs-tu-down{transform-origin:9px 3px}
.rs-tu-lid{fill:var(--rs-skin);transform-origin:0px -3.2px;transform:scaleY(0)}
.rs-tu-lash{fill:none;stroke:var(--rs-eye);stroke-width:1.1;stroke-linecap:round}
.rs-tu-gulp{fill:var(--rs-bib);stroke:var(--rs-rim);stroke-width:1;transform-origin:55px 50px;transform:scale(0)}
.rs-tu-held,.rs-tu-hem,.rs-tu-round{opacity:0}
.rs-tu-ridge{fill:none;stroke:var(--rs-seam);stroke-width:1.1}
.rs-tu-near{transform:translateX(4px)}
.rs-tu-far{transform:translateX(9.5px) scaleX(0)}
.rs-tu-base{transform:translateX(9px) scaleX(0)}
.rs-tu-end{transform:translate(40px,0) scaleX(0)}
.rs-tu-b-sleep .rs-tu-trunk{transform:rotate(40deg)}
.rs-tu-b-sleep .rs-tu-neck{transform:rotate(-30deg)}
.rs-tu-b-sleep .rs-tu-head{transform:rotate(-18deg)}
.rs-tu-b-sleep .rs-tu-tail{transform:rotate(120deg) scale(1.8)}
.rs-tu-b-sleep .rs-tu-bill{transform:scaleX(-1)}
.rs-tu-b-sleep .rs-tu-near{transform:translateX(-9.5px) scaleX(0)}
.rs-tu-b-sleep .rs-tu-far{transform:translateX(-4px)}
.rs-tu-b-sleep .rs-tu-lid{transform:none}
.rs-tu-b-sleep .rs-tu-hem{opacity:1}
.rs-tu-b-sleep .rs-tu-cheek{transform:translateX(-6px)}
.rs-tu-b-sleep .rs-tu-throat{transform:translateX(-5px)}
.rs-tu-b-berry-toss .rs-tu-trunk{animation:rs-tu-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-neck{animation:rs-tu-reach calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-head{animation:rs-tu-toss calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-tail{animation:rs-tu-balance calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-up{animation:rs-tu-up calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-down{animation:rs-tu-down calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-held{animation:rs-tu-fly calc(4s / var(--rs-speed)) linear infinite}
.rs-tu-b-berry-toss .rs-tu-gulp{animation:rs-tu-gulp calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-berry-toss .rs-tu-ripe{transform-origin:88.6px 80px;animation:rs-tu-grow calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-trunk{animation:rs-tu-crouch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-neck{animation:rs-tu-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-head{animation:rs-tu-rest calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-tail{animation:rs-tu-fold calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-puff{animation:rs-tu-breathe calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-bill{animation:rs-tu-turn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-end{animation:rs-tu-end calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-base{animation:rs-tu-base calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-band{animation:rs-tu-side calc(6s / var(--rs-speed)) linear infinite}
.rs-tu-b-sleep .rs-tu-round{animation:rs-tu-round calc(6s / var(--rs-speed)) linear infinite}
.rs-tu-b-sleep .rs-tu-near{animation:rs-tu-near calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-far{animation:rs-tu-far calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-lid{animation:rs-tu-shut calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-hem{animation:rs-tu-hem calc(6s / var(--rs-speed)) linear infinite}
.rs-tu-b-sleep .rs-tu-cheek{animation:rs-tu-cheek calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tu-b-sleep .rs-tu-throat{animation:rs-tu-twist calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-tu-lean{0%,8%,84%,100%{transform:rotate(0deg)}24%,29%{transform:rotate(10deg)}42%,46%{transform:rotate(1deg)}54%,66%{transform:rotate(-12deg)}}
@keyframes rs-tu-reach{0%,8%,85%,100%{transform:rotate(0deg)}24%,29%{transform:rotate(14deg)}42%{transform:rotate(-2deg)}47%{transform:rotate(3deg)}54%,66%{transform:rotate(-20deg)}}
@keyframes rs-tu-toss{0%,87%,100%{transform:rotate(0deg)}7%{transform:rotate(4deg)}24%,29%{transform:rotate(18deg)}42%{transform:rotate(-4deg)}47%{transform:rotate(7deg)}54%,64%{transform:rotate(-26deg)}}
@keyframes rs-tu-balance{0%,8%,86%,100%{transform:rotate(0deg)}24%,29%{transform:rotate(6deg)}42%,47%{transform:rotate(0deg)}55%,66%{transform:rotate(14deg)}}
@keyframes rs-tu-up{0%,17%,28%,48%,68%,100%{transform:rotate(0deg)}23%{transform:rotate(-5deg)}52%,61%{transform:rotate(-7deg)}}
@keyframes rs-tu-down{0%,17%,68%,100%{transform:rotate(0deg)}23%{transform:rotate(11deg)}28%,48%{transform:rotate(4deg)}52%,61%{transform:rotate(16deg)}}
@keyframes rs-tu-fly{0%,28%{opacity:0;transform:translate(47px,7.4px)}28.01%,51%{opacity:1;transform:translate(47px,7.4px)}55%{transform:translate(30px,4.6px)}61%{opacity:1;transform:translate(3px,4px)}61.01%,100%{opacity:0;transform:translate(3px,4px)}}
@keyframes rs-tu-gulp{0%,61%{transform:translateY(0) scale(0)}66%{transform:translateY(1px) scale(1)}73%{transform:translateY(7px) scale(1)}78%{transform:translateY(10px) scale(0)}78.01%,100%{transform:translateY(0) scale(0)}}
@keyframes rs-tu-grow{0%,28%{transform:scale(1)}28.01%,62%{transform:scale(0)}96%,100%{transform:scale(1)}}
@keyframes rs-tu-crouch{0%,6%,96%,100%{transform:rotate(0deg)}30%,76%{transform:rotate(40deg)}}
@keyframes rs-tu-sink{0%,8%,94%,100%{transform:translateY(0) rotate(0deg)}32%,46%,60%,74%{transform:translateY(0) rotate(-30deg)}39%,53%,67%{transform:translateY(-1.6px) rotate(-30deg)}}
@keyframes rs-tu-rest{0%,10%,94%,100%{transform:rotate(0deg)}18%,86%{transform:rotate(4deg)}32%,74%{transform:rotate(-18deg)}}
@keyframes rs-tu-fold{0%,20%,88%,100%{transform:rotate(0deg) scale(1)}40%,70%{transform:rotate(120deg) scale(1.8)}}
@keyframes rs-tu-breathe{0%,12%,92%,100%{transform:scale(1)}32%,46%,60%,74%{transform:scale(1.02)}39%,53%,67%{transform:scale(1.05)}}
@keyframes rs-tu-turn{16.8%,19.2%,84.8%,87.2%{opacity:1}16.81%,19.19%,84.81%,87.19%{opacity:0}0%,10%,100%{transform:scaleX(1);animation-timing-function:ease-in}13.3%{transform:scaleX(.71);animation-timing-function:linear}18%,86%{transform:scaleX(0);animation-timing-function:linear}22.7%{transform:scaleX(-.71);animation-timing-function:ease-out}26%,78%{transform:scaleX(-1);animation-timing-function:ease-in}81.3%{transform:scaleX(-.71);animation-timing-function:linear}90.7%{transform:scaleX(.71);animation-timing-function:ease-out}94%{transform:scaleX(1)}}
@keyframes rs-tu-base{0%,10%,100%{transform:translateX(9px) scaleX(0);animation-timing-function:ease-in}13.3%{transform:translateX(6.39px) scaleX(.71);animation-timing-function:linear}18%,86%{transform:translateX(0) scaleX(1);animation-timing-function:linear}22.7%{transform:translateX(-6.39px) scaleX(.71);animation-timing-function:ease-out}26%,78%{transform:translateX(-9px) scaleX(0);animation-timing-function:ease-in}81.3%{transform:translateX(-6.39px) scaleX(.71);animation-timing-function:linear}90.7%{transform:translateX(6.39px) scaleX(.71);animation-timing-function:ease-out}94%{transform:translateX(9px) scaleX(0)}}
@keyframes rs-tu-end{0%,10%,100%{transform:translate(40px,0) scaleX(0);animation-timing-function:ease-in}13.3%{transform:translate(26px,1px) scaleX(.71);animation-timing-function:linear}18%,86%{transform:translate(0,4px) scaleX(1);animation-timing-function:linear}22.7%{transform:translate(-26px,1px) scaleX(.71);animation-timing-function:ease-out}26%,78%{transform:translate(-40px,0) scaleX(0);animation-timing-function:ease-in}81.3%{transform:translate(-26px,1px) scaleX(.71);animation-timing-function:linear}90.7%{transform:translate(26px,1px) scaleX(.71);animation-timing-function:ease-out}94%{transform:translate(40px,0) scaleX(0)}}
@keyframes rs-tu-side{0%,12%,24.01%,79.99%,92%,100%{opacity:1}12.01%,24%,80%,91.99%{opacity:0}}
@keyframes rs-tu-round{0%,12%,24.01%,79.99%,92%,100%{opacity:0}12.01%,24%,80%,91.99%{opacity:1}}
@keyframes rs-tu-near{0%,10%,94%,100%{transform:translateX(4px) scaleX(1)}13.3%,90.7%{transform:translateX(-3.2px) scaleX(1.04);animation-timing-function:linear}18%,86%{transform:translateX(-8.6px) scaleX(.47);animation-timing-function:linear}20.6%,83.4%{transform:translateX(-9.5px) scaleX(0)}}
@keyframes rs-tu-far{0%,15.4%,88.6%,100%{transform:translateX(9.5px) scaleX(0);animation-timing-function:linear}18%,86%{transform:translateX(8.6px) scaleX(.47);animation-timing-function:linear}22.7%,81.3%{transform:translateX(3.2px) scaleX(1.04)}26%,78%{transform:translateX(-4px) scaleX(1)}}
@keyframes rs-tu-shut{0%,28%,76%,100%{transform:scaleY(0)}36%,70%{transform:scaleY(1)}}
@keyframes rs-tu-hem{0%,20%,84.01%,100%{opacity:0}20.01%,84%{opacity:1}}
@keyframes rs-tu-cheek{0%,10%,94%,100%{transform:translateX(0)}26%,78%{transform:translateX(-6px)}}
@keyframes rs-tu-twist{0%,12%,92%,100%{transform:translateX(0)}28%,76%{transform:translateX(-5px)}}
`;

// The eye with the colored skin around it
const EYE = (
  <>
    <ellipse className="rs-tu-skin" rx="4.6" ry="5" />
    <circle className="rs-tu-ring" r="2.9" />
    <circle className="rs-tu-eye" r="2" />
    <circle className="rs-tu-glint" cx=".7" cy="-.8" r=".7" />
    <g className="rs-tu-lid">
      <circle r="3.2" />
      <path className="rs-tu-lash" d="M-2.8 1Q0 3.4 2.8 1" />
    </g>
  </>
);

const ART = (
  <>
    <g className="rs-tu-sprig">
      <path
        className="rs-tu-stem"
        d="M96.4 91C99 80 97 71 91.6 71C89 71 88.6 74 88.6 80M91.6 71C86 68.6 81 70 80.6 76"
      />
      <path className="rs-tu-leaf" d="M92 71.4C89 66 91 61 95.4 59C97.8 63.6 96.6 68.8 92 71.4Z" />
      <circle className="rs-tu-berry" cx="80.6" cy="78.6" r="3.3" />
      <circle className="rs-tu-berry rs-tu-ripe" cx="88.6" cy="82.9" r="3.3" />
    </g>
    <g className="rs-tu-trunk">
      <g className="rs-tu-tail">
        <path
          className="rs-tu-body"
          d="M18 75L5.4 90.4C4.4 94.4 10.4 97.8 13.4 95L27 83C29 78 23 72 18 75Z"
        />
      </g>
    </g>
    <path className="rs-tu-leg" d="M37 84L36 90M45 83L45 90" />
    <path className="rs-tu-wood" d="M20 92.5C40 91.4 70 92.6 97 91" />
    <path
      className="rs-tu-leg"
      d="M31 91.6L36 90L41.4 91.2M36 90L38.6 93.6M36 90L33 93.6M40 91.6L45 90L50.4 91.2M45 90L47.6 93.6M45 90L42 93.6"
    />
    <g className="rs-tu-trunk">
      <path className="rs-tu-vent" d="M20 82C22 88 28 90 34 87L32 78Z" />
      <path
        className="rs-tu-body rs-tu-puff"
        d="M39 46.4C28 54 19 67 17 79C20 84 27 87 36 87C50 87 59 77 58.6 64C58 56 52 50 46 48Z"
      />
      <path
        className="rs-tu-bib rs-tu-rump"
        d="M20.6 71C17.6 75 16.4 79 17 80.4C20 82.6 24 82 27 79C26 75.6 23.6 72.6 20.6 71Z"
      />
      <path className="rs-tu-wing" d="M50 66C48 76 38 82 27 81" />
      <g className="rs-tu-neck">
        <path className="rs-tu-nape" d="M43 58L48 41" />
        <circle className="rs-tu-body rs-tu-head rs-tu-crown" cx="48" cy="41" r="10.6" />
        <g className="rs-tu-throat">
          <path
            className="rs-tu-rim"
            d="M50 39C46.6 43 44.8 50 45 56C45.2 61 47.4 64 50.4 64C54.4 64 57.2 60 57.6 54L58.6 44Z"
          />
        </g>
        <g className="rs-tu-head">
          <g transform="translate(48 41)">
            <g className="rs-tu-bill">
              <g className="rs-tu-down">
                <path
                  className="rs-tu-low"
                  d="M8.6 2V8.8C18 11.8 34 12 46.6 9C44.6 6.6 42 5 39 3Z"
                />
                <path className="rs-tu-edge rs-tu-hem" d="M10 8.7C19 11.2 34 11.3 45.4 8.6" />
              </g>
              <circle className="rs-tu-berry rs-tu-held" r="3.3" />
            </g>
            <circle className="rs-tu-rim rs-tu-cheek" cx="3" cy="3.4" r="7.6" />
          </g>
        </g>
        <g className="rs-tu-throat">
          <circle className="rs-tu-gulp" cx="55" cy="50" r="4.4" />
          <path
            className="rs-tu-bib"
            d="M50 39C46.6 43 44.8 50 45 56C45.2 61 47.4 64 50.4 64C54.4 64 57.2 60 57.6 54L58.6 44Z"
          />
        </g>
        <g className="rs-tu-head">
          <g transform="translate(48 41)">
            <circle className="rs-tu-bib rs-tu-cheek" cx="3" cy="3.4" r="7.6" />
            <g className="rs-tu-round">
              <g className="rs-tu-base">
                <ellipse className="rs-tu-dark" cy=".8" rx="7" ry="9.8" />
                <path className="rs-tu-low" d="M-5 3H5C5 8.6 3 12 0 12C-3 12 -5 8.6 -5 3Z" />
                <path
                  className="rs-tu-top"
                  d="M0 -8C3.8 -8 5.6 -4 5.6 0C5.6 5.4 3.2 9.6 0 9.6C-3.2 9.6 -5.6 5.4 -5.6 0C-5.6 -4 -3.8 -8 0 -8Z"
                />
              </g>
            </g>
            <g className="rs-tu-bill">
              <g className="rs-tu-up">
                <path
                  className="rs-tu-top"
                  d="M9 4L9 -8.4C20 -12.4 35 -10 43 -2C46 1.4 47 5.4 46 9.4C43.6 6.4 41 5 37 4.6C28 4.4 18 4.8 9 4Z"
                />
                <path
                  className="rs-tu-tip"
                  d="M45.2 7.4C42.6 4.6 39 4 36.4 1.6C35 -1.6 37.6 -5.6 40.2 -4C44 -1 46 3 45.2 7.4Z"
                />
                <path className="rs-tu-edge" d="M10 4C18 5 28 4.6 37 4.8C41 5.2 43.4 6.6 45.6 9" />
              </g>
              <path
                className="rs-tu-ridge rs-tu-hem"
                d="M9 -7.2C20 -11.4 34.6 -8.6 42 -1.6C44.6 1 45.8 4 45.4 8"
              />
              <path className="rs-tu-band" d="M9 -6.8C10.6 -2 10.6 4 9 8.6" />
            </g>
            <ellipse className="rs-tu-tip rs-tu-end" rx="3" ry="4.6" />
            <g transform="translate(0 -2.6)">
              <g className="rs-tu-near">{EYE}</g>
              <g className="rs-tu-far">{EYE}</g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

/** Toco toucan spinner. You can pick a behavior (berry-toss / sleep); there is one morph, the wild bird. */
export function TocoToucanSpinner(props: AnimalSpinnerProps<TocoToucanMorph, TocoToucanBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="toco-toucan"
      prefix="tu"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
