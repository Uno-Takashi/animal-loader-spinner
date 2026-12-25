import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Domestic cat (Felis catus). Spec: specs/033-cat/spec.md
//
// Standing, its body seen from the side and its face turned to the viewer, as a cat looks at the person it
// greets: the tail and the paws read in profile, and both eyes and both ears are visible.
// Behaviors: tail up (the tail rises to a pole and its tip bends over) / slow blink (two half-blinks, then
// the eyes close and open slowly) / kneading (the forepaws press into a cushion in turn).
// Morphs: the coats of the house cats in Japan. The outline is the same for all.

/** Species metadata. */
export const CAT_INFO = {
  id: "cat",
  group: "mammals",
  nameJa: "ネコ",
  nameEn: "Cat",
  scientificName: "Felis catus",
  behaviors: [
    {
      id: "tail-up",
      nameJa: "しっぽを立てる",
      nameEn: "Tail up",
      descriptionJa:
        "しっぽをまっすぐ上に立てる、親しい相手へのあいさつ。先だけが少し横に曲がることもある。",
      descriptionEn:
        "Raises its tail upright, a friendly greeting. The tip may bend slightly to one side.",
      cycleSeconds: 4,
    },
    {
      id: "slow-blink",
      nameJa: "ゆっくりまばたき",
      nameEn: "Slow blink",
      descriptionJa:
        "人と向き合って、何度か目を細めてから、ゆっくりと閉じる。穏やかなふれあいのときに見られる。",
      descriptionEn:
        "Facing a person, it narrows its eyes a few times and then closes them slowly, in calm and friendly contact.",
      cycleSeconds: 5,
    },
    {
      id: "knead",
      nameJa: "ふみふみ",
      nameEn: "Kneading",
      descriptionJa:
        "前足を左右交互に、足踏みするようにやわらかいものへ押しつける。子猫が乳を飲むときのしぐさで、おとなになっても毛布などでする猫が多い。",
      descriptionEn:
        "Presses its forepaws in turn into something soft, as if walking in place. Kittens do it while they nurse, and many adults still do it on blankets.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "brown-tabby", nameJa: "キジトラ", nameEn: "Brown tabby" },
    { id: "red-tabby", nameJa: "茶トラ", nameEn: "Red (orange) tabby" },
    { id: "calico", nameJa: "三毛", nameEn: "Calico" },
    { id: "tuxedo", nameJa: "ハチワレ（白黒）", nameEn: "Tuxedo" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
    { id: "white", nameJa: "白", nameEn: "White" },
  ],
  spec: "033-cat",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CatMorph = (typeof CAT_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CatBehavior = (typeof CAT_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["brown-tabby", "red-tabby", "calico", "tuxedo", "black", "white"] as const;
const BEHAVIORS = ["tail-up", "slow-blink", "knead"] as const;

// far: the legs of the far side. edge: a rim around the whole animal, for the coats that are close to the
// color of a page. patcha and patchb: the two colors of a calico; other coats have them in the body color.
// light: the muzzle, and what is white in a tuxedo. hem: parts the cushion from the paws in mono.
const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "mark"
  | "light"
  | "patcha"
  | "patchb"
  | "iris"
  | "pupil"
  | "pink"
  | "line"
  | "whisker"
  | "cushion"
  | "hem"
> = {
  color: {
    body: "#b08d5e",
    far: "#8f7049",
    edge: "transparent",
    mark: "#4b3a2b",
    light: "#e6d3b3",
    patcha: "var(--rs-body)",
    patchb: "var(--rs-body)",
    iris: "#c9cc5a",
    pupil: "#231b16",
    pink: "#d98c86",
    line: "#6b5136",
    whisker: "#d9cdb8",
    cushion: "#7fa3b5",
    hem: "transparent",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "ink",
    mark: "paper",
    light: "ink",
    patcha: "ink",
    patchb: "ink",
    iris: "paper",
    pupil: "ink",
    pink: "paper",
    line: "paper",
    whisker: "ink",
    cushion: "ink",
    hem: "paper",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    "red-tabby": {
      color: {
        body: "#e8a558",
        far: "#c98740",
        mark: "#bd6a2c",
        light: "#fbe6c8",
        iris: "#d9a93a",
        line: "#a8622c",
        pink: "#e08a80",
      },
    },
    calico: {
      color: {
        body: "#f5efe4",
        far: "#d9d0c1",
        edge: "#b9ae9e",
        mark: "transparent",
        light: "var(--rs-body)",
        patcha: "#e29a4c",
        patchb: "#46403f",
        iris: "#d3a53c",
        line: "#a3968a",
        pink: "#e39a94",
      },
      mono: { mark: "ink" },
    },
    tuxedo: {
      color: {
        body: "#3f3d44",
        far: "#302e35",
        edge: "#77747f",
        mark: "transparent",
        light: "#f5f1ea",
        iris: "#dcc244",
        line: "#8d8993",
        pink: "#e39a94",
      },
      mono: { mark: "ink" },
    },
    black: {
      color: {
        body: "#3a3840",
        far: "#2c2a31",
        edge: "#77747f",
        mark: "transparent",
        light: "var(--rs-body)",
        iris: "#e6bd3d",
        line: "#85818c",
        pink: "#8a6a70",
      },
      mono: { mark: "ink" },
    },
    white: {
      color: {
        body: "#f7f4ee",
        far: "#ddd7cc",
        edge: "#b9b2a6",
        mark: "transparent",
        light: "var(--rs-body)",
        iris: "#6fa8d6",
        line: "#aaa196",
        pink: "#eaa29d",
      },
      mono: { mark: "ink" },
    },
  },
};

// The silhouette is drawn twice: first with a stroke in the color of the rim, then filled.
// The tail is a chain of seventeen short pieces, each moved to the end of the one before and turned there, so
// that no joint shows a corner. They keep one timetable; the poses of it are chosen so that the tail unrolls
// from its root and stays in the frame. A ring is drawn after the pieces that would cover it.
// The forelegs bend at the shoulder, the elbow and the wrist. While a paw presses, all three stand still.
// The lids are in the color of the fur around them, wait above the eyes and slide over them. The line of
// the closed eye is the lower rim of the open one.
const CSS = `
.rs-ct-f{fill:var(--rs-body)}
.rs-ct-far{fill:var(--rs-far)}
.rs-ct-leg,.rs-ct-tail,.rs-ct-ln,.rs-ct-st,.rs-ct-hr{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ct-leg{stroke:var(--rs-body);stroke-width:6.2}
.rs-ct-fa{stroke-linecap:butt}
.rs-ct-fl{stroke:var(--rs-far)}
.rs-ct-tail{stroke:var(--rs-patchb);stroke-width:6.6}
.rs-ct-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-ct-st{stroke:var(--rs-mark);stroke-width:2.4}
.rs-ct-m{stroke-width:1.8}
.rs-ct-bar{fill:var(--rs-mark)}
.rs-ct-hr{stroke:var(--rs-whisker);stroke-width:.8}
.rs-ct-lt{fill:var(--rs-light)}
.rs-ct-pa{fill:var(--rs-patcha)}
.rs-ct-pb{fill:var(--rs-patchb)}
.rs-ct-blz,.rs-ct-sock{fill:var(--rs-body)}
.rs-ct-m-tuxedo .rs-ct-blz,.rs-ct-m-tuxedo .rs-ct-sock,.rs-ct-m-tuxedo .rs-ct-p1{fill:var(--rs-light)}
.rs-ct-iris{fill:var(--rs-iris);stroke:var(--rs-line);stroke-width:1}
.rs-ct-pupil{fill:var(--rs-pupil)}
.rs-ct-pink{fill:var(--rs-pink)}
.rs-ct-edge path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2}
.rs-ct-edge .rs-ct-leg{stroke:var(--rs-edge);stroke-width:8.2}
.rs-ct-edge .rs-ct-tail{stroke:var(--rs-edge);stroke-width:8.6}
.rs-ct-edge .rs-ct-st,.rs-ct-edge .rs-ct-ln{display:none}
.rs-ct-mat{fill:var(--rs-cushion);display:none}
.rs-ct-hem{stroke:var(--rs-hem);stroke-width:2.4}
.rs-ct-hem .rs-ct-leg{stroke:var(--rs-hem);stroke-width:8.6}
.rs-ct-hem .rs-ct-sock{fill:var(--rs-hem)}
.rs-ct-hem .rs-ct-ln,.rs-ct-hem .rs-ct-st{display:none}
.rs-ct-b-knead .rs-ct-mat{display:inline}
.rs-ct-q1,.rs-ct-q2{transform-origin:26px 91px;transform:scaleY(.5)}
.rs-ct-l1{transform-origin:32.5px 61px}
.rs-ct-l2{transform-origin:43.4px 61px}
.rs-ct-e1{transform-origin:32.5px 69.5px}
.rs-ct-e2{transform-origin:43.4px 69.5px}
.rs-ct-p1{transform-origin:32.5px 84.4px}
.rs-ct-p2{transform-origin:43.4px 84.4px}
.rs-ct-t{transform:translateX(2.5px) rotate(2deg)}
.rs-ct-u{transform:translateX(2.5px) rotate(-8.5deg)}
.rs-ct-t0{transform:rotate(62deg)}
.rs-ct-head{transform-origin:30px 58px}
.rs-ct-lid{transform:translateY(-11px)}
.rs-ct-b-tail-up .rs-ct-t0{animation:rs-ct-root calc(4s / var(--rs-speed)) linear infinite}
.rs-ct-b-tail-up .rs-ct-t{animation:rs-ct-mid calc(4s / var(--rs-speed)) linear infinite}
.rs-ct-b-tail-up .rs-ct-u{animation:rs-ct-tip calc(4s / var(--rs-speed)) linear infinite}
.rs-ct-b-tail-up .rs-ct-head{animation:rs-ct-greet calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-slow-blink .rs-ct-lid{animation:rs-ct-blink calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-slow-blink .rs-ct-head{animation:rs-ct-nod calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-slow-blink .rs-ct-u{animation:rs-ct-curl calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-knead .rs-ct-lid{transform:translateY(0)}
.rs-ct-b-knead .rs-ct-l1,.rs-ct-b-knead .rs-ct-l2{transform:rotate(-4deg);animation:rs-ct-arm calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-knead .rs-ct-e1,.rs-ct-b-knead .rs-ct-e2{transform:rotate(34deg);animation:rs-ct-elbow calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-knead .rs-ct-p1,.rs-ct-b-knead .rs-ct-p2{transform:rotate(-30deg);animation:rs-ct-paw calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-knead .rs-ct-q1,.rs-ct-b-knead .rs-ct-q2{animation:rs-ct-dent calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-ct-b-knead .rs-ct-l1,.rs-ct-b-knead .rs-ct-e1,.rs-ct-b-knead .rs-ct-p1,.rs-ct-b-knead .rs-ct-q1{animation-delay:calc(-1s / var(--rs-speed))}
.rs-ct-b-knead .rs-ct-head{animation:rs-ct-rock calc(2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ct-root{0%,8%{transform:rotate(62deg);animation-timing-function:ease-in}14%{transform:rotate(28deg)}20%{transform:rotate(-67deg)}26%{transform:rotate(-88deg)}34%{transform:rotate(-85deg);animation-timing-function:ease-in-out}44%{transform:rotate(-85deg);animation-timing-function:ease-in-out}58%{transform:rotate(-85deg);animation-timing-function:ease-in}68%{transform:rotate(-88deg)}75%{transform:rotate(-69deg)}83%{transform:rotate(6deg)}94%,100%{transform:rotate(62deg)}}
@keyframes rs-ct-mid{0%,8%{transform:translateX(2.5px) rotate(2deg);animation-timing-function:ease-in}14%{transform:translateX(2.5px) rotate(4.5deg)}20%{transform:translateX(2.5px) rotate(12.5deg)}26%{transform:translateX(2.5px) rotate(4deg)}34%{transform:translateX(2.5px) rotate(0deg);animation-timing-function:ease-in-out}44%{transform:translateX(2.5px) rotate(-0.5deg);animation-timing-function:ease-in-out}58%{transform:translateX(2.5px) rotate(-0.5deg);animation-timing-function:ease-in}68%{transform:translateX(2.5px) rotate(-0.5deg)}75%{transform:translateX(2.5px) rotate(9.5deg)}83%{transform:translateX(2.5px) rotate(12deg)}94%,100%{transform:translateX(2.5px) rotate(2deg)}}
@keyframes rs-ct-tip{0%,8%{transform:translateX(2.5px) rotate(-8.5deg);animation-timing-function:ease-in}14%{transform:translateX(2.5px) rotate(5deg)}20%{transform:translateX(2.5px) rotate(11.5deg)}26%{transform:translateX(2.5px) rotate(15deg)}34%{transform:translateX(2.5px) rotate(0deg);animation-timing-function:ease-in-out}44%{transform:translateX(2.5px) rotate(-10deg);animation-timing-function:ease-in-out}58%{transform:translateX(2.5px) rotate(-10deg);animation-timing-function:ease-in}68%{transform:translateX(2.5px) rotate(15deg)}75%{transform:translateX(2.5px) rotate(14deg)}83%{transform:translateX(2.5px) rotate(-2.5deg)}94%,100%{transform:translateX(2.5px) rotate(-8.5deg)}}
@keyframes rs-ct-greet{0%,10%{transform:translateY(0)}34%,66%{transform:translateY(-1.6px)}94%,100%{transform:translateY(0)}}
@keyframes rs-ct-blink{0%,10%{transform:translateY(-11px)}16%{transform:translateY(-5px)}23%,28%{transform:translateY(-11px)}34%{transform:translateY(-5px)}41%,44%{transform:translateY(-11px)}58%,76%{transform:translateY(0)}92%,100%{transform:translateY(-11px)}}
@keyframes rs-ct-nod{0%,42%{transform:translateY(0)}60%,76%{transform:translateY(3.6px)}96%,100%{transform:translateY(0)}}
@keyframes rs-ct-curl{0%,20%{transform:translateX(2.5px) rotate(-8.5deg)}62%,74%{transform:translateX(2.5px) rotate(-20deg)}100%{transform:translateX(2.5px) rotate(-8.5deg)}}
@keyframes rs-ct-arm{0%,30%{transform:rotate(-4deg)}55%{transform:rotate(-58deg)}80%,100%{transform:rotate(-4deg)}}
@keyframes rs-ct-elbow{0%,30%{transform:rotate(34deg)}55%{transform:rotate(114deg)}80%,100%{transform:rotate(34deg)}}
@keyframes rs-ct-paw{0%,30%{transform:rotate(-30deg)}55%{transform:rotate(-88deg)}80%,100%{transform:rotate(-30deg)}}
@keyframes rs-ct-dent{0%,30%{transform:scaleY(.45)}55%{transform:scaleY(.9)}80%,100%{transform:scaleY(.45)}}
@keyframes rs-ct-rock{0%,20%{transform:rotate(-2.5deg)}50%,70%{transform:rotate(2.5deg)}100%{transform:rotate(-2.5deg)}}
`;

// The tail, from the root to the tip.
const TAIL = (
  <g transform="translate(69.9 55) scale(.9)">
    <g className="rs-ct-t0">
      <path className="rs-ct-tail" d="M0 0H2.5" />
      <g className="rs-ct-t">
        <path className="rs-ct-tail" d="M0 0H2.5" />
        <g className="rs-ct-t">
          <path className="rs-ct-tail" d="M0 0H2.5" />
          <g className="rs-ct-t">
            <path className="rs-ct-tail" d="M0 0H2.5" />
            <g className="rs-ct-t">
              <path className="rs-ct-tail" d="M0 0H2.5" />
              <g className="rs-ct-t">
                <path className="rs-ct-tail" d="M0 0H2.5" />
                <g className="rs-ct-t">
                  <path className="rs-ct-tail" d="M0 0H2.5" />
                  <g className="rs-ct-t">
                    <path className="rs-ct-tail" d="M0 0H2.5" />
                    <g className="rs-ct-t">
                      <path className="rs-ct-tail" d="M0 0H2.5" />
                      <g className="rs-ct-u">
                        <path className="rs-ct-tail" d="M0 0H2.5" />
                        <g className="rs-ct-u">
                          <path className="rs-ct-tail" d="M0 0H2.5" />
                          <g className="rs-ct-u">
                            <path className="rs-ct-tail" d="M0 0H2.5" />
                            <g className="rs-ct-u">
                              <path className="rs-ct-tail" d="M0 0H2.5" />
                              <g className="rs-ct-u">
                                <path className="rs-ct-tail" d="M0 0H2.5" />
                                <g className="rs-ct-u">
                                  <path className="rs-ct-tail" d="M0 0H2.5" />
                                  <g className="rs-ct-u">
                                    <path className="rs-ct-tail" d="M0 0H2.5" />
                                    <g className="rs-ct-u">
                                      <path className="rs-ct-tail" d="M0 0H4" />
                                      <path className="rs-ct-st" d="M1.6 -1.8V1.8" />
                                    </g>
                                  </g>
                                  <path className="rs-ct-st" d="M1.2 -2V1.4" />
                                </g>
                              </g>
                              <path className="rs-ct-st" d="M1.2 -2V1.4" />
                            </g>
                          </g>
                          <path className="rs-ct-st" d="M1.2 -2V1.4" />
                        </g>
                      </g>
                      <path className="rs-ct-st" d="M1.2 -2V1.4" />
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

// The legs of the far side.
const FAR = (
  <>
    <g className="rs-ct-l1">
      <path className="rs-ct-leg rs-ct-fl" d="M32.5 61V69.5" />
      <g className="rs-ct-e1">
        <path
          className="rs-ct-far rs-ct-p1"
          d="M26.4 91C23.4 91 23.6 85 29.4 84.4A3.1 3.1 0 0 1 35.6 84.4V86.6Q35.6 91 31.8 91Z"
        />
        <path className="rs-ct-leg rs-ct-fa rs-ct-fl" d="M32.5 69.5V83.4" />
      </g>
    </g>
    <path
      className="rs-ct-far"
      d="M52 66C53 73 58.4 75 58.4 79.4L57 85.4C50.8 86 50.4 91 53.4 91H60.8Q62.6 91 62.8 89L64.6 79.4C64 75 66 71 68 66Z"
    />
  </>
);

const BODY = (
  <path
    className="rs-ct-f"
    d="M34 50C44 51.6 56 47.4 65 49C73 50.6 77.4 56 77 63C76.8 69 74.6 73.4 76.6 79L75 89Q74.8 91 73 91H65.6C62.6 91 63 86 69.2 85.4L70.4 79.6C70 76.4 65.4 75 62.4 70.6C55 72.6 47 73.6 41 72.4C32 70.4 26 64 25 56Z"
  />
);

// The near foreleg. The near hind leg is part of the body.
const NEAR = (
  <g className="rs-ct-l2">
    <path className="rs-ct-leg" d="M43.4 61V69.5" />
    <g className="rs-ct-e2">
      <g className="rs-ct-p2">
        <path
          className="rs-ct-sock"
          d="M37.3 91C34.3 91 34.5 85 40.3 84.4A3.1 3.1 0 0 1 46.5 84.4V86.6Q46.5 91 42.7 91Z"
        />
        <path className="rs-ct-ln" d="M37.8 90V88.6M39.9 90V88.4M42 90V88.6" />
      </g>
      <path className="rs-ct-leg rs-ct-fa" d="M43.4 69.5V83.4" />
      <path className="rs-ct-st rs-ct-m" d="M44.8 78.1L42.8 78.4M44.8 81.3L42.8 81.6" />
    </g>
  </g>
);

const HEAD = (
  <>
    <path
      className="rs-ct-pa"
      d="M9.4 44C7.4 35 7.6 27 9 21.4Q10 18.2 12.8 20C17 22.8 20.6 27 24 32Z"
    />
    <path
      className="rs-ct-pb"
      d="M44.6 44C46.6 35 46.4 27 45 21.4Q44 18.2 41.2 20C37 22.8 33.4 27 30 32Z"
    />
    <path
      className="rs-ct-f"
      d="M27 30C37 30 46 35.5 46 46C46 56 37 60.5 27 60.5C17 60.5 8 56 8 46C8 35.5 17 30 27 30Z"
    />
  </>
);

// Low where a paw presses, high where it is lifted.
const MAT = (
  <>
    <path className="rs-ct-q1" d="M1.6 91C10 91 9 81.5 18 81.5C27 81.5 26 91 35 91Z" />
    <path className="rs-ct-q2" d="M17 91C26 91 25 81.5 34 81.5C43 81.5 42 91 51 91Z" />
    <path d="M6 86.6H46C49.4 86.6 51 88 51 89.4Q51 91.6 48 91.6H4Q1.6 91.6 1.6 89.4C1.6 88 2.6 86.6 6 86.6Z" />
  </>
);

const ART = (
  <>
    <g className="rs-ct-edge">
      {TAIL}
      {FAR}
      {BODY}
      {NEAR}
      <g className="rs-ct-head">{HEAD}</g>
    </g>
    {TAIL}
    {FAR}
    <g className="rs-ct-mat rs-ct-hem">{NEAR}</g>
    {BODY}
    <path
      className="rs-ct-pa"
      d="M43 50.6C48 50.6 53 49.4 58 48.6C61 54 58 61 51.6 61C45.4 61 42 56 43 50.6Z"
    />
    <path
      className="rs-ct-pb"
      d="M65.4 49.1C73 50.6 77.4 56 77 63C76.9 66.6 76 69.6 75.8 72.6C68 71 61.4 60 65.4 49.1Z"
    />
    <path className="rs-ct-blz" d="M25.4 58C26.6 62.4 29.4 66 34.6 67.6C38.4 65.4 38.6 60 35 56Z" />
    {NEAR}
    <path
      className="rs-ct-bar"
      d="M49.6 51.6C52.4 55 52.6 59.6 51 64C48.4 60 47.4 55.4 49.6 51.6ZM56.4 50.6C59.2 54.4 59.4 59.4 57.8 64C55.2 60 54.2 54.6 56.4 50.6ZM63.2 50.6C65.8 54 66 57.6 64.6 61.6C62 58 61.2 54 63.2 50.6ZM74.6 62C71 62.6 67.6 64.2 65.4 67C69 67.4 72.6 66 74.6 62ZM74 69C71 69 68.4 70.2 66.8 72.4C69.6 73 72.4 72 74 69Z"
    />
    <path className="rs-ct-ln" d="M66.4 90V88.6M68.5 90V88.4M70.6 90V88.6" />
    <g className="rs-ct-head">
      {HEAD}
      <path
        className="rs-ct-pa"
        d="M24.6 30.1C15 31 8 36 8 46C8 51 10.4 54.8 14.4 57.2C19 57.6 23.6 54 24.6 48C25.4 42 23.4 36 24.6 30.1Z"
      />
      <path
        className="rs-ct-pb"
        d="M29.6 30.1C39 31 46 36 46 46C46 51 43.6 54.8 39.6 57.2C35 57.6 30.4 54 29.4 48C28.6 42 30.6 36 29.6 30.1Z"
      />
      <ellipse className="rs-ct-iris" cx="17.8" cy="45.6" rx="4.4" ry="4.8" />
      <ellipse className="rs-ct-iris" cx="36.2" cy="45.6" rx="4.4" ry="4.8" />
      <ellipse className="rs-ct-pupil" cx="18.2" cy="45.6" rx="2.8" ry="4" />
      <ellipse className="rs-ct-pupil" cx="35.8" cy="45.6" rx="2.8" ry="4" />
      <path className="rs-ct-lid rs-ct-pa" d="M12 47C12 37 23.6 37 23.6 47V56Q17.8 46 12 56Z" />
      <path className="rs-ct-lid rs-ct-pb" d="M30.4 47C30.4 37 42 37 42 47V56Q36.2 46 30.4 56Z" />
      <path
        className="rs-ct-pink"
        d="M12 35C10.8 30.4 11 27 11.8 23.8C14.8 26 17.4 28.6 19.6 31.6Z"
      />
      <path
        className="rs-ct-pink"
        d="M42 35C43.2 30.4 43 27 42.2 23.8C39.2 26 36.6 28.6 34.4 31.6Z"
      />
      <path
        className="rs-ct-blz"
        d="M27 35.6C28.6 42 29.6 46.6 32.6 49.4C38 51 41 54 38.4 57.4C33 61.6 21 61.6 15.6 57.4C13 54 16 51 21.4 49.4C24.4 46.6 25.4 42 27 35.6Z"
      />
      <ellipse className="rs-ct-lt" cx="27" cy="54.7" rx="7.8" ry="4.9" />
      <path className="rs-ct-ln" d="M13.8 47.7Q17.8 53.1 21.8 47.7M32.2 47.7Q36.2 53.1 40.2 47.7" />
      <path
        className="rs-ct-st rs-ct-m"
        d="M21.4 37L23.2 32.6L27 35.2L30.8 32.6L32.6 37M9.4 50.4L12.4 51M44.6 50.4L41.6 51"
      />
      <path className="rs-ct-pink" d="M24.8 50.4H29.2L27 53Z" />
      <path className="rs-ct-ln" d="M27 53V54M23.4 54.4Q25.2 56.8 27 54.4Q28.8 56.8 30.6 54.4" />
      <path className="rs-ct-hr" d="M16 53L4 51M16 55L4 57.4M38 53L46.8 51.4M38 55L46.8 56.7" />
      <path className="rs-ct-ln" d="M45.4 52C43.6 57.6 38 60.8 31 61.2" />
    </g>
    <g className="rs-ct-mat rs-ct-hem">{MAT}</g>
    <g className="rs-ct-mat">{MAT}</g>
  </>
);

/**
 * Cat spinner. You can pick a behavior (tail up / slow blink / kneading) and a morph (brown tabby / red
 * tabby / calico / tuxedo / black / white).
 */
export function CatSpinner(props: AnimalSpinnerProps<CatMorph, CatBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="cat"
      prefix="ct"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
