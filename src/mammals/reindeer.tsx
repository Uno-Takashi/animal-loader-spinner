import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Reindeer (Rangifer tarandus). Spec: specs/135-reindeer/spec.md
//
// A female or a young male in midwinter, whole, from the side, facing right, at a hollow it has opened in the snow.
// The legs stand by themselves, upper piece (u), lower piece (v), pastern and hoof (w), and the trunk (k) sinks over
// them, so that a standing hoof keeps its place. Group z is the far side, e the near foreleg, the one that digs.
// Everything is drawn twice, first with a wide line: one outline, and no line at a joint. In mono the line is paper; the
// antlers have none, so that they stay whole. The inner <svg> ends at the snow: what is thrown comes out and sinks in.
// Behaviors: crater (strokes the snow away with the near forefoot, eats, raises the head) / trot (diagonal pairs of
// legs). Morphs: the brown coat and two forms of herded reindeer.

/** Species metadata. */
export const REINDEER_INFO = {
  id: "reindeer",
  group: "mammals",
  nameJa: "トナカイ",
  nameEn: "Reindeer",
  scientificName: "Rangifer tarandus",
  behaviors: [
    {
      id: "crater",
      nameJa: "雪を掘って食べる",
      nameEn: "Dig through snow to feed",
      descriptionJa:
        "前足で雪をかき出し、くぼみに鼻先を入れて食べ、頭を上げてかむ。冬のトナカイは、こうして地衣類など雪の下の食べものにありつく。",
      descriptionEn:
        "Strokes the snow away with a forefoot, puts its muzzle into the hollow and eats, then raises its head and chews. This is how reindeer get at lichens and other food under the snow in winter.",
      cycleSeconds: 6,
    },
    {
      id: "trot",
      nameJa: "トロット（速足）",
      nameEn: "Trot",
      descriptionJa:
        "首を前に伸ばして速足で進む。前足は反対側の後ろ足といっしょに動き、四本の足がすべて地面から離れる瞬間もある。",
      descriptionEn:
        "Trots with its neck stretched forward. Each forefoot moves together with the hind foot of the other side, and at moments all four feet are off the ground.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white", nameJa: "白", nameEn: "White" },
    { id: "dark", nameJa: "暗色の個体", nameEn: "Dark" },
  ],
  spec: "135-reindeer",
} as const satisfies SpeciesInfo;

