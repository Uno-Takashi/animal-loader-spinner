import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Western lowland gorilla (Gorilla gorilla gorilla). Spec: specs/046-gorilla/spec.md
//
// On the ground, its body seen from the side and its face turned a little to the viewer: the crest, the back
// that slopes down from the shoulders, the silver saddle and the long arms read in profile.
// Behaviors: chest beating (stands up, turns its chest a little to the viewer, slaps it with the two hands in
// turn, comes down to where its hands were) / knuckle-walking.
// Morphs: the silverback, the adult female (smaller, without the crest and the saddle) and the one albino.

/** Species metadata. */
export const GORILLA_INFO = {
  id: "gorilla",
  group: "mammals",
  nameJa: "ニシローランドゴリラ",
  nameEn: "Western lowland gorilla",
  scientificName: "Gorilla gorilla",
  behaviors: [
    {
      id: "chest-beat",
      nameJa: "ドラミング",
      nameEn: "Chest beating",
      descriptionJa:
        "二本足で立ち上がり、くぼませた手のひらや平手で胸をたたく。成熟したオスが相手を威嚇するときに行う。",
      descriptionEn:
        "Stands up on its legs and slaps its chest with cupped or flat hands. An adult male does it to intimidate an aggressor.",
      cycleSeconds: 5,
    },
    {
      id: "knuckle-walk",
      nameJa: "ナックルウォーク",
      nameEn: "Knuckle-walking",
      descriptionJa: "手の指を曲げ、指の背を地面につけて体重を支えながら、四本足で歩く。",
      descriptionEn:
        "Walks on all fours with its fingers curled, its weight on the backs of the fingers.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    {
      id: "silverback",
      nameJa: "シルバーバック（成熟したオス）",
      nameEn: "Silverback (adult male)",
    },
    { id: "female", nameJa: "成熟したメス", nameEn: "Adult female" },
    { id: "albino", nameJa: "アルビノ（コピート・デ・ニエベ）", nameEn: "Albino (Snowflake)" },
  ],
  spec: "046-gorilla",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GorillaMorph = (typeof GORILLA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GorillaBehavior = (typeof GORILLA_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["silverback", "female", "albino"] as const;
const BEHAVIORS = ["chest-beat", "knuckle-walk"] as const;

// far, farskin: the hair and the skin of the limbs of the far side, darker, so that a near and a far hand or
// foot can be told apart. chest: the front of the trunk, seen while it stands. crown: the rusty hair on the head. silver: the saddle, the rump and the
// thigh; a female has the body color there. hem: the edges that only mono needs, around the face, the
// saddle and the hands. skin: the face, the ears, the hands and the feet, lighter than the black skin of the animal so
// that the face can be read. ground: marks that pass while it walks.
const PALETTE: Palette<
  | "body"
  | "far"
  | "crown"
  | "silver"
  | "chest"
  | "hem"
  | "skin"
  | "farskin"
  | "line"
  | "eye"
  | "ground"
> = {
  color: {
    body: "#47454f",
    far: "#37353e",
    crown: "#5c4845",
    silver: "#b4b6bd",
    chest: "#5a5660",
    hem: "transparent",
    skin: "#8b858d",
    farskin: "#7b757d",
    line: "#26242b",
    eye: "#2f1e18",
    ground: "#9aa08c",
  },
  mono: {
    body: "ink",
    far: "ink",
    crown: "ink",
    silver: "ink",
    chest: "ink",
    hem: "paper",
    skin: "ink",
    farskin: "ink",
    line: "paper",
    eye: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "silver",
  morphs: {
    female: {
      color: {
        body: "#544d4c",
        far: "#403a3a",
        crown: "#664d44",
        silver: "var(--rs-body)",
        chest: "#6e6563",
      },
    },
    albino: {
      color: {
        body: "#e8dcc7",
        far: "#c6b89d",
        crown: "var(--rs-body)",
        silver: "#d4c5a9",
        chest: "#e6bfae",
        skin: "#e8a99f",
        farskin: "#cf9188",
        line: "#a98a76",
        eye: "#5f93bd",
      },
    },
  },
};

// A limb is a chain of three parts turned at the shoulder or hip, the elbow or knee, and the wrist or ankle.
// The angles were computed from where the hand or foot has to be, so that one that carries weight stays on
// its place: on a fixed spot of the ground while the trunk rises, and on the ground marks in the walk, which
// pass at the speed of the standing feet. Near and far limbs share the keyframes of the walk, half a stride
// apart; a foot comes down a moment before the hand of the other side.
// While it stands, the shoulders are moved apart and the chest is unfolded: the animal turns to the viewer.
// The far arm is drawn over the chest; on the ground the side of the trunk (cv) covers its shoulder.
// The far forearm comes down by the way below the chest, a full turn, which ends in the pose it began with.
// The fingers are drawn open, and pressed together (scaleY) while they are curled under the knuckles.
const CSS = `
.rs-gr-f{fill:var(--rs-body)}
.rs-gr-far{--rs-body:var(--rs-far);--rs-skin:var(--rs-farskin)}
.rs-gr-far .rs-gr-fl{display:none}
.rs-gr-s{fill:var(--rs-silver)}
.rs-gr-fl{stroke:var(--rs-silver);stroke-width:.8}
.rs-gr-c{fill:var(--rs-crown);transform-origin:88px 36px}
.rs-gr-k{fill:var(--rs-skin)}
.rs-gr-p{fill:var(--rs-chest)}
.rs-gr-ln,.rs-gr-br,.rs-gr-hm,.rs-gr-fg{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-gr-ln{stroke:var(--rs-line);stroke-width:1.1}
.rs-gr-br{stroke:var(--rs-line);stroke-width:2.4}
.rs-gr-hm{stroke:var(--rs-hem);stroke-width:1.6}
.rs-gr-bt{display:none}
.rs-gr-far .rs-gr-bt{display:inline;stroke:var(--rs-line);stroke-width:.9}
.rs-gr-m-female .rs-gr-x{display:none}
.rs-gr-m-female .rs-gr-c{transform:scale(.86,.7)}
.rs-gr-m-female .rs-gr-a{transform:translate(4px,7.4px) scale(.92)}
.rs-gr-fg{stroke:var(--rs-skin);stroke-width:2.8;transform-origin:60px 88px;transform:scaleY(.42)}
.rs-gr-hf{stroke:var(--rs-hem);stroke-width:5}
.rs-gr-hh{stroke:var(--rs-hem);stroke-width:2.6;paint-order:stroke}
.rs-gr-tb{transform-origin:63px 83px;transform:scaleX(0)}
.rs-gr-far .rs-gr-hd{transform-origin:60.5px 83px;transform:scaleX(-1)}
.rs-gr-ch{transform-origin:55px 44px;transform:scaleX(0)}
.rs-gr-cv{transform-origin:63px 42px}
.rs-gr-e{fill:var(--rs-eye)}
.rs-gr-g{fill:none;stroke:var(--rs-ground);stroke-width:1.6;stroke-linecap:round;display:none}
.rs-gr-b-knuckle-walk .rs-gr-g{display:inline}
.rs-gr-t{transform-origin:29px 63px}
.rs-gr-th{transform-origin:29px 63px}
.rs-gr-h{transform-origin:66px 42px}
.rs-gr-bo{transform-origin:44px 72px}
.rs-gr-sk{transform-origin:38.4px 77.2px}
.rs-gr-ft{transform-origin:27.5px 86px}
.rs-gr-up{transform-origin:60px 49px}
.rs-gr-fo{transform-origin:53.7px 68px}
.rs-gr-ha{transform-origin:60.5px 83px}
.rs-gr-b-chest-beat .rs-gr-r{animation:rs-gr-root calc(5s / var(--rs-speed)) ease-in infinite}
.rs-gr-b-chest-beat .rs-gr-t{animation:rs-gr-trunk calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-bo{animation:rs-gr-breath calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-h{animation:rs-gr-head calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-th{animation:rs-gr-b-th calc(5s / var(--rs-speed)) ease-in infinite}
.rs-gr-b-chest-beat .rs-gr-sk{animation:rs-gr-b-sk calc(5s / var(--rs-speed)) ease-in infinite}
.rs-gr-b-chest-beat .rs-gr-ft{animation:rs-gr-b-ft calc(5s / var(--rs-speed)) ease-in infinite}
.rs-gr-b-chest-beat .rs-gr-up{animation:rs-gr-n-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-fo{animation:rs-gr-n-fo calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-ha{animation:rs-gr-n-ha calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-far .rs-gr-up{animation:rs-gr-f-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-far .rs-gr-fo{animation:rs-gr-f-fo calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-far .rs-gr-ha{animation:rs-gr-f-ha calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-fg{animation:rs-gr-fing calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-tb{animation:rs-gr-open calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-ch{animation:rs-gr-open calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-chest-beat .rs-gr-cv{animation:rs-gr-cover calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-knuckle-walk .rs-gr-g{animation:rs-gr-w-g calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-r{animation:rs-gr-w-root calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.8s / var(--rs-speed))}
.rs-gr-b-knuckle-walk .rs-gr-t{animation:rs-gr-w-tr calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.71s / var(--rs-speed))}
.rs-gr-b-knuckle-walk .rs-gr-h{animation:rs-gr-w-hd calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-gr-b-knuckle-walk .rs-gr-th{animation:rs-gr-w-th calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-sk{animation:rs-gr-w-sk calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-ft{animation:rs-gr-w-ft calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-up{animation:rs-gr-w-up calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-fo{animation:rs-gr-w-fo calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-ha{animation:rs-gr-w-ha calc(2s / var(--rs-speed)) linear infinite}
.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-up,.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-fo,.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-ha{animation-delay:calc(-1s / var(--rs-speed))}
.rs-gr-b-knuckle-walk .rs-gr-th,.rs-gr-b-knuckle-walk .rs-gr-sk,.rs-gr-b-knuckle-walk .rs-gr-ft{animation-delay:calc(-1.05s / var(--rs-speed))}
.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-th,.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-sk,.rs-gr-b-knuckle-walk .rs-gr-far .rs-gr-ft{animation-delay:calc(-.05s / var(--rs-speed))}
@keyframes rs-gr-w-up{0%,100%{transform:rotate(-35.8deg)}10%{transform:rotate(-16.3deg)}23%{transform:rotate(-8.1deg)}37%{transform:rotate(-4deg)}52%{transform:rotate(7.7deg)}66%{transform:rotate(11.5deg)}73%{transform:rotate(26deg)}82%{transform:rotate(19deg)}91%{transform:rotate(-6deg)}}
@keyframes rs-gr-w-fo{0%,100%{transform:rotate(39deg)}10%{transform:rotate(5.6deg)}23%{transform:rotate(4.7deg)}37%{transform:rotate(15.2deg)}52%{transform:rotate(7.3deg)}66%{transform:rotate(15.5deg)}73%{transform:rotate(-20deg)}82%{transform:rotate(-38deg)}91%{transform:rotate(-21deg)}}
@keyframes rs-gr-w-ha{0%,100%{transform:rotate(-3.1deg)}10%{transform:rotate(10deg)}23%{transform:rotate(3deg)}37%{transform:rotate(-10.3deg)}52%{transform:rotate(-15deg)}66%{transform:rotate(-27.8deg)}73%{transform:rotate(24deg)}82%{transform:rotate(61deg)}91%{transform:rotate(54deg)}}
@keyframes rs-gr-w-th{0%,100%{transform:rotate(-16.4deg)}10%{transform:rotate(-11.4deg)}23%{transform:rotate(0.1deg)}37%{transform:rotate(14.7deg)}52%{transform:rotate(27.1deg)}66%{transform:rotate(28.5deg)}73%{transform:rotate(23deg)}82%{transform:rotate(3deg)}91%{transform:rotate(-19deg)}}
@keyframes rs-gr-w-sk{0%,100%{transform:rotate(-8.2deg)}10%{transform:rotate(-1.2deg)}23%{transform:rotate(-2deg)}37%{transform:rotate(-10deg)}52%{transform:rotate(-12.1deg)}66%{transform:rotate(4.7deg)}73%{transform:rotate(20deg)}82%{transform:rotate(28deg)}91%{transform:rotate(17deg)}}
@keyframes rs-gr-w-ft{0%,100%{transform:rotate(24.7deg)}10%{transform:rotate(12.6deg)}23%{transform:rotate(1.9deg)}37%{transform:rotate(-4.7deg)}52%{transform:rotate(-11.2deg)}66%{transform:rotate(-7.1deg)}73%{transform:rotate(-22deg)}82%{transform:rotate(-24deg)}91%{transform:rotate(-2deg)}}
@keyframes rs-gr-w-root{0%,100%{transform:translateY(0px)}50%{transform:translateY(-1px)}}
@keyframes rs-gr-w-tr{0%,100%{transform:rotate(0.9deg)}50%{transform:rotate(-0.9deg)}}
@keyframes rs-gr-w-hd{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes rs-gr-w-g{0%{transform:translateX(0px)}100%{transform:translateX(-34.85px)}}
@keyframes rs-gr-root{0%,18%,88%,100%{transform:translate(0px,0px)}24%,82%{transform:translate(1.5px,-1.6px);animation-timing-function:ease-out}30%,76%{transform:translate(3px,-3.2px)}}
@keyframes rs-gr-b-th{0%,18%,88%,100%{transform:rotate(0deg)}24%,82%{transform:rotate(7.5deg);animation-timing-function:ease-out}30%,76%{transform:rotate(15.4deg)}}
@keyframes rs-gr-b-sk{0%,18%,88%,100%{transform:rotate(0deg)}24%,82%{transform:rotate(-10.2deg);animation-timing-function:ease-out}30%,76%{transform:rotate(-22.2deg)}}
@keyframes rs-gr-b-ft{0%,18%,88%,100%{transform:rotate(0deg)}24%,82%{transform:rotate(2.7deg);animation-timing-function:ease-out}30%,76%{transform:rotate(6.7deg)}}
@keyframes rs-gr-n-up{0%,100%{transform:translate(0px,0px) rotate(0deg)}18%,92%{transform:translate(0px,0px) rotate(2.6deg)}30%,40%,50%,60%,70%{transform:translate(-7px,1px) rotate(62deg)}35%,45%,55%,65%{transform:translate(-7px,1px) rotate(86deg)}76%{transform:translate(-7px,1px) rotate(62deg);animation-timing-function:ease-in}88%{transform:translate(0px,0px) rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-n-fo{0%,100%{transform:rotate(0deg)}18%,92%{transform:rotate(-8.7deg)}30%,40%,50%,60%,70%{transform:rotate(-96deg)}35%,45%,55%,65%{transform:rotate(-223deg)}76%{transform:rotate(-96deg);animation-timing-function:ease-in}88%{transform:rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-n-ha{0%,100%{transform:rotate(0deg)}18%,92%{transform:rotate(4deg)}30%,40%,50%,60%,70%{transform:rotate(1deg)}35%,45%,55%,65%{transform:rotate(-32deg)}76%{transform:rotate(1deg);animation-timing-function:ease-in}88%{transform:rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-f-up{0%,100%{transform:translate(0px,0px) rotate(0deg)}18%,92%{transform:translate(0px,0px) rotate(2.6deg)}24.5%{transform:translate(0px,6px) rotate(-8deg)}30%,40%,50%,60%{transform:translate(1px,14px) rotate(-47deg)}35%,45%,55%,65%,70%{transform:translate(1px,14px) rotate(-18deg)}76%{transform:translate(1px,14px) rotate(-18deg);animation-timing-function:ease-in}88%{transform:translate(0px,0px) rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-f-fo{0%{transform:rotate(0deg)}18%{transform:rotate(-8.7deg)}24.5%{transform:rotate(-62deg)}30%,40%,50%,60%{transform:rotate(-34deg)}35%,45%,55%,65%,70%{transform:rotate(-160deg)}76%{transform:rotate(-160deg);animation-timing-function:ease-in}88%{transform:rotate(-360deg);animation-timing-function:ease-out}92%{transform:rotate(-368.7deg)}100%{transform:rotate(-360deg)}}
@keyframes rs-gr-f-ha{0%,100%{transform:rotate(0deg)}18%,92%{transform:rotate(4deg)}24.5%{transform:rotate(-8deg)}30%,40%,50%,60%{transform:rotate(-18deg)}35%,45%,55%,65%,70%{transform:rotate(-47deg)}76%{transform:rotate(-47deg);animation-timing-function:ease-in}88%{transform:rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-open{0%,19%,86%,100%{transform:scaleX(0)}29%,77%{transform:scaleX(1)}}
@keyframes rs-gr-cover{0%,19%,86%,100%{transform:scale(1)}29%,77%{transform:scale(0)}}
@keyframes rs-gr-trunk{0%,100%{transform:rotate(0deg)}18%,92%{transform:rotate(2deg)}30%,40%,50%,60%,70%{transform:rotate(-44deg)}35%,45%,55%,65%{transform:rotate(-42deg)}76%{transform:rotate(-44deg);animation-timing-function:ease-in}88%{transform:rotate(0deg);animation-timing-function:ease-out}}
@keyframes rs-gr-head{0%,89%,100%{transform:rotate(0deg)}18%,92%{transform:rotate(2deg)}31%,76%{transform:rotate(42deg)}}
@keyframes rs-gr-breath{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.02)}}
@keyframes rs-gr-fing{0%,19%,86%,100%{transform:scaleY(.42)}29%,77%{transform:scaleY(1)}}
`;

// The limbs of the near side. The same drawing, moved and darker, is the far side.
const ARM = (
  <g className="rs-gr-up">
    <path className="rs-gr-f" d="M50.6 45.8A9.8 9.8 0 0 1 69 52.4L59.5 70A6.3 6.3 0 0 1 47.5 66Z" />
    <path className="rs-gr-ln rs-gr-al" d="M49.6 53L47.5 66M68 54.4L60.4 69" />
    <g className="rs-gr-fo">
      <g className="rs-gr-ha">
        <g className="rs-gr-hd">
          <path
            className="rs-gr-fg rs-gr-hf"
            d="M56.8 88C56.3 90.6 56.3 92.6 56.8 94.6M59.3 88L59.1 96.2M61.8 88L61.9 96.2M64.2 88C64.8 90.6 64.8 92.4 64.3 94.4"
          />
          <path
            className="rs-gr-k rs-gr-hh"
            d="M57.4 79H63.6C64 82.6 66 84 66 87.2Q66 90.4 60.5 90.4T55 87.2C55 84 57 82.6 57.4 79Z"
          />
          <path className="rs-gr-fg rs-gr-tb" d="M63 85C65.6 85.6 67.6 87.4 68.4 90.2" />
          <path
            className="rs-gr-fg"
            d="M56.8 88C56.3 90.6 56.3 92.6 56.8 94.6M59.3 88L59.1 96.2M61.8 88L61.9 96.2M64.2 88C64.8 90.6 64.8 92.4 64.3 94.4"
          />
          <path className="rs-gr-ln" d="M58.1 90V87.6M60.5 90.4V87.6M62.9 90V87.6" />
        </g>
      </g>
      <path
        className="rs-gr-f"
        d="M47.8 70.7A6.3 6.3 0 0 1 59.2 65.3C62.8 69.4 65.6 75 65.8 80.4Q65.2 83.6 61 84.2Q56.6 84.6 55 81.8C52 78.8 49 75.6 47.8 70.7Z"
      />
      <path
        className="rs-gr-ln rs-gr-al"
        d="M47.8 70.7C49 75.6 52 78.8 55 81.8M60.6 67C63.6 71 65.6 75.4 65.8 80.4"
      />
    </g>
  </g>
);

const LEG = (
  <g className="rs-gr-th">
    <g className="rs-gr-sk">
      <g className="rs-gr-ft">
        <path
          className="rs-gr-k"
          d="M22 92Q21 84 28 83H32C33 87 41 86.4 41.6 89.4Q42 92 39.6 92Z"
        />
        <path className="rs-gr-ln" d="M38.6 91V89.6M36 91V89.4M33.4 91V89.4" />
        <path
          className="rs-gr-k rs-gr-bt"
          d="M26.6 91.6C26.6 88 31 87.4 33.4 88.2Q36.6 89.4 35.6 91.6Z"
        />
      </g>
      <path
        className="rs-gr-f"
        d="M34.6 72.5A6 6 0 0 1 42.2 81.9L30.5 89.7A4.8 4.8 0 0 1 24.5 82.3Z"
      />
    </g>
    <path
      className="rs-gr-f"
      d="M21.1 68.2A9.5 9.5 0 0 1 36.9 57.8L44.1 73.5A6.8 6.8 0 0 1 32.7 80.9Z"
    />
    <path
      className="rs-gr-s rs-gr-fl"
      d="M21.1 68.2A9.5 9.5 0 0 1 36.9 57.8L38.6 61.6C36 63 36.6 66 33.4 66.6C31 67.4 31.6 71 28.4 71.4L25.6 73.2Z"
    />
  </g>
);

const ART = (
  <g className="rs-gr-a" transform="translate(1.5 5.6) scale(.955)">
    <path
      className="rs-gr-g"
      d="M-1 95h7m8 .4h2m7 -.4h4m6.85 0h7m8 .4h2m7 -.4h4m6.85 0h7m8 .4h2m7 -.4h4m6.85 0h7m8 .4h2m7 -.4h4"
    />
    <g className="rs-gr-r">
      <g className="rs-gr-far" transform="translate(11 0)">
        {LEG}
      </g>
      <g className="rs-gr-t">
        <g className="rs-gr-bo">
          <path
            className="rs-gr-f"
            d="M15 63C15 55 20 50 27 48C38 45 45 37 56 34.5C66 33 72 40 72.6 49C73 59 66 66.6 57 69.6C47 73 36 73 27 72.5C19 72 15 69 15 63Z"
          />
          <path
            className="rs-gr-s"
            d="M15 63C15 55 20 50 27 48C34 46 39.4 42.2 45 38.6C47 44 46 50 42 53C36 57 30 57 27 62V72.5C19 72 15 69 15 63Z"
          />
          <path
            className="rs-gr-hm rs-gr-x"
            d="M44.8 45.6C45.2 49 43.6 51.6 41.6 52.6C36 56 30 56.6 26 60"
          />
          <g transform="rotate(43 29 63) translate(-3 3.2)">
            <g className="rs-gr-ch">
              <path
                className="rs-gr-f"
                d="M36 27C46 23 58 23 64 29C68 37 66 47 62 54C58 60 50 63 38 62Z"
              />
              <path
                className="rs-gr-p"
                d="M42 34C48 31 56 31 61 34C64 40 63 49 58 54C52 57 46 57 43 52C40 46 40 39 42 34Z"
              />
              <path className="rs-gr-ln" d="M43.6 45.6Q48 49 52 46Q57 49 61.6 45.4" />
            </g>
          </g>
        </g>
        <g className="rs-gr-far" transform="translate(7 0)">
          {ARM}
        </g>
        <g className="rs-gr-bo">
          <path
            className="rs-gr-f rs-gr-cv"
            d="M50 36.6C52 35.7 54 34.9 56 34.5C66 33 72 40 72.6 49C73 59 66 66.6 57 69.6C54 70.7 51 71.4 48 71.9Z"
          />
        </g>
        <g className="rs-gr-h">
          <path
            className="rs-gr-f"
            d="M58 47C57 36 62 24 74 23.4C83 23 88.6 29 88.4 38C88.4 48 82 53.4 75 53.4C68 53.4 60 53 58 47Z"
          />
          <path
            className="rs-gr-f rs-gr-x"
            d="M57.6 44C58.6 32 61 20 70 19C78 18.4 85 25 87.4 32Z"
          />
          <path
            className="rs-gr-c"
            d="M58.6 36C60 27 62.6 19.8 70 19C78 18.4 85 25 87.4 32Q85 28 81.4 29.4Q78 26 73.6 28.6Q69 27.4 67 32Q61.6 31.4 58.6 36Z"
          />
          <path
            className="rs-gr-k"
            d="M70.4 34C71.6 29.8 86.4 29.8 88 34C89 37.6 88.6 40.4 90 43.4C91 49.4 86 53.4 80 53.4C73.4 53.4 69.4 49.4 70.4 44.4C71.2 40.4 69.4 37.6 70.4 34Z"
          />
          <path
            className="rs-gr-br"
            d="M71.6 34.6C73.4 31.8 77.4 31.6 79.7 33.6C82 31.6 85.6 31.8 87.2 34.6"
          />
          <circle className="rs-gr-e" cx="75.6" cy="38" r="1.7" />
          <circle className="rs-gr-e" cx="84" cy="38" r="1.7" />
          <path
            className="rs-gr-ln"
            d="M76.4 44.4C76.4 41.8 79 41.4 80.2 43C81.4 41.4 84 41.8 84 44.4M75.4 48.4Q80.4 51.4 85.6 48.4"
          />
          <path
            className="rs-gr-hm"
            d="M69.2 38C71 41 69.4 43 69.6 46.6C69.8 49 71 51.4 73.4 52.8"
          />
          <ellipse className="rs-gr-k" cx="65.6" cy="39.6" rx="2.2" ry="2.8" />
        </g>
        {ARM}
      </g>
      {LEG}
    </g>
  </g>
);

/**
 * Gorilla spinner. You can pick a behavior (chest beating / knuckle-walking) and an animal (silverback /
 * adult female / the albino).
 */
export function GorillaSpinner(props: AnimalSpinnerProps<GorillaMorph, GorillaBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="gorilla"
      prefix="gr"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
