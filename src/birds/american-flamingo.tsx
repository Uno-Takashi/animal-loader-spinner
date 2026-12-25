import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// American flamingo (Phoenicopterus ruber). Spec: specs/063-american-flamingo/spec.md
//
// Seen from the side, facing right, in shallow water. The neck is one chain of short pieces: each
// behavior bends the lower, middle and upper third of it by its own angle, so that it stays one smooth curve.
// Behaviors: filter-feed (the head upside down in the water, the feet stamping on the spot) / head-flag (the neck
// stretched up, the head turning left and right) / one-leg (one leg is folded up, held, and set down again).
// Morphs: the adult and the gray juvenile.

/** Species metadata. */
export const AMERICAN_FLAMINGO_INFO = {
  id: "american-flamingo",
  group: "birds",
  nameJa: "ベニイロフラミンゴ",
  nameEn: "American flamingo",
  scientificName: "Phoenicopterus ruber",
  behaviors: [
    {
      id: "filter-feed",
      nameJa: "水をこして食べる",
      nameEn: "Filter feeding",
      descriptionJa:
        "頭を逆さにしてくちばしを浅い水につけ、左右に動かしながら水ごと食べ物をこし取る。その場で足踏みをして、泥の中の獲物を追い出す。",
      descriptionEn:
        "Holds its head upside down in shallow water, sweeps the bill to and fro and strains its food out of the water. It stamps on the spot, which flushes prey out of the mud.",
      cycleSeconds: 4,
    },
    {
      id: "head-flag",
      nameJa: "首を伸ばして頭を振る",
      nameEn: "Head flagging",
      descriptionJa:
        "首をまっすぐ上に伸ばし、頭をリズムよく左右に向ける。群れでそろって行う求愛のディスプレイのひとつ。",
      descriptionEn:
        "Stretches its neck straight up and turns its head left and right in a steady rhythm. It is one of the courtship displays that the birds perform in groups.",
      cycleSeconds: 4,
    },
    {
      id: "one-leg",
      nameJa: "片足で立つ",
      nameEn: "One-leg stand",
      descriptionJa:
        "片方の足を折りたたんで体の下にしまい、もう片方の長い足だけで立つ。どちらの足で立つかは決まっていない。",
      descriptionEn:
        "Folds one leg up under its body and stands on the other long leg alone. It has no preferred leg to stand on.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
  ],
  spec: "063-american-flamingo",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type AmericanFlamingoMorph = (typeof AMERICAN_FLAMINGO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AmericanFlamingoBehavior = (typeof AMERICAN_FLAMINGO_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["adult", "juvenile"] as const;
const BEHAVIORS = ["filter-feed", "head-flag", "one-leg"] as const;

const PALETTE: Palette<
  | "body"
  | "wing"
  | "line"
  | "leg"
  | "far"
  | "bill"
  | "mid"
  | "tip"
  | "seam"
  | "eye"
  | "pupil"
  | "lid"
  | "water"
  | "wave"
  | "mud"
> = {
  color: {
    body: "#f7705f",
    wing: "#e34a4d",
    line: "#f9a08f",
    leg: "#e8708a",
    far: "#bf5069",
    bill: "#fbdcb4",
    mid: "#f0859c",
    tip: "#40383f",
    seam: "transparent",
    eye: "#fff2b8",
    pupil: "#2f2a30",
    lid: "var(--rs-pupil)",
    water: "#58b4d4",
    wave: "#58b4d4",
    mud: "#8f7048",
  },
  mono: {
    body: "ink",
    wing: "ink",
    line: "paper",
    leg: "ink",
    far: "ink",
    bill: "ink",
    mid: "ink",
    tip: "ink",
    seam: "paper",
    eye: "paper",
    pupil: "ink",
    lid: "paper",
    water: "ink",
    wave: "ink",
    mud: "ink",
  },
  primary: "body",
  secondary: "wing",
  morphs: {
    juvenile: {
      color: {
        body: "#b9b1aa",
        wing: "#8d837d",
        line: "#d9d3cc",
        leg: "#8a807c",
        far: "#6b6361",
        bill: "#c3c2b8",
        mid: "#b3b1a8",
        eye: "#75675b",
      },
    },
  },
};

const CSS = `
.rs-fg-body,.rs-fg-skull{fill:var(--rs-body)}
.rs-fg-neck{fill:none;stroke:var(--rs-body);stroke-linecap:round}
.rs-fg-wing{fill:var(--rs-wing);stroke:var(--rs-seam);stroke-width:1.1}
.rs-fg-line{fill:none;stroke:var(--rs-line);stroke-width:1.1;stroke-linecap:round}
.rs-fg-leg{fill:none;stroke:var(--rs-leg);stroke-width:2.6;stroke-linecap:round}
.rs-fg-web{fill:var(--rs-leg)}
.rs-fg-far .rs-fg-leg{stroke:var(--rs-far)}
.rs-fg-ankle,.rs-fg-far .rs-fg-web{fill:var(--rs-far)}
.rs-fg-bill{fill:var(--rs-bill)}
.rs-fg-mid{fill:var(--rs-mid)}
.rs-fg-tip{fill:var(--rs-tip)}
.rs-fg-seam{fill:none;stroke:var(--rs-seam);stroke-width:1}
.rs-fg-iris{fill:var(--rs-eye)}
.rs-fg-pupil{fill:var(--rs-pupil)}
.rs-fg-lid{fill:none;stroke:var(--rs-lid);stroke-width:1;stroke-linecap:round;opacity:0}
.rs-fg-water{fill:var(--rs-water);opacity:0}
[data-variant=color] .rs-fg-water{opacity:.33}
.rs-fg-wave{fill:none;stroke:var(--rs-wave);stroke-width:1.3;stroke-linecap:round}
.rs-fg-ring{fill:none;stroke:var(--rs-wave);stroke-width:1.2;opacity:0;transform-origin:69px 90.5px}
.rs-fg-mud{fill:var(--rs-mud);opacity:0;transform-origin:44px 95px}
.rs-fg-trunk{transform-origin:43px 50px}
.rs-fg-thigh{transform-origin:42px 50px;transform:rotate(10.5deg)}
.rs-fg-shank{transform-origin:42px 72.6px;transform:rotate(-18.5deg)}
.rs-fg-foot{transform-origin:42px 95.2px;transform:rotate(8deg)}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-thigh{transform:rotate(37.8deg)}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-shank{transform:rotate(-165.6deg)}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-foot{transform:rotate(92.8deg)}
.rs-fg-head,.rs-fg-eyes{transform:translateX(1.65px)}
.rs-fg-ea{transform:translateX(3.4px)}
.rs-fg-front,.rs-fg-eb{transform:scale(0)}
.rs-fg-b-filter-feed .rs-fg-trunk{transform:rotate(12deg);animation:rs-fg-rock calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-filter-feed .rs-fg-mud{animation:rs-fg-puff calc(1s / var(--rs-speed)) ease-out infinite}
.rs-fg-b-filter-feed .rs-fg-m2{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-fg-b-filter-feed .rs-fg-ring{animation:rs-fg-ring calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-head-flag .rs-fg-trunk{transform:rotate(-14deg);animation:rs-fg-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-head-flag .rs-fg-bird{transform-origin:43px 96px;transform:scale(.87)}
.rs-fg-b-head-flag .rs-fg-head,.rs-fg-b-head-flag .rs-fg-eyes{transform:translateX(1.65px) rotate(88deg)}
.rs-fg-b-one-leg .rs-fg-head,.rs-fg-b-one-leg .rs-fg-eyes{transform:translateX(1.65px) rotate(52deg)}
.rs-fg-b-head-flag .rs-fg-flip{animation:rs-fg-flip calc(4s / var(--rs-speed)) linear infinite}
.rs-fg-b-head-flag .rs-fg-front{animation:rs-fg-front calc(4s / var(--rs-speed)) linear infinite}
.rs-fg-b-head-flag .rs-fg-ea{animation:rs-fg-ea calc(4s / var(--rs-speed)) linear infinite}
.rs-fg-b-head-flag .rs-fg-eb{animation:rs-fg-eb calc(4s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-bird{transform:translateX(2px);animation:rs-fg-shift calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-trunk{animation:rs-fg-breathe calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-lid{opacity:1}
.rs-fg-b-one-leg .rs-fg-ea{animation:rs-fg-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-filter-feed .rs-fg-root{transform:translate(51.2px,43.4px) rotate(55.1deg);animation:rs-fg-a0 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-filter-feed .rs-fg-n1{transform:translateX(1.65px) rotate(-6.3deg);animation:rs-fg-a1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-filter-feed .rs-fg-n2{transform:translateX(1.65px) rotate(8deg);animation:rs-fg-a2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-filter-feed .rs-fg-n3{transform:translateX(1.65px) rotate(2.3deg);animation:rs-fg-a3 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-filter-feed .rs-fg-thigh{animation:rs-fg-pt calc(1s / var(--rs-speed)) linear infinite}
.rs-fg-b-filter-feed .rs-fg-shank{animation:rs-fg-ps calc(1s / var(--rs-speed)) linear infinite}
.rs-fg-b-filter-feed .rs-fg-foot{animation:rs-fg-pf calc(1s / var(--rs-speed)) linear infinite}
.rs-fg-b-filter-feed .rs-fg-far .rs-fg-foot,.rs-fg-b-filter-feed .rs-fg-far .rs-fg-shank,.rs-fg-b-filter-feed .rs-fg-far .rs-fg-thigh{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-fg-b-head-flag .rs-fg-root{transform:translate(51.2px,43.4px) rotate(-50deg);animation:rs-fg-b0 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-head-flag .rs-fg-n1{transform:translateX(1.65px) rotate(-2.7deg);animation:rs-fg-b1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-head-flag .rs-fg-n2{transform:translateX(1.65px) rotate(-.4deg);animation:rs-fg-b2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-head-flag .rs-fg-n3{transform:translateX(1.65px) rotate(.2deg);animation:rs-fg-b3 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-root{transform:translate(51.2px,43.4px) rotate(9.6deg);animation:rs-fg-c0 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-n1{transform:translateX(1.65px) rotate(-4.5deg);animation:rs-fg-c1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-n2{transform:translateX(1.65px) rotate(-14.5deg);animation:rs-fg-c2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-n3{transform:translateX(1.65px) rotate(12.6deg);animation:rs-fg-c3 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-thigh{animation:rs-fg-kt calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-shank{animation:rs-fg-ks calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-near .rs-fg-foot{animation:rs-fg-kf calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-far .rs-fg-thigh{animation:rs-fg-qt calc(5s / var(--rs-speed)) linear infinite}
.rs-fg-b-one-leg .rs-fg-far .rs-fg-foot{animation:rs-fg-qf calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-fg-a0{0%,64%,100%{transform:translate(51.2px,43.4px) rotate(55.1deg)}16%,52%{transform:translate(51.2px,43.4px) rotate(55.1deg)}34%{transform:translate(51.2px,43.4px) rotate(55.1deg)}76%,82%{transform:translate(51.2px,43.4px) rotate(54.2deg)}}
@keyframes rs-fg-a1{0%,64%,100%{transform:translateX(1.65px) rotate(-6.3deg)}16%,52%{transform:translateX(1.65px) rotate(-6.1deg)}34%{transform:translateX(1.65px) rotate(-6.4deg)}76%,82%{transform:translateX(1.65px) rotate(-12.7deg)}}
@keyframes rs-fg-a2{0%,64%,100%{transform:translateX(1.65px) rotate(8deg)}16%,52%{transform:translateX(1.65px) rotate(6.4deg)}34%{transform:translateX(1.65px) rotate(9.4deg)}76%,82%{transform:translateX(1.65px) rotate(14.4deg)}}
@keyframes rs-fg-a3{0%,64%,100%{transform:translateX(1.65px) rotate(2.3deg)}16%,52%{transform:translateX(1.65px) rotate(2.8deg)}34%{transform:translateX(1.65px) rotate(2.1deg)}76%,82%{transform:translateX(1.65px) rotate(2deg)}}
@keyframes rs-fg-pt{0%,58%,100%{transform:rotate(10.5deg)}66%{transform:rotate(34.1deg)}75%{transform:rotate(46.4deg)}84%{transform:rotate(36.6deg)}93%{transform:rotate(21deg)}}
@keyframes rs-fg-ps{0%,58%,100%{transform:rotate(-18.5deg)}66%{transform:rotate(-56.6deg)}75%{transform:rotate(-76.7deg)}84%{transform:rotate(-67.2deg)}93%{transform:rotate(-42deg)}}
@keyframes rs-fg-pf{0%,58%,100%{transform:rotate(8deg)}66%{transform:rotate(52.5deg)}75%{transform:rotate(75.2deg)}84%{transform:rotate(55.5deg)}93%{transform:rotate(25deg)}}
@keyframes rs-fg-b0{0%,30%,100%{transform:translate(51.2px,43.4px) rotate(-50deg)}40%,90%{transform:translate(51.2px,43.4px) rotate(-54deg)}50%,80%{transform:translate(51.2px,43.4px) rotate(-57deg)}}
@keyframes rs-fg-b1{0%,30%,100%{transform:translateX(1.65px) rotate(-2.7deg)}40%,90%{transform:translateX(1.65px) rotate(-1.8deg)}50%,80%{transform:translateX(1.65px) rotate(-1.8deg)}}
@keyframes rs-fg-b2{0%,30%,100%{transform:translateX(1.65px) rotate(-.4deg)}40%,90%{transform:translateX(1.65px) rotate(-.6deg)}50%,80%{transform:translateX(1.65px) rotate(0)}}
@keyframes rs-fg-b3{0%,30%,100%{transform:translateX(1.65px) rotate(.2deg)}40%,90%{transform:translateX(1.65px) rotate(.2deg)}50%,80%{transform:translateX(1.65px) rotate(.1deg)}}
@keyframes rs-fg-c0{0%,12%,92%,100%{transform:translate(51.2px,43.4px) rotate(8.9deg)}40%,72%{transform:translate(51.2px,43.4px) rotate(9.6deg)}}
@keyframes rs-fg-c1{0%,12%,92%,100%{transform:translateX(1.65px) rotate(-7.3deg)}40%,72%{transform:translateX(1.65px) rotate(-4.5deg)}}
@keyframes rs-fg-c2{0%,12%,92%,100%{transform:translateX(1.65px) rotate(-9.5deg)}40%,72%{transform:translateX(1.65px) rotate(-14.5deg)}}
@keyframes rs-fg-c3{0%,12%,92%,100%{transform:translateX(1.65px) rotate(9deg)}40%,72%{transform:translateX(1.65px) rotate(12.6deg)}}
@keyframes rs-fg-kt{0%,2%{transform:rotate(10.5deg)}12%{transform:rotate(12.4deg);animation-timing-function:ease-in}16%{transform:rotate(36.2deg)}22%{transform:rotate(67.8deg);animation-timing-function:linear}27%{transform:rotate(75.1deg);animation-timing-function:ease-out}31%,74%{transform:rotate(37.8deg);animation-timing-function:ease-in}82%{transform:rotate(63.7deg);animation-timing-function:linear}88%{transform:rotate(32.9deg);animation-timing-function:ease-out}92%{transform:rotate(12.4deg)}100%{transform:rotate(10.5deg)}}
@keyframes rs-fg-ks{0%,2%{transform:rotate(-18.5deg)}12%{transform:rotate(-17deg);animation-timing-function:ease-in}16%{transform:rotate(-55.2deg)}22%{transform:rotate(-112.5deg);animation-timing-function:linear}27%{transform:rotate(-150.3deg);animation-timing-function:ease-out}31%,74%{transform:rotate(-165.6deg);animation-timing-function:ease-in}82%{transform:rotate(-113.5deg);animation-timing-function:linear}88%{transform:rotate(-57deg);animation-timing-function:ease-out}92%{transform:rotate(-17deg)}100%{transform:rotate(-18.5deg)}}
@keyframes rs-fg-kf{0%,2%{transform:rotate(8deg)}12%{transform:rotate(4.7deg);animation-timing-function:ease-in}16%{transform:rotate(54deg)}22%{transform:rotate(94.8deg);animation-timing-function:linear}27%{transform:rotate(103.1deg);animation-timing-function:ease-out}31%,74%{transform:rotate(92.8deg);animation-timing-function:ease-in}82%{transform:rotate(89.8deg);animation-timing-function:linear}88%{transform:rotate(39.2deg);animation-timing-function:ease-out}92%{transform:rotate(4.7deg)}100%{transform:rotate(8deg)}}
@keyframes rs-fg-qt{0%,2%,100%{transform:rotate(8deg)}12%,92%{transform:rotate(10.5deg)}}
@keyframes rs-fg-qf{0%,2%,100%{transform:rotate(10.5deg)}12%,92%{transform:rotate(8deg)}}
@keyframes rs-fg-rock{0%,50%,100%{transform:rotate(12deg)}25%,75%{transform:translateY(-.8px) rotate(11deg)}}
@keyframes rs-fg-puff{0%{transform:scale(.3);opacity:0}8%,40%{opacity:1}85%,100%{transform:translateY(-2px) scale(1.3);opacity:0}}
@keyframes rs-fg-ring{0%,100%{transform:scale(1);opacity:1}16%{transform:translateX(4px) scale(1.2);opacity:1}34%{transform:translateX(-4px);opacity:1}52%{transform:translateX(4px) scale(1.2);opacity:1}64%{transform:scale(1);opacity:1}78%{transform:scale(1.6);opacity:0}90%{transform:scale(.4);opacity:0}}
@keyframes rs-fg-lean{0%,30%,50%,80%,100%{transform:rotate(-14deg)}40%,90%{transform:translateY(1px) rotate(-11deg)}}
@keyframes rs-fg-flip{0%,30%,100%{transform:scaleY(1);opacity:1}35%,95%{transform:scaleY(.71)}38%,92%{transform:scaleY(.31);opacity:1}38.1%,41.9%,88.1%,91.9%{opacity:0}42%,88%{transform:scaleY(-.31);opacity:1}45%,85%{transform:scaleY(-.71)}50%,80%{transform:scaleY(-1)}}
@keyframes rs-fg-front{0%,38%,92%,100%{transform:translateY(2.4px) scale(0)}38.1%,91.9%{transform:translateY(2.4px) scaleY(.8)}40%,90%{transform:none}41.9%,88.1%{transform:translateY(-2.4px) scaleY(.8)}42%,88%{transform:translateY(-2.4px) scale(0)}}
@keyframes rs-fg-ea{0%,30%,100%{transform:translateX(3.4px)}35%,95%{transform:none}40%,90%{transform:translateX(-3.4px) scaleX(.7)}45%,85%,50%,80%{transform:translateX(-4.4px) scaleX(0)}}
@keyframes rs-fg-eb{0%,38%,92%,100%{transform:translateX(4.2px) scaleX(0)}40%,90%{transform:translateX(3.4px) scaleX(.7)}45%,85%{transform:none}50%,80%{transform:translateX(-3.4px)}}
@keyframes rs-fg-shift{0%,2%,100%{transform:translateX(0)}12%,92%{transform:translateX(2px)}}
@keyframes rs-fg-breathe{0%,34%,74%,100%{transform:scale(1)}54%{transform:scale(1.015,1.03)}}
@keyframes rs-fg-shut{0%,42%,70%,100%{opacity:1}45%,67%{opacity:0}}
`;

const ART = (
  <>
    <path className="rs-fg-water" d="M3 90.5H97V94Q97 98 93 98H7Q3 98 3 94Z" />
    <path
      className="rs-fg-mud rs-fg-m2"
      d="M47 94.4a1.2 1.2 0 1 0 .1 0M50.6 92.6a1.7 1.7 0 1 0 .1 0M54 94.4a1.1 1.1 0 1 0 .1 0"
    />
    <path
      className="rs-fg-mud"
      d="M36 94.4a1.2 1.2 0 1 0 .1 0M39.6 92.6a1.7 1.7 0 1 0 .1 0M43 94.4a1.1 1.1 0 1 0 .1 0"
    />
    <ellipse className="rs-fg-ring" cx="69" cy="90.5" rx="9" ry="1.7" />
    <g className="rs-fg-bird">
      <g className="rs-fg-far" transform="translate(4)">
        <g className="rs-fg-thigh">
          <path className="rs-fg-leg" d="M42 50V72.6" />
          <g className="rs-fg-shank">
            <path className="rs-fg-leg" d="M42 72.6V94" />
            <circle className="rs-fg-ankle" cx="42" cy="72.6" r="1.9" />
            <path
              className="rs-fg-web rs-fg-foot"
              d="M41.4 93.2C44 93.4 47 94.2 48.6 95.2Q48.8 96.4 47.6 96.4H41.6Q40 95.4 41.4 93.2Z"
            />
          </g>
        </g>
      </g>
      <g className="rs-fg-near">
        <g className="rs-fg-thigh">
          <path className="rs-fg-leg" d="M42 50V72.6" />
          <g className="rs-fg-shank">
            <path className="rs-fg-leg" d="M42 72.6V94" />
            <circle className="rs-fg-ankle" cx="42" cy="72.6" r="1.9" />
            <path
              className="rs-fg-web rs-fg-foot"
              d="M41.4 93.2C44 93.4 47 94.2 48.6 95.2Q48.8 96.4 47.6 96.4H41.6Q40 95.4 41.4 93.2Z"
            />
          </g>
        </g>
      </g>
      <g className="rs-fg-trunk">
        <g className="rs-fg-root">
          <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="9.6" />
          <g className="rs-fg-n1">
            <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="9.2" />
            <g className="rs-fg-n1">
              <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="8.8" />
              <g className="rs-fg-n1">
                <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="8.4" />
                <g className="rs-fg-n1">
                  <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="8" />
                  <g className="rs-fg-n1">
                    <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="7.6" />
                    <g className="rs-fg-n1">
                      <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="7.3" />
                      <g className="rs-fg-n1">
                        <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="7" />
                        <g className="rs-fg-n1">
                          <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="6.7" />
                          <g className="rs-fg-n1">
                            <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="6.4" />
                            <g className="rs-fg-n2">
                              <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="6.2" />
                              <g className="rs-fg-n2">
                                <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="5.9" />
                                <g className="rs-fg-n2">
                                  <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="5.7" />
                                  <g className="rs-fg-n2">
                                    <path className="rs-fg-neck" d="M0 0H1.65" strokeWidth="5.5" />
                                    <g className="rs-fg-n2">
                                      <path
                                        className="rs-fg-neck"
                                        d="M0 0H1.65"
                                        strokeWidth="5.3"
                                      />
                                      <g className="rs-fg-n2">
                                        <path
                                          className="rs-fg-neck"
                                          d="M0 0H1.65"
                                          strokeWidth="5.1"
                                        />
                                        <g className="rs-fg-n2">
                                          <path
                                            className="rs-fg-neck"
                                            d="M0 0H1.65"
                                            strokeWidth="4.9"
                                          />
                                          <g className="rs-fg-n2">
                                            <path
                                              className="rs-fg-neck"
                                              d="M0 0H1.65"
                                              strokeWidth="4.8"
                                            />
                                            <g className="rs-fg-n2">
                                              <path
                                                className="rs-fg-neck"
                                                d="M0 0H1.65"
                                                strokeWidth="4.7"
                                              />
                                              <g className="rs-fg-n3">
                                                <path
                                                  className="rs-fg-neck"
                                                  d="M0 0H1.65"
                                                  strokeWidth="4.6"
                                                />
                                                <g className="rs-fg-n3">
                                                  <path
                                                    className="rs-fg-neck"
                                                    d="M0 0H1.65"
                                                    strokeWidth="4.5"
                                                  />
                                                  <g className="rs-fg-n3">
                                                    <path
                                                      className="rs-fg-neck"
                                                      d="M0 0H1.65"
                                                      strokeWidth="4.4"
                                                    />
                                                    <g className="rs-fg-n3">
                                                      <path
                                                        className="rs-fg-neck"
                                                        d="M0 0H1.65"
                                                        strokeWidth="4.3"
                                                      />
                                                      <g className="rs-fg-n3">
                                                        <path
                                                          className="rs-fg-neck"
                                                          d="M0 0H1.65"
                                                          strokeWidth="4.3"
                                                        />
                                                        <g className="rs-fg-n3">
                                                          <path
                                                            className="rs-fg-neck"
                                                            d="M0 0H1.65"
                                                            strokeWidth="4.2"
                                                          />
                                                          <g className="rs-fg-n3">
                                                            <path
                                                              className="rs-fg-neck"
                                                              d="M0 0H1.65"
                                                              strokeWidth="4.2"
                                                            />
                                                            <g className="rs-fg-n3">
                                                              <path
                                                                className="rs-fg-neck"
                                                                d="M0 0H1.65"
                                                                strokeWidth="4.2"
                                                              />
                                                              <g className="rs-fg-n3">
                                                                <path
                                                                  className="rs-fg-neck"
                                                                  d="M0 0H1.65"
                                                                  strokeWidth="4.2"
                                                                />
                                                                <ellipse
                                                                  className="rs-fg-skull"
                                                                  cx="2.6"
                                                                  cy="0"
                                                                  rx="4.2"
                                                                  ry="4.4"
                                                                />
                                                                <g className="rs-fg-flip">
                                                                  <g className="rs-fg-head">
                                                                    <path
                                                                      className="rs-fg-bill"
                                                                      d="M3.4 -3.6C8.6 -4 13.4 -2 13.8 3.4C14 7 12.8 10 10.4 11.8C10 9.6 9.4 7.8 8 6.2C6.6 4.8 5.4 4 3.4 3.8Z"
                                                                    />
                                                                    <path
                                                                      className="rs-fg-mid"
                                                                      d="M8.8 -3C12 -1.8 13.7 .6 13.8 3.6L8 6.2C7.4 5.5 6.8 5 6 4.6Z"
                                                                    />
                                                                    <path
                                                                      className="rs-fg-tip"
                                                                      d="M13.8 3.4C14 7 12.8 10 10.4 11.8C10 9.6 9.4 7.8 8 6.2Z"
                                                                    />
                                                                    <path
                                                                      className="rs-fg-seam"
                                                                      d="M6.6 -3.6Q7.8 0 6 4.6"
                                                                    />
                                                                    <ellipse
                                                                      className="rs-fg-skull"
                                                                      cx="1.4"
                                                                      cy="0"
                                                                      rx="5"
                                                                      ry="4.3"
                                                                    />
                                                                    <path
                                                                      className="rs-fg-lid"
                                                                      d="M2.4 -1Q3.4 0 4.4 -1"
                                                                    />
                                                                  </g>
                                                                </g>
                                                                <g className="rs-fg-eyes">
                                                                  <g className="rs-fg-ea">
                                                                    <circle
                                                                      className="rs-fg-iris"
                                                                      cy="-1"
                                                                      r="1.5"
                                                                    />
                                                                    <circle
                                                                      className="rs-fg-pupil"
                                                                      cy="-1"
                                                                      r=".85"
                                                                    />
                                                                  </g>
                                                                  <g className="rs-fg-eb">
                                                                    <circle
                                                                      className="rs-fg-iris"
                                                                      cy="-1"
                                                                      r="1.5"
                                                                    />
                                                                    <circle
                                                                      className="rs-fg-pupil"
                                                                      cy="-1"
                                                                      r=".85"
                                                                    />
                                                                  </g>
                                                                </g>
                                                                <g className="rs-fg-front">
                                                                  <path
                                                                    className="rs-fg-bill"
                                                                    d="M3 -1.9C0 -2.8 -5 -2.8 -8 -1.8C-9.8 -.9 -9.8 .9 -8 1.8C-5 2.8 0 2.8 3 1.9Z"
                                                                  />
                                                                  <path
                                                                    className="rs-fg-mid"
                                                                    d="M-.6 -2.5Q-3 -2.6 -5 -2.4V2.4Q-3 2.6 -.6 2.5Z"
                                                                  />
                                                                  <path
                                                                    className="rs-fg-tip"
                                                                    d="M-4 -2.5Q-6.4 -2.4 -8 -1.8C-9.8 -.9 -9.8 .9 -8 1.8Q-6.4 2.4 -4 2.5Z"
                                                                  />
                                                                  <path
                                                                    className="rs-fg-seam"
                                                                    d="M2.4 -1.5H-6.8A1.5 1.5 0 0 0 -6.8 1.5H2.4"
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
                                              </g>
                                            </g>
                                          </g>
                                        </g>
                                      </g>
                                    </g>
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
        <path className="rs-fg-tip" d="M34.4 47L19.6 52.6L32.9 53Z" />
        <path
          className="rs-fg-body"
          d="M56.3 42.4C54.7 36.3 46.1 33.7 39.1 36.3C32.1 39 27.4 43.9 21.2 48.1C25.8 50.4 31.3 51.1 36 53C41.4 56.1 49.2 55.3 53.5 50.8C55.9 48.2 57 45.4 56.3 42.4Z"
        />
        <path
          className="rs-fg-wing"
          d="M51.1 41.2C46.1 36.6 38.8 38.6 33.6 42.1C29.3 45.1 25.1 48 20.4 51.1C29 52.3 37.5 52.7 43.5 51.1C49.2 49.4 52.4 45.4 51.1 41.2Z"
        />
        <path
          className="rs-fg-line"
          d="M45.8 46.2C41.4 48.6 36.8 49.4 31.8 49.4M44.2 42.4C39.9 44.7 36.4 45.7 32.9 46.2"
        />
      </g>
    </g>
    <path className="rs-fg-wave" d="M6 90.5H22M27 90.5H33M53 90.5H58M87 90.5H94" />
  </>
);

/**
 * American flamingo spinner. You can pick a behavior (filter-feed / head-flag / one-leg) and a morph (the adult
 * / the gray juvenile).
 */
export function AmericanFlamingoSpinner(
  props: AnimalSpinnerProps<AmericanFlamingoMorph, AmericanFlamingoBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="american-flamingo"
      prefix="fg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
