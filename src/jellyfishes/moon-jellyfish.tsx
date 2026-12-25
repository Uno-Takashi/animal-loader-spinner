import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Moon jellyfish (Aurelia aurita). Spec: specs/066-moon-jellyfish/spec.md
//
// Seen from the side and a little from above, so that the four gonad rings show through the bell. Behaviors:
// pulse (the bell contracts, its soft margin bends in after it, recoils and pauses) / turn (the margin on the
// inside of the turn contracts first and the bell rotates). Morphs: natural colors, not breeds.

/** Species metadata. */
export const MOON_JELLYFISH_INFO = {
  id: "moon-jellyfish",
  group: "jellyfishes",
  nameJa: "ミズクラゲ",
  nameEn: "Moon jellyfish",
  scientificName: "Aurelia aurita",
  behaviors: [
    {
      id: "pulse",
      nameJa: "拍動",
      nameEn: "Pulse",
      descriptionJa:
        "傘をすばやく縮めて泳ぐ。傘は弾力でゆっくり元の形に戻り、次の拍動まで少し間をおく。",
      descriptionEn:
        "Swims by quickly contracting its bell. The bell springs back more slowly by its own elasticity and pauses before the next pulse.",
      cycleSeconds: 3,
    },
    {
      id: "turn",
      nameJa: "方向転換",
      nameEn: "Turn",
      descriptionJa:
        "曲がる側の傘の縁を先に縮め、反対側の縁が遅れて続くことで、傘が回って向きが変わる。",
      descriptionEn:
        "Contracts the margin of its bell on the inside of the turn first. The opposite margin follows, and the bell rotates to a new heading.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "colorless", nameJa: "無色", nameEn: "Colorless" },
    { id: "red", nameJa: "赤色", nameEn: "Red" },
    { id: "blue", nameJa: "青色", nameEn: "Blue" },
  ],
  spec: "066-moon-jellyfish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type MoonJellyfishMorph = (typeof MOON_JELLYFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type MoonJellyfishBehavior = (typeof MOON_JELLYFISH_INFO)["behaviors"][number]["id"];
const MORPHS = ["normal", "colorless", "red", "blue"] as const;
const BEHAVIORS = ["pulse", "turn"] as const;

const PALETTE: Palette<
  "body" | "margin" | "glow" | "lobe" | "ring" | "arm" | "far" | "fringe" | "rim",
  MoonJellyfishMorph
> = {
  color: {
    body: "#bccadd",
    margin: "#9fb1cb",
    glow: "#dbe4ef",
    lobe: "#dcc6ec",
    ring: "#b05cb8",
    arm: "#cfa6dd",
    far: "#b08bca",
    fringe: "#8799b8",
    rim: "var(--rs-glow)",
  },
  mono: {
    body: "ink",
    margin: "ink",
    glow: "ink",
    lobe: "ink",
    ring: "paper",
    arm: "ink",
    far: "ink",
    fringe: "ink",
    rim: "paper",
  },
  primary: "body",
  secondary: "ring",
  morphs: {
    colorless: {
      color: {
        body: "#b7c4cb",
        margin: "#a0b0b9",
        glow: "#d3dce0",
        lobe: "#e3eaec",
        ring: "#f6fafb",
        arm: "#c3ced4",
        far: "#a3b1b9",
        fringe: "#8fa0aa",
      },
    },
    red: {
      color: {
        body: "#efb0b4",
        margin: "#e2949c",
        glow: "#f9d2d2",
        lobe: "#f4aeb4",
        ring: "#cf3f55",
        arm: "#f0a08f",
        far: "#d98078",
        fringe: "#cf7f8b",
      },
    },
    blue: {
      color: {
        body: "#7db4ee",
        margin: "#5f9be0",
        glow: "#a9d0f7",
        lobe: "#86aef0",
        ring: "#2f55bd",
        arm: "#8fa8ec",
        far: "#6f88d4",
        fringe: "#4f83cf",
      },
    },
  },
};

const CSS = `
.rs-mj-cr{fill:var(--rs-body)}
.rs-mj-sk{fill:var(--rs-margin)}
.rs-mj-gl{fill:var(--rs-glow)}
.rs-mj-ca,.rs-mj-fr,.rs-mj-ho{fill:none;stroke-linecap:round}
.rs-mj-ca{stroke:var(--rs-body);stroke-width:1}
.rs-mj-fr{stroke:var(--rs-fringe);stroke-width:1.2;transform-origin:0px 4px}
.rs-mj-rm{fill:none;stroke:var(--rs-rim);stroke-width:1.4;stroke-linecap:round}
.rs-mj-ho{fill:var(--rs-lobe);stroke:var(--rs-ring);stroke-width:2.8}
.rs-mj-se{fill:var(--rs-arm)}
.rs-mj-fa .rs-mj-se{fill:var(--rs-far)}
.rs-mj-al{transform:translate(50px,45px)}
.rs-mj-a{transform:rotate(var(--o))}
.rs-mj-q{transform:translateY(11px) rotate(var(--c)) scale(.83)}
.rs-mj-a1{--o:13deg;--c:2deg;--w:7deg}
.rs-mj-a2{--o:3deg;--c:-5deg;--w:-6deg}
.rs-mj-a3{--o:-9deg;--c:3deg;--w:-7deg}
.rs-mj-a4{--o:-15deg;--c:-3deg;--w:-6deg}
.rs-mj-b-pulse .rs-mj-al{animation:rs-mj-rise calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-ta{animation:rs-mj-tall calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-pulse .rs-mj-cr,.rs-mj-b-pulse .rs-mj-in{animation:rs-mj-bell calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-pulse .rs-mj-ma{animation:rs-mj-tuck calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-fr{animation:rs-mj-sweep calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-a{animation:rs-mj-arm calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-q{animation:rs-mj-wave calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-q2{animation-delay:calc(-2.85s / var(--rs-speed))}
.rs-mj-q3{animation-delay:calc(-2.7s / var(--rs-speed))}
.rs-mj-q4{animation-delay:calc(-2.55s / var(--rs-speed))}
.rs-mj-b-turn .rs-mj-al{transform:translate(50px,45px) rotate(24deg);animation:rs-mj-steer calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-turn .rs-mj-cr{animation:rs-mj-side calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-turn .rs-mj-ma{animation:rs-mj-lead calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-turn .rs-mj-ri .rs-mj-cr,.rs-mj-b-turn .rs-mj-ri .rs-mj-ma{animation-delay:calc(-3s / var(--rs-speed))}
.rs-mj-b-turn .rs-mj-in{animation:rs-mj-bell calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-mj-b-turn .rs-mj-tr{animation:rs-mj-trail calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-mj-rise{0%,100%{transform:translate(50px,48px)}5%{transform:translate(50px,48.6px)}24%{transform:translate(50px,41px)}62%{transform:translate(50px,40px)}}
@keyframes rs-mj-tall{0%,100%{transform:scaleY(1)}20%,30%{transform:scaleY(1.16)}62%{transform:scaleY(.98)}}
@keyframes rs-mj-bell{0%,100%{transform:scaleX(1)}18%,28%{transform:scaleX(.74)}62%{transform:scaleX(1.02)}}
@keyframes rs-mj-tuck{0%,100%{transform:scale(1)}3%{transform:scale(1);animation-timing-function:ease-in}12%{transform:scale(.92,.98);animation-timing-function:ease-out}25%,32%{transform:scale(.65,1.2)}66%{transform:scale(1.02,1)}}
@keyframes rs-mj-sweep{0%,100%{transform:skewX(0deg) scaleY(1)}12%{transform:skewX(20deg) scaleY(.8)}28%{transform:skewX(3deg) scaleY(1.2)}48%{transform:skewX(-5deg) scaleY(1.05)}}
@keyframes rs-mj-arm{0%,100%{transform:rotate(var(--o)) scaleY(1)}26%,34%{transform:rotate(calc(var(--o) * .45)) scaleY(1.06)}66%{transform:rotate(calc(var(--o) * 1.25)) scaleY(.97)}}
@keyframes rs-mj-wave{0%,100%{transform:translateY(11px) rotate(var(--c)) scale(.83)}25%{transform:translateY(11px) rotate(calc(var(--c) - var(--w) * .5)) scale(.83)}55%{transform:translateY(11px) rotate(calc(var(--c) + var(--w))) scale(.83)}}
@keyframes rs-mj-steer{0%,100%{transform:translate(46px,48px) rotate(24deg)}4%{transform:translate(46px,48px) rotate(26deg);animation-timing-function:ease-in}15%{transform:translate(51px,41px) rotate(-6deg);animation-timing-function:ease-out}33%{transform:translate(54px,41px) rotate(-24deg)}50%{transform:translate(54px,48px) rotate(-24deg)}54%{transform:translate(54px,48px) rotate(-26deg);animation-timing-function:ease-in}65%{transform:translate(49px,41px) rotate(6deg);animation-timing-function:ease-out}83%{transform:translate(46px,41px) rotate(24deg)}}
@keyframes rs-mj-side{0%,100%{transform:scaleX(1)}7%,18%{transform:scaleX(.73)}34%{transform:scaleX(1)}53%{transform:scaleX(1.03)}61%,65%{transform:scaleX(.76)}78%{transform:scaleX(1.02)}}
@keyframes rs-mj-lead{0%,100%{transform:scaleX(1)}9%,22%{transform:scaleX(.64)}38%{transform:scaleX(1)}54%{transform:scaleX(1.05)}63%,67%{transform:scaleX(.67)}80%{transform:scaleX(1.02)}}
@keyframes rs-mj-trail{0%,100%{transform:rotate(0deg);animation-timing-function:ease-out}17%{transform:rotate(18deg)}67%{transform:rotate(-18deg);animation-timing-function:ease-in}}
`;

const SE = (
  <path
    className="rs-mj-se"
    d="M-4.4 0Q-8 3.4 -4.6 7Q-3 8.6 -3.6 11A3.6 3.6 0 0 0 3.6 11Q8 9 4.8 5.6Q3 3 4.4 0A4.4 4.4 0 0 0 -4.4 0Z"
  />
);

const ARM = (
  <>
    {SE}
    <g className="rs-mj-q">
      {SE}
      <g className="rs-mj-q rs-mj-q2">
        {SE}
        <g className="rs-mj-q rs-mj-q3">
          {SE}
          <g className="rs-mj-q rs-mj-q4">{SE}</g>
        </g>
      </g>
    </g>
  </>
);

// The right half of the bell: its margin with the fringe, and its crown. The left half is its mirror image.
const MARGIN = (
  <g className="rs-mj-ma">
    <path
      className="rs-mj-fr"
      d="M1.8 8V22M6.2 8V21.8M10.6 8V22M15 8V21.4M19.3 7V21M23.6 7V20.4M27.8 6V19.6M31.8 5V18.4M35 3L35.8 16.8M38 1L39.4 14.8M40.6 -1L42.6 12"
    />
    <path
      className="rs-mj-sk"
      d="M-1 -12H27Q40.4 -8 43.5 1.4Q44.4 5.6 40 5.8Q33 14.4 16.6 11.4Q9 15.6 -1 15Z"
    />
    <path className="rs-mj-rm" d="M40.8 4.3L39.4 4.7Q32 12.4 16.4 10.2Q9 14.2 -1 13.7" />
  </g>
);
const CROWN = (
  <path className="rs-mj-cr" d="M-1 -31H0C22 -31 36.6 -19 39.2 -5C40.8 4 22 9.4 0 9.4H-1Z" />
);
const HO = <path className="rs-mj-ho" d="M2.9 6.2A6.8 6.8 0 1 1 6.2 2.9" />;

const ART = (
  <g className="rs-mj-al">
    <g className="rs-mj-tr">
      <g className="rs-mj-fa">
        <g transform="translate(-4 4)">
          <g className="rs-mj-a rs-mj-a2">{ARM}</g>
        </g>
        <g transform="translate(5 4)">
          <g className="rs-mj-a rs-mj-a3">{ARM}</g>
        </g>
      </g>
      <g transform="translate(-10 5)">
        <g className="rs-mj-a rs-mj-a1">{ARM}</g>
      </g>
      <g transform="translate(10 5)">
        <g className="rs-mj-a rs-mj-a4">{ARM}</g>
      </g>
    </g>
    <g className="rs-mj-ta">
      <g transform="scale(-1 1)">{MARGIN}</g>
      <g className="rs-mj-ri">{MARGIN}</g>
      <g transform="scale(-1 1)">{CROWN}</g>
      <g className="rs-mj-ri">{CROWN}</g>
      <g className="rs-mj-in">
        <path
          className="rs-mj-gl"
          d="M0 -27C18 -27 31 -18 31 -5.4C31 1.6 17 5 0 5S-31 1.6 -31 -5.4C-31 -18 -18 -27 0 -27Z"
        />
        <path
          className="rs-mj-ca"
          d="M0 -2V4M-9 -2L-13 4M9 -2L13 4M-18 -7L-27 0M18 -7L27 0M-20 -13H-30M20 -13H30M-15 -19L-23 -22M15 -19L23 -22M0 -21V-26"
        />
        <g transform="translate(0 -11.5) scale(1.3 .78)">
          <g transform="translate(-8.4 -8.4) scale(.84)">{HO}</g>
          <g transform="translate(8.4 -8.4) scale(-.84 .84)">{HO}</g>
          <g transform="translate(-10 8.6) scale(1 -1)">{HO}</g>
          <g transform="translate(10 8.6) scale(-1 -1)">{HO}</g>
        </g>
      </g>
    </g>
  </g>
);

/** Moon jellyfish spinner. You can pick a behavior (pulse / turn) and a morph (normal / colorless / red / blue). */
export function MoonJellyfishSpinner(
  props: AnimalSpinnerProps<MoonJellyfishMorph, MoonJellyfishBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="moon-jellyfish"
      prefix="mj"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