/** Available morphs (coat colors). */
export type ReindeerMorph = (typeof REINDEER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ReindeerBehavior = (typeof REINDEER_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "white", "dark"] as const;
const BEHAVIORS = ["crater", "trot"] as const;

const PALETTE: Palette<
  | "body"
  | "pale"
  | "belly"
  | "leg"
  | "shade"
  | "antler"
  | "beam"
  | "dark"
  | "eye"
  | "glint"
  | "edge"
  | "snow"
  | "drift"
> = {
  color: {
    body: "#8f7a68",
    pale: "#d6c9b9",
    belly: "#e6ddd0",
    leg: "#675245",
    shade: "#4c3c33",
    antler: "#a96d42",
    beam: "#835334",
    dark: "#3a2c26",
    eye: "#1d1512",
    glint: "#ffffff",
    edge: "#68564a",
    snow: "#9db4ca",
    drift: "#e9f0f6",
  },
  mono: {
    body: "ink",
    pale: "ink",
    belly: "ink",
    leg: "ink",
    shade: "ink",
    antler: "ink",
    beam: "ink",
    dark: "ink",
    eye: "paper",
    glint: "ink",
    edge: "paper",
    snow: "ink",
    drift: "ink",
  },
  primary: "body",
  secondary: "pale",
  morphs: {
    white: {
      color: {
        body: "#ece6db",
        pale: "#fbf8f1",
        belly: "#fbf8f1",
        leg: "#e2dacd",
        shade: "#c5baaa",
        antler: "#b58b62",
        beam: "#92704e",
        dark: "#a08672",
        edge: "#8d8172",
      },
    },
    dark: {
      color: {
        body: "#4f3f36",
        pale: "#b59d85",
        belly: "#392c25",
        leg: "var(--rs-body)",
        shade: "#3d3029",
        antler: "#96714f",
        beam: "#75573c",
        dark: "#1d1512",
        edge: "#a08c78",
      },
    },
  },
};

const CSS = `
.rs-rd-f{fill:var(--rs-body)}
.rs-rd-p{fill:var(--rs-pale)}
.rs-rd-r{fill:var(--rs-belly)}
.rs-rd-l{fill:var(--rs-leg)}
.rs-rd-z .rs-rd-l,.rs-rd-z .rs-rd-up{fill:var(--rs-shade)}
.rs-rd-d{fill:var(--rs-dark)}
.rs-rd-y{fill:var(--rs-eye)}
.rs-rd-i{fill:var(--rs-glint)}
.rs-rd-a,.rs-rd-g{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-rd-a{stroke:var(--rs-antler);stroke-width:3}
.rs-rd-t{stroke-width:2.4}
.rs-rd-z .rs-rd-a{stroke:var(--rs-beam)}
.rs-rd-o{stroke:var(--rs-edge);stroke-width:2;stroke-linejoin:round}
.rs-rd-o .rs-rd-a,.rs-rd-up{stroke:none}
[data-variant=color] .rs-rd-o{stroke-width:1.5}
.rs-rd-g{stroke:var(--rs-snow);stroke-width:1.5}
.rs-rd-s{fill:var(--rs-drift);stroke:var(--rs-edge);stroke-width:1.6;paint-order:stroke}
[data-variant=color] .rs-rd-s{stroke:var(--rs-snow)}
.rs-rd-sf{display:none}
[data-variant=color] .rs-rd-b-crater .rs-rd-sf{display:inline;fill:var(--rs-drift)}
.rs-rd-q{transform:translate(1.6px,1px) scale(.93)}
.rs-rd-b-trot .rs-rd-q{transform:translate(11px,1px) scale(.93)}
.rs-rd-k{transform-origin:13.5px 57px}
.rs-rd-m{transform-origin:11px 5px}
@keyframes rs-rd-c-u{0%,10%,68%,100%{transform:translate(0,-2.4px) rotate(0deg)}12%{transform:translate(1px) rotate(-46deg)}14%,24%,34%,44%{transform:translate(3px,1px) rotate(-66deg)}15%,25%,35%{transform:translate(5.4px,3.4px) rotate(-28deg)}17%,27%,37%{transform:translate(1px,1px) rotate(-33deg)}18%,28%,38%{transform:translate(-1px) rotate(-34deg)}20%,30%,40%{transform:translate(-2.4px,1.4px) rotate(-32deg);animation-timing-function:ease-in}22%,32%,42%{transform:translate(-.5px) rotate(-56deg)}45%,62%{transform:translate(2px,-1px) rotate(-24deg)}65%{transform:translate(1px,-1px) rotate(-44deg)}}
@keyframes rs-rd-c-v{0%,10%,68%,100%{transform:rotate(13deg)}12%{transform:rotate(72deg)}14%,24%,34%,44%{transform:rotate(62deg)}15%,25%,35%{transform:rotate(9deg)}17%,27%,37%{transform:rotate(51deg)}18%,28%,38%{transform:rotate(60deg)}20%,30%,40%{transform:rotate(66deg);animation-timing-function:ease-in}22%,32%,42%{transform:rotate(80deg)}45%,62%{transform:rotate(35deg)}65%{transform:rotate(74deg)}}
@keyframes rs-rd-c-w{0%,10%,68%,100%{transform:rotate(-13deg)}12%{transform:rotate(14deg)}14%,24%,34%,44%{transform:rotate(8deg)}15%,25%,35%{transform:rotate(19deg)}17%,27%,37%{transform:rotate(12deg)}18%,28%,38%{transform:rotate(28deg)}20%,30%,40%{transform:rotate(38deg);animation-timing-function:ease-in}22%,32%,42%{transform:rotate(30deg)}45%,62%{transform:rotate(-11deg)}65%{transform:rotate(10deg)}}
.rs-rd-b-crater .rs-rd-e .rs-rd-u{transform:translate(-.5px) rotate(-56deg);animation:rs-rd-c-u calc(6s / var(--rs-speed)) linear infinite}
.rs-rd-b-crater .rs-rd-e .rs-rd-v{transform:rotate(80deg);animation:rs-rd-c-v calc(6s / var(--rs-speed)) linear infinite}
.rs-rd-b-crater .rs-rd-e .rs-rd-w{transform:rotate(30deg);animation:rs-rd-c-w calc(6s / var(--rs-speed)) linear infinite}
.rs-rd-b-crater .rs-rd-z .rs-rd-u{transform:translate(1px,-1.8px) rotate(-10deg)}
.rs-rd-b-crater .rs-rd-z .rs-rd-v{transform:rotate(19deg)}
.rs-rd-b-crater .rs-rd-z .rs-rd-w{transform:rotate(-8deg)}
@keyframes rs-rd-c-k{0%,3%,81%,100%{transform:none}10%{transform:rotate(3deg)}20%{transform:rotate(2.4deg)}26%{transform:rotate(3.2deg)}33%{transform:rotate(2.5deg)}40%,70%{transform:rotate(3.4deg)}}
.rs-rd-b-crater .rs-rd-k{transform:rotate(2.6deg);animation:rs-rd-c-k calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rd-c-n{0%,2%,100%{transform:rotate(-9deg)}13%,40%{transform:rotate(24deg)}47%,71%{transform:rotate(45deg)}52%,62%{transform:rotate(43deg)}57%{transform:rotate(46deg)}82%{transform:rotate(-11deg)}91%{transform:rotate(-7deg)}}
.rs-rd-b-crater .rs-rd-n{transform:rotate(24deg);animation:rs-rd-c-n calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rd-c-h{0%,100%{transform:rotate(29deg)}2%{transform:rotate(30deg)}13%,25%,35%{transform:rotate(42deg)}20%,30%,40%{transform:rotate(39deg)}47%,71%,91%{transform:rotate(27deg)}82%{transform:rotate(31deg)}}
.rs-rd-b-crater .rs-rd-h{transform:rotate(40deg);animation:rs-rd-c-h calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rd-c-m{0%,4%,100%{transform:rotate(9deg)}16%{transform:rotate(-30deg)}21%{transform:rotate(-22deg)}26%,40%{transform:rotate(-26deg)}48%{transform:rotate(-50deg)}72%{transform:rotate(-46deg)}83%{transform:rotate(16deg)}89%{transform:rotate(6deg)}}
.rs-rd-b-crater .rs-rd-m{transform:rotate(-22deg);animation:rs-rd-c-m calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rd-c-j{0%,50%,58%,66%,84%,92%,100%{transform:rotate(7deg)}4%,46%,54%,62%,70%,80%,88%,96%{transform:none}}
.rs-rd-b-crater .rs-rd-j{animation:rs-rd-c-j calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rd-fly{0%,20%{transform:translateY(5px)}30%{transform:translate(-8px,-3px)}44%{transform:translate(-12px,-8px)}58%{transform:translate(-14px,-9px)}72%{transform:translate(-15px,-6px)}90%,100%{transform:translate(-15px,5px)}}
@keyframes rs-rd-dig{0%,15%,45.01%,100%{opacity:0}15.01%,45%{opacity:1}}
.rs-rd-s{transform:translate(-15px,-6px)}
.rs-rd-b-crater .rs-rd-s{animation:rs-rd-fly calc(.6s / var(--rs-speed)) linear infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-rd-b-crater .rs-rd-sn{animation:rs-rd-dig calc(6s / var(--rs-speed)) linear infinite}
.rs-rd-hu{transform:rotate(24deg)}
.rs-rd-hv{transform:rotate(-48deg)}
.rs-rd-hw{transform:rotate(24deg)}
.rs-rd-z .rs-rd-hu{transform:rotate(18deg)}
.rs-rd-z .rs-rd-hw{transform:rotate(30deg)}
@keyframes rs-rd-t-u{0%,100%{transform:translate(2px) rotate(-31deg)}13%{transform:translate(1px,-1px) rotate(-22deg)}26%{transform:translate(-.5px,-1px) rotate(-8deg)}40%{transform:translate(-2px) rotate(-6deg)}50%{transform:translate(-2px,1px) rotate(7deg)}62%{transform:translate(-1px,2px) rotate(-11deg)}75%{transform:translate(.5px,2px) rotate(-51deg)}88%{transform:translate(2px,1px) rotate(-58deg)}}
.rs-rd-b-trot .rs-rd-u{transform:translate(2px,1px) rotate(-58deg);animation:rs-rd-t-u calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-u{transform:translate(-2px) rotate(-6deg)}
@keyframes rs-rd-t-v{0%,100%{transform:rotate(22deg)}13%,26%{transform:rotate(38deg)}40%{transform:rotate(55deg)}50%{transform:rotate(74deg)}62%{transform:rotate(108deg)}75%{transform:rotate(127deg)}88%{transform:rotate(60deg)}}
.rs-rd-b-trot .rs-rd-v{transform:rotate(60deg);animation:rs-rd-t-v calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-v{transform:rotate(55deg)}
@keyframes rs-rd-t-w{0%,100%{transform:rotate(10deg)}13%{transform:rotate(-16deg)}26%{transform:rotate(-30deg)}40%,62%{transform:rotate(-19deg)}50%{transform:rotate(-15deg)}75%{transform:rotate(-27deg)}88%{transform:rotate(-8deg)}}
.rs-rd-b-trot .rs-rd-w{transform:rotate(-8deg);animation:rs-rd-t-w calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-w{transform:rotate(-19deg)}
@keyframes rs-rd-t-hu{0%,100%{transform:translate(2px,-.5px) rotate(-9deg)}13%{transform:translate(1px,-1px) rotate(10deg)}26%{transform:translate(-.5px,-1px) rotate(22deg)}40%{transform:translate(-2px,-.5px) rotate(33deg)}50%{transform:translate(-2px,-.5px) rotate(54deg)}62%{transform:translate(-1px) rotate(57deg)}75%{transform:translate(.5px) rotate(35deg)}88%{transform:translate(2px,-.5px) rotate(10deg)}}
.rs-rd-b-trot .rs-rd-hu{transform:translate(-2px,-.5px) rotate(33deg);animation:rs-rd-t-hu calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-hu{transform:translate(2px,-.5px) rotate(10deg)}
@keyframes rs-rd-t-hv{0%,100%{transform:rotate(-24deg)}13%{transform:rotate(-38deg)}26%{transform:rotate(-36deg)}40%{transform:rotate(-47deg)}50%{transform:rotate(-62deg)}62%{transform:rotate(-92deg)}75%{transform:rotate(-97deg)}88%{transform:rotate(-76deg)}}
.rs-rd-b-trot .rs-rd-hv{transform:rotate(-47deg);animation:rs-rd-t-hv calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-hv{transform:rotate(-76deg)}
@keyframes rs-rd-t-hw{0%,100%{transform:rotate(33deg)}13%{transform:rotate(28deg)}26%{transform:rotate(14deg)}40%{transform:rotate(44deg)}50%{transform:rotate(66deg)}62%,75%{transform:rotate(88deg)}88%{transform:rotate(68deg)}}
.rs-rd-b-trot .rs-rd-hw{transform:rotate(44deg);animation:rs-rd-t-hw calc(1s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-z .rs-rd-hw{transform:rotate(68deg)}
.rs-rd-b-trot .rs-rd-z .rs-rd-u,.rs-rd-b-trot .rs-rd-z .rs-rd-v,.rs-rd-b-trot .rs-rd-z .rs-rd-w,.rs-rd-b-trot .rs-rd-hu,.rs-rd-b-trot .rs-rd-hv,.rs-rd-b-trot .rs-rd-hw{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-rd-b-trot .rs-rd-z .rs-rd-hu,.rs-rd-b-trot .rs-rd-z .rs-rd-hv,.rs-rd-b-trot .rs-rd-z .rs-rd-hw{animation-delay:calc(-1s / var(--rs-speed))}
@keyframes rs-rd-t-k{0%,100%{transform:translateY(-.8px)}50%{transform:translateY(-2px)}}
.rs-rd-b-trot .rs-rd-k{transform:translateY(-1.6px);animation:rs-rd-t-k calc(.5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
@keyframes rs-rd-t-n{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(-19deg)}}
.rs-rd-b-trot .rs-rd-n{transform:rotate(-20deg);animation:rs-rd-t-n calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-rd-b-trot .rs-rd-h{transform:rotate(34deg)}
@keyframes rs-rd-t-m{0%,100%{transform:rotate(34deg)}50%{transform:rotate(22deg)}}
.rs-rd-b-trot .rs-rd-m{transform:rotate(34deg);animation:rs-rd-t-m calc(.5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.1s / var(--rs-speed))}
@keyframes rs-rd-run{to{stroke-dashoffset:130}}
.rs-rd-gt{display:none}
.rs-rd-b-trot .rs-rd-gt{display:inline;stroke-dasharray:22 8 7 6 12 10;animation:rs-rd-run calc(2s / var(--rs-speed)) linear infinite}
.rs-rd-b-trot .rs-rd-gc,.rs-rd-b-trot .rs-rd-sn{display:none}
`;

const FOOT = (
  <>
    <path className="rs-rd-p" d="M-1.9 0A1.9 1.9 0 0 1 1.9 0L2.3 4H-2.3Z" />
    <path className="rs-rd-d" d="M-2.3 3.4H2.3C2.8 5 4.2 6 4.6 7.2H-3.2C-3.2 6 -2.3 5 -2.3 3.4Z" />
  </>
);
const FORE = (
  <g className="rs-rd-u">
    <path
      className="rs-rd-l"
      d="M-4.4 0H4.4C4.4 6 3 11 2.4 17.6A2.4 2.4 0 0 1 -2.4 17.6C-3 11 -4.4 6 -4.4 0Z"
    />
    <path
      className="rs-rd-p rs-rd-up"
      d="M-6.4 -2C-6.4 -9 6.4 -9 6.4 -2C6.4 3 5 6 3.4 9L1 6.6L-1.4 9.4L-4 6C-6 4 -6.4 1 -6.4 -2Z"
    />
    <g transform="translate(0 17.6)">
      <g className="rs-rd-v">
        <path
          className="rs-rd-l"
          d="M-2.3 0A2.3 2.3 0 0 1 2.3 0L1.9 11.4A1.9 1.9 0 0 1 -1.9 11.4Z"
        />
        <g transform="translate(0 11.4)">
          <g className="rs-rd-w">{FOOT}</g>
        </g>
      </g>
    </g>
  </g>
);
const HIND = (
  <g className="rs-rd-hu">
    <path
      className="rs-rd-l"
      d="M-5 4H6C5 10 3 14 2.6 20A2.6 2.6 0 0 1 -2.6 20C-3 15 -5 10 -5 4Z"
    />
    <path className="rs-rd-f" d="M-7.6 -1C-8 -11 9 -11 10 -1C10 5 5 10 2 14C-3 12 -7 6 -7.6 -1Z" />
    <g transform="translate(0 20)">
      <g className="rs-rd-hv">
        <path
          className="rs-rd-l"
          d="M-2.6 0A2.6 2.6 0 0 1 2.6 0L1.9 12.6A1.9 1.9 0 0 1 -1.9 12.6Z"
        />
        <g transform="translate(0 12.6)">
          <g className="rs-rd-hw">{FOOT}</g>
        </g>
      </g>
    </g>
  </g>
);
const ANTLER = (
  <>
    <path
      className="rs-rd-a"
      d="M0 0C-5 -2 -10 -2 -14 -6C-18 -10 -19 -15 -16 -20C-14 -24 -12 -26 -11 -30"
    />
    <path
      className="rs-rd-a rs-rd-t"
      d="M-18 -13C-21 -14 -24 -18 -24 -22M-16 -21C-18 -24 -19 -27 -18 -31M-1 0C2 -4 5 -5 8 -6C11 -8 11 -11 10 -14M5 -5C5 -8 5 -10 3 -13"
    />
  </>
);
const FAR = (
  <g className="rs-rd-z">
    <g transform="translate(18 57)">{HIND}</g>
    <g transform="translate(44.5 60)">{FORE}</g>
    <g className="rs-rd-k">
      <g transform="translate(44 55)">
        <g className="rs-rd-n">
          <g transform="translate(26 0)">
            <g className="rs-rd-h">
              <g transform="translate(3.4 -6.2) rotate(3)">{ANTLER}</g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);
const NEAR = (
  <>
    <g className="rs-rd-k">
      <g transform="translate(8.6 50.4)">
        <path className="rs-rd-p" d="M1 -3.4C-3 -5 -6 -4 -7 -1C-5 2 -3 3.4 1 3Z" />
      </g>
      <g transform="translate(44 55)">
        <g className="rs-rd-n">
          <path
            className="rs-rd-p rs-rd-m"
            d="M0 4L19 3C19 7 18 10 16 13L13.4 10.6L11 15.6L8 11.6L5 15C2 12 0 8 0 4Z"
          />
          <path
            className="rs-rd-p"
            d="M0 -8.6C9 -8 17 -7 26 -5.4A5.4 5.4 0 0 1 26 5.4C20 7 14 9 8 10.6C2 12 -6 12 -8 8V-3Z"
          />
          <g transform="translate(26 0)">
            <g className="rs-rd-h">
              <path
                className="rs-rd-p rs-rd-j"
                d="M0 2L18.6 3C19.4 6 17 7.6 14 7.4C9 7.4 5 9 1 7.6Z"
              />
              <path
                className="rs-rd-f"
                d="M-5 -1C-5 -6 0 -7 4 -6.4C9 -5.6 14 -4.4 18 -3.8C21.4 -3.4 22.4 -.8 21.8 1.8C21 4.4 19 5 16 4.6C11 4.4 8 7 3 7C-2 7 -5 4 -5 -1Z"
              />
              <path
                className="rs-rd-d"
                d="M12 -5L18 -3.8C21.4 -3.4 22.4 -.8 21.8 1.8C21 4 20 4 19 4.5C17 4 18 1 17 -1C16 -2 14 -3 12 -5Z"
              />
              <path className="rs-rd-l" d="M-1 -4C-4 -6 -10 -5 -13 -1C-10 2 -5 2 -1 -1Z" />
              <circle className="rs-rd-y" cx="6.6" cy="-1.8" r="1.9" />
              <circle className="rs-rd-i" cx="7.2" cy="-2.4" r=".6" />
              <g transform="translate(1.4 -6) rotate(-8)">{ANTLER}</g>
            </g>
          </g>
        </g>
      </g>
      <path
        className="rs-rd-f"
        d="M5 56C4 49 8 45 14 45C21 45 28 48 37 47L47 56V67C45 70.6 40 70.6 33 70.6C26 70.6 20 69 14 67.4C8 66 6 62 5 56Z"
      />
      <path
        className="rs-rd-r"
        d="M13 67C22 66 32 68 48 67.4C45 70.6 40 70.6 33 70.6C26 70.6 20 69 13 67Z"
      />
      <path className="rs-rd-l" d="M15 63C26 62 36 65 49 64L48 68C36 69 24 68 15 63Z" />
      <path
        className="rs-rd-p"
        d="M34 47.4L44 46.4C49 46.4 52 50 52 56C52 61 51 64 49 67L42 66.4L40 62L36 61L38 57L33 55L36 51Z"
      />
    </g>
    <g transform="translate(13.5 57)">{HIND}</g>
  </>
);
const ARM = (
  <g className="rs-rd-e" transform="translate(45 60.5)">
    {FORE}
  </g>
);

const SNOW = <path className="rs-rd-s" d="M-2.6 .6L-1.6 -1.3L.8 -1.8L2.6 -.2L1.8 1.6L-.8 1.9Z" />;

const ART = (
  <g className="rs-rd-q">
    <path
      className="rs-rd-sf"
      d="M-1 94.6H26L28.6 92.2L31.6 91.4L34 92.4L37 94L41 94.6H56.4L59 98H75L78.6 95.4L81 94.6H98C99 104 82 103 74 104S56 100 48 102S20 104 12 101S-2 99 -1 94.6Z"
    />
    <path
      className="rs-rd-g rs-rd-gc"
      d="M-.8 94.6H3M7 94.6H26L28.6 92.2L31.6 91.4L34 92.4L37 94L41 94.6H56.4L59 98H75L78.6 95.4L81 94.6H91M95 94.6H98"
    />
    <path className="rs-rd-g rs-rd-gt" d="M-20 94.6H120" />
    <g className="rs-rd-o">{FAR}</g>
    {FAR}
    <g className="rs-rd-o">{NEAR}</g>
    {NEAR}
    <svg className="rs-rd-sn" width="100" height="94.2">
      <g transform="translate(45 94) scale(1.2 1)">{SNOW}</g>
      <g transform="translate(44 94) scale(.9 1.4)">{SNOW}</g>
      <g transform="translate(42 95) scale(.6 .9)">{SNOW}</g>
      <g transform="translate(38 94) scale(.8 .6)">{SNOW}</g>
    </svg>
    <g className="rs-rd-o">{ARM}</g>
    {ARM}
  </g>
);

/** Reindeer spinner. */
export function ReindeerSpinner(props: AnimalSpinnerProps<ReindeerMorph, ReindeerBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="reindeer"
      prefix="rd"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
