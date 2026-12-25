import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Lion (Panthera leo). Spec: specs/056-lion/spec.md
//
// Seen from the side, facing right, so that the mane, the opening mouth and the tail tuft stand in the outline.
// Behaviors: roar (a moan, two full roars, three grunts; the muzzle rises with every call) / walk (the view
// follows it) / yawn (once, with the head thrown back and the eyes closed).
// Morphs: the male, a male with a dark mane, the maneless female, and the white lion.

/** Species metadata. */
export const LION_INFO = {
  id: "lion",
  group: "mammals",
  nameJa: "ライオン",
  nameEn: "Lion",
  scientificName: "Panthera leo",
  behaviors: [
    {
      id: "roar",
      nameJa: "ほえる",
      nameEn: "Roar",
      descriptionJa:
        "低いうめき声で始まり、大きくほえ、短い声をくり返して終わる。縄張りを知らせ、離れた群れの仲間と連絡を取る。",
      descriptionEn:
        "Begins with a moan, goes on to full roars and ends with a series of short grunts. Roaring announces a territory and keeps in touch with distant members of the pride.",
      cycleSeconds: 6,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "ゆったりと歩く。オスは縄張りの端まで歩いて見回る。",
      descriptionEn:
        "Walks at an easy pace. Males patrol their territory on foot, out to its edges.",
      cycleSeconds: 2,
    },
    {
      id: "yawn",
      nameJa: "あくび",
      nameEn: "Yawn",
      descriptionJa: "口を大きく開けてあくびをする。くつろいでいるときに多く、群れの仲間にうつる。",
      descriptionEn:
        "Opens its mouth wide in a yawn. Lions yawn most when they are relaxed, and members of a pride catch it from each other.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "male", nameJa: "オス", nameEn: "Male" },
    { id: "dark-mane", nameJa: "オス（黒いたてがみ）", nameEn: "Dark-maned male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
    { id: "white", nameJa: "ホワイトライオン（オス）", nameEn: "White lion (male)" },
  ],
  spec: "056-lion",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type LionMorph = (typeof LION_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type LionBehavior = (typeof LION_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["male", "dark-mane", "female", "white"] as const;
const BEHAVIORS = ["roar", "walk", "yawn"] as const;

// mane: the outer mane; ruff: the lighter hair around the face. far: the legs of the far side. lock: strands of
// the mane and the line of the mouth. edge: only for mono, parts the face from the ruff and the ruff from the mane.
const PALETTE: Palette<
  | "body"
  | "mane"
  | "ruff"
  | "far"
  | "light"
  | "line"
  | "lock"
  | "dark"
  | "eye"
  | "mouth"
  | "tongue"
  | "tooth"
  | "edge"
  | "ground"
> = {
  color: {
    body: "#dfa956",
    mane: "#8f4d26",
    ruff: "#c0752f",
    far: "#b98440",
    light: "#f6e3c0",
    line: "#b27c38",
    lock: "#75391b",
    dark: "#4a2a20",
    eye: "#f2b632",
    mouth: "#8e2f35",
    tongue: "#e8898c",
    tooth: "#fffdf6",
    edge: "transparent",
    ground: "#c2a878",
  },
  mono: {
    body: "ink",
    mane: "ink",
    ruff: "ink",
    far: "ink",
    light: "ink",
    line: "paper",
    lock: "paper",
    dark: "ink",
    eye: "paper",
    mouth: "paper",
    tongue: "paper",
    tooth: "paper",
    edge: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "mane",
  morphs: {
    "dark-mane": { color: { body: "#cf9a50", mane: "#54403a", ruff: "#95592f", lock: "#3b2b27" } },
    female: { color: { body: "#dcab62" } },
    white: {
      color: {
        body: "#eadcbf",
        mane: "#c0a87f",
        ruff: "#d6c29b",
        far: "#c9b894",
        light: "#fdf8ee",
        line: "#bba67e",
        lock: "#9b8259",
        dark: "#7d6257",
      },
    },
  },
};

// Neck (n), outer mane (o), head (d), jaw (j) and eyelid (y) move around the joint before them. The inside of
// the mouth has two parts: one on the jaw, hidden behind the face until the jaw drops, and one under the upper lip (g),
// hidden behind the jaw, that is drawn out with it, so that the red reaches the front teeth.
// The crease of the thigh (cr) is on the trunk. It has the color of the far legs, which leaves it out in mono.
// A leg is built from the ground up: the paw (r behind, p in front) is placed, and the bones above turn on it, so that
// a paw that carries weight keeps exactly the speed of the ground. What is rounded in the angles ends at hip and
// shoulder, inside the body. The poses were solved from the timetable in the plan, so the angles are not round numbers.
const CSS = `
.rs-li-f{fill:var(--rs-body)}
.rs-li-far .rs-li-f{fill:var(--rs-far)}
.rs-li-lt{fill:var(--rs-light)}
.rs-li-te{fill:var(--rs-tooth)}
.rs-li-dk{fill:var(--rs-dark)}
.rs-li-mn{fill:var(--rs-mane)}
.rs-li-rf{fill:var(--rs-ruff);stroke:var(--rs-edge);stroke-width:1.3;stroke-linejoin:round}
.rs-li-mo{fill:var(--rs-mouth)}
.rs-li-to{fill:var(--rs-tongue)}
.rs-li-ey{fill:var(--rs-eye)}
.rs-li-ea{fill:var(--rs-lock)}
.rs-li-ln,.rs-li-lk,.rs-li-gr,.rs-li-tl,.rs-li-cr{fill:none;stroke-width:1.2;stroke-linecap:round}
.rs-li-ln{stroke:var(--rs-line)}
.rs-li-lk{stroke:var(--rs-lock)}
.rs-li-ed{stroke:var(--rs-edge)}
.rs-li-cr{stroke:var(--rs-far)}
.rs-li-tl{stroke:var(--rs-body);stroke-width:4.6}
.rs-li-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:13 7 4 14}
.rs-li-far .rs-li-ln{display:none}
.rs-li-c{display:none}
.rs-li-m-female .rs-li-c{display:inline}
.rs-li-m-female .rs-li-q{transform:translate(3.4px,3.4px)}
.rs-li-m-female .rs-li-mn,.rs-li-m-female .rs-li-rf,.rs-li-m-female .rs-li-hr{display:none}
.rs-li-r,.rs-li-m{transform-origin:33px 91px}
.rs-li-s{transform-origin:21.5px 78px}
.rs-li-h{transform-origin:33px 64px}
.rs-li-p{transform-origin:67px 91px}
.rs-li-e{transform-origin:60px 84.4px}
.rs-li-a{transform-origin:56.8px 66px}
.rs-li-k{transform-origin:40px 36px}
.rs-li-n{transform-origin:57px 46px}
.rs-li-o{transform-origin:62px 40px}
.rs-li-d{transform-origin:69px 36px}
.rs-li-j{transform-origin:69px 38px}
.rs-li-g{transform-origin:70px 41px;transform:scale(1,.4)}
.rs-li-cr{transform-origin:35px 50px}
.rs-li-y{transform-origin:80px 27px;transform:scaleY(0);opacity:0}
.rs-li-t0{transform:rotate(93deg)}
.rs-li-t{transform:translateX(5px) rotate(2deg)}
.rs-li-u{transform:translateX(5px) rotate(16deg)}
.rs-li-b-roar .rs-li-k{animation:rs-li-roar-k calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-n{animation:rs-li-roar-n calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-o{animation:rs-li-roar-o calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-d{animation:rs-li-roar-d calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-j{animation:rs-li-roar-j calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-g{animation:rs-li-roar-g calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-y{animation:rs-li-roar-y calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-t0{animation:rs-li-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-roar .rs-li-u{animation:rs-li-tip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-walk .rs-li-r{animation:rs-li-walk-r calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-m{animation:rs-li-walk-m calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-s{animation:rs-li-walk-s calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-h{animation:rs-li-walk-h calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-p{animation:rs-li-walk-p calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-e{animation:rs-li-walk-e calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-a{animation:rs-li-walk-a calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-far .rs-li-w{animation-delay:calc(-1s / var(--rs-speed))}
.rs-li-b-walk .rs-li-cr{animation:rs-li-walk-c calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-walk .rs-li-gr{animation:rs-li-pass calc(2s / var(--rs-speed)) linear infinite}
.rs-li-b-walk .rs-li-b{animation:rs-li-bob calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.56s / var(--rs-speed))}
.rs-li-b-walk .rs-li-n{animation:rs-li-nod calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.56s / var(--rs-speed))}
.rs-li-b-walk .rs-li-n{transform:rotate(12deg)}
.rs-li-b-walk .rs-li-d{transform:rotate(-7deg)}
.rs-li-b-walk .rs-li-t0{animation:rs-li-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-walk .rs-li-u{animation:rs-li-tip calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-yawn .rs-li-d{animation:rs-li-yawn-d calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-yawn .rs-li-j{animation:rs-li-yawn-j calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-yawn .rs-li-g{animation:rs-li-yawn-g calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-yawn .rs-li-y{animation:rs-li-yawn-y calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-li-b-yawn .rs-li-u{animation:rs-li-tip calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-li-roar-n{0%,100%{transform:translate(0,0) rotate(0)}18%,44%{transform:translate(0,1px) rotate(11deg)}25%,37%,50%,62%{transform:translate(2px,0) rotate(3deg)}69%,88%{transform:translate(1px,1px) rotate(8deg)}}
@keyframes rs-li-roar-d{0%,100%{transform:rotate(0)}10%,14%{transform:rotate(-8deg)}18%,44%,69%,75%,81%,88%{transform:rotate(-4deg)}25%,50%{transform:rotate(-19deg)}37%,62%{transform:rotate(-23deg)}72%,78%,84%{transform:rotate(-12deg)}}
@keyframes rs-li-roar-j{0%,6%,91%,100%{transform:rotate(0)}10%,14%{transform:rotate(11deg)}18%,44%,69%,75%,81%{transform:rotate(6deg)}25%,50%{transform:rotate(43deg)}37%,62%{transform:rotate(48deg)}72%,78%,84%{transform:rotate(22deg)}}
@keyframes rs-li-roar-g{0%,18%,44%,69%,75%,81%,91%,100%{transform:scale(1,.4)}25%,37%,50%,62%{transform:scale(1,1)}72%,78%,84%{transform:scale(1,.6)}}
@keyframes rs-li-roar-k{0%,75%,81%,100%{transform:scaleY(1)}18%,44%{transform:scaleY(1.05)}37%,62%{transform:scaleY(.92)}72%,78%,84%{transform:scaleY(.96)}}
@keyframes rs-li-roar-o{0%,100%{transform:rotate(0)}20%,46%,70%{transform:rotate(3deg)}28%,53%,87%{transform:rotate(-4deg)}}
@keyframes rs-li-roar-y{0%,18%,44%,69%,100%{transform:scaleY(0);opacity:0}19%,43%,45%,68%{opacity:0}21%,41%,47%,66%{opacity:1}25%,37%,50%,62%{transform:scaleY(1)}}
@keyframes rs-li-sway{0%,100%{transform:rotate(88deg)}50%{transform:rotate(100deg)}}
@keyframes rs-li-tip{0%,100%{transform:translateX(5px) rotate(20deg)}20%{transform:translateX(5px) rotate(24deg)}70%{transform:translateX(5px) rotate(10deg)}}
@keyframes rs-li-yawn-d{0%,10%,94%,100%{transform:rotate(0)}22%,76%{transform:rotate(8deg)}46%,58%{transform:rotate(-31deg)}}
@keyframes rs-li-yawn-j{0%,10%,76%,100%{transform:rotate(0)}22%{transform:rotate(6deg)}46%{transform:rotate(60deg)}58%{transform:rotate(65deg)}}
@keyframes rs-li-yawn-g{0%,22%,76%,100%{transform:skewX(0) scale(1,.4)}46%{transform:skewX(-14deg) scale(1,1.1)}58%{transform:skewX(-20deg) scale(1,1.12)}}
@keyframes rs-li-yawn-y{0%,22%,86%,100%{transform:scaleY(0);opacity:0}26%,82%{opacity:0}29%,79%{opacity:1}40%,70%{transform:scaleY(1)}}
@keyframes rs-li-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:38}}
@keyframes rs-li-bob{0%,100%{transform:translateY(.5px)}50%{transform:translateY(-.5px)}}
@keyframes rs-li-nod{0%,100%{transform:rotate(14deg)}50%{transform:rotate(11deg)}}
@keyframes rs-li-walk-r{0%,100%{transform:translate(11px,0) rotate(0)}51.5%{transform:translate(-8.5px,0) rotate(0)}60.5%{transform:translate(-12px,0) rotate(13deg)}66%{transform:translate(-14px,0) rotate(33deg)}70%{transform:translate(-14.1px,-1.3px) rotate(41deg)}74.5%{transform:translate(-11.3px,-2.6px) rotate(46deg)}78%{transform:translate(-7.7px,-3.2px) rotate(44deg)}83%{transform:translate(-1.5px,-3.3px) rotate(30deg)}89%{transform:translate(5.9px,-2.4px) rotate(9deg)}93%{transform:translate(9.5px,-1.5px) rotate(-5deg)}96.5%{transform:translate(11.2px,-.6px) rotate(-7deg)}}
@keyframes rs-li-walk-m{0%,100%{transform:rotate(-4deg)}27.5%{transform:rotate(0)}51.5%{transform:rotate(16deg)}68.5%{transform:rotate(13deg)}78%{transform:rotate(4deg)}93%{transform:rotate(15deg)}}
@keyframes rs-li-walk-s{0%,100%{transform:rotate(-19deg)}27.5%{transform:rotate(-1deg)}51.5%{transform:rotate(-2deg)}60.5%{transform:rotate(-9deg)}66%{transform:rotate(-33deg)}74.5%{transform:rotate(-45deg)}83%{transform:rotate(-43deg)}}
@keyframes rs-li-walk-h{0%,100%{transform:rotate(5deg)}51.5%{transform:rotate(-8deg)}60.5%{transform:rotate(-14deg)}80%{transform:rotate(-43deg)}89%{transform:rotate(-32deg)}93%{transform:rotate(-19deg)}96.5%{transform:rotate(3deg)}}
@keyframes rs-li-walk-c{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}80%{transform:rotate(-6deg)}}
@keyframes rs-li-walk-p{0%,100%{transform:translate(-5.2px,-4px) rotate(64deg)}6%{transform:translate(2.3px,-4px) rotate(46deg)}13.5%{transform:translate(10.8px,-2.3px) rotate(6deg)}18%{transform:translate(13.6px,-.9px) rotate(-5deg)}22%{transform:translate(13.5px,0) rotate(0)}75%{transform:translate(-6.6px,0) rotate(0)}88%{transform:translate(-11.5px,0) rotate(35deg)}90.5%{transform:translate(-11.9px,-1px) rotate(45deg)}93.5%{transform:translate(-11px,-2.3px) rotate(54deg)}96.5%{transform:translate(-8.8px,-3.3px) rotate(60deg)}}
@keyframes rs-li-walk-e{0%,100%{transform:rotate(-99deg)}6%{transform:rotate(-85deg)}13.5%{transform:rotate(-33deg)}18%,37%{transform:rotate(-10deg)}75%{transform:rotate(9deg)}88%{transform:rotate(-42deg)}93.5%{transform:rotate(-75deg)}}
@keyframes rs-li-walk-a{0%,100%{transform:rotate(49deg)}6%{transform:rotate(47deg)}9.5%{transform:rotate(39deg)}13.5%{transform:rotate(25deg)}18%{transform:rotate(-2deg)}22%{transform:rotate(-14deg)}37%{transform:rotate(0)}75%{transform:rotate(-4deg)}93.5%{transform:rotate(44deg)}}
`;

const PAW = (
  <>
    <path
      className="rs-li-f"
      d="M23.5 86C22 88 21.5 92 24.5 92H34C36.5 92 36.5 87.5 33.5 86.5C31 85.5 26 83.5 23.5 86Z"
    />
    <path className="rs-li-ln" d="M31 91V89.5M33.5 91V90" />
  </>
);

const HIND = (
  <g className="rs-li-w rs-li-r">
    {PAW}
    <g className="rs-li-w rs-li-m">
      <path
        className="rs-li-f"
        d="M18 78.5A3.5 3.5 0 0 1 25 77L29.5 86.5L24.5 91.5C22 90 19.5 82.5 18 78.5Z"
      />
      <g className="rs-li-w rs-li-s">
        <path
          className="rs-li-f"
          d="M28 61.5A5.5 5.5 0 0 1 38 66C34.5 71.5 28 74.5 25 79A3.5 3.5 0 0 1 18.5 76.5C20 71.5 25.5 67.5 28 61.5Z"
        />
        <g className="rs-li-w rs-li-h">
          <path
            className="rs-li-f rs-li-th"
            d="M17 51C17 44 25 41.5 32 43.5C39.5 46 41 54 38.5 63.5A5.5 5.5 0 0 1 28 66C22.5 63 17 57.5 17 51Z"
          />
        </g>
      </g>
    </g>
  </g>
);

const FORE = (
  <g className="rs-li-w rs-li-p">
    <g transform="translate(34)">{PAW}</g>
    <g className="rs-li-w rs-li-e">
      <path
        className="rs-li-f"
        d="M52 65.5A5 5 0 0 1 62 65C62.5 71 63 77 63.5 84.5A3.5 3.5 0 0 1 56.5 85.5C55.5 78 53 72 52 65.5Z"
      />
      <g className="rs-li-w rs-li-a">
        <path
          className="rs-li-f"
          d="M54 50C54 41 70 41 70 51C70 57 64.5 62 61.5 67.5A5 5 0 0 1 52 65C52 60 54 55 54 50Z"
        />
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g transform="translate(8.4 9.4) scale(.9)">
      <path className="rs-li-gr" d="M-3 93H105" />
      <g className="rs-li-b">
        <g transform="translate(17 45)">
          <g className="rs-li-t0">
            <path className="rs-li-tl" d="M0 0H5" />
            <g className="rs-li-t">
              <path className="rs-li-tl" d="M0 0H5" />
              <g className="rs-li-t">
                <path className="rs-li-tl" d="M0 0H5" />
                <g className="rs-li-t">
                  <path className="rs-li-tl" d="M0 0H5" />
                  <g className="rs-li-u">
                    <path className="rs-li-tl" d="M0 0H5" />
                    <g className="rs-li-u">
                      <path className="rs-li-tl" d="M0 0H5" />
                      <g className="rs-li-u">
                        <path className="rs-li-tl" d="M0 0H5" />
                        <path
                          className="rs-li-dk"
                          d="M2.5 -3C5 -5 9 -4.5 12.5 -0.5C8.5 -0 8.5 4 5 4C2 4 1 -0.5 2.5 -3Z"
                        />
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g className="rs-li-far" transform="translate(6.4 -1.4)">
        <g transform="translate(-3.6)">{HIND}</g>
        {FORE}
      </g>
      <g className="rs-li-b">
        <g className="rs-li-n">
          <path
            className="rs-li-f rs-li-c"
            d="M50 38C58 34 63 26 68 21L80 44C77 50 78 58 71 64H54Z"
          />
        </g>
        <path
          className="rs-li-f rs-li-k"
          d="M62 33C52 36 38 37 27 37C18 37 13.5 42 13.5 50C13.5 58 18 63 26 62.5C36 62 44 66 54 67C64 67 72 60 72 50C72 40 68 32 62 33Z"
        />
      </g>
      <g transform="translate(-3.6)">{HIND}</g>
      {FORE}
      <g className="rs-li-b">
        <path className="rs-li-cr" d="M34.9 51C35.4 55 35.4 58.5 34.4 62" />
        <g className="rs-li-n">
          <g className="rs-li-o">
            <path
              className="rs-li-mn"
              d="M76 17Q75 10 68 7Q68 9 66 11Q62 6 56 6Q57 9 56 12Q51 9 46 12Q48 14 48 17Q42 16 39 20Q41 22 43 25Q37 26 35 31Q38 32 40 35Q35 38 35 43Q38 44 41 46Q37 50 38 55Q41 54 44 56Q41 60 43 65Q46 63 50 64Q48 69 51 73Q54 70 58 69Q57 74 61 77Q62 72 66 69Q67 72 70 73Q70 68 73 64Q76 66 79 65Q77 61 78 56L84 44L80 24Z"
            />
            <path className="rs-li-lk rs-li-hr" d="M44 42Q44.5 49 48.5 55M55.5 60Q57 64 60.5 66" />
          </g>
          <g className="rs-li-d">
            <path
              className="rs-li-rf"
              d="M77 18Q76 12 70 11Q70 13 69 15Q66 10 60 11Q61 13 61 16Q56 13 52 17Q54 18 55 21Q49 21 47 26Q50 27 52 29Q47 32 46 37Q49 37 52 38Q47 42 48 48Q51 47 54 47Q51 52 54 57Q57 55 60 54Q59 59 64 63Q65 59 68 57Q70 61 74 62Q73 58 75 54L82 44L82 26Z"
            />
            <path className="rs-li-mo rs-li-g" d="M72 41H91Q85.5 48 80.5 57L72 49Z" />
            <g className="rs-li-j">
              <path className="rs-li-mo" d="M71 45L89.6 44Q88.5 39 87.5 36L70 35Z" />
              <path className="rs-li-to" d="M73 45C76 37.5 85 37 87 44Z" />
            </g>
            <path className="rs-li-te" d="M82.5 41L84.6 48L87 41Z" />
            <g className="rs-li-j">
              <path className="rs-li-te" d="M84.5 44L87.4 36.5L88.6 44Z" />
              <path className="rs-li-f" d="M67 37L76 41L81 43V50.5C74 50.5 67.5 48.5 65 43Z" />
              <path
                className="rs-li-lt"
                d="M78 42.4H89C92.5 42.4 92.5 47.5 89.5 48.8C86 50.3 81.5 50.6 78 50.5Q77 46.5 78 42.4Z"
              />
              <path className="rs-li-lk" d="M78.5 42.4H89.6" />
            </g>
            <path
              className="rs-li-f"
              d="M62 36C62 25 68 19 75 20.5C79 21.5 81.5 24 84 26.5L92 31C94.5 32.5 95 36 94 39C93.5 41.5 91.5 43 89.5 43C86 43 80 42.5 75.5 43C74.5 46.5 71 48 68 47C64 45.5 62 41 62 36Z"
            />
            <path
              className="rs-li-ln rs-li-ed"
              d="M75 20.5C68 19 62 25 62 36C62 41 64 45.5 68 47C70 47.5 71.5 47.5 73 46.5"
            />
            <path
              className="rs-li-lt"
              d="M84.5 34C88 33 91.5 35 94 38.5C93.5 41.5 91.5 43 89.5 43C86 43 83 42.5 79.5 42.5C78.5 39.5 80.5 35.5 84.5 34Z"
            />
            <path
              className="rs-li-lk"
              d="M91.6 41.6C90.5 42.8 87 42.5 84 42.5C82 42.5 80 42.8 78 42.2"
            />
            <path
              className="rs-li-dk"
              d="M88.5 29.5L92 31C95 32.5 95 35 94 37C91.5 36.5 88.5 34 88.5 29.5Z"
            />
            <path className="rs-li-ln rs-li-ed" d="M89.2 31.5C89.8 34 91.2 35.6 93 36.4" />
            <path
              className="rs-li-dk"
              d="M75.5 29C77 26 81.5 25.5 84.5 31.5C81.5 33 77 32.5 75.5 29Z"
            />
            <circle className="rs-li-ey" cx="79.6" cy="29.2" r="2" />
            <circle className="rs-li-dk" cx="80" cy="29.2" r="1.1" />
            <g className="rs-li-y">
              <path className="rs-li-f" d="M75 25.4H81L85.2 31.7C81.5 33.7 76.8 33 75 29.2Z" />
              <path className="rs-li-lk" d="M75 29.2C76.8 33 81.5 33.7 85.2 31.7" />
            </g>
            <g className="rs-li-q">
              <path
                className="rs-li-f"
                d="M60.5 24C57 18 60 12.5 65.5 13C70.5 13.5 72.5 19 69.5 23.5Z"
              />
              <path
                className="rs-li-ea"
                d="M63 22.5C61 18.5 62.5 15.5 65.5 15.5C68.5 16 69 19 67.5 22Z"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

/**
 * Lion spinner. You can pick a behavior (roar / walk / yawn) and a morph (male / dark-maned male / female /
 * white lion).
 */
export function LionSpinner(props: AnimalSpinnerProps<LionMorph, LionBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="lion"
      prefix="li"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
