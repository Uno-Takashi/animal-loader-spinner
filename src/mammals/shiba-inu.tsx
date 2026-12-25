import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Domestic dog (Canis familiaris), as a Shiba Inu. Spec: specs/038-shiba-inu/spec.md
//
// Seen from the side, standing: the prick ears, the curled tail and the slope of a bow read only there.
// Behaviors: play bow (the elbows go to the ground, the hindquarters stay up) / shaking off (a twist runs from
// the head to the tail) / following a scent (it walks with its nose at the ground).
// Morphs: the coats of the breed. The outline is the same for all.

/** Species metadata. */
export const SHIBA_INU_INFO = {
  id: "shiba-inu",
  group: "mammals",
  nameJa: "イヌ（柴犬）",
  nameEn: "Dog (Shiba Inu)",
  scientificName: "Canis familiaris",
  behaviors: [
    {
      id: "play-bow",
      nameJa: "あそびのおじぎ",
      nameEn: "Play bow",
      descriptionJa:
        "前半身を低くしてひじを地面につけ、腰は高いままにする、遊びのときのおじぎ。子犬もおとなもする。",
      descriptionEn:
        "Lowers its front until the elbows rest on the ground while the hindquarters stay up: a bow made in play, by puppies and adults alike.",
      cycleSeconds: 3,
    },
    {
      id: "shake-off",
      nameJa: "ブルブル",
      nameEn: "Shaking off",
      descriptionJa:
        "体を左右にひねって水を飛ばす。ひねりは頭から始まり、しっぽの方へ伝わっていく。",
      descriptionEn:
        "Twists its body from side to side to throw off water. The twist starts at the head and travels toward the tail.",
      cycleSeconds: 3.6,
    },
    {
      id: "sniff-trail",
      nameJa: "においたどり",
      nameEn: "Following a scent",
      descriptionJa: "鼻を地面すれすれに近づけ、足あとのにおいをかぎながら歩く。",
      descriptionEn: "Walks with its nose close to the ground, sniffing the footprints it follows.",
      cycleSeconds: 2.6,
    },
  ],
  morphs: [
    { id: "red", nameJa: "赤", nameEn: "Red" },
    { id: "black-tan", nameJa: "黒", nameEn: "Black and tan" },
    { id: "sesame", nameJa: "胡麻", nameEn: "Sesame" },
    { id: "white", nameJa: "白", nameEn: "White" },
  ],
  spec: "038-shiba-inu",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ShibaInuMorph = (typeof SHIBA_INU_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ShibaInuBehavior = (typeof SHIBA_INU_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["red", "black-tan", "sesame", "white"] as const;
const BEHAVIORS = ["play-bow", "shake-off", "sniff-trail"] as const;

// light: the urajiro, the pale parts. tan: their rim, and the spot above the eye. leg: the lower legs. far: the
// inside of the legs of the far side. tips: the black hair tips of a sesame coat. edge: a rim around the whole
// animal, for the coats close to the color of a page. hem: parts the near legs from the far ones in mono.
const PALETTE: Palette<
  | "body"
  | "leg"
  | "far"
  | "edge"
  | "light"
  | "tan"
  | "tips"
  | "ear"
  | "line"
  | "eye"
  | "nose"
  | "hem"
  | "water"
  | "trail"
> = {
  color: {
    body: "#d08645",
    leg: "var(--rs-body)",
    far: "#dcbf98",
    edge: "transparent",
    light: "#f6e6cc",
    tan: "#ead0a8",
    tips: "transparent",
    ear: "#f0c9a4",
    line: "#96592a",
    eye: "#2e1c12",
    nose: "#2e1c12",
    hem: "transparent",
    water: "#6fb1d6",
    trail: "#a79a8a",
  },
  mono: {
    body: "ink",
    leg: "ink",
    far: "ink",
    edge: "ink",
    light: "paper",
    tan: "ink",
    tips: "ink",
    ear: "paper",
    line: "paper",
    eye: "paper",
    nose: "ink",
    hem: "paper",
    water: "ink",
    trail: "ink",
  },
  primary: "body",
  secondary: "light",
  morphs: {
    "black-tan": {
      color: {
        body: "#3a3433",
        leg: "#bd7b42",
        far: "#a98d6c",
        edge: "#7f736b",
        tan: "#bd7b42",
        ear: "#bd7b42",
        line: "#7f736b",
      },
    },
    sesame: {
      color: { body: "#bd7d4c", tips: "#3a2e28" },
      mono: { tips: "paper" },
    },
    white: {
      color: {
        body: "#f4e8d3",
        far: "#dccfb8",
        edge: "#bfae93",
        light: "#fffaf1",
        line: "#bfae93",
      },
    },
  },
};

// Every leg is built from the paw up: the paw is placed on the ground, the lower part turns on it, and the upper
// part turns on that one, so that its end stays at the shoulder or the hip, under the trunk. The angles are solved
// for that. A paw that carries weight therefore cannot slide.
// In the walk a paw goes back 14.4 units in 66 % of 1.3 s, which is the speed of the footprints (43.64 in 2.6 s).
const CSS = `
.rs-si-f{fill:var(--rs-body)}
.rs-si-lt{fill:var(--rs-light)}
.rs-si-er{fill:var(--rs-ear)}
.rs-si-ey{fill:var(--rs-eye);transform-origin:75.8px 34px}
.rs-si-m-black-tan .rs-si-ey{stroke:var(--rs-line);stroke-width:.7}
.rs-si-no{fill:var(--rs-nose)}
.rs-si-ln,.rs-si-tl,.rs-si-tip,.rs-si-gr{fill:none;stroke-linecap:round}
.rs-si-tn{fill:var(--rs-tan)}
.rs-si-lg{fill:var(--rs-leg)}
.rs-si-ck{stroke:var(--rs-tan);stroke-width:1.2}
.rs-si-far{--rs-body:var(--rs-far);--rs-leg:var(--rs-far)}
.rs-si-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-si-mo{stroke:var(--rs-nose)}
.rs-si-tl{stroke:var(--rs-body);stroke-width:8.6}
.rs-si-tip{stroke:var(--rs-tips);stroke-width:1.2;stroke-dasharray:1.6 3.4}
.rs-si-gr{stroke:var(--rs-trail);stroke-width:1.8;stroke-dasharray:1 3 4 35.64;display:none}
.rs-si-dr{fill:var(--rs-water);opacity:0}
.rs-si-trunk{transform-origin:26px 60px}
.rs-si-neck{transform-origin:57px 57px}
.rs-si-head{transform-origin:66px 38px}
.rs-si-tail{transform-origin:20px 51px}
.rs-si-e1{transform-origin:63px 25px}
.rs-si-e2{transform-origin:73px 26px}
.rs-si-edge .rs-si-f,.rs-si-edge .rs-si-lt{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.2;stroke-linejoin:round}
.rs-si-edge .rs-si-tl{stroke:var(--rs-edge);stroke-width:10.8}
.rs-si-edge .rs-si-tip,.rs-si-edge .rs-si-ln,.rs-si-edge .rs-si-hem,.rs-si-hem .rs-si-tip,.rs-si-hem .rs-si-ln,.rs-si-far .rs-si-hu .rs-si-tip,.rs-si-far .rs-si-hu .rs-si-ln,.rs-si-edge .rs-si-tail .rs-si-lt{display:none}
.rs-si-far .rs-si-th,.rs-si-hem .rs-si-th{transform:scale(.8)}
.rs-si-hem .rs-si-f{fill:var(--rs-hem);stroke:var(--rs-hem);stroke-width:3.4}
.rs-si-b-sniff-trail .rs-si-e2{transform:rotate(-28deg)}
.rs-si-fl{transform:rotate(-17.3deg)}
.rs-si-fu{transform:rotate(23.2deg)}
.rs-si-hl{transform:rotate(22.8deg)}
.rs-si-hu{transform:rotate(-44.6deg)}
@keyframes rs-si-bow{0%,7%,93%,100%{transform:rotate(0)}13%,84%{transform:rotate(-2deg)}31%,46%,62%{transform:rotate(33deg)}38%,54%{transform:rotate(30deg)}}
@keyframes rs-si-nape{0%,7%,95%,100%{transform:rotate(0)}14%{transform:rotate(-7deg)}31%{transform:rotate(-29deg)}40%{transform:rotate(-30deg)}62%{transform:rotate(-32deg)}84%{transform:rotate(4deg)}}
@keyframes rs-si-sway{0%,10%,90%,100%{transform:rotate(0)}34%,50%,66%{transform:rotate(8deg)}42%,58%{transform:rotate(-4deg)}}
@keyframes rs-si-step{0%,88%,100%,15%{transform:translate(0,0)}19.5%,83.5%{transform:translate(4.3px,-3.4px)}24%,79%{transform:translate(8.5px,0)}}
@keyframes rs-si-fore{0%,7%,93%,100%{transform:rotate(-17deg)}14%,88%{transform:rotate(-8deg)}17%{transform:rotate(-38deg)}19.5%{transform:rotate(-69deg)}24%{transform:rotate(-87deg)}28%,31%,62%{transform:rotate(-97deg)}67%{transform:rotate(-96deg)}71%{transform:rotate(-85deg)}75%{transform:rotate(-59deg)}79%{transform:rotate(-30deg)}83.5%{transform:rotate(-40deg)}}
@keyframes rs-si-arm{0%,7%,93%,100%{transform:rotate(23deg)}14%,79%,88%{transform:rotate(5deg)}17%{transform:rotate(54deg)}19.5%{transform:rotate(86deg)}24%,71%{transform:rotate(66deg)}28%{transform:rotate(55deg)}31%,62%{transform:rotate(49deg)}67%{transform:rotate(59deg)}75%{transform:rotate(46deg)}83.5%{transform:rotate(47deg)}}
@keyframes rs-si-walk{0%,100%{transform:translate(7.2px,0) rotate(0)}66%{transform:translate(-7.2px,0) rotate(0)}74%{transform:translate(-5.2px,-3.4px) rotate(27deg)}84%{transform:translate(.6px,-5px) rotate(28deg)}93%{transform:translate(5.6px,-3px) rotate(6deg)}}
@keyframes rs-si-shin{0%,100%{transform:rotate(-50deg)}20%{transform:rotate(-48deg)}44%{transform:rotate(-36deg)}66%{transform:rotate(-20deg)}74%{transform:rotate(-65deg)}84%{transform:rotate(-92deg)}93%{transform:rotate(-73deg)}}
@keyframes rs-si-elbow{0%,100%{transform:rotate(42deg)}20%{transform:rotate(63deg)}44%{transform:rotate(72deg)}66%{transform:rotate(69deg)}74%{transform:rotate(97deg)}84%{transform:rotate(105deg)}93%{transform:rotate(77deg)}}
@keyframes rs-si-hock{0%,100%{transform:rotate(6deg)}20%{transform:rotate(17deg)}44%{transform:rotate(26deg)}66%{transform:rotate(28deg)}74%{transform:rotate(16deg)}84%{transform:rotate(8deg)}93%{transform:rotate(13deg)}}
@keyframes rs-si-thigh{0%,44%,100%{transform:rotate(-41deg)}20%{transform:rotate(-46deg)}66%{transform:rotate(-22deg)}74%{transform:rotate(-65deg)}84%{transform:rotate(-84deg)}93%{transform:rotate(-70deg)}}
@keyframes rs-si-roll{0%,14%,74%,100%{transform:rotate(0)}20%,32%,44%,56%{transform:rotate(4deg)}26%,38%,50%,62%{transform:rotate(-4deg)}68%{transform:rotate(2deg)}}
@keyframes rs-si-skin{0%,14%,74%,100%{transform:translateY(0)}20%,32%,44%,56%{transform:translateY(2.2px)}26%,38%,50%,62%{transform:translateY(-2.2px)}68%{transform:translateY(1.1px)}}
@keyframes rs-si-flap{0%,14%,74%,100%{transform:rotate(0)}20%,32%,44%,56%{transform:rotate(15deg)}26%,38%,50%,62%{transform:rotate(-15deg)}68%{transform:rotate(7.5deg)}}
.rs-si-b-play-bow .rs-si-trunk{animation:rs-si-bow calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-play-bow .rs-si-fo{animation:rs-si-step calc(3s / var(--rs-speed)) linear infinite}
.rs-si-b-play-bow .rs-si-fl{animation:rs-si-fore calc(3s / var(--rs-speed)) linear infinite}
.rs-si-b-play-bow .rs-si-fu{animation:rs-si-arm calc(3s / var(--rs-speed)) linear infinite}
.rs-si-b-play-bow .rs-si-neck{animation:rs-si-nape calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-play-bow .rs-si-tail{animation:rs-si-sway calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-shake-off .rs-si-head{animation:rs-si-roll calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-shake-off .rs-si-coat,.rs-si-b-shake-off .rs-si-face{animation:rs-si-skin calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-shake-off .rs-si-tail,.rs-si-b-shake-off .rs-si-ear{animation:rs-si-flap calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-shake-off .rs-si-ear{animation-delay:calc(-3.54s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-coat{animation-delay:calc(-3.45s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-tail{animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-dr{animation:rs-si-fly calc(3.6s / var(--rs-speed)) linear infinite}
.rs-si-b-shake-off .rs-si-d2 .rs-si-dr{animation-delay:calc(-3.45s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-d3 .rs-si-dr{animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-d4 .rs-si-dr{animation-delay:calc(-2.9s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-d5 .rs-si-dr{animation-delay:calc(-2.6s / var(--rs-speed))}
.rs-si-b-shake-off .rs-si-ey{animation:rs-si-squint calc(3.6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-si-squint{0%,12%,80%,100%{transform:scaleY(1)}17%,72%{transform:scaleY(.22)}}
@keyframes rs-si-fly{0%,19%,36%,100%{opacity:0;transform:translate(0,0)}20%{opacity:1}23%{transform:translate(6px,-10px)}27%{transform:translate(12px,-14px)}31%{opacity:1;transform:translate(17px,-12px)}35%{opacity:0;transform:translate(20px,-6px)}}
.rs-si-b-sniff-trail .rs-si-gr{display:inline;animation:rs-si-ground calc(2.6s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-trunk{transform:rotate(7deg)}
.rs-si-b-sniff-trail .rs-si-neck{transform:rotate(76deg)}
.rs-si-b-sniff-trail .rs-si-dog{transform:translateX(-5px)}
.rs-si-b-sniff-trail .rs-si-head{transform:rotate(-29deg);animation:rs-si-sniff calc(.325s / var(--rs-speed)) ease-in-out infinite}
.rs-si-b-sniff-trail .rs-si-fo,.rs-si-b-sniff-trail .rs-si-ho{animation:rs-si-walk calc(1.3s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-fl{animation:rs-si-shin calc(1.3s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-fu{animation:rs-si-elbow calc(1.3s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-hl{animation:rs-si-hock calc(1.3s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-hu{animation:rs-si-thigh calc(1.3s / var(--rs-speed)) linear infinite}
.rs-si-b-sniff-trail .rs-si-g2{animation-delay:calc(-1.3s / var(--rs-speed))}
.rs-si-b-sniff-trail .rs-si-far .rs-si-ho,.rs-si-b-sniff-trail .rs-si-far .rs-si-hl,.rs-si-b-sniff-trail .rs-si-far .rs-si-hu{animation-delay:calc(-.65s / var(--rs-speed))}
.rs-si-b-sniff-trail .rs-si-fo,.rs-si-b-sniff-trail .rs-si-fl,.rs-si-b-sniff-trail .rs-si-fu{animation-delay:calc(-.975s / var(--rs-speed))}
.rs-si-b-sniff-trail .rs-si-far .rs-si-fo,.rs-si-b-sniff-trail .rs-si-far .rs-si-fl,.rs-si-b-sniff-trail .rs-si-far .rs-si-fu{animation-delay:calc(-.325s / var(--rs-speed))}
@keyframes rs-si-ground{0%{stroke-dashoffset:0}100%{stroke-dashoffset:43.64}}
@keyframes rs-si-sniff{0%,100%{transform:rotate(-29deg)}50%{transform:rotate(-26deg)}}
`;

// Drawn around the ankle. Four toes: three lines.
const PAW = (
  <>
    <path
      className="rs-si-f rs-si-lg"
      d="M-3.2 -1.6V2.6Q-3.2 5 -1 5H5.4Q7.8 5 7.8 3C7.8 .4 5.4 -.6 3.2 -1.8Z"
    />
    <path className="rs-si-ln" d="M1.8 4V2.6M3.9 4V2.4M6 4V2.8" />
  </>
);
const FORE = (
  <g className="rs-si-fo">
    <g className="rs-si-fl">
      <path className="rs-si-f rs-si-lg" d="M-3.2 0V-12C-3 -16 3 -16 3.2 -12V0C3 3 -3 3 -3.2 0Z" />
      <g transform="translate(0 -12)">
        <path
          className="rs-si-f rs-si-fu"
          d="M-3.2 0C-4.6 -5 -6 -9 -5 -13C-3 -17 4 -17 6 -12C6.6 -8 4 -4 3.2 0C3 4 -3 4 -3.2 0Z"
        />
      </g>
    </g>
    {PAW}
  </g>
);
const HIND = (
  <g className="rs-si-ho">
    <g className="rs-si-hl">
      <path
        className="rs-si-f rs-si-lg"
        d="M-2 2.5C-4 -.5 -7 -4 -8 -7C-9 -8.5 -8 -10 -7 -12L-6.5 -18C-3 -23 5 -21 5 -16C4.5 -12.5 .5 -9.5 -2 -6.5L3 -.5Z"
      />
      <g transform="translate(0 -17.6)">
        <g className="rs-si-hu">
          <path
            className="rs-si-f rs-si-th"
            d="M-6 1C-9 -4 -11.5 -7 -11.5 -12C-11 -18.5 -6 -22.5 0 -22.5C6.5 -22.5 11 -18 11 -12C11 -6.5 7 -3 4.5 .5C2.5 4 -4 5 -6 1Z"
          />
          <path className="rs-si-ln" d="M8.5 -17.5C11.5 -12.5 10.5 -6 5.5 -1.5" />
          <path className="rs-si-tip" d="M4 -20Q9 -11 3 -4M-1 -20Q5 -11 -1 -4M-6 -18Q0 -11 -4 -4" />
        </g>
      </g>
    </g>
    {PAW}
  </g>
);
const DROP = <circle className="rs-si-dr" r="1.9" />;

const NEAR = (
  <>
    <g transform="translate(23.5 87)">{HIND}</g>
    <g transform="translate(59.5 87)">{FORE}</g>
  </>
);
// The outline first once in the color of the rim (rs-si-edge), then filled.
const DOG = (
  <>
    <g className="rs-si-far">
      <g transform="translate(29.5 86)">{HIND}</g>
      <g transform="translate(65 86)">{FORE}</g>
    </g>
    <g className="rs-si-hem">{NEAR}</g>
    <g className="rs-si-trunk">
      <g className="rs-si-tail">
        <path
          className="rs-si-tl"
          d="M20 52C14 43 16 31.5 25 30C33.5 29.5 37 37 31.5 40.5C30 42 27.5 41 27 39.5"
        />
        <path className="rs-si-lt" d="M36.5 32C38 38 33.5 44 27 43C31.5 41.5 35 38 36.5 32Z" />
        <path className="rs-si-tip" d="M17.5 46C14 36 20 30 26 30Q34 30 35 38" />
      </g>
      <path
        className="rs-si-lt"
        d="M57 50C44 53 28 54 24 60C24 67 30 68 34 67.5C42 67.5 49 72.5 57 72.5C66 72.5 71 65 70.5 57Z"
      />
      <path
        className="rs-si-f rs-si-coat"
        d="M57 45C46 47.5 35 47 26 47.5C18.5 48 15 54 16 60.5C17 66.5 24 68 31 66.5C38 65 43 66 50 67C58 67.5 66 63 69.5 57C69 50 65 45 57 45Z"
      />
      <path className="rs-si-tip rs-si-coat" d="M56 49L26 51M58 54L32 55M60 58L38 59M62 62L38 63" />
      <g className="rs-si-neck">
        <path
          className="rs-si-f"
          d="M47 63C44 54 49 47 53 43Q55 40 55 34L77 42C77 52 73 62 66 67C58 71 50 69 47 63Z"
        />
        <path className="rs-si-lt rs-si-ck" d="M77 44C77 53 73.5 62 66 67C63 60 67 52 69 46Z" />
        <path className="rs-si-tip" d="M58 42Q57 48 50 51M63 49Q60 55 54 57" />
        <g className="rs-si-head">
          <path
            className="rs-si-f rs-si-ear rs-si-e2"
            d="M68.5 26C69.5 20.5 71.5 17 75 14.5Q77 14 77.5 16C78 19.5 78 23 77 27.5Z"
          />
          <path
            className="rs-si-f"
            d="M53 39C51.5 27 58.5 20.5 68 20.5C75 20.5 79.5 24.5 81.5 31C84 33 86.5 33.5 89 34.5C92 35.5 92.5 39.5 90.5 42C89 45 85 47 79.5 48C75 52 68 53 61.5 51C56.5 49 54 45 53 39Z"
          />
          <path className="rs-si-tip" d="M72 24Q54 22 57 41M74 26Q61 27 61 42" />
          <g className="rs-si-face">
            <path
              className="rs-si-lt rs-si-ck"
              d="M92 38C90.5 44 85 47 79.5 48C75 52 68 53 61.5 51C59 46 62 40 67 39C72 38 75 41 79 39.5C83 38 88 37.5 92 38Z"
            />
            <path
              className="rs-si-ey"
              d="M72.6 34.4C73.2 31 76.4 30.2 79 32.4C79 35.6 75.4 36.8 72.6 34.4Z"
            />
            <path className="rs-si-ln rs-si-mo" d="M89.2 40C87.8 43.2 82.6 44.6 77 43" />
            <ellipse className="rs-si-tn" cx="74.6" cy="27.8" rx="2" ry="1.3" />
          </g>
          <g className="rs-si-ear rs-si-e1">
            <path
              className="rs-si-f"
              d="M55 28C54.5 21.5 56 16.5 59 13Q60 12 62 13C66.5 16.5 70 20.5 71.5 26Z"
            />
            <path
              className="rs-si-er"
              d="M59 25C58.5 21.5 59 19 60 17C63.5 19 66 21.5 67.5 24.5Z"
            />
          </g>
          <path
            className="rs-si-no"
            d="M87 33.8C90.6 33.2 93.2 35 92.8 37.2C92.2 39.4 89 39.4 88 37.4Z"
          />
        </g>
      </g>
    </g>
    {NEAR}
  </>
);
// Behind the dog, so that they come out from under its outline.
const DROPS = (
  <>
    <g transform="translate(59 26) scale(-1 1)">{DROP}</g>
    <g transform="translate(74 27)">{DROP}</g>
    <g className="rs-si-d2" transform="translate(57 38) scale(-1 1)">
      {DROP}
    </g>
    <g className="rs-si-d2" transform="translate(74 50)">
      {DROP}
    </g>
    <g className="rs-si-d3" transform="translate(46 48)">
      {DROP}
    </g>
    <g className="rs-si-d3" transform="translate(72 62)">
      {DROP}
    </g>
    <g className="rs-si-d4" transform="translate(46 48) scale(-1 1)">
      {DROP}
    </g>
    <g className="rs-si-d5" transform="translate(22 54) scale(-1 1)">
      {DROP}
    </g>
  </>
);

const ART = (
  <>
    <path className="rs-si-gr" d="M4 93.6H96" />
    <path className="rs-si-gr rs-si-g2" d="M4 96.6H96" />
    <g className="rs-si-dog">
      {DROPS}
      <g className="rs-si-edge">{DOG}</g>
      {DOG}
    </g>
  </>
);

/**
 * Shiba Inu spinner. You can pick a behavior (play bow / shaking off / following a scent) and a morph (red /
 * black and tan / sesame / white).
 */
export function ShibaInuSpinner(props: AnimalSpinnerProps<ShibaInuMorph, ShibaInuBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="shiba-inu"
      prefix="si"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
