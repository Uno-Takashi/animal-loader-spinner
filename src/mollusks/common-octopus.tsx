import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Common octopus (Octopus vulgaris). Spec: specs/061-common-octopus/spec.md
//
// Seen from the side. Behaviors: jet (the mantle leads to the upper right, the eight arms open and stream
// behind) / camouflage (sitting on the bottom, it takes the color of the ground and raises its skin).
// Morphs: states of one animal, normal, pale and dark. The outline is the same for all.

/** Species metadata. */
export const COMMON_OCTOPUS_INFO = {
  id: "common-octopus",
  group: "mollusks",
  nameJa: "チチュウカイマダコ",
  nameEn: "Common octopus",
  scientificName: "Octopus vulgaris",
  behaviors: [
    {
      id: "jet",
      nameJa: "ジェット推進",
      nameEn: "Jet",
      descriptionJa:
        "外套膜にためた水を漏斗から勢いよく吹き出し、外套膜の側を先にして泳ぐ。8本の腕は後ろになびく。",
      descriptionEn:
        "Forces water out of its mantle through the funnel and swims mantle first, with its eight arms trailing behind.",
      cycleSeconds: 3,
    },
    {
      id: "camouflage",
      nameJa: "カモフラージュ",
      nameEn: "Camouflage",
      descriptionJa:
        "海底でじっとしたまま、近くにあるものに似た色と模様になる。皮膚の小さな突起も立てる。",
      descriptionEn:
        "Stays still on the bottom and takes on colors and patterns of things near it. It also raises small bumps (papillae) on its skin.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "pale", nameJa: "淡色", nameEn: "Pale" },
    { id: "dark", nameJa: "暗色", nameEn: "Dark" },
  ],
  spec: "061-common-octopus",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CommonOctopusMorph = (typeof COMMON_OCTOPUS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CommonOctopusBehavior = (typeof COMMON_OCTOPUS_INFO)["behaviors"][number]["id"];
const MORPHS = ["normal", "pale", "dark"] as const;
const BEHAVIORS = ["jet", "camouflage"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "spot"
  | "sucker"
  | "eye"
  | "pupil"
  | "camo"
  | "dusk"
  | "glint"
  | "shade"
  | "bar"
  | "rock"
  | "water",
  CommonOctopusMorph
> = {
  color: {
    body: "#cf6a4a",
    far: "#a34a36",
    spot: "#e59a78",
    sucker: "#f6d3bd",
    glint: "#fff8ea",
    eye: "#f3dd9a",
    pupil: "#2b1713",
    camo: "#a99566",
    dusk: "#857249",
    shade: "#75623e",
    bar: "#75623e",
    rock: "#a99566",
    water: "#8fbfd6",
  },
  mono: {
    body: "ink",
    far: "ink",
    spot: "paper",
    sucker: "paper",
    glint: "paper",
    eye: "paper",
    pupil: "ink",
    camo: "ink",
    dusk: "ink",
    shade: "paper",
    bar: "ink",
    rock: "ink",
    water: "ink",
  },
  primary: "body",
  secondary: "sucker",
  morphs: {
    pale: {
      color: {
        body: "#c9b3a4",
        far: "#98827a",
        spot: "#e6d9cd",
        sucker: "#f3e9df",
      },
    },
    dark: {
      color: {
        body: "#963f3f",
        far: "#6d2f37",
        spot: "#bd6b63",
        sucker: "#dba99a",
      },
    },
  },
};

// Everything on the animal is drawn with the mantle towards +x and the arms towards -x, around the place where
// they meet. An arm is one piece drawn ten times, each smaller than the one before and turned (q) on it; the
// upper arms are mirrored, so that a positive angle always turns outward and the suckers face inward.
// Angles of an arm: o, c, t when open (root, near and far pieces), s when streaming, with w the wave that runs
// down it, g, h, u on the bottom.
const CSS = `
.rs-oc-bo{fill:var(--rs-body)}
.rs-oc-fa .rs-oc-bo{fill:var(--rs-far)}
.rs-oc-sp{fill:var(--rs-spot)}
.rs-oc-su{fill:var(--rs-sucker)}
.rs-oc-fu{fill:var(--rs-far)}
.rs-oc-ey{fill:var(--rs-eye)}
.rs-oc-pu{fill:var(--rs-pupil);transform:rotate(32deg)}
.rs-oc-op{fill:var(--rs-pupil)}
.rs-oc-gl{fill:var(--rs-glint)}
.rs-oc-mo{fill:var(--rs-shade);transform:scale(0)}
.rs-oc-a .rs-oc-mo{fill:var(--rs-bar);transform-origin:4px 4.6px}
.rs-oc-wa,.rs-oc-je{fill:none;stroke:var(--rs-water);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:9 21}
.rs-oc-je{stroke-width:2.4;stroke-dasharray:14 45;stroke-dashoffset:15}
.rs-oc-ro{fill:var(--rs-rock);display:none}
.rs-oc-sl{display:none}
[data-variant=color] .rs-oc-sl{display:block}
.rs-oc-fa .rs-oc-su,.rs-oc-fa .rs-oc-mo,.rs-oc-b-camouflage .rs-oc-wa,.rs-oc-b-camouflage .rs-oc-we,.rs-oc-b-camouflage .rs-oc-je,.rs-oc-b-camouflage .rs-oc-fu{display:none}
.rs-oc-sc{transform:translate(4.7px,4px) scale(.92)}
.rs-oc-b-camouflage .rs-oc-sc,.rs-oc-b-camouflage .rs-oc-ro{transform:translateY(-7px)}
.rs-oc-al{transform:translate(53px,49px) rotate(-32deg)}
.rs-oc-m,.rs-oc-ms{transform-origin:6px 0px}
.rs-oc-ph,.rs-oc-pm{transform:scale(.6)}
.rs-oc-pm{transform-origin:26px 2px}
.rs-oc-ph{transform-origin:7px -4px}
.rs-oc-a{transform:rotate(var(--o))}
.rs-oc-q{transform:translateX(8.5px) rotate(var(--c)) scale(.888)}
.rs-oc-a1{--o:64deg;--c:-6deg;--t:21deg;--s:16deg;--w:6deg;--g:-10deg;--h:0deg;--u:20deg}
.rs-oc-a2{--o:28deg;--c:-4deg;--t:20deg;--s:5deg;--w:3deg;--g:-67deg;--h:24deg;--u:28deg}
.rs-oc-a3{--o:16deg;--c:-4deg;--t:21deg;--s:5deg;--w:-3deg;--g:74deg;--h:9deg;--u:34deg}
.rs-oc-a4{--o:52deg;--c:-7deg;--t:23deg;--s:17deg;--w:-2deg;--g:95deg;--h:3deg;--u:18deg}
.rs-oc-a5{--o:82deg;--c:-5deg;--t:18deg;--s:23deg;--w:6deg;--g:-10deg;--h:6deg;--u:16deg}
.rs-oc-a6{--o:46deg;--c:-4deg;--t:21deg;--s:10.5deg;--w:4.5deg;--g:-40deg;--h:21deg;--u:20deg}
.rs-oc-a7{--o:-6deg;--c:4deg;--t:-18deg;--s:-1deg;--w:2deg;--g:-85deg;--h:36deg;--u:30deg}
.rs-oc-a8{--o:34deg;--c:-2deg;--t:18deg;--s:11deg;--w:-3deg;--g:80deg;--h:15deg;--u:20deg}
.rs-oc-q4{--h:var(--u)}
.rs-oc-q5{--c:var(--t)}
.rs-oc-b-jet .rs-oc-al{animation:rs-oc-go calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-jet .rs-oc-m{animation:rs-oc-squeeze calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-jet .rs-oc-we{animation:rs-oc-web calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-jet .rs-oc-a{animation:rs-oc-arm calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-jet .rs-oc-q{animation:rs-oc-seg calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-jet .rs-oc-q2{animation-delay:calc(-2.98s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q3{animation-delay:calc(-2.955s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q4{animation-delay:calc(-2.93s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q5{animation-delay:calc(-2.9s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q6{animation-delay:calc(-2.87s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q7{animation-delay:calc(-2.84s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q8{animation-delay:calc(-2.81s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-q9{animation-delay:calc(-2.78s / var(--rs-speed))}
.rs-oc-b-jet .rs-oc-wa{animation:rs-oc-flow calc(3s / var(--rs-speed)) linear infinite}
.rs-oc-b-jet .rs-oc-je{animation:rs-oc-spout calc(3s / var(--rs-speed)) linear infinite}
.rs-oc-b-camouflage .rs-oc-ro{display:block}
.rs-oc-b-camouflage .rs-oc-al{transform:translate(49px,67px) rotate(-42deg)}
.rs-oc-b-camouflage .rs-oc-pu{transform:rotate(42deg);animation:rs-oc-pupil calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-a{transform:rotate(var(--g))}
.rs-oc-b-camouflage .rs-oc-q{transform:translateX(8.5px) rotate(var(--h)) scale(.888)}
.rs-oc-b-camouflage .rs-oc-bo{animation:rs-oc-hue calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-fa .rs-oc-bo{animation:rs-oc-huf calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-mo{animation:rs-oc-mottle calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-ph,.rs-oc-b-camouflage .rs-oc-pm{animation:rs-oc-rise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-m{animation:rs-oc-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-sp{animation:rs-oc-dot calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-he{animation:rs-oc-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-ms{animation:rs-oc-lean calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-cu .rs-oc-q6 .rs-oc-q{animation:rs-oc-curl calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-oc-b-camouflage .rs-oc-cu .rs-oc-q7 .rs-oc-q8{animation-delay:calc(-5.85s / var(--rs-speed))}
.rs-oc-b-camouflage .rs-oc-cu .rs-oc-q7 .rs-oc-q9{animation-delay:calc(-5.7s / var(--rs-speed))}
@keyframes rs-oc-go{0%,100%{transform:translate(51px,50px) rotate(-32deg)}5%{transform:translate(50px,50.6px) rotate(-32deg)}26%{transform:translate(58px,45.5px) rotate(-33deg)}52%{transform:translate(57px,46px) rotate(-32deg)}}
@keyframes rs-oc-squeeze{0%,100%{transform:scale(1.03,1.1)}20%{transform:scale(1.02,.8)}38%{transform:scale(1,.86)}}
@keyframes rs-oc-web{0%,100%{transform:scale(1)}20%,38%{transform:scale(1.1,.5)}}
@keyframes rs-oc-arm{0%,100%{transform:rotate(var(--o))}20%,38%{transform:rotate(var(--s))}}
@keyframes rs-oc-seg{0%,100%{transform:translateX(8.5px) rotate(var(--c)) scale(.888)}18%{transform:translateX(8.5px) rotate(calc(var(--w) * -.6)) scale(.888)}32%{transform:translateX(8.5px) rotate(var(--w)) scale(.888)}46%{transform:translateX(8.5px) rotate(calc(var(--w) * -.8)) scale(.888)}}
@keyframes rs-oc-flow{0%{stroke-dashoffset:0}14%{stroke-dashoffset:-10}40%{stroke-dashoffset:-80}100%{stroke-dashoffset:-120}}
@keyframes rs-oc-spout{0%,4%{stroke-dashoffset:15}22%,100%{stroke-dashoffset:-44}}
@keyframes rs-oc-hue{0%,18%,88%,100%{fill:var(--rs-body)}34%,72%{fill:var(--rs-camo)}}
@keyframes rs-oc-huf{0%,18%,88%,100%{fill:var(--rs-far)}34%,72%{fill:var(--rs-dusk)}}
@keyframes rs-oc-mottle{0%,24%,84%,100%{transform:scale(0)}38%,70%{transform:scale(1)}}
@keyframes rs-oc-dot{0%,14%,94%,100%{transform:scale(1)}24%,84%{transform:scale(0)}}
@keyframes rs-oc-rise{0%,22%,84%,100%{transform:scale(.6)}38%,70%{transform:scale(1)}}
@keyframes rs-oc-pupil{0%,18%,88%,100%{transform:rotate(42deg) scaleY(1)}34%,72%{transform:rotate(42deg) scaleY(.5)}}
@keyframes rs-oc-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.03,1.08)}}
@keyframes rs-oc-sink{0%,10%,94%,100%{transform:translate(0px,0px)}36%,70%{transform:translate(-2px,2.2px)}}
@keyframes rs-oc-lean{0%,10%,94%,100%{transform:translate(0px,0px) rotate(0deg)}38%,68%{transform:translate(-2px,2.2px) rotate(12deg)}}
@keyframes rs-oc-curl{0%,100%{transform:translateX(8.5px) rotate(var(--u)) scale(.888)}16%{transform:translateX(8.5px) rotate(calc(var(--u) - 5deg)) scale(.888)}40%{transform:translateX(8.5px) rotate(calc(var(--u) + 14deg)) scale(.888)}56%{transform:translateX(8.5px) rotate(calc(var(--u) + 5deg)) scale(.888)}72%{transform:translateX(8.5px) rotate(calc(var(--u) + 14deg)) scale(.888)}}
`;

const SEG = (
  <>
    <path className="rs-oc-bo" d="M0 -5L8.5 -4.44A4.44 4.44 0 0 1 8.5 4.44L0 5A5 5 0 0 1 0 -5Z" />
    <circle className="rs-oc-su" cx="2.1" cy="-3.6" r="1.5" />
    <circle className="rs-oc-su" cx="6.3" cy="-3.4" r="1.4" />
    <path className="rs-oc-mo" d="M2.4 -1L4.8 -1.4L6.6 4.5L2.6 4.7Z" />
  </>
);

const ARM = (
  <>
    {SEG}
    <g className="rs-oc-q rs-oc-q1">
      {SEG}
      <g className="rs-oc-q rs-oc-q2">
        {SEG}
        <g className="rs-oc-q rs-oc-q3">
          {SEG}
          <g className="rs-oc-q rs-oc-q4">
            {SEG}
            <g className="rs-oc-q rs-oc-q5">
              {SEG}
              <g className="rs-oc-q rs-oc-q6">
                {SEG}
                <g className="rs-oc-q rs-oc-q7">
                  {SEG}
                  <g className="rs-oc-q rs-oc-q8">
                    {SEG}
                    <g className="rs-oc-q rs-oc-q9">{SEG}</g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

const ART = (
  <>
    <path className="rs-oc-wa" d="M93 5L72 18M94 62L64 81M52 4L31 17" />
    <g className="rs-oc-ro">
      <path
        className="rs-oc-sl"
        d="M2 96.4Q4 93 14 92.4Q50 91 86 92.4Q96 93 98 96.4ZM4 94C5 84 13 84 15 94ZM84 94C86 84 95 84 96 94Z"
      />
      <path d="M3 95.2H97L98 96.6H2Z" />
    </g>
    <g className="rs-oc-sc">
      <g className="rs-oc-al">
        <path className="rs-oc-je" d="M3 12L-38 27" />
        <g className="rs-oc-fa">
          <g className="rs-oc-he">
            <circle className="rs-oc-bo" cx="11.5" cy="-13" r="6" />
          </g>
          <g transform="translate(-1 -4) scale(-1 -1)">
            <g className="rs-oc-a rs-oc-a5 rs-oc-cu">{ARM}</g>
          </g>
          <g transform="translate(-2 -2) scale(-1 -1)">
            <g className="rs-oc-a rs-oc-a6">{ARM}</g>
          </g>
          <g transform="translate(-1 4) scale(-1 1)">
            <g className="rs-oc-a rs-oc-a8 rs-oc-cu">{ARM}</g>
          </g>
          <g transform="translate(-2 0) scale(-1 -1)">
            <g className="rs-oc-a rs-oc-a7">{ARM}</g>
          </g>
        </g>
        <path
          className="rs-oc-bo rs-oc-we"
          d="M2 -7L-7.5 -19Q-9 -11 -17 -10Q-12 -2 -18 7Q-11 9 -11 17L1 7Z"
        />
        <path className="rs-oc-fu" d="M7 2L-1.6 10.6Q-3.6 14.6 .8 15.6Q10 13.6 20 4Z" />
        <ellipse
          className="rs-oc-op"
          cx="-.7"
          cy="13"
          rx="1.1"
          ry="1.8"
          transform="rotate(-38 -.7 13)"
        />
        <g className="rs-oc-ms">
          <g className="rs-oc-m">
            <g className="rs-oc-pm">
              <path
                className="rs-oc-bo"
                d="M13 -10Q14 -13.4 16 -15Q18 -14 20 -12Q21.6 -17 24.6 -18.6Q27 -16.6 29 -13Q32 -16.4 35 -17Q36.4 -14 37 -11Q40 -12 43 -11.4Q43 -8 42 -5Q45 -4.6 47.6 -3Q46 0 43 2Q44.6 4.4 45 7Q41 9 37 8Z"
              />
            </g>
            <path
              className="rs-oc-bo"
              d="M5 -8C12 -11 17 -15 25 -15.5C37 -16 44 -9 44 0C44 9 37 15 26 14.5C17 14 12 10 5 8Z"
            />
            <g transform="translate(24 -8.5)">
              <circle className="rs-oc-sp" r="1.6" />
              <path className="rs-oc-mo" d="M-3 -1.5Q0 -4.5 3 -.5Q2 3.5 -1 3.5Q-4 1.5 -3 -1.5Z" />
            </g>
            <g transform="translate(31 -10)">
              <circle className="rs-oc-sp" r="1.3" />
              <path className="rs-oc-mo" d="M-2 -2Q4 -2 3 2Q0 4 -2 2Z" />
            </g>
            <g transform="translate(36 -5)">
              <circle className="rs-oc-sp" r="1.7" />
              <path className="rs-oc-mo" d="M-3 0Q1 -4 3 0Q3 4 0 3Z" />
            </g>
            <g transform="translate(28.5 -3.4)">
              <circle className="rs-oc-sp" r="1.4" />
              <path className="rs-oc-mo" d="M-3.5 .4Q.5 -3.6 3.5 .4Q1.5 5.4 -1.5 3.4Z" />
            </g>
            <g transform="translate(22.5 5)">
              <path className="rs-oc-mo" d="M-3.5 -1Q1.5 -5 3.5 0Q2.5 4 -1.5 4Z" />
            </g>
            <g transform="translate(34 7)">
              <path className="rs-oc-mo" d="M-1 -3Q4 -5 4 -1Q1 4 -3 2Z" />
            </g>
          </g>
        </g>
        <g transform="translate(0 -4) scale(-1 -1)">
          <g className="rs-oc-a rs-oc-a1">{ARM}</g>
        </g>
        <g transform="translate(-1 4) scale(-1 1)">
          <g className="rs-oc-a rs-oc-a4">{ARM}</g>
        </g>
        <g transform="translate(-2 -2) scale(-1 -1)">
          <g className="rs-oc-a rs-oc-a2">{ARM}</g>
        </g>
        <g transform="translate(-2 2) scale(-1 1)">
          <g className="rs-oc-a rs-oc-a3 rs-oc-cu">{ARM}</g>
        </g>
        <g className="rs-oc-he">
          <g className="rs-oc-ph">
            <path
              className="rs-oc-bo"
              d="M-1 -10Q-3 -13 -2.6 -15Q0 -15 2 -14Q3 -18 5 -20.5Q7 -18 8 -16Q10 -18 12.6 -18.6Q14 -15 13 -10Z"
            />
          </g>
          <path
            className="rs-oc-bo rs-oc-hd"
            d="M-6 -6C-3 -8 -1 -11 0 -13A7.6 7.6 0 0 1 14.6 -12C16 -7 15 6 12 9C6 12 -3 10 -6 5Z"
          />
          <g transform="translate(7.2 -10.2)">
            <circle className="rs-oc-ey" r="5.6" />
            <g className="rs-oc-pu">
              <rect x="-4.3" y="-2.4" width="8.6" height="4.8" rx="2.4" />
              <circle className="rs-oc-gl" cx="2.2" cy="-1" r="1.1" />
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

/** Common octopus spinner. You can pick a behavior (jet / camouflage) and a morph (normal / pale / dark). */
export function CommonOctopusSpinner(
  props: AnimalSpinnerProps<CommonOctopusMorph, CommonOctopusBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="common-octopus"
      prefix="oc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
