import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Rock pigeon, also rock dove; the birds of towns are feral pigeons (Columba livia). Spec: specs/103-rock-pigeon/spec.md
//
// From the side, facing right, on ground that passes below it.
// Behaviors: walk (the head is thrust forward, then stays where it is over the ground until the body has caught up, once
// with each step) / bow-coo (a courting male: upright with a swollen neck, down into a bow, and up again).
// Morphs: blue-bar (the wild type), checker, ash-red, spread and white, plumages found in feral pigeons.

/** Species metadata. */
export const ROCK_PIGEON_INFO = {
  id: "rock-pigeon",
  group: "birds",
  nameJa: "カワラバト（ドバト）",
  nameEn: "Rock pigeon (feral pigeon)",
  scientificName: "Columba livia",
  behaviors: [
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa:
        "頭を前へ突き出し、体が追いつくまで頭を宙に止めておき、また突き出す。1歩ごとに1回くり返す。",
      descriptionEn:
        "Thrusts its head forward, holds it still in space until the body has caught up, then thrusts it again, once with each step.",
      cycleSeconds: 2,
    },
    {
      id: "bow-coo",
      nameJa: "おじぎして鳴く",
      nameEn: "Bow and coo",
      descriptionJa:
        "雄の求愛。首をふくらませて体を起こし、尾を広げたまま深くおじぎをして、クークーと鳴く。",
      descriptionEn:
        "A courting male stands upright with his neck swollen and his tail fanned, then bows low and coos.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "blue-bar", nameJa: "灰二引（はいにびき）", nameEn: "Blue bar" },
    { id: "checker", nameJa: "灰ゴマ（はいごま）", nameEn: "Checker" },
    { id: "ash-red", nameJa: "栗（くり）", nameEn: "Ash-red" },
    { id: "spread", nameJa: "黒", nameEn: "Black (spread)" },
    { id: "white", nameJa: "白", nameEn: "White" },
  ],
  spec: "103-rock-pigeon",
} as const satisfies SpeciesInfo;

