import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Chimpanzee (Pan troglodytes). Spec: specs/107-chimpanzee/spec.md
//
// The body from its right side, the face turned to the viewer, so that both ears stand out. A limb hangs straight down
// from (0,0) and is bent by its joints; the near ones are drawn twice, the first time as the edge around them.
// Behaviors: termite-fish (sits at a mound; the arm turns at its joints, the stem once more between the fingers) and
// knuckle-walk (each limb runs the same keyframes with its own delay). Morphs: adult and infant (pale face, white tuft).
// The inner <svg> is a clip that ends at the lips: what the stem carries above them is in the mouth, whose line is drawn
// again on top.

/** Species metadata. */
export const CHIMPANZEE_INFO = {
  id: "chimpanzee",
  group: "mammals",
  nameJa: "チンパンジー",
  nameEn: "Chimpanzee",
  scientificName: "Pan troglodytes",
  behaviors: [
    {
      id: "termite-fish",
      nameJa: "シロアリ釣り",
      nameEn: "Termite fishing",
      descriptionJa:
        "シロアリの塚の穴に細い茎を差し入れ、シロアリのついた茎を引き抜き、唇でシロアリをつまみ取って食べる。",
      descriptionEn:
        "Slips a thin stem into a hole in a termite mound, draws it out with termites on it, and picks the termites off with the lips.",
      cycleSeconds: 5,
    },
    {
      id: "knuckle-walk",
      nameJa: "ナックルウォーク",
      nameEn: "Knuckle-walking",
      descriptionJa: "手の指を曲げ、指の中ほどの節の背で体重を支えながら、四つ足で歩く。",
      descriptionEn:
        "Walks on all fours with the fingers bent, bearing weight on the backs of their middle segments.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "おとな", nameEn: "Adult" },
    { id: "infant", nameJa: "赤ちゃん", nameEn: "Infant" },
  ],
  spec: "107-chimpanzee",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ChimpanzeeMorph = (typeof CHIMPANZEE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ChimpanzeeBehavior = (typeof CHIMPANZEE_INFO)["behaviors"][number]["id"];

const MORPHS = ["adult", "infant"] as const;
const BEHAVIORS = ["termite-fish", "knuckle-walk"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "skin"
  | "muzzle"
  | "ear"
  | "rim"
  | "hand"
  | "line"
  | "eye"
  | "glint"
  | "tuft"
  | "stem"
  | "termite"
  | "mound"
  | "clay"
  | "earth"
> = {
  color: {
    body: "#574c46",
    far: "#433a35",
    edge: "#2c2522",
    skin: "#a67f6a",
    muzzle: "#bb9784",
    ear: "var(--rs-muzzle)",
    rim: "var(--rs-line)",
    hand: "#7f655a",
    line: "#4d352b",
    eye: "#2a1a14",
    glint: "#fff4e6",
    tuft: "#f6f1ea",
    stem: "#cbb24a",
    termite: "#eaa45c",
    mound: "#b9744a",
    clay: "var(--rs-mound)",
    earth: "#8d5433",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "paper",
    skin: "ink",
    muzzle: "ink",
    ear: "paper",
    rim: "ink",
    hand: "ink",
    line: "paper",
    eye: "paper",
    glint: "ink",
    tuft: "paper",
    stem: "ink",
    termite: "ink",
    mound: "ink",
    clay: "paper",
    earth: "ink",
  },
  primary: "body",
  secondary: "skin",
  morphs: {
    infant: {
      color: {
        skin: "#eec3a6",
        muzzle: "#f7d9c2",
        hand: "#d8a88d",
        line: "#99654e",
      },
    },
  },
};

const CSS = `
.rs-cp-f{fill:var(--rs-body)}
.rs-cp-far .rs-cp-f{fill:var(--rs-far)}
.rs-cp-k{fill:var(--rs-hand)}
.rs-cp-s{fill:var(--rs-skin)}
.rs-cp-ea{fill:var(--rs-ear);stroke:var(--rs-rim);stroke-width:1.8}
.rs-cp-ec{stroke:var(--rs-rim);stroke-width:1.6}
.rs-cp-m{fill:var(--rs-muzzle)}
.rs-cp-e{fill:var(--rs-eye)}
.rs-cp-gl{fill:var(--rs-glint)}
.rs-cp-tu{fill:var(--rs-tuft);transform:translate(5.6px,79px)}
.rs-cp-b-knuckle-walk .rs-cp-tu{transform:translate(14px,42px)}
.rs-cp-l,.rs-cp-ec,.rs-cp-br,.rs-cp-ou path,.rs-cp-sm,.rs-cp-g,.rs-cp-fi,.rs-cp-te,.rs-cp-hl{fill:none}
.rs-cp-a{stroke-linecap:round;stroke-linejoin:round}
.rs-cp-l{stroke:var(--rs-line);stroke-width:1.4}
.rs-cp-br{stroke:var(--rs-line);stroke-width:2.6}
.rs-cp-kl{stroke-width:1}
.rs-cp-ou path{stroke:var(--rs-edge);stroke-width:2.8}
.rs-cp-tr{stroke:var(--rs-edge);stroke-width:1.4}
.rs-cp-sm{stroke:var(--rs-stem);stroke-width:2.2}
.rs-cp-hs{stroke:var(--rs-edge);stroke-width:4.2}
.rs-cp-te{stroke:var(--rs-termite);stroke-width:2.6}
.rs-cp-g{stroke:var(--rs-earth);stroke-width:1.6;stroke-dasharray:9 8 4 8 6 7}
.rs-cp-mo{fill:var(--rs-clay);stroke:var(--rs-mound);stroke-width:1.6}
.rs-cp-hl{stroke:var(--rs-earth);stroke-width:2}
.rs-cp-ho{fill:var(--rs-earth)}
.rs-cp-fi{stroke:var(--rs-hand);stroke-width:2.7}
.rs-cp-fh{stroke:var(--rs-edge);stroke-width:4.6}
.rs-cp-tu,.rs-cp-g,.rs-cp-tw,.rs-cp-b-knuckle-walk .rs-cp-ts,.rs-cp-b-knuckle-walk .rs-cp-fish,.rs-cp-b-termite-fish .rs-cp-ha,.rs-cp-b-termite-fish .rs-cp-sf{display:none}
.rs-cp-m-infant .rs-cp-tu,.rs-cp-b-knuckle-walk .rs-cp-g,.rs-cp-b-knuckle-walk .rs-cp-tw{display:inline}
.rs-cp-up,.rs-cp-th,.rs-cp-st{transform-origin:0px 0px}
.rs-cp-fo{transform-origin:0px 26.5px}
.rs-cp-ha,.rs-cp-hd{transform-origin:0px 51px}
.rs-cp-sh{transform-origin:0px 24px}
.rs-cp-an{transform-origin:0px 46.5px}
.rs-cp-h{transform-origin:40px 44px;transform:rotate(3deg)}
.rs-cp-t{transform-origin:16px 90px;transform:rotate(3deg)}
.rs-cp-hp{transform:translate(6.5px,2.8px) scale(.86)}
.rs-cp-sn{transform:translate(25px,46px)}
.rs-cp-hn{transform:translate(24px,78px)}
.rs-cp-hf{transform:translate(30px,77px)}
.rs-cp-th{transform:rotate(-119deg)}
.rs-cp-sh{transform:rotate(139deg)}
.rs-cp-an{transform:rotate(-20deg)}
.rs-cp-up{transform:rotate(-24deg)}
.rs-cp-fo{transform:rotate(-100deg)}
.rs-cp-st{transform:rotate(25deg)}
.rs-cp-hd{transform:rotate(116deg)}
.rs-cp-te{opacity:0}
.rs-cp-b-termite-fish .rs-cp-hd{animation:rs-cp-f-hd calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cp-b-termite-fish .rs-cp-st{animation:rs-cp-f-st calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cp-b-termite-fish .rs-cp-sn .rs-cp-up{animation:rs-cp-f-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cp-b-termite-fish .rs-cp-sn .rs-cp-fo{animation:rs-cp-f-fo calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cp-b-termite-fish .rs-cp-t,.rs-cp-b-termite-fish .rs-cp-h{animation:rs-cp-f-t calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cp-b-termite-fish .rs-cp-te{animation:rs-cp-f-te calc(5s / var(--rs-speed)) linear infinite}
.rs-cp-b-knuckle-walk .rs-cp-t{transform-origin:26px 45px;transform:none;animation:rs-cp-pitch calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.9s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-r{animation:rs-cp-bob calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-h{transform:none;animation:rs-cp-pitch calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.65s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-hp{transform:translate(33px,4px) scale(.86)}
.rs-cp-b-knuckle-walk .rs-cp-sn{transform:translate(65px,35px)}
.rs-cp-b-knuckle-walk .rs-cp-sf{transform:translate(69px,35px)}
.rs-cp-b-knuckle-walk .rs-cp-hn{transform:translate(26px,45px)}
.rs-cp-b-knuckle-walk .rs-cp-hf{transform:translate(30px,45px)}
.rs-cp-b-knuckle-walk .rs-cp-up{transform:rotate(27deg);animation:rs-cp-wu calc(2s / var(--rs-speed)) linear infinite;animation-delay:calc(-.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-fo{transform:rotate(-35deg);animation:rs-cp-wf calc(2s / var(--rs-speed)) linear infinite;animation-delay:calc(-.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-ha{transform:rotate(14deg);animation:rs-cp-wh calc(2s / var(--rs-speed)) linear infinite;animation-delay:calc(-.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-th{transform:rotate(-30deg);animation:rs-cp-wt calc(2s / var(--rs-speed)) linear infinite}
.rs-cp-b-knuckle-walk .rs-cp-sh{transform:rotate(45deg);animation:rs-cp-ws calc(2s / var(--rs-speed)) linear infinite}
.rs-cp-b-knuckle-walk .rs-cp-an{transform:rotate(-15deg);animation:rs-cp-wa calc(2s / var(--rs-speed)) linear infinite}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-up{transform:rotate(1deg);animation-delay:calc(-1.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-fo{transform:rotate(-29deg);animation-delay:calc(-1.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-ha{transform:rotate(21deg);animation-delay:calc(-1.84s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-th{transform:rotate(-4deg);animation-delay:calc(-1s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-sh{transform:rotate(47deg);animation-delay:calc(-1s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-far .rs-cp-an{transform:rotate(-33deg);animation-delay:calc(-1s / var(--rs-speed))}
.rs-cp-b-knuckle-walk .rs-cp-g{animation:rs-cp-go calc(2s / var(--rs-speed)) linear infinite}
@keyframes rs-cp-wu{0%,100%{transform:rotate(-2deg)}10%{transform:rotate(7deg)}20%{transform:rotate(13deg)}45%{transform:rotate(24deg)}55%,70%{transform:rotate(28deg)}75%{transform:rotate(39deg)}80%{transform:rotate(41deg)}85%{transform:rotate(36deg)}95%{transform:rotate(12deg)}}
@keyframes rs-cp-wf{0%,100%{transform:rotate(-24deg)}10%,55%{transform:rotate(-36deg)}20%{transform:rotate(-40deg)}45%{transform:rotate(-37deg)}70%{transform:rotate(-25deg)}75%,95%{transform:rotate(-50deg)}80%{transform:rotate(-66deg)}85%{transform:rotate(-72deg)}}
@keyframes rs-cp-wh{0%,100%{transform:rotate(20deg)}10%{transform:rotate(25deg)}20%{transform:rotate(23deg)}45%{transform:rotate(18deg)}55%{transform:rotate(14deg)}70%{transform:rotate(5deg)}75%{transform:rotate(42deg)}80%{transform:rotate(75deg)}85%{transform:rotate(88deg)}95%{transform:rotate(48deg)}}
@keyframes rs-cp-wt{0%,100%{transform:rotate(-34deg)}16%{transform:rotate(-30deg)}56%{transform:rotate(-2deg)}64%{transform:rotate(-7deg)}68%{transform:rotate(-13deg)}76%{transform:rotate(-25deg)}84%{transform:rotate(-41deg)}88%{transform:rotate(-45deg)}92%{transform:rotate(-44deg)}}
@keyframes rs-cp-ws{0%,100%{transform:rotate(40deg)}16%{transform:rotate(50deg)}56%{transform:rotate(39deg)}64%{transform:rotate(56deg)}68%{transform:rotate(68deg)}76%{transform:rotate(85deg)}84%{transform:rotate(90deg)}88%{transform:rotate(82deg)}92%{transform:rotate(69deg)}}
@keyframes rs-cp-wa{0%,100%{transform:rotate(-6deg)}16%{transform:rotate(-20deg)}56%{transform:rotate(-38deg)}64%,92%{transform:rotate(-34deg)}68%{transform:rotate(-25deg)}76%{transform:rotate(-36deg)}84%{transform:rotate(-44deg)}88%{transform:rotate(-43deg)}}
@keyframes rs-cp-f-up{0%,16%,100%{transform:rotate(-24deg)}8%,24%{transform:rotate(-16deg)}32%{transform:rotate(-24deg);animation-timing-function:ease-in}36%{transform:rotate(-16deg);animation-timing-function:linear}40%{transform:rotate(0deg);animation-timing-function:linear}44%{transform:rotate(27deg);animation-timing-function:ease-out}46%{transform:rotate(35deg);animation-timing-function:ease-in}48%{transform:rotate(31deg);animation-timing-function:ease-out}52%{transform:rotate(24deg)}60%{transform:rotate(-6deg);animation-timing-function:ease-in}67%{transform:rotate(9deg);animation-timing-function:ease-out}75%{transform:rotate(25deg);animation-timing-function:ease-in}78%{transform:rotate(32deg);animation-timing-function:ease-out}80%{transform:rotate(35deg);animation-timing-function:ease-in}82%{transform:rotate(26deg);animation-timing-function:linear}86%{transform:rotate(-4deg);animation-timing-function:linear}92%{transform:rotate(-15deg);animation-timing-function:ease-out}}
@keyframes rs-cp-f-fo{0%,16%,100%{transform:rotate(-100deg)}8%,24%{transform:rotate(-113deg)}32%{transform:rotate(-100deg);animation-timing-function:ease-in}36%{transform:rotate(-111deg);animation-timing-function:linear}40%,46%{transform:rotate(-128deg);animation-timing-function:ease-out}52%,60%{transform:rotate(-121deg);animation-timing-function:ease-in}67%,75%{transform:rotate(-123deg);animation-timing-function:ease-in}80%,86%{transform:rotate(-127deg);animation-timing-function:linear}92%{transform:rotate(-113deg);animation-timing-function:ease-out}}
@keyframes rs-cp-f-hd{0%,16%,100%{transform:rotate(116deg)}8%,24%{transform:rotate(122deg)}32%{transform:rotate(116deg);animation-timing-function:ease-in}36%{transform:rotate(117deg);animation-timing-function:linear}40%{transform:rotate(116deg);animation-timing-function:linear}44%{transform:rotate(76deg);animation-timing-function:ease-out}48%{transform:rotate(53deg);animation-timing-function:ease-out}52%{transform:rotate(52deg)}60%{transform:rotate(72deg);animation-timing-function:ease-in}67%{transform:rotate(64deg);animation-timing-function:ease-out}75%,78%{transform:rotate(53deg);animation-timing-function:ease-in}82%{transform:rotate(76deg);animation-timing-function:linear}86%{transform:rotate(122deg);animation-timing-function:linear}92%{transform:rotate(119deg);animation-timing-function:ease-out}}
@keyframes rs-cp-f-st{0%,100%{transform:rotate(25deg)}36%{transform:rotate(25deg);animation-timing-function:linear}40%,86%{transform:rotate(24deg);animation-timing-function:linear}46%{transform:rotate(3deg);animation-timing-function:ease-out}52%{transform:rotate(-9deg)}60%{transform:rotate(1deg);animation-timing-function:ease-in}67%{transform:rotate(-4deg);animation-timing-function:ease-out}75%{transform:rotate(-8deg);animation-timing-function:ease-in}80%{transform:rotate(3deg);animation-timing-function:linear}92%{transform:rotate(25deg);animation-timing-function:ease-out}}
@keyframes rs-cp-f-t{0%,16%,32%,100%{transform:rotate(3deg)}8%,24%{transform:rotate(1.8deg)}52%{transform:rotate(0deg);animation-timing-function:linear}75%{transform:rotate(0deg)}}
@keyframes rs-cp-f-te{0%,32%{opacity:0}32.01%,60%{opacity:1}60.01%,100%{opacity:0}}
@keyframes rs-cp-bob{0%,100%{transform:translateY(-.7px)}50%{transform:translateY(.7px)}}
@keyframes rs-cp-pitch{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes rs-cp-go{0%{stroke-dashoffset:0}100%{stroke-dashoffset:42}}
`;

const ARM = (
  <g className="rs-cp-up">
    <circle className="rs-cp-f" cx="0" cy="-1.5" r="8" />
    <path className="rs-cp-f" d="M-7.5 1A7.5 7.5 0 0 1 7.5 1L5.4 26.5A5.4 5.4 0 0 1 -5.4 26.5Z" />
    <g className="rs-cp-fo">
      <g className="rs-cp-ha">
        <path
          className="rs-cp-k"
          d="M-3.9 51A3.9 3.9 0 0 1 3.9 51Q6.2 53.6 6.6 56.8Q6.8 61 3 61H-4Q-6.8 60.8 -6.4 58.4Q-5.8 56.8 -4 57.2L-1.6 57.8Q-3.6 55 -3.9 51Z"
        />
        <path className="rs-cp-l rs-cp-kl" d="M-1.6 57.8L2 58.1Q3.6 57.8 3.2 54.8" />
      </g>
      <path
        className="rs-cp-f"
        d="M-5.4 26.5A5.4 5.4 0 0 1 5.4 26.5C5.8 35 5 44.5 4.2 51Q0 52.6 -4.2 51C-5.4 44.5 -6 35 -5.4 26.5Z"
      />
    </g>
  </g>
);

const LEG = (
  <g className="rs-cp-th">
    <circle className="rs-cp-f" cx="-1" cy="0" r="11.4" />
    <g className="rs-cp-sh">
      <g className="rs-cp-an">
        <path
          className="rs-cp-k"
          d="M-4.6 46.5A4.6 4.6 0 0 1 4.6 46.5C7.4 48.2 12 46.6 15.2 48.1Q19.6 50.5 14.8 52H-3.4Q-7 52 -5.8 48.8Z"
        />
        <path className="rs-cp-l rs-cp-kl" d="M14.6 51.5V49.9M11.8 51.5V49.5" />
      </g>
      <path
        className="rs-cp-f"
        d="M-6.8 24A6.8 6.8 0 0 1 6.8 24C7 31 5.4 39 4.8 46.1Q0 48.1 -4.8 46.1C-6 39 -7.6 31 -6.8 24Z"
      />
    </g>
    <path className="rs-cp-f" d="M-10 1A10 10 0 0 1 10 1L6.8 24A6.8 6.8 0 0 1 -6.8 24Z" />
  </g>
);

const ART = (
  <g className="rs-cp-a">
    <path className="rs-cp-g" d="M-4 94.2H108" />
    <g className="rs-cp-r">
      <g className="rs-cp-far">
        <g className="rs-cp-hf">{LEG}</g>
        <g className="rs-cp-t">
          <g className="rs-cp-sf">{ARM}</g>
        </g>
      </g>
      <g className="rs-cp-t">
        <path
          className="rs-cp-f rs-cp-tr rs-cp-ts"
          d="M6 87C2 78 3 62 8 52C13 41 21 33 31 31L46 40C50 50 48 62 44 74L40 88Q38 93 30 93H14Q8 93 6 87Z"
        />
        <path
          className="rs-cp-f rs-cp-tr rs-cp-tw"
          d="M13 46C12 37 17 32 25 30C36 27 47 20 60 19C70 19 78 25 79 34C79 44 72 51 62 52C52 53 43 57 33 57C22 58 14 55 13 46Z"
        />
      </g>
      <g className="rs-cp-hn">
        <g className="rs-cp-ou">{LEG}</g>
        {LEG}
      </g>
      <g className="rs-cp-t">
        <path
          className="rs-cp-tu rs-cp-tr"
          d="M4 -4Q-1 -5 -3 -3L-2 -2Q-4 -1 -4 1H-2Q-3 2 -2 4Q1 5 4 3Q5 0 4 -4Z"
        />
        <g className="rs-cp-sn">
          <g className="rs-cp-ou">{ARM}</g>
          {ARM}
        </g>
        <g className="rs-cp-hp">
          <g className="rs-cp-h">
            <circle className="rs-cp-ea" cx="67" cy="19" r="5.2" />
            <path className="rs-cp-ec" d="M66.4 16.8Q69.2 18 68 21" />
            <path
              className="rs-cp-f rs-cp-tr"
              d="M56 44C46 48 36 46 31 39C24 30 26 11 46 7.5C58 6 66 12 66.5 22Q66.6 28 64 33"
            />
            <circle className="rs-cp-ea" cx="31.5" cy="24" r="8.4" />
            <path className="rs-cp-ec" d="M34.8 19.8Q28.6 19.6 29.4 27.2" />
            <path
              className="rs-cp-s"
              d="M43 18C46 13 52 15 55 16.5C58 14 64 14 65 18Q66 24 67 27C71 30 73 34 71 38C70 44 61 47 54 45C46 43 44 37 45 31C46 27 42 23 43 18Z"
            />
            <path
              className="rs-cp-m"
              d="M52 29C56 25 63 25 67 27C71.6 30 73.6 34.6 71.8 38.6C69.6 44.6 61 47.4 54 45C48 43 47 34 52 29Z"
            />
            <path className="rs-cp-br" d="M44.5 19.5Q49 15 55.5 18.8Q61 15.5 64.5 18.5" />
            <circle className="rs-cp-e" cx="50.5" cy="22.8" r="1.9" />
            <circle className="rs-cp-e" cx="61.5" cy="22.4" r="1.8" />
            <circle className="rs-cp-gl" cx="51.2" cy="22.2" r=".7" />
            <circle className="rs-cp-gl" cx="62.2" cy="21.8" r=".7" />
            <path
              className="rs-cp-l"
              d="M59 29.5C59.5 28 61 28 61.7 29.3M63.5 29C64 27.8 65.5 28 65.7 29M50.5 37.8Q60 40.2 71.2 36.8"
            />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-cp-fish">
      <ellipse className="rs-cp-ho" cx="84.6" cy="63" rx="2.6" ry="3.6" />
      <svg x="0" y="35.8" width="100" height="64.2" viewBox="0 35.8 100 64.2">
        <g className="rs-cp-t">
          <g className="rs-cp-sn">
            <g className="rs-cp-up">
              <g className="rs-cp-fo">
                <g className="rs-cp-hd">
                  <g transform="translate(8.6 49.8)">
                    <path
                      className="rs-cp-fi rs-cp-fh"
                      d="M.5 -.2C4 -.4 6.6 .8 6 4.2M0 3C3 3 4.9 4.4 4 7.4M-1.5 6C.8 6.3 2.3 7.6 1.2 10.2"
                    />
                    <path
                      className="rs-cp-k rs-cp-tr"
                      d="M-9 -3C-7 -5 -3 -5 0 -4L2 0Q2 6 -1.5 7.6C-5 7.6 -8 6 -9 5Z"
                    />
                    <path
                      className="rs-cp-fi"
                      d="M.5 -.2C4 -.4 6.6 .8 6 4.2M0 3C3 3 4.9 4.4 4 7.4M-1.5 6C.8 6.3 2.3 7.6 1.2 10.2"
                    />
                    <circle className="rs-cp-f" cx="-9.4" cy="1.2" r="4.4" />
                    <g className="rs-cp-st">
                      <path className="rs-cp-sm rs-cp-hs" d="M-8 0H30" />
                      <path className="rs-cp-sm" d="M-8 0H30" />
                      <g className="rs-cp-te">
                        <path className="rs-cp-hs" d="M26.8 -1.9h1.9M23.4 1.9h1.9M20 -1.9h1.9" />
                        <path className="rs-cp-sm" d="M18 0H29" />
                        <path d="M26.8 -1.9h1.9M23.4 1.9h1.9M20 -1.9h1.9" />
                        <path className="rs-cp-hl" d="M25.8 -1.6h.1M22.4 1.6h.1M19 -1.6h.1" />
                      </g>
                    </g>
                    <path className="rs-cp-fi rs-cp-fh" d="M-1 -2.9C3 -4 7.8 -3.6 8.4 .4" />
                    <path className="rs-cp-fi" d="M-4 -2.8L-1 -2.9C3 -4 7.8 -3.6 8.4 .4" />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
      <g className="rs-cp-t">
        <g className="rs-cp-hp">
          <g className="rs-cp-h">
            <path className="rs-cp-l" d="M50.5 37.8Q60 40.2 71.2 36.8" />
          </g>
        </g>
      </g>
      <path
        className="rs-cp-mo"
        d="M70 93.4Q71 86 75 83Q75 74 79 70L83 66.6Q86.8 63 83 59.4Q78 47 83 38T88 38Q87 10 92 12T96 31Q100 39 98 48T98 66Q99.6 80 98.6 93.4Z"
      />
      <path
        className="rs-cp-hl"
        d="M92 24q-1 8 0 15M89 49q-1 8 0 15M82 77q1 5-1 8M92 73q-1 8 0 12"
      />
    </g>
  </g>
);

/** Chimpanzee spinner. You can pick a behavior (termite fishing / knuckle-walking) and an age. */
export function ChimpanzeeSpinner(props: AnimalSpinnerProps<ChimpanzeeMorph, ChimpanzeeBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="chimpanzee"
      prefix="cp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
