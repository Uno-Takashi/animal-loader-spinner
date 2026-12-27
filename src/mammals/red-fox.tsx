import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Red fox (Vulpes vulpes). Spec: specs/096-red-fox/spec.md
//
// Seen from the side on snow: the leap reads only there.
// Behaviors: mousing (listens, crouches, leaps, dives in headfirst, sweeps its brush, backs out) / sleep (curled up, the brush over the nose).
// Morphs: three natural coats. The outline is the same for all.

/** Species metadata. */
export const RED_FOX_INFO = {
  id: "red-fox",
  group: "mammals",
  nameJa: "アカギツネ",
  nameEn: "Red fox",
  scientificName: "Vulpes vulpes",
  behaviors: [
    {
      id: "mousing",
      nameJa: "雪に飛びこむ狩り",
      nameEn: "Mousing",
      descriptionJa:
        "頭を低くし、耳を前に向けて、雪の下のネズミの音を聞く。高く跳び、前足と鼻先から雪に飛びこみ、後ずさりして抜け出す。",
      descriptionEn:
        "Listens, head low and ears forward, for a mouse under the snow. It leaps high, dives into the snow with forefeet and nose first, and backs out again.",
      cycleSeconds: 6,
    },
    {
      id: "sleep",
      nameJa: "丸くなって眠る",
      nameEn: "Sleeping",
      descriptionJa: "雪の上で丸くなって眠る。ふさふさの尾を鼻先にかけて、寒さをしのぐ。",
      descriptionEn:
        "Sleeps curled up on the snow, its bushy tail over its nose to keep out the cold.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "red", nameJa: "赤", nameEn: "Red" },
    { id: "cross", nameJa: "十字ギツネ", nameEn: "Cross" },
    { id: "silver", nameJa: "ギンギツネ", nameEn: "Silver" },
  ],
  spec: "096-red-fox",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RedFoxMorph = (typeof RED_FOX_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedFoxBehavior = (typeof RED_FOX_INFO)["behaviors"][number]["id"];

const MORPHS = ["red", "cross", "silver"] as const;
const BEHAVIORS = ["mousing", "sleep"] as const;

// saddle: the band along the back. face: face, shoulders and upper forelegs, so that the bands of the cross fox meet.
// white: cheeks, throat and inside of the ears. tip: the end of the brush. dark: stockings, backs of the ears, nose, pupil.
// far: the legs of the far side. line: lines within the animal. edge: a rim around the whole animal, which holds on a white
// and on a dark page. crust: the surface of the snow.
const PALETTE: Palette<
  | "body"
  | "saddle"
  | "brush"
  | "face"
  | "white"
  | "tip"
  | "dark"
  | "far"
  | "line"
  | "eye"
  | "edge"
  | "snow"
  | "crust"
> = {
  color: {
    body: "#e26a22",
    saddle: "var(--rs-body)",
    brush: "var(--rs-body)",
    face: "var(--rs-body)",
    white: "#fff5e8",
    tip: "#fffdf8",
    dark: "#3d2a26",
    far: "#b94c14",
    line: "var(--rs-edge)",
    eye: "#f3b13a",
    edge: "#8d4a2c",
    snow: "#dcebf5",
    crust: "#a3c0d6",
  },
  mono: {
    body: "ink",
    saddle: "ink",
    brush: "ink",
    face: "ink",
    white: "paper",
    tip: "paper",
    dark: "ink",
    far: "ink",
    line: "paper",
    eye: "paper",
    edge: "ink",
    snow: "paper",
    crust: "ink",
  },
  primary: "body",
  secondary: "white",
  morphs: {
    cross: {
      color: {
        body: "#d98f45",
        saddle: "#4b3a34",
        brush: "#7b5f49",
        face: "#4b3a34",
        white: "#7a6555",
        far: "#9a6330",
        edge: "#86705f",
      },
    },
    silver: {
      color: {
        body: "#3c3a40",
        saddle: "#74747c",
        brush: "#2f2d33",
        face: "#333137",
        white: "#5d5b63",
        dark: "#262429",
        far: "#2b292e",
        edge: "#96949c",
      },
    },
  },
};

const CSS = `
.rs-fx-f{fill:var(--rs-body)}
.rs-fx-sd{fill:var(--rs-saddle)}
.rs-fx-br{fill:var(--rs-brush)}
.rs-fx-fc{fill:var(--rs-face)}
.rs-fx-wh{fill:var(--rs-white)}
.rs-fx-tp{fill:var(--rs-tip)}
.rs-fx-dk{fill:var(--rs-dark)}
.rs-fx-ey{fill:var(--rs-eye)}
.rs-fx-ln{fill:none;stroke:var(--rs-line);stroke-width:1.1}
.rs-fx-pu{fill:none;stroke:var(--rs-dark);stroke-width:2}
.rs-fx-fr{stroke-linecap:round;stroke-linejoin:round}
.rs-fx-sn{fill:none}
[data-variant=color] .rs-fx-sn{fill:var(--rs-snow)}
.rs-fx-cr{fill:none;stroke:var(--rs-crust);stroke-width:1.8}
.rs-fx-far{--rs-body:var(--rs-far);--rs-saddle:var(--rs-far);--rs-line:var(--rs-far)}
.rs-fx-n .rs-fx-wh{stroke:var(--rs-body);stroke-width:2}
[data-variant=color] .rs-fx-wh{stroke:none}
.rs-fx-fox .rs-fx-edge path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:1.8}
.rs-fx-b-sleep .rs-fx-fox,.rs-fx-b-mousing .rs-fx-nap{display:none}
.rs-fx-nap .rs-fx-ol{stroke:var(--rs-line);stroke-width:1.6}
.rs-fx-rim{stroke:var(--rs-edge);stroke-width:1.2}
.rs-fx-fl{stroke-width:3.4;transform-origin:76px 82px;transform:scale(0)}
.rs-fx-b-mousing .rs-fx-fl{animation:rs-fx-fl calc(6s / var(--rs-speed)) ease-out infinite}
@keyframes rs-fx-fl{54%,67%,80%,92%{transform:scale(0)}60%,86%{transform:none}64%,89%{transform:translateY(9px)}}
.rs-fx-br1{transform-origin:50px 85px}
.rs-fx-b-sleep .rs-fx-br1{animation:rs-fx-breath calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-fx-b-sleep .rs-fx-hd{animation:rs-fx-rise calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-fx-b-sleep .rs-fx-e{animation:rs-fx-twitch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-fx-b-sleep .rs-fx-mr .rs-fx-e{animation-delay:calc(-2.4s / var(--rs-speed))}
.rs-fx-h .rs-fx-fe{animation-delay:calc(-5.5s / var(--rs-speed))}
@keyframes rs-fx-breath{45%{transform:scale(1.012,1.05)}}
@keyframes rs-fx-rise{50%{transform:translateY(-1.2px)}}
@keyframes rs-fx-twitch{60%,70%{transform:none}63%{transform:rotate(-16deg)}66%{transform:rotate(3deg)}68%{transform:rotate(-9deg)}}
.rs-fx-q{transform:translate(-2px,0px);animation:rs-fx-q calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-a{transform-origin:40px 60px;transform:rotate(-3deg);animation:rs-fx-a calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-b{transform-origin:49px 60px;transform:rotate(4deg);animation:rs-fx-b calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-c{transform-origin:58px 60px;transform:rotate(4deg);animation:rs-fx-b calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-n{transform-origin:67px 58px;transform:rotate(3deg);animation:rs-fx-n calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-h{transform-origin:73px 58px;transform:rotate(-2deg);animation:rs-fx-h calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-e{transform-origin:56px 56px;animation:rs-fx-e calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-t{transform-origin:36px 57px;transform:rotate(-39deg);animation:rs-fx-t calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-u{transform-origin:27px 57px;transform:rotate(10deg);animation:rs-fx-u calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-w{transform-origin:18px 57px;transform:rotate(10deg);animation:rs-fx-u calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-k1{transform-origin:40px 60px;transform:rotate(-16deg);animation:rs-fx-k1 calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-k2{transform-origin:40px 71px;transform:rotate(52deg);animation:rs-fx-k2 calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-g1{transform-origin:40px 60px;transform:rotate(-16deg);animation:rs-fx-g1 calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-g2{transform-origin:40px 71px;transform:rotate(49deg);animation:rs-fx-g2 calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-f1{transform-origin:65px 63px;transform:rotate(21deg);animation:rs-fx-f1 calc(6s / var(--rs-speed)) linear infinite}
.rs-fx-f2{transform-origin:65px 71px;transform:rotate(-43deg);animation:rs-fx-f2 calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-fx-q{29%,87%{transform:translate(-2px,0px)}35%{transform:translate(0px,13px)}38%{transform:translate(-1px,10px)}44%{transform:translate(0px,-17px)}46%{transform:translate(1px,-23px)}50%{transform:translate(3px,-24px)}52%{transform:translate(5px,-21px)}58%{transform:translate(9px,0px)}59%{transform:translate(10px,2px)}74%{transform:translate(10px,1px)}76%{transform:translate(9px,2px)}82%{transform:none}}
@keyframes rs-fx-a{30%,84%{transform:rotate(-3deg)}35%{transform:rotate(-9deg)}40%{transform:rotate(-55deg)}43%{transform:rotate(-53deg)}52%{transform:rotate(16deg)}56%{transform:rotate(26deg)}59%{transform:rotate(12deg)}60%,75%{transform:rotate(10deg)}}
@keyframes rs-fx-b{40%{transform:rotate(7deg)}47%{transform:rotate(32deg)}56%{transform:rotate(22deg)}60%,75%{transform:rotate(33deg)}87%{transform:rotate(4deg)}}
@keyframes rs-fx-n{1%{transform:rotate(7deg)}4%{transform:rotate(42deg)}13%{transform:rotate(45deg)}17%{transform:rotate(22deg)}30%{transform:rotate(19deg)}35%{transform:rotate(-8deg)}40%{transform:rotate(10deg)}42%{transform:rotate(-3deg)}47%{transform:rotate(-7deg)}59%{transform:rotate(26deg)}79%{transform:rotate(25deg)}85%{transform:rotate(-26deg)}}
@keyframes rs-fx-h{4%{transform:rotate(-15deg)}30%{transform:rotate(-11deg)}39%{transform:rotate(42deg)}43%{transform:rotate(52deg)}48%{transform:rotate(19deg)}52%{transform:rotate(6deg)}56%{transform:rotate(18deg)}59%{transform:rotate(44deg)}60%,76%{transform:rotate(46deg)}75%{transform:rotate(47deg)}79%{transform:rotate(10deg)}87%{transform:rotate(23deg)}}
@keyframes rs-fx-e{8%,15%{transform:none}9%,14%{transform:rotate(-17deg)}10%,13%{transform:rotate(-34deg)}}
@keyframes rs-fx-t{29%{transform:rotate(-39deg)}35%{transform:rotate(-15deg)}41%{transform:rotate(42deg)}43%{transform:rotate(45deg)}50%{transform:rotate(-17deg)}52%{transform:rotate(-10deg)}55%{transform:rotate(46deg)}57%{transform:rotate(57deg)}58%{transform:rotate(48deg)}60%{transform:rotate(-3deg)}61%{transform:rotate(-16deg)}65%{transform:rotate(26deg)}69%{transform:rotate(-20deg)}73%{transform:rotate(24deg)}76%{transform:rotate(-7deg)}}
@keyframes rs-fx-u{34%{transform:rotate(8deg)}45%,77%{transform:rotate(-10deg)}56%{transform:rotate(11deg)}61%,69%{transform:rotate(-12deg)}65%,73%{transform:rotate(12deg)}85%{transform:rotate(5deg)}}
@keyframes rs-fx-k1{29%,87%{transform:rotate(-16deg)}31%{transform:rotate(-35deg)}35%{transform:rotate(-56deg)}38%,69%{transform:rotate(-23deg)}39%{transform:rotate(4deg)}41%{transform:rotate(72deg)}44%{transform:rotate(55deg)}47%{transform:rotate(-12deg)}52%{transform:rotate(-50deg)}60%{transform:rotate(-27deg)}65%,76%{transform:rotate(-30deg)}78%{transform:rotate(-48deg)}80%{transform:rotate(-7deg)}81%{transform:rotate(-10deg)}}
@keyframes rs-fx-k2{29%,87%{transform:rotate(52deg)}31%{transform:rotate(87deg)}35%{transform:rotate(132deg)}38%{transform:rotate(119deg)}39%{transform:rotate(94deg)}40%{transform:rotate(45deg)}41%{transform:rotate(-4deg)}44%{transform:rotate(10deg)}47%{transform:rotate(72deg)}53%{transform:rotate(84deg)}56%{transform:rotate(50deg)}59%{transform:rotate(63deg)}65%{transform:rotate(68deg)}69%{transform:rotate(57deg)}75%{transform:rotate(64deg)}76%{transform:rotate(67deg)}78%{transform:rotate(107deg)}80%{transform:rotate(46deg)}}
@keyframes rs-fx-g1{29%{transform:rotate(-16deg)}31%{transform:rotate(-36deg)}35%{transform:rotate(-57deg)}38%,85%{transform:rotate(-14deg)}39%{transform:rotate(22deg)}41%{transform:rotate(68deg)}44%{transform:rotate(47deg)}47%{transform:rotate(-22deg)}52%{transform:rotate(-64deg)}61%{transform:rotate(-53deg)}65%{transform:rotate(-56deg)}68%{transform:rotate(-51deg)}76%{transform:rotate(-54deg)}80%{transform:rotate(-47deg)}82%{transform:rotate(-66deg)}83%{transform:rotate(-61deg)}}
@keyframes rs-fx-g2{29%{transform:rotate(49deg)}31%,53%{transform:rotate(84deg)}35%{transform:rotate(128deg)}38%{transform:rotate(95deg)}39%{transform:rotate(52deg)}41%{transform:rotate(-4deg)}44%{transform:rotate(18deg)}47%{transform:rotate(74deg)}56%{transform:rotate(54deg)}59%{transform:rotate(85deg)}60%,76%{transform:rotate(83deg)}65%{transform:rotate(87deg)}68%{transform:rotate(80deg)}80%{transform:rotate(61deg)}82%,83%{transform:rotate(98deg)}85%{transform:rotate(47deg)}}
@keyframes rs-fx-f1{29%{transform:rotate(24deg)}35%{transform:rotate(114deg)}36%{transform:rotate(84deg)}37%{transform:rotate(73deg)}40%{transform:rotate(87deg)}42%{transform:rotate(70deg)}51%{transform:rotate(-93deg)}53%{transform:rotate(-84deg)}75%{transform:rotate(-90deg)}77%{transform:rotate(-62deg)}82%{transform:rotate(54deg)}84%{transform:rotate(29deg)}88%{transform:rotate(21deg)}}
@keyframes rs-fx-f2{29%{transform:rotate(-55deg)}30%{transform:rotate(-78deg)}35%{transform:rotate(-141deg)}36%{transform:rotate(-106deg)}37%{transform:rotate(-86deg)}42%{transform:rotate(-80deg)}51%{transform:rotate(-4deg)}76%{transform:rotate(-15deg)}81%{transform:rotate(-124deg)}82%{transform:rotate(-134deg)}84%{transform:rotate(-75deg)}86%{transform:rotate(-56deg)}87%{transform:rotate(-43deg)}}
`;

// The parts of trunk, brush and legs end in round caps, so that no gap opens at a joint.
const SHANK = (
  <>
    <path
      className="rs-fx-dk"
      transform="rotate(-16 40 82)"
      d="M38.3 82A1.7 1.7 0 0 1 41.7 82L42 87C43 88 43 90 41 90C39 90 38.5 88 38.3 82Z"
    />
    <path className="rs-fx-f" d="M37.4 71A2.6 2.6 0 0 1 42.6 71L41.7 82A1.7 1.7 0 0 1 38.3 82Z" />
    <path className="rs-fx-dk" d="M37.6 74L39 73L42.3 76L41.7 82A1.7 1.7 0 0 1 38.3 82Z" />
  </>
);
const THIGH = (
  <>
    <path
      className="rs-fx-f"
      d="M33.5 60A6.5 6.5 0 0 1 46.5 60C46.5 65 43 67 42.6 72L37.4 71C36.5 66 34 64 33.5 60Z"
    />
    <path className="rs-fx-ln" d="M46 57C48 62 44.6 65 43.6 68" />
  </>
);
const FORE = (
  <g className="rs-fx-f1">
    <g className="rs-fx-f2">
      <path
        className="rs-fx-dk"
        transform="rotate(20 65 82)"
        d="M63.4 82A1.6 1.6 0 0 1 66.6 82L67 86C68 87 68 89 66 89C64 89 63.5 87 63.4 82Z"
      />
      <path
        className="rs-fx-dk"
        d="M62.6 71A2.4 2.4 0 0 1 67.4 71L66.6 82A1.6 1.6 0 0 1 63.4 82Z"
      />
    </g>
    <path className="rs-fx-fc" d="M61 62A4 4 0 0 1 69 62L67.4 72L65 74L62.6 72Z" />
  </g>
);
// Seen from the front, turned a little: black behind, pale inside.
const EAR = (
  <g className="rs-fx-e">
    <path className="rs-fx-fc rs-fx-ol" d="M50 57C47 50 48 42 51 35C57 40 61 46 62 53" />
    <path className="rs-fx-dk" d="M49 45L51 35C55 38 58 42 59 45Z" />
    <path className="rs-fx-wh" d="M52 55C50 50 51 46 52 42C56 45 58 49 59 53Z" />
    <path className="rs-fx-ln" d="M51.6 35.6C57 40 61 46 62 53" />
  </g>
);
// Drawn twice, first as the rim; it ends at the surface of the snow, where the inner svg cuts it off.
const FOX = (
  <g className="rs-fx-q">
    <g className="rs-fx-a">
      <g className="rs-fx-far" transform="translate(8 0)">
        <g className="rs-fx-g1">
          <g className="rs-fx-g2">{SHANK}</g>
          {THIGH}
        </g>
      </g>
      <g className="rs-fx-t">
        <g className="rs-fx-u">
          <g className="rs-fx-w">
            <path
              className="rs-fx-br"
              d="M18 51C12 51 7 54 4 57C7 60 12 63 18 63A6 6 0 0 0 18 51Z"
            />
            <path
              className="rs-fx-tp"
              d="M15 51L13 54L15 57L13 60L15 63C10 62 7 60 4 57C7 54 10 52 15 51Z"
            />
          </g>
          <path className="rs-fx-br" d="M27 52L18 51A6 6 0 0 0 18 63L27 62A5 5 0 0 0 27 52Z" />
        </g>
        <path className="rs-fx-br" d="M36 54L27 52A5 5 0 0 0 27 62L36 60A3 3 0 0 0 36 54Z" />
      </g>
      <g className="rs-fx-b">
        <g className="rs-fx-c">
          <g className="rs-fx-far" transform="translate(6 -1)">
            {FORE}
          </g>
          <path
            className="rs-fx-f"
            d="M58 53.5L67 53C72 55 72 63 69 67C65 70 61 67 58 66.5A6.5 6.5 0 0 1 58 53.5Z"
          />
          <g className="rs-fx-n">
            <path
              className="rs-fx-f"
              d="M67 53C70 52 74 52 75 53L76 64C73 68 67 69 63 66A7 7 0 0 1 67 53Z"
            />
            <path
              className="rs-fx-wh"
              d="M78 60C78 64 74 68 69 68.4C67 68 66 65 69 63C72 61 74 60 78 60Z"
            />
            <g className="rs-fx-h">
              <g transform="translate(47 10) scale(.6 .78)">
                <path
                  className="rs-fx-dk rs-fx-e rs-fx-fe"
                  d="M50 57C47 50 48 42 51 35C57 40 61 46 62 53Z"
                />
              </g>
              <path
                className="rs-fx-fc"
                d="M67.5 57C67.5 52 71 50 75 50C79 50 81 52 83 54L90 57C92 58 92 61 90 61C86 62 83 63 80 65C76 67 70 67 68 62Z"
              />
              <path
                className="rs-fx-wh"
                d="M91 61C88 60 84 60 81 59C79 61 74 61 70 59C69 63 72 67 76 66C80 66 85 62 91 61Z"
              />
              <path
                className="rs-fx-ey"
                d="M76.6 57C77 53.4 81.4 53.4 83 57.4C81 59 78 59 76.6 57Z"
              />
              <path className="rs-fx-pu" d="M80 55.6V57.4" />
              <path className="rs-fx-dk" d="M88 56C91 57 92 58 91 61C89 61 88 59 88 56Z" />
              <g transform="translate(29 9) scale(.8)">{EAR}</g>
            </g>
          </g>
          <path className="rs-fx-fc" d="M58 53.5L67 53C71 55 71 60 70 67L61 67L62 60H58Z" />
          {FORE}
        </g>
        <path
          className="rs-fx-f"
          d="M58 66.5V60H64.5A6.5 6.5 0 0 0 58 53.5L49 54A6 6 0 0 0 49 66Z"
        />
        <path className="rs-fx-sd" d="M49 60V54L58 53.2A6.8 6.8 0 0 1 64.8 60Z" />
      </g>
      <path className="rs-fx-f" d="M49 66V60H55A6 6 0 0 0 49 54L40 53.5A6.5 6.5 0 0 0 40 66.5Z" />
      <g className="rs-fx-k1">
        <g className="rs-fx-k2">{SHANK}</g>
        {THIGH}
      </g>
      <path
        className="rs-fx-sd"
        d="M33.5 60A6.5 6.5 0 0 1 40 53.5L49 53.7A6.3 6.3 0 0 1 55.3 60Z"
      />
    </g>
  </g>
);
/** One half of the sleeping face; the other is its mirror image. */
const HALF = (
  <>
    {EAR}
    <path className="rs-fx-wh" d="M46 62C52 60 58 62 60 66L65 82C55 78 46 71 46 62Z" />
    <path className="rs-fx-pu" d="M49.6 64.5Q53.5 68.4 57.4 65.2" />
  </>
);

const ART = (
  <g className="rs-fx-fr">
    <path className="rs-fx-sn" d="M4 88Q4 82 14 82H86Q96 82 96 88Q96 95 84 95H16Q4 95 4 88Z" />
    <svg width="100" height="82">
      <path className="rs-fx-cr rs-fx-fl" d="M80 62h0M84 70h0M89 65h0M91 74h0M95 69h0M95 79h0" />
      <g className="rs-fx-fox" transform="matrix(1.05 0 0 1.05 -1 -7.25)">
        <g className="rs-fx-edge">{FOX}</g>
        {FOX}
      </g>
    </svg>
    <path className="rs-fx-cr" d="M7 82.6H93" />
    <g className="rs-fx-nap">
      <g className="rs-fx-br1">
        <path
          className="rs-fx-f rs-fx-ol"
          d="M12 76C10 58 26 43 48 43C68 43 86 52 88 68C89 78 84 85 78 85H22C16 85 13 81 12 76Z"
        />
        <path
          className="rs-fx-sd"
          d="M21.4 53.2C28 47 37 43.6 48 43.6C64 43.6 78 49 84.5 59.6C70 52 36 50 21.4 53.2Z"
        />
        <path className="rs-fx-ln" d="M24 80C16 68 24 58 36 60C44 61 47 68 46 76" />
      </g>
      <g className="rs-fx-hd">
        <path
          className="rs-fx-fc rs-fx-ol"
          d="M46 60C47 53 55 50 65 50C75 50 83 53 84 60C84 68 74 78 65 82C56 78 46 68 46 60Z"
        />
        {HALF}
        <g className="rs-fx-mr" transform="matrix(-1 0 0 1 130 0)">
          {HALF}
        </g>
      </g>
      <path
        className="rs-fx-br rs-fx-ol"
        d="M18 84C16 76 24 73 34 75C46 77 54 73 64 71C74 70 82 71 90 66C91 76 84 85 70 88C52 92 22 93 18 84Z"
      />
      <path
        className="rs-fx-tp rs-fx-rim"
        d="M66 71C75 70 82 71 90 66C91 76 84 85 70 88L72 84L69 80L70 75Z"
      />
    </g>
  </g>
);

/** Red fox spinner. */
export function RedFoxSpinner(props: AnimalSpinnerProps<RedFoxMorph, RedFoxBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="red-fox"
      prefix="fx"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