/** Available morphs (plumage colors). */
export type RockPigeonMorph = (typeof ROCK_PIGEON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RockPigeonBehavior = (typeof ROCK_PIGEON_INFO)["behaviors"][number]["id"];

const MORPHS = ["blue-bar", "checker", "ash-red", "spread", "white"] as const;
const BEHAVIORS = ["walk", "bow-coo"] as const;

// gloss: the purple below the green of the neck. band: the end of the tail. rim: a line around the whole bird, for the
// white one on a white page and the black one on a dark page. line: around the wing and between the tail feathers. shade:
// the feathered part of the far leg, whose red part is far. Where a morph lacks a mark, the mark points to the color
// around it.
const PALETTE: Palette<
  | "body"
  | "wing"
  | "bar"
  | "head"
  | "neck"
  | "gloss"
  | "tail"
  | "band"
  | "line"
  | "rim"
  | "shade"
  | "bill"
  | "cere"
  | "eye"
  | "pupil"
  | "foot"
  | "far"
  | "ground"
> = {
  color: {
    body: "#8b98ab",
    wing: "#c5ced9",
    bar: "#30364a",
    head: "#5c6c86",
    neck: "#2f9377",
    gloss: "#84509c",
    tail: "#7f8ca1",
    band: "#30364a",
    line: "#69768b",
    rim: "#525f75",
    shade: "#6f7d93",
    bill: "#343a48",
    cere: "#f6f2ea",
    eye: "#f47a20",
    pupil: "#1c1413",
    foot: "#e4504f",
    far: "#b83f45",
    ground: "#a89f92",
  },
  mono: {
    body: "ink",
    wing: "ink",
    bar: "paper",
    head: "ink",
    neck: "ink",
    gloss: "ink",
    tail: "ink",
    band: "ink",
    line: "paper",
    rim: "ink",
    shade: "ink",
    bill: "ink",
    cere: "paper",
    eye: "paper",
    pupil: "ink",
    foot: "ink",
    far: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "bar",
  morphs: {
    checker: { color: { body: "#808da1", wing: "#b9c3cf" } },
    "ash-red": {
      color: {
        body: "#cbb3a9",
        wing: "#eadfd8",
        bar: "#a8472c",
        head: "#a9675a",
        neck: "#a34b45",
        gloss: "#93537f",
        tail: "#dccdc5",
        band: "var(--rs-tail)",
        line: "#a78a80",
        rim: "#8c6a60",
        shade: "#b0958b",
        bill: "#8d6f6c",
      },
    },
    spread: {
      color: {
        body: "#3c4250",
        wing: "#474e5e",
        bar: "var(--rs-wing)",
        head: "#363c4a",
        neck: "#2b7a66",
        gloss: "#694582",
        tail: "#363c4a",
        band: "var(--rs-tail)",
        line: "#737d92",
        rim: "#8b95aa",
        shade: "#2f3440",
      },
      mono: { bar: "ink" },
    },
    white: {
      color: {
        body: "#f7f4ec",
        wing: "var(--rs-body)",
        bar: "var(--rs-body)",
        head: "var(--rs-body)",
        neck: "var(--rs-body)",
        gloss: "var(--rs-body)",
        tail: "var(--rs-body)",
        band: "var(--rs-body)",
        line: "#c4bdae",
        rim: "#a39c8e",
        shade: "#d3ccbd",
        bill: "#e3a394",
        eye: "#3a2320",
      },
      mono: { bar: "ink" },
    },
  },
};

// The ground passes at 44 units a second, a stride of two steps. In its hold the head goes back by 13.6 units in 0.31 s, as
// fast as the ground, and the neck leans with it by the same length: half from the breast, half from the border of its two
// colors, so that the line from throat to breast has no dent.
const CSS = `
.rs-pn-body,.rs-pn-crop{fill:var(--rs-body)}
.rs-pn-b-walk .rs-pn-crop{opacity:0}
.rs-pn-wing{fill:var(--rs-wing)}
.rs-pn-edge{fill:none;stroke:var(--rs-line);stroke-width:1.1;stroke-linejoin:round}
.rs-pn-bar{fill:none;stroke:var(--rs-bar);stroke-width:3.4}
.rs-pn-check{stroke-width:3;stroke-dasharray:2.6 2.8;opacity:0}
.rs-pn-m-checker .rs-pn-check{opacity:1}
.rs-pn-head{fill:var(--rs-head)}
.rs-pn-neck{fill:var(--rs-neck)}
.rs-pn-gloss{fill:var(--rs-gloss)}
.rs-pn-tail{fill:var(--rs-tail);stroke:var(--rs-line);stroke-width:.8;stroke-linejoin:round}
.rs-pn-flight{fill:var(--rs-tail)}
.rs-pn-band{fill:var(--rs-band)}
.rs-pn-bill{fill:var(--rs-bill)}
.rs-pn-cere{fill:var(--rs-cere)}
.rs-pn-eye{fill:var(--rs-eye)}
.rs-pn-pupil{fill:var(--rs-pupil)}
.rs-pn-foot{fill:none;stroke:var(--rs-foot);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.rs-pn-toe{stroke-width:2.2}
.rs-pn-thigh{stroke:var(--rs-rim);stroke-width:1}
.rs-pn-far .rs-pn-foot{stroke:var(--rs-far)}
.rs-pn-far .rs-pn-body{fill:var(--rs-shade)}
.rs-pn-rim path{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2;stroke-linejoin:round}
.rs-pn-rim .rs-pn-bill{stroke-width:1.2}
.rs-pn-ground{fill:none;stroke:var(--rs-ground);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:11 6.6}
.rs-pn-knee{transform-origin:57px 61px;transform:rotate(32.4deg)}
.rs-pn-heel{transform-origin:57px 77px;transform:rotate(-62.8deg)}
.rs-pn-toes{transform-origin:57px 88px;transform:rotate(30.4deg)}
.rs-pn-far .rs-pn-knee{transform:rotate(17.5deg)}
.rs-pn-far .rs-pn-toes{transform:rotate(45.3deg)}
.rs-pn-b-walk .rs-pn-knee{transform:rotate(10.7deg)}
.rs-pn-b-walk .rs-pn-heel{transform:rotate(-59.3deg)}
.rs-pn-b-walk .rs-pn-toes{transform:rotate(48.6deg)}
.rs-pn-b-walk .rs-pn-far .rs-pn-knee{transform:rotate(70.3deg)}
.rs-pn-b-walk .rs-pn-far .rs-pn-heel{transform:rotate(-87.1deg)}
.rs-pn-b-walk .rs-pn-far .rs-pn-toes{transform:rotate(77.6deg)}
.rs-pn-trunk,.rs-pn-bulk{transform-origin:52px 62px}
.rs-pn-throat,.rs-pn-carry{transform-origin:66px 47.5px}
.rs-pn-skull{transform-origin:72px 26px}
.rs-pn-fan,.rs-pn-f2,.rs-pn-f3{transform-origin:28px 57px}
.rs-pn-b-walk .rs-pn-throat{transform-origin:66px 54px}
.rs-pn-nape{transform-origin:66px 45px}
.rs-pn-b-walk .rs-pn-throat,.rs-pn-b-walk .rs-pn-nape{transform:skewX(-7.8deg)}
.rs-pn-b-walk .rs-pn-carry{transform:translateX(6.8px)}
.rs-pn-b-bow-coo .rs-pn-trunk{transform:rotate(-22deg)}
.rs-pn-b-bow-coo .rs-pn-throat{transform:rotate(12deg) scale(1.2,1)}
.rs-pn-b-bow-coo .rs-pn-carry{transform:rotate(12deg)}
.rs-pn-b-bow-coo .rs-pn-skull{transform:rotate(18deg)}
.rs-pn-b-bow-coo .rs-pn-f2{transform:rotate(-10deg)}
.rs-pn-b-bow-coo .rs-pn-f3{transform:rotate(-20deg)}
.rs-pn-b-walk .rs-pn-knee{animation:rs-pn-knee calc(1s / var(--rs-speed)) linear infinite}
.rs-pn-b-walk .rs-pn-heel{animation:rs-pn-heel calc(1s / var(--rs-speed)) linear infinite}
.rs-pn-b-walk .rs-pn-toes{animation:rs-pn-toes calc(1s / var(--rs-speed)) linear infinite}
.rs-pn-b-walk .rs-pn-far g{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-pn-b-walk .rs-pn-carry{animation:rs-pn-bob calc(.5s / var(--rs-speed)) linear infinite}
.rs-pn-b-walk .rs-pn-throat,.rs-pn-b-walk .rs-pn-nape{animation:rs-pn-lean calc(.5s / var(--rs-speed)) linear infinite}
.rs-pn-b-walk .rs-pn-bulk{animation:rs-pn-rise calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-pn-b-walk .rs-pn-ground{animation:rs-pn-pass calc(2s / var(--rs-speed)) linear infinite}
.rs-pn-b-bow-coo .rs-pn-trunk{animation:rs-pn-bow calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pn-b-bow-coo .rs-pn-throat{animation:rs-pn-swell calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pn-b-bow-coo .rs-pn-carry{animation:rs-pn-dip calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pn-b-bow-coo .rs-pn-skull{animation:rs-pn-tuck calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pn-b-bow-coo .rs-pn-fan{animation:rs-pn-drag calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-pn-bob{0%,100%{transform:translateX(6.8px)}62%{transform:translateX(-6.8px);animation-timing-function:ease-in-out}}
@keyframes rs-pn-lean{0%,100%{transform:skewX(-7.8deg)}62%{transform:skewX(7.8deg);animation-timing-function:ease-in-out}}
@keyframes rs-pn-rise{0%,100%{transform:translateY(.6px) rotate(.8deg)}50%{transform:translateY(-.8px) rotate(-.8deg)}}
@keyframes rs-pn-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:88}}
@keyframes rs-pn-bow{0%,34%,100%{transform:rotate(-22deg)}17%{transform:rotate(-23.5deg)}48%{transform:translate(-5px,3px) rotate(3deg)}54%,80%{transform:translate(-5px,3px) rotate(0)}}
@keyframes rs-pn-dip{0%,34%,100%{transform:rotate(12deg) translateY(0)}17%{transform:rotate(10deg) translateY(0)}48%{transform:rotate(70deg) translateY(6.5px)}54%{transform:rotate(66deg) translateY(6.5px)}80%{transform:rotate(63deg) translateY(6px)}}
@keyframes rs-pn-swell{0%,34%,100%{transform:rotate(12deg) scale(1.2,1)}17%{transform:rotate(10deg) scale(1.27,1)}40%{transform:rotate(35deg) scale(1.2,.94)}44%{transform:rotate(56deg) scale(1.14,.86)}48%{transform:rotate(68deg) scale(1.18,.76)}54%{transform:rotate(64deg) scale(1.16,.76)}67%{transform:rotate(63deg) scale(1.24,.78)}80%{transform:rotate(61deg) scale(1.16,.78)}90%{transform:rotate(37deg) scale(1.2,.9)}}
@keyframes rs-pn-tuck{0%,34%,100%{transform:rotate(18deg)}48%{transform:rotate(-40deg)}54%,80%{transform:rotate(-38deg)}}
@keyframes rs-pn-drag{0%,34%,100%{transform:rotate(1deg)}48%,80%{transform:rotate(-34deg) translateX(-4px)}}
@keyframes rs-pn-knee{0%,100%{transform:rotate(10.7deg)}12%{transform:rotate(25.6deg)}24%{transform:rotate(36.5deg)}32%{transform:rotate(49.6deg)}40%{transform:rotate(62deg)}48%{transform:rotate(69.6deg)}55%{transform:rotate(67.5deg)}62%{transform:rotate(50.1deg)}69%{transform:rotate(23.7deg)}76%{transform:rotate(0.1deg)}82%{transform:rotate(-20.9deg)}91%{transform:rotate(-2.8deg)}}
@keyframes rs-pn-heel{0%,100%{transform:rotate(-59.3deg)}12%{transform:rotate(-64.4deg)}24%{transform:rotate(-59.3deg)}32%{transform:rotate(-69.1deg)}40%{transform:rotate(-80.5deg)}48%{transform:rotate(-82.4deg)}55%{transform:rotate(-100deg)}62%{transform:rotate(-111deg)}69%{transform:rotate(-100.5deg)}76%{transform:rotate(-69.1deg)}82%{transform:rotate(-22.1deg)}91%{transform:rotate(-47.6deg)}}
@keyframes rs-pn-toes{0%,100%{transform:rotate(48.6deg)}12%{transform:rotate(38.9deg)}24%{transform:rotate(22.7deg)}32%{transform:rotate(35deg)}40%{transform:rotate(55.1deg)}48%{transform:rotate(64.7deg)}55%{transform:rotate(110.3deg)}62%{transform:rotate(134.6deg)}69%{transform:rotate(102.9deg)}76%{transform:rotate(56.3deg)}82%{transform:rotate(42.9deg)}91%{transform:rotate(50.4deg)}}
`;

// The joint in sight is the ankle, which points backward; the knee is hidden in the feathers. The rotations of the lower
// leg, the red part and the toes are worked out so that a foot on the ground moves with it.
const LEG = (
  <g className="rs-pn-knee">
    <g className="rs-pn-heel">
      <g className="rs-pn-toes">
        <path
          className="rs-pn-foot rs-pn-toe"
          d="M57 88H65.5M57 88L63.8 89.7M57 88L60.4 90.2M57 88L52.6 89.6"
        />
      </g>
      <path className="rs-pn-foot" d="M57 77V88" />
    </g>
    <path
      className="rs-pn-body rs-pn-thigh"
      d="M50 60H64C64.5 68 60 73 59.2 78C58.6 79.8 55.4 79.8 54.8 78C54 73 49.5 68 50 60Z"
    />
  </g>
);

// Three of these lie over each other in the walk and are fanned in the bow.
const FEATHER = (
  <>
    <path className="rs-pn-tail" d="M31 55L7.4 58.4Q5.4 61 6.4 64.6L31 62Z" />
    <path
      className="rs-pn-band"
      d="M12.4 57.7L7.4 58.4Q5.4 61 6.4 64.6L11.8 64Q11 60.6 12.4 57.7Z"
    />
  </>
);

// throat: the neck, which leans with the head in the walk, its upper part (nape) once more, and swells in the bow. crop: the
// breast that swells with it, in the bow only. carry: the head. bulk: body, wing and tail.
const BIRD = (
  <g className="rs-pn-trunk">
    <g className="rs-pn-bulk">
      <g className="rs-pn-fan">
        <g className="rs-pn-f3">{FEATHER}</g>
        <g className="rs-pn-f2">{FEATHER}</g>
        {FEATHER}
      </g>
      <path
        className="rs-pn-body"
        d="M66 36.6C50 37.4 35 46.4 23 56C20 60 24 64 31 66C40 71.5 51 73 60 71.4C72.6 69.4 82 62.6 82 54C81 49 71 36 66 36.6Z"
      />
    </g>
    <g className="rs-pn-throat">
      <path className="rs-pn-crop" d="M66 52L82 54C81 62.6 72.1 71.6 63.3 71.6Z" />
      <path
        className="rs-pn-gloss"
        d="M65 43L80.6 45Q81.6 49.5 82 54C82.1 56.8 79.4 59.4 75.6 60C69 59.4 66 55 65 51Z"
      />
      <g className="rs-pn-nape">
        <path
          className="rs-pn-neck"
          d="M66.6 24C65 31 62.4 35 59.2 38.8Q57 41.6 59.6 44C65 49.6 74 49.6 80.6 45C79.2 40.6 76.9 35 74.4 30Z"
        />
      </g>
    </g>
    <g className="rs-pn-bulk">
      <path
        className="rs-pn-wing"
        d="M67.4 50C64.6 43 57 41 49 43.4C38 47.4 27 54 13.4 62.4C26 66 40 67.6 52 65.4C62.6 63.4 70 57 67.4 50Z"
      />
      <path
        className="rs-pn-flight"
        d="M32.2 51.2C26.4 54.4 20.2 58.2 13.4 62.4C24 65.4 34 66.8 43 66.6C38.6 62.6 35 57 32.2 51.2Z"
      />
      <path
        className="rs-pn-bar rs-pn-check"
        d="M50 45C51 51.6 54 58.4 59 63M57.2 43.6C58.2 49.4 60 53.2 63 57"
      />
      <path
        className="rs-pn-bar"
        d="M42.6 46.4C44 53 47.4 59.4 52.4 63.8M34.4 50.4C35.6 56 38.6 61.4 43 65"
      />
      <path
        className="rs-pn-edge"
        d="M67.4 50C64.6 43 57 41 49 43.4C38 47.4 27 54 13.4 62.4C26 66 40 67.6 52 65.4C62.6 63.4 70 57 67.4 50Z"
      />
    </g>
    <g className="rs-pn-carry">
      <g className="rs-pn-skull">
        <path
          className="rs-pn-bill"
          d="M78 21.8C82.4 21.8 85.4 23.4 86.8 27.2Q82.4 25.8 78 26.4Z"
        />
        <path
          className="rs-pn-head"
          d="M65 25C65 19.6 68.4 16.6 73 16.6C78 16.6 80.6 20 80.6 24.4C80.6 28.6 77.4 31 73 31C68 31 65 29.6 65 25Z"
        />
        <path className="rs-pn-cere" d="M79.4 21.6Q82.6 21 84 23.4Q81.8 24.1 79.8 23.8Z" />
        <circle className="rs-pn-eye" cx="74.8" cy="22.6" r="2.5" />
        <circle className="rs-pn-pupil" cx="75.2" cy="22.6" r="1.4" />
        <circle className="rs-pn-cere" cx="75.8" cy="21.9" r=".6" />
      </g>
    </g>
  </g>
);

// The first copy of the bird is its outline.
const ART = (
  <>
    <path className="rs-pn-ground" d="M4 87.4H96" />
    <g className="rs-pn-far" transform="translate(2 -1.4)">
      {LEG}
    </g>
    {LEG}
    <g className="rs-pn-rim">{BIRD}</g>
    {BIRD}
  </>
);

/** Rock pigeon spinner. */
export function RockPigeonSpinner(props: AnimalSpinnerProps<RockPigeonMorph, RockPigeonBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="rock-pigeon"
      prefix="pn"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
