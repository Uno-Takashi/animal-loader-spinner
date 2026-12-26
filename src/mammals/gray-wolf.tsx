import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Gray wolf (Canis lupus). Spec: specs/086-gray-wolf/spec.md
//
// Seen from the side, standing: the muzzle raised to howl and the hanging tail read only there.
// Behaviors: howl (the muzzle rises, the ears turn back, the eye shuts) / trot (diagonal legs together).
// Morphs: the three coats of wild wolves. The outline is the same for all.

/** Species metadata. */
export const GRAY_WOLF_INFO = {
  id: "gray-wolf",
  group: "mammals",
  nameJa: "タイリクオオカミ",
  nameEn: "Gray wolf",
  scientificName: "Canis lupus",
  behaviors: [
    {
      id: "howl",
      nameJa: "遠ぼえ",
      nameEn: "Howl",
      descriptionJa:
        "頭を上げ、鼻先を空に向けて長くほえる。遠くにいる群れの仲間を捜し、よその群れには近づくなと伝える。月に向かってほえるわけではない。",
      descriptionEn:
        "Raises its head and howls with the muzzle to the sky. It howls to find members of its pack over a long distance and to warn other packs to stay away. It does not howl at the moon.",
      cycleSeconds: 5,
    },
    {
      id: "trot",
      nameJa: "トロット（速足）",
      nameEn: "Trot",
      descriptionJa: "疲れを知らない速足で進む。長い距離を移動するときの、ふだんの走り方。",
      descriptionEn: "Moves at a tireless trot, its usual gait for covering long distances.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
    { id: "white", nameJa: "白", nameEn: "White" },
  ],
  spec: "086-gray-wolf",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GrayWolfMorph = (typeof GRAY_WOLF_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GrayWolfBehavior = (typeof GRAY_WOLF_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "black", "white"] as const;
const BEHAVIORS = ["howl", "trot"] as const;

// saddle: the dark back, the crown and the ears. light: the underside and the lower jaw. face: the pale cheek. far: the legs
// of the far side. tip: the end of the tail. dark: nose and rim of the eye. edge: a rim around the whole animal, which
// parts dark and pale coats from a page of their color. hem: parts the near legs from the far ones in mono.
const PALETTE: Palette<
  | "body"
  | "saddle"
  | "light"
  | "face"
  | "leg"
  | "far"
  | "tip"
  | "line"
  | "dark"
  | "lid"
  | "eye"
  | "mouth"
  | "edge"
  | "hem"
  | "ground"
> = {
  color: {
    body: "#8f8b88",
    saddle: "#5b5655",
    light: "#d9d0c2",
    face: "#efe8dc",
    leg: "#bfa788",
    far: "#84725f",
    tip: "#2f2b2c",
    line: "#5b5655",
    dark: "#2a2526",
    lid: "var(--rs-dark)",
    eye: "#f2bd2f",
    mouth: "#8e3d42",
    edge: "#857c7c",
    hem: "transparent",
    ground: "#a79f94",
  },
  mono: {
    body: "ink",
    saddle: "ink",
    light: "ink",
    face: "ink",
    leg: "ink",
    far: "ink",
    tip: "ink",
    line: "paper",
    dark: "ink",
    lid: "paper",
    eye: "paper",
    mouth: "paper",
    edge: "ink",
    hem: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "light",
  morphs: {
    black: {
      color: {
        body: "#454042",
        saddle: "#2c292b",
        light: "#6a6261",
        face: "#8b827f",
        leg: "#4d4746",
        far: "#353133",
        tip: "#1d1b1d",
        line: "#756d6d",
        dark: "#151314",
        lid: "#958b8a",
      },
    },
    white: {
      color: {
        body: "#f1ebe0",
        saddle: "#e2d9c9",
        light: "#fbf8f2",
        face: "#fffdf9",
        leg: "#ece4d6",
        far: "#cbbfab",
        tip: "#d9cdb9",
        line: "#b3a78f",
        edge: "#a89c86",
      },
    },
  },
};

// Every leg is built from the paw up: the paw is placed on the ground, and each further part turns on the one before
// it. A paw that carries weight therefore cannot slide. The angles are solved so that a foreleg ends at the elbow and a
// hind leg at the hip, both hidden by the trunk.
// In the trot a paw goes back 30.2 units in 42 % of 1 s, which is the speed of the ground (72 in 1 s).
const CSS = `
.rs-wo-f{fill:var(--rs-body)}
.rs-wo-sd{fill:var(--rs-saddle)}
.rs-wo-lt{fill:var(--rs-light)}
.rs-wo-fc{fill:var(--rs-face)}
.rs-wo-lg{fill:var(--rs-leg)}
.rs-wo-tp{fill:var(--rs-tip)}
.rs-wo-dk{fill:var(--rs-dark)}
.rs-wo-ey{fill:var(--rs-eye);stroke:var(--rs-dark);stroke-width:1}
.rs-wo-mu{fill:var(--rs-mouth);display:none}
.rs-wo-edge .rs-wo-mu{display:inline}
.rs-wo-ln,.rs-wo-gr{fill:none;stroke-linecap:round}
.rs-wo-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-wo-lp{stroke-width:2.4}
.rs-wo-li{stroke:var(--rs-lid);stroke-width:1.5;opacity:0}
.rs-wo-gr{stroke:var(--rs-ground);stroke-width:1.8;stroke-dasharray:14 9 4 45;display:none}
.rs-wo-far{--rs-body:var(--rs-far);--rs-leg:var(--rs-far)}
.rs-wo-far .rs-wo-ln{display:none}
.rs-wo-far .rs-wo-th,.rs-wo-hem .rs-wo-th{transform:scale(.8)}
.rs-wo-edge .rs-wo-o{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:1.8;stroke-linejoin:round}
.rs-wo-edge .rs-wo-i,.rs-wo-hem .rs-wo-i{display:none}
.rs-wo-hem .rs-wo-o{fill:var(--rs-hem);stroke:var(--rs-hem);stroke-width:4.4;stroke-linejoin:round}
.rs-wo-fig{transform:translateX(1px)}
.rs-wo-b-trot .rs-wo-fig{transform:translate(8.5px,10px) scale(.86)}
.rs-wo-trunk{transform-origin:28px 55px}
.rs-wo-chest{transform-origin:50px 46px}
.rs-wo-neck{transform-origin:60px 54px}
.rs-wo-head{transform-origin:69px 34px}
.rs-wo-jaw{transform-origin:76px 37px}
.rs-wo-ear{transform-origin:62px 26px}
.rs-wo-e2{transform-origin:70px 24px}
.rs-wo-tail{transform-origin:18px 51px}
.rs-wo-t2{transform-origin:13.4px 63.6px}
.rs-wo-hm{transform:rotate(-6deg)}
.rs-wo-hs{transform:rotate(51deg)}
.rs-wo-ht{transform:rotate(-65deg)}
.rs-wo-b-howl .rs-wo-neck{transform:rotate(-24deg);animation:rs-wo-rise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-head{transform:rotate(-38deg);animation:rs-wo-point calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-jaw{transform:rotate(44deg);animation:rs-wo-open calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-ear{transform:rotate(-34deg);animation:rs-wo-back calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-ey,.rs-wo-b-howl .rs-wo-pu{opacity:0;animation:rs-wo-look calc(5s / var(--rs-speed)) linear infinite}
.rs-wo-b-howl .rs-wo-lp{opacity:0;animation:rs-wo-lip calc(5s / var(--rs-speed)) linear infinite}
.rs-wo-b-howl .rs-wo-li{opacity:1;animation:rs-wo-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-wo-b-howl .rs-wo-chest{animation:rs-wo-fill calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-tail,.rs-wo-b-howl .rs-wo-t2{animation:rs-wo-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-howl .rs-wo-t2{animation-delay:calc(-4.7s / var(--rs-speed))}
@keyframes rs-wo-rise{0%,100%{transform:rotate(-24deg)}20%{transform:rotate(-27deg)}40%{transform:rotate(-24deg)}56%,66%{transform:rotate(0)}76%{transform:rotate(5deg)}92%{transform:rotate(-25deg)}}
@keyframes rs-wo-point{0%,100%{transform:rotate(-38deg)}22%{transform:rotate(-42deg)}42%{transform:rotate(-36deg)}58%,70%{transform:rotate(0)}78%{transform:rotate(6deg)}94%{transform:rotate(-39deg)}}
@keyframes rs-wo-open{0%,100%{transform:rotate(44deg)}14%{transform:rotate(38deg)}26%{transform:rotate(46deg)}38%{transform:rotate(35deg)}48%,84%{transform:rotate(0)}}
@keyframes rs-wo-back{0%,40%,100%{transform:rotate(-34deg)}56%,60%{transform:rotate(0)}64%{transform:rotate(9deg)}68%,78%{transform:rotate(0)}94%{transform:rotate(-34deg)}}
@keyframes rs-wo-lip{0%,42%,92.01%,100%{opacity:0}42.01%,92%{opacity:1}}
@keyframes rs-wo-look{0%,50%,88.01%,100%{opacity:0}50.01%,88%{opacity:1}}
@keyframes rs-wo-shut{0%,50%,88.01%,100%{opacity:1}50.01%,88%{opacity:0}}
@keyframes rs-wo-fill{0%,100%{transform:scale(1.01,1.02)}42%{transform:scale(1,.97)}60%{transform:scale(1)}80%{transform:scale(1.02,1.05)}}
@keyframes rs-wo-hang{0%,50%,100%{transform:rotate(0)}25%{transform:rotate(3deg)}72%{transform:rotate(-3deg)}}
.rs-wo-b-trot .rs-wo-gr{display:inline;animation:rs-wo-pass calc(2s / var(--rs-speed)) linear infinite}
@keyframes rs-wo-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:144}}
.rs-wo-b-trot .rs-wo-head{transform:rotate(-5deg)}
.rs-wo-b-trot .rs-wo-tail{transform:rotate(12deg)}
.rs-wo-b-trot .rs-wo-trunk{animation:rs-wo-bob calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-trot .rs-wo-neck{transform:rotate(9deg);animation:rs-wo-nod calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-trot .rs-wo-tail,.rs-wo-b-trot .rs-wo-t2{animation:rs-wo-swing calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-wo-b-trot .rs-wo-t2{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-wo-b-trot .rs-wo-fp,.rs-wo-b-trot .rs-wo-hp{animation:rs-wo-step calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-fl{animation:rs-wo-fl calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-fu{animation:rs-wo-fu calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-hm{animation:rs-wo-hm calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-hs{animation:rs-wo-hs calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-ht{animation:rs-wo-ht calc(1s / var(--rs-speed)) linear infinite}
.rs-wo-b-trot .rs-wo-d .rs-wo-m{animation-delay:calc(-.5s / var(--rs-speed))}
@keyframes rs-wo-bob{0%,100%{transform:translateY(-.3px)}42%{transform:translateY(.9px)}92%{transform:translateY(-.9px)}}
@keyframes rs-wo-nod{0%,100%{transform:rotate(8deg)}50%{transform:rotate(10.5deg)}}
@keyframes rs-wo-swing{0%,100%{transform:rotate(9deg)}50%{transform:rotate(16deg)}}
@keyframes rs-wo-step{0%,100%{transform:translate(15.1px,0) rotate(0)}42%{transform:translate(-15.1px,0) rotate(0)}50%{transform:translate(-16.7px,-3.6px) rotate(42deg)}60%{transform:translate(-10px,-9.6px) rotate(88deg)}70%{transform:translate(1.5px,-11px) rotate(80deg)}81%{transform:translate(13px,-7px) rotate(24deg)}91%{transform:translate(17.1px,-2.4px) rotate(-9deg)}}
@keyframes rs-wo-fl{0%,100%{transform:rotate(-26deg)}42%{transform:rotate(24deg)}50%{transform:rotate(31deg)}60%{transform:rotate(27deg)}70%{transform:rotate(25deg)}81%{transform:rotate(-1deg)}91%{transform:rotate(-23deg)}}
@keyframes rs-wo-fu{0%,42%,91%,100%{transform:rotate(0)}50%{transform:rotate(-53deg)}60%{transform:rotate(-108deg)}70%{transform:rotate(-131deg)}81%{transform:rotate(-70deg)}}
@keyframes rs-wo-hm{0%,81%,100%{transform:rotate(-14deg)}12%{transform:rotate(-10deg)}26%{transform:rotate(0)}42%{transform:rotate(22deg)}50%{transform:rotate(-8deg)}60%{transform:rotate(-40deg)}70%{transform:rotate(-42deg)}91%{transform:rotate(1deg)}}
@keyframes rs-wo-hs{0%,100%{transform:rotate(24deg)}12%{transform:rotate(45deg)}26%{transform:rotate(51deg)}42%{transform:rotate(8deg)}50%{transform:rotate(21deg)}60%{transform:rotate(26deg)}70%,91%{transform:rotate(17deg)}81%{transform:rotate(13deg)}}
@keyframes rs-wo-ht{0%,100%{transform:rotate(-53deg)}12%{transform:rotate(-71deg)}26%{transform:rotate(-66deg)}42%{transform:rotate(0)}50%{transform:rotate(-43deg)}60%{transform:rotate(-97deg)}70%{transform:rotate(-118deg)}81%{transform:rotate(-95deg)}91%{transform:rotate(-63deg)}}
`;

// Drawn around the fetlock, on the ground at y = 3.8. Four toes: three lines.
const PAW = (
  <>
    <path
      className="rs-wo-o rs-wo-lg"
      d="M-2.8-1V1.4C-3 3-1.8 3.8-.4 3.8H5.6C8.6 3.8 8.6.2 5.4-.6L2.8-2.4Z"
    />
    <path className="rs-wo-ln rs-wo-i" d="M2 3V1.8M4.1 3V1.7M6.1 3V2" />
  </>
);
const FORE = (
  <g className="rs-wo-fp rs-wo-m">
    <g className="rs-wo-fl rs-wo-m">
      <g transform="translate(0 -6)">
        <path
          className="rs-wo-o rs-wo-lg rs-wo-fu rs-wo-m"
          d="M-2.7 0C-2.8-6-4.2-12-4.5-18C-4.6-25 4.6-25 4.5-18C4.2-12 2.8-6 2.7 0A2.7 2.7 0 0 1-2.7 0Z"
        />
      </g>
      <path
        className="rs-wo-o rs-wo-lg"
        d="M-2.8 0L-2.7-6A2.7 2.7 0 0 1 2.7-6L2.8 0A2.8 2.8 0 0 1-2.8 0Z"
      />
    </g>
    {PAW}
  </g>
);
const HIND = (
  <g className="rs-wo-hp rs-wo-m">
    <g className="rs-wo-hm rs-wo-m">
      <g transform="translate(0 -8)">
        <g className="rs-wo-hs rs-wo-m">
          <path
            className="rs-wo-o rs-wo-lg"
            d="M-2.7 0C-3-5-5.4-10-5.2-16A5.2 5.2 0 0 1 5.2-16C5-10 3-5 2.7 0A2.7 2.7 0 0 1-2.7 0Z"
          />
          <g transform="translate(0 -16)">
            <g className="rs-wo-ht rs-wo-m">
              <path
                className="rs-wo-o rs-wo-f rs-wo-th"
                d="M-5.6 0C-8-5-9.6-10-8.6-14.5C-7.6-22 7.6-22 8.6-14.5C9-9 7-4 5.6 0A5.6 5.6 0 0 1-5.6 0Z"
              />
            </g>
          </g>
        </g>
      </g>
      <path
        className="rs-wo-o rs-wo-lg"
        d="M-2.8 0L-2.7-8A2.7 2.7 0 0 1 2.7-8L2.8 0A2.8 2.8 0 0 1-2.8 0Z"
      />
    </g>
    {PAW}
  </g>
);
const FAR = (
  <g className="rs-wo-far">
    <g transform="translate(29 87.4)">{HIND}</g>
    <g className="rs-wo-d" transform="translate(66 87.4)">
      {FORE}
    </g>
  </g>
);
const NEAR_FORE = <g transform="translate(62 88.4)">{FORE}</g>;
const NEAR_HIND = (
  <g className="rs-wo-d" transform="translate(23 88.4)">
    {HIND}
  </g>
);
// o: part of the outline. i: inside it. The red of the mouth (mu) shows only with the rim, which then runs over it.
const WOLF = (
  <>
    {NEAR_FORE}
    <g className="rs-wo-trunk">
      <g className="rs-wo-tail">
        <path
          className="rs-wo-o rs-wo-f"
          d="M21 46.4C15 47 11.5 55.6 9.1 62A4.6 4.6 0 0 0 17.7 65.2C19 60 20 56 24 54Z"
        />
        <g className="rs-wo-t2">
          <path
            className="rs-wo-o rs-wo-f"
            d="M9.1 62C6.6 68.6 5 75.6 7.4 82.6C12.6 79.6 16.4 71.5 17.7 65.2A4.6 4.6 0 0 0 9.1 62Z"
          />
          <path
            className="rs-wo-tp rs-wo-i"
            d="M6.2 73L8.4 74.8L10.6 72.6L12.6 75L15 73.4C13.4 77.6 10.6 80.7 7.4 82.6C6.2 79 5.8 76 6.2 73Z"
          />
        </g>
      </g>
      <g className="rs-wo-chest">
        <path
          className="rs-wo-o rs-wo-f"
          d="M58 42.5C50 45 40 45.5 30 45.5C21 45.5 15.5 50 16 57C16.5 62 22 64.5 29 63C37 61.5 45 64 51 67C58 69.4 68.6 68.6 70.8 61C72 53 67 42 58 42.5Z"
        />
        <path
          className="rs-wo-lt rs-wo-i"
          d="M31 62.6C38 61.5 45 64 51 67C53 67.9 55 68.3 57 68.4C56 65 53 62 48 61C42 59.8 36 60 31 62.6Z"
        />
        <path
          className="rs-wo-sd rs-wo-i"
          d="M60 42.2C50 45 40 45.5 30 45.5C27 45.5 24 45.7 21 46.6L27 52L30 50L34 57L38 52L44 58L48 52L54 58L58 52Z"
        />
      </g>
    </g>
    {NEAR_HIND}
    <g className="rs-wo-trunk">
      <g className="rs-wo-neck">
        <path
          className="rs-wo-o rs-wo-f"
          d="M47 47L51 42.5L52 37L56 34L58 27L80 40C79.5 46 78 50 79 54L76 55L75 60L72 61L70 66C62 69 52 62 47 47Z"
        />
        <path
          className="rs-wo-sd rs-wo-i"
          d="M47 47L51 42.5L52 37L56 34L58 27L66 34L62.6 42L60 41L58 49L55 47L53 52Z"
        />
        <path
          className="rs-wo-lt rs-wo-i"
          d="M80 40C79.5 46 78 50 79 54L76 55L75 60L72 61L70 66L67.6 60L70 56L69 51L72 46Z"
        />
        <g className="rs-wo-head">
          <path
            className="rs-wo-o rs-wo-sd rs-wo-ear rs-wo-e2"
            d="M68 24C69 18 71 14.6 74 12Q75.6 12 76 13.6C77 17 77 21 76 25Z"
          />
          <g className="rs-wo-jaw">
            <path className="rs-wo-mu" d="M74 40L79 27L87.4 29.4C85 33 85.4 36 88 39Z" />
            <path
              className="rs-wo-o rs-wo-lt"
              d="M71 36L88.4 37.6C92 38 92 42.4 88.8 43C84 44 80.6 46 78.6 50L73 53L68 48Z"
            />
          </g>
          <path className="rs-wo-ln rs-wo-lp rs-wo-i" d="M93.2 38.1C90 39.7 85 40 79.4 40" />
          <path
            className="rs-wo-o rs-wo-f"
            d="M56 36C54 26.4 60.6 19.6 69.6 19.6C75 19.6 79 22.4 81.6 26.6C86 27.4 89.6 27.4 93 28C96.6 29 97 35.6 94.4 37.4C91 39.6 85 40 79 40C80 44 78.6 47 75.6 48.6L72.6 53L69.6 49.6L65 53.6L62.6 47.6L57.4 47Z"
          />
          <path
            className="rs-wo-sd rs-wo-i"
            d="M56 36C54 26.4 60.6 19.6 69.6 19.6C75 19.6 79 22.4 81.6 26.6L88 27.4L80 29.8L74 25.6L67 27L62.6 33.6Z"
          />
          <path
            className="rs-wo-fc rs-wo-i"
            d="M93.4 36.6C90 38 84 38.4 77.6 38.6C78.6 43 77.4 46 75 47.4L72.4 50.4L69.6 47.4L66 50.4L64 42C64.4 36.6 69 34 74.6 34.6C80 35.2 84 32 90 33.4Z"
          />
          <path
            className="rs-wo-ey rs-wo-i"
            d="M73 31.6C73.4 27.6 77.6 26.8 80 29.8C79.4 33 75.4 34 73 31.6Z"
          />
          <circle className="rs-wo-dk rs-wo-pu rs-wo-i" cx="76.8" cy="30.2" r="1.4" />
          <path className="rs-wo-ln rs-wo-li rs-wo-i" d="M73 30.4C75 32.4 78 32.4 80.2 30.6" />
          <g className="rs-wo-ear">
            <path
              className="rs-wo-o rs-wo-sd"
              d="M56.4 28.5C56 21.6 58 16 61.6 12Q63 11 64 12C67.6 15.4 69.6 20 70 25C69 30 58 33 56.4 28.5Z"
            />
            <path
              className="rs-wo-f rs-wo-i"
              d="M60 25.6C59.6 21 61 18 63 15.4C65 18 66 21 67 24C65.6 26.6 62 27.4 60 25.6Z"
            />
          </g>
          <path
            className="rs-wo-dk rs-wo-i"
            d="M90.6 27.4C94.6 27 97 28.6 96.6 31.6C96 34 92.6 34 91.6 31.4Z"
          />
        </g>
      </g>
    </g>
  </>
);

const ART = (
  <g className="rs-wo-fig">
    <g className="rs-wo-edge">{FAR}</g>
    {FAR}
    <g className="rs-wo-hem">
      {NEAR_FORE}
      {NEAR_HIND}
    </g>
    <g className="rs-wo-edge">{WOLF}</g>
    {WOLF}
    <path className="rs-wo-gr" d="M-4 94H108" />
  </g>
);

/** Gray wolf spinner. You can pick a behavior (howl / trot) and a morph (normal / black / white). */
export function GrayWolfSpinner(props: AnimalSpinnerProps<GrayWolfMorph, GrayWolfBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="gray-wolf"
      prefix="wo"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
