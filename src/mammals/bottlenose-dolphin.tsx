import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Bottlenose dolphin (Tursiops truncatus). Spec: specs/058-bottlenose-dolphin/spec.md
//
// Seen from the side, facing right; while it travels the view follows it and the water passes by.
// Behaviors: leap (out of the water in an arc and back in, head first) / swim (up and down beats of the flukes) /
// spy-hop (the body upright, the head out of the water).
// Morphs: the ordinary countershaded grey, and the rare albino.

/** Species metadata. */
export const BOTTLENOSE_DOLPHIN_INFO = {
  id: "bottlenose-dolphin",
  group: "mammals",
  nameJa: "バンドウイルカ",
  nameEn: "Bottlenose dolphin",
  scientificName: "Tursiops truncatus",
  behaviors: [
    {
      id: "leap",
      nameJa: "ジャンプ",
      nameEn: "Leap",
      descriptionJa:
        "水面から全身で飛び出し、弧を描いて頭から水に戻る。何度も続けて跳ぶことが多い。",
      descriptionEn:
        "Breaks free of the water, flies in an arc and goes back in head first. It often leaps several times in a row.",
      cycleSeconds: 3.2,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa: "尾びれを上下に動かして進む。胸びれは、おもに向きを変えるのに使う。",
      descriptionEn:
        "Drives itself forward by moving its flukes up and down. The flippers serve mainly to steer.",
      cycleSeconds: 3.2,
    },
    {
      id: "spy-hop",
      nameJa: "スパイホップ",
      nameEn: "Spy-hop",
      descriptionJa: "体を縦にして頭を水の上に出し、また水の中へ戻る。",
      descriptionEn: "Holds its body upright, lifts its head out of the water, and sinks back in.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "058-bottlenose-dolphin",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BottlenoseDolphinMorph = (typeof BOTTLENOSE_DOLPHIN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BottlenoseDolphinBehavior = (typeof BOTTLENOSE_DOLPHIN_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "albino"] as const;
const BEHAVIORS = ["leap", "swim", "spy-hop"] as const;

// fin: the dorsal fin and the near flipper. far: the far flipper and the far fluke. line: the mouth. edge: only
// for mono, the line around the near flipper. water, foam: the sea, its surface and the splash.
const PALETTE: Palette<
  "body" | "belly" | "fin" | "far" | "line" | "eye" | "edge" | "water" | "foam"
> = {
  color: {
    body: "#637a8d",
    belly: "#dfe6ea",
    fin: "#4f6475",
    far: "#3f5060",
    line: "#3a4a57",
    eye: "#1b252e",
    edge: "transparent",
    water: "#86c5e2",
    foam: "#b7dcec",
  },
  mono: {
    body: "ink",
    belly: "ink",
    fin: "ink",
    far: "ink",
    line: "paper",
    eye: "paper",
    edge: "paper",
    water: "ink",
    foam: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    albino: {
      color: {
        body: "#efd9d6",
        belly: "#fbf3f0",
        fin: "#e4c2bf",
        far: "#cfa5a3",
        line: "#b98582",
        eye: "#b5434f",
      },
    },
  },
};

// The body is a chain: every piece (j1 to j7) turns on the end of the one before it, where the grey meets the white,
// and moves a little later. The rear end of a piece is a fan around that point, which fills the gap a bend opens.
// The dorsal fin has a chain of its own, because it lies under the pieces behind it.
// In the leap the angles are those of a path through the air and the water: the tail follows where the head went.
// What stands still in the water (rip, deep, the splashes sp) passes at 60 units a second; so does the surface.
// Mono leaves out the sea, its lines (rip) and the crown and drops of a splash, which would be lumps of ink on the
// body: it has the surface, and two arcs (arc) on the side of the back.
const CSS = `
.rs-dl-body{fill:var(--rs-body)}
.rs-dl-belly{fill:var(--rs-belly)}
.rs-dl-fin{fill:var(--rs-fin)}
.rs-dl-far{fill:var(--rs-far)}
.rs-dl-eye{fill:var(--rs-eye);transform-origin:14.6px -.6px}
.rs-dl-mouth,.rs-dl-edge,.rs-dl-top,.rs-dl-rip,.rs-dl-deep,.rs-dl-arc{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-dl-mouth{stroke:var(--rs-line);stroke-width:1}
.rs-dl-edge{stroke:var(--rs-edge);stroke-width:2.2}
.rs-dl-sea{fill:var(--rs-water);transform-origin:50px 96.5px}
.rs-dl-veil{opacity:.18}
.rs-dl-foam{fill:var(--rs-foam)}
.rs-dl-sea,.rs-dl-crown,.rs-dl-dr,.rs-dl-rip,[data-variant=color] .rs-dl-arc{display:none}
[data-variant=color] .rs-dl-sea,[data-variant=color] .rs-dl-crown,[data-variant=color] .rs-dl-dr,[data-variant=color] .rs-dl-rip{display:inline}
.rs-dl-top,.rs-dl-rip,.rs-dl-deep,.rs-dl-arc{stroke:var(--rs-foam);stroke-width:1.8}
.rs-dl-top{stroke-width:2.2}
.rs-dl-rip,.rs-dl-deep{stroke-dasharray:10 16 6 16}
.rs-dl-out .rs-dl-arc{transform:translate(6px)}
.rs-dl-sp{transform-origin:0px 0px;transform:scale(0)}
.rs-dl-size{transform:scale(.88)}
.rs-dl-n{transform-origin:5px 3.4px}
.rs-dl-pn{transform-origin:3px 5px}
.rs-dl-pf{transform-origin:8px 4px}
.rs-dl-j1{transform-origin:-5px 3.7px}
.rs-dl-j2{transform-origin:-12px 3.7px}
.rs-dl-j3{transform-origin:-19px 3.4px}
.rs-dl-j4{transform-origin:-26px 2.9px}
.rs-dl-j5{transform-origin:-32.5px 2.3px}
.rs-dl-j6{transform-origin:-38px 1.5px}
.rs-dl-j7{transform-origin:-43px .6px}
.rs-dl-b-leap .rs-dl-r{transform:translate(57px,27px) rotate(6deg);animation:rs-dl-leap calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-b-leap .rs-dl-j{transform:rotate(-9deg);animation:rs-dl-bend calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-b-leap .rs-dl-j2{animation-delay:calc(-3.115s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-j3{animation-delay:calc(-3.03s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-j4{animation-delay:calc(-2.945s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-j5{animation-delay:calc(-2.86s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-j6{animation-delay:calc(-2.775s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-j7{animation-delay:calc(-2.69s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-n{animation:rs-dl-nod calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-leap .rs-dl-pn,.rs-dl-b-leap .rs-dl-pf{animation:rs-dl-steer calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-leap .rs-dl-top,.rs-dl-b-swim .rs-dl-top{animation:rs-dl-flow calc(.4s / var(--rs-speed)) linear infinite}
.rs-dl-b-leap .rs-dl-rip{animation:rs-dl-pass calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-b-leap .rs-dl-sp{animation:rs-dl-splash calc(3.2s / var(--rs-speed)) linear infinite;animation-delay:calc(-2.68s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-out{animation-delay:calc(-.96s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-dr{animation:rs-dl-drops calc(3.2s / var(--rs-speed)) linear infinite;animation-delay:calc(-2.68s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-out .rs-dl-dr{animation-delay:calc(-.96s / var(--rs-speed))}
.rs-dl-b-leap .rs-dl-eye{animation:rs-dl-blink calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-deep,.rs-dl-b-swim .rs-dl-rip,.rs-dl-b-swim .rs-dl-sea,.rs-dl-b-swim .rs-dl-sp,.rs-dl-b-spy-hop .rs-dl-sp{display:none}
.rs-dl-b-swim .rs-dl-deep{display:inline}
.rs-dl-b-swim .rs-dl-line{transform:translateY(-44px)}
.rs-dl-b-swim .rs-dl-r{transform:translate(57px,54px);animation:rs-dl-heave calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-swim .rs-dl-n{animation:rs-dl-look calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-swim .rs-dl-j{animation:rs-dl-beat calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-swim .rs-dl-j4,.rs-dl-b-swim .rs-dl-j5,.rs-dl-b-swim .rs-dl-j6,.rs-dl-b-swim .rs-dl-j7{animation:rs-dl-kick calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-swim .rs-dl-j2{animation-delay:calc(-1.53s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-j3{animation-delay:calc(-1.46s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-j4{animation-delay:calc(-1.39s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-j5{animation-delay:calc(-1.32s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-j6{animation-delay:calc(-1.25s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-j7{animation-delay:calc(-1.18s / var(--rs-speed))}
.rs-dl-b-swim .rs-dl-pn,.rs-dl-b-swim .rs-dl-pf{animation:rs-dl-steer calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-swim .rs-dl-deep{animation:rs-dl-pass calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-b-swim .rs-dl-eye{animation:rs-dl-blink calc(3.2s / var(--rs-speed)) linear infinite}
.rs-dl-b-spy-hop .rs-dl-sea{transform:scaleY(1.588)}
.rs-dl-b-spy-hop .rs-dl-size{transform:scale(.8)}
.rs-dl-b-spy-hop .rs-dl-line{transform:translateY(-20px)}
.rs-dl-b-spy-hop .rs-dl-top{animation:rs-dl-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-spy-hop .rs-dl-r{transform:translate(50px,46px) rotate(-85deg);animation:rs-dl-rise calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-spy-hop .rs-dl-j{transform:rotate(3deg);animation:rs-dl-hang calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-spy-hop .rs-dl-n{animation:rs-dl-peek calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-spy-hop .rs-dl-pn,.rs-dl-b-spy-hop .rs-dl-pf{transform:rotate(25deg);animation:rs-dl-tread calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-dl-b-spy-hop .rs-dl-eye{animation:rs-dl-blink calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-dl-leap{0%,100%{transform:translate(58px,25px) rotate(0deg)}5%{transform:translate(59.2px,26.8px) rotate(12.8deg)}10%{transform:translate(60.4px,32px) rotate(24.5deg)}15%{transform:translate(61.2px,40.8px) rotate(34.4deg)}19%{transform:translate(61.7px,50.3px) rotate(41deg)}23%{transform:translate(62px,61.6px) rotate(40deg)}27%{transform:translate(62px,68.8px) rotate(31.5deg)}31%{transform:translate(61.7px,73.7px) rotate(22.8deg)}36%{transform:translate(61.1px,77.5px) rotate(13deg)}42%{transform:translate(59.9px,79.5px) rotate(4.6deg)}50%{transform:translate(58px,80px) rotate(0deg)}58%{transform:translate(56.1px,79.5px) rotate(-4.6deg)}64%{transform:translate(54.9px,77.5px) rotate(-13deg)}69%{transform:translate(54.3px,73.7px) rotate(-22.8deg)}73%{transform:translate(54px,68.8px) rotate(-31.5deg)}77%{transform:translate(54px,61.6px) rotate(-40deg)}81%{transform:translate(54.3px,50.3px) rotate(-41deg)}85%{transform:translate(54.8px,40.8px) rotate(-34.4deg)}90%{transform:translate(55.6px,32px) rotate(-24.5deg)}95%{transform:translate(56.8px,26.8px) rotate(-12.8deg)}}
@keyframes rs-dl-bend{0%,100%{transform:rotate(-11.4deg)}6%{transform:rotate(-10.9deg)}12%{transform:rotate(-9.3deg)}18%{transform:rotate(-7.3deg)}22%{transform:rotate(.3deg)}26%{transform:rotate(5.8deg)}31%{transform:rotate(6.3deg)}37%{transform:rotate(5.2deg)}43%{transform:rotate(3.2deg)}50%{transform:rotate(.9deg)}57%{transform:rotate(2.2deg)}63%{transform:rotate(4.4deg)}69%{transform:rotate(6deg)}74%{transform:rotate(7deg)}78%{transform:rotate(4deg)}82%{transform:rotate(-3.5deg)}88%{transform:rotate(-8.4deg)}94%{transform:rotate(-10.3deg)}}
@keyframes rs-dl-nod{0%,100%{transform:rotate(6.5deg)}14%{transform:rotate(4.4deg)}22%{transform:rotate(-3.8deg)}32%{transform:rotate(-4.9deg)}44%{transform:rotate(-1.5deg)}56%{transform:rotate(-2.5deg)}66%{transform:rotate(-5.1deg)}76%{transform:rotate(-2.4deg)}84%{transform:rotate(4.6deg)}}
@keyframes rs-dl-steer{0%,100%{transform:rotate(12deg)}25%{transform:rotate(30deg)}50%{transform:rotate(20deg)}75%{transform:rotate(26deg)}}
@keyframes rs-dl-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:192}}
@keyframes rs-dl-flow{0%{transform:translate(0px)}100%{transform:translate(-24px)}}
@keyframes rs-dl-splash{0%,100%{transform:translate(77px,62.5px) scale(0)}4%{transform:translate(69.3px,62.5px) scale(.5,.3)}10%{transform:translate(57.8px,62.5px) scale(1.1)}16%{transform:translate(46.3px,62.5px) scale(1.2,.8)}22%{transform:translate(34.8px,62.5px) scale(1,.3)}26%{transform:translate(27.1px,62.5px) scale(0)}}
@keyframes rs-dl-drops{0%,100%{transform:translateY(10px) scale(.4)}10%{transform:translateY(0) scale(1)}16%{transform:translateY(2px) scale(1.15,1)}25%{transform:translateY(16px) scale(1.2,.6)}}
@keyframes rs-dl-heave{0%,100%{transform:translate(57px,52.6px) rotate(3deg)}50%{transform:translate(57px,55.4px) rotate(-3deg)}}
@keyframes rs-dl-look{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rs-dl-beat{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-dl-kick{0%,100%{transform:rotate(-8.5deg)}50%{transform:rotate(8.5deg)}}
@keyframes rs-dl-rise{0%,100%{transform:translate(54px,65px) rotate(-30deg);animation-timing-function:ease-in}18%{transform:translate(53px,56px) rotate(-60deg);animation-timing-function:ease-out}34%,51%{transform:translate(51px,45.4px) rotate(-88deg)}42%,60%{transform:translate(51px,46.8px) rotate(-85deg)}68%{transform:translate(51px,45.4px) rotate(-88deg);animation-timing-function:ease-in}84%{transform:translate(53px,56px) rotate(-60deg);animation-timing-function:ease-out}}
@keyframes rs-dl-hang{0%,18%,84%,100%{transform:rotate(6deg)}34%,51%,68%{transform:rotate(4deg)}42%,60%{transform:rotate(-3deg)}}
@keyframes rs-dl-sway{0%,100%{transform:translate(-2px)}50%{transform:translate(-8px)}}
@keyframes rs-dl-peek{0%,100%{transform:rotate(0)}38%,64%{transform:rotate(12deg)}}
@keyframes rs-dl-tread{0%,100%{transform:rotate(16deg)}34%,51%,68%{transform:rotate(30deg)}42%,60%{transform:rotate(20deg)}}
@keyframes rs-dl-blink{0%,51%,57%,100%{transform:scaleY(1)}54%{transform:scaleY(.1)}}
`;

const SEA = <path className="rs-dl-sea" d="M3 62.5H97V84Q97 96.5 84.5 96.5H15.5Q3 96.5 3 84Z" />;

const SPLASH = (
  <>
    <path
      className="rs-dl-foam rs-dl-crown"
      d="M-11 0C-10 -4.6 -7.6 -2.6 -6.4 -8C-4 -4.6 -2.4 -6.6 -.6 -12C.8 -6.4 3 -5.4 5.4 -9.4C5.8 -3.6 9.6 -4.6 11 0Z"
    />
    <g className="rs-dl-foam rs-dl-dr">
      <circle cx="-8.6" cy="-13" r="1.5" />
      <circle cx="-2.8" cy="-18" r="1.9" />
      <circle cx="3.6" cy="-15.4" r="1.4" />
      <circle cx="8.8" cy="-12" r="1.7" />
    </g>
    <path className="rs-dl-arc" d="M16 -1Q17 -8 23 -11M22 -1Q23.4 -5 28 -6" />
  </>
);

const ART = (
  <>
    {SEA}
    <path className="rs-dl-rip" d="M10 71H92M8 81H94M14 90H88" />
    <path className="rs-dl-deep" d="M12 31H90M4 79H88M16 88H92" />
    <g className="rs-dl-r">
      <g className="rs-dl-size">
        <g className="rs-dl-pf">
          <path
            className="rs-dl-far"
            d="M6.4 4.6C6.8 10 2 16.4 -5.4 19Q-6.6 19.2 -6.2 18C-4.8 14.2 -4.6 10.6 -2.6 6.6C-.4 2.4 6.2 1 6.4 4.6Z"
            transform="translate(5 -.6)"
          />
        </g>
        <g className="rs-dl-j rs-dl-j1">
          <g className="rs-dl-j rs-dl-j2">
            <path
              className="rs-dl-fin rs-dl-dorsal"
              d="M-3 -6.5C-6 -12 -11.4 -19 -20.4 -20.4Q-21.6 -20.4 -21 -19.2C-18.8 -15 -19 -10.4 -21.4 -5.6Z"
            />
          </g>
        </g>
        <path
          className="rs-dl-body"
          d="M5.1 -9.9C1.7 -9.9 -1.8 -10.4 -5.3 -10.3A14 14 0 0 0 -8.9 -9.7L-5.6 3.7L-6.8 10A6.6 6.6 0 0 0 -5.1 10.3C-1.7 10.4 1.7 9.9 5.1 9.9A6.5 6.5 0 0 0 6.7 9.7L5.6 3.4L8.6 -9.4A13.3 13.3 0 0 0 5.1 -9.9Z"
        />
        <path
          className="rs-dl-belly"
          d="M5 3.4L-5.6 3.7L-6.7 9.6A6.1 6.1 0 0 0 -5.1 9.8C-1.7 9.9 1.7 9.4 5.1 9.4A6 6 0 0 0 6.9 9.1L5.6 3.4Z"
        />
        <g className="rs-dl-n">
          <path
            className="rs-dl-body rs-dl-head"
            d="M5 -9.9C10 -10 14.4 -9.9 17.4 -8.2C20.2 -6.6 21.6 -4.4 22 -2.4C24 -2.8 26.4 -2.6 28 -1.9C30.2 -1 30.2 1 29.9 1.9C29.7 3.8 28.4 4.6 26.8 4.6C24.4 4.7 22.4 5.4 20.4 6.5C16.4 8.8 11 9.9 5 9.9Z"
          />
          <path
            className="rs-dl-belly"
            d="M4.6 3.4L5 3.4C10 3.4 16 4 20 2.4C23.2 2.8 26.8 1.5 29.7 1.7C29.4 3.4 28.2 4.1 26.8 4.1C24.4 4.2 22.2 4.9 20.2 6C16.4 8.3 11 9.4 5 9.4H4.6Z"
          />
          <path className="rs-dl-mouth" d="M29.6 1.6C26.8 1.4 23.2 2.8 20 2.4Q18 2 17.2 .2" />
          <ellipse className="rs-dl-eye" cx="14.6" cy="-.6" rx="1.7" ry="1.9" />
        </g>
        <g className="rs-dl-j rs-dl-j1">
          <path
            className="rs-dl-body"
            d="M-5.3 -10.3C-8.1 -10.2 -10.9 -9.9 -13.7 -9.6A13.4 13.4 0 0 0 -17.1 -8.7L-12.6 3.7L-14.3 9.3A6 6 0 0 0 -12.8 9.7C-10.2 10 -7.7 10.2 -5.1 10.3L-5 3.7Z"
          />
          <path
            className="rs-dl-belly"
            d="M-4.6 3.7L-12.6 3.7L-14.1 8.8A5.5 5.5 0 0 0 -12.7 9.2C-10.2 9.5 -7.7 9.7 -5.1 9.8L-4.7 9.8Z"
          />
          <g className="rs-dl-j rs-dl-j2">
            <path
              className="rs-dl-body"
              d="M-13.7 -9.6C-16.4 -9.2 -19 -8.5 -21.6 -7.9A11.6 11.6 0 0 0 -24.4 -6.8L-19.6 3.4L-21.3 7.8A5 5 0 0 0 -20.1 8.2C-17.7 8.8 -15.2 9.4 -12.8 9.7L-12 3.7Z"
            />
            <path
              className="rs-dl-belly"
              d="M-11.6 3.7L-19.6 3.4L-21.1 7.3A4.5 4.5 0 0 0 -20 7.8C-17.6 8.3 -15.1 8.9 -12.7 9.2L-12.3 9.2Z"
            />
            <g className="rs-dl-j rs-dl-j3">
              <path
                className="rs-dl-body"
                d="M-21.6 -7.9C-23.9 -7.4 -26.1 -6.7 -28.4 -6A9.3 9.3 0 0 0 -30.6 -5.1L-26.6 2.9L-27.8 6.1A3.7 3.7 0 0 0 -27 6.4C-24.7 7.1 -22.4 7.7 -20.1 8.2L-19 3.4Z"
              />
              <path
                className="rs-dl-belly"
                d="M-18.6 3.4L-26.6 2.9L-27.6 5.6A3.2 3.2 0 0 0 -26.8 6C-24.6 6.6 -22.3 7.2 -20 7.8L-19.6 7.8Z"
              />
              <g className="rs-dl-j rs-dl-j4">
                <path
                  className="rs-dl-body"
                  d="M-28.4 -6C-30.3 -5.5 -32.2 -5.1 -34.2 -4.6A7.1 7.1 0 0 0 -35.9 -3.9L-33.1 2.3L-33.8 4.6A2.6 2.6 0 0 0 -33.1 4.9C-31.1 5.3 -29 5.9 -27 6.4L-26 2.9Z"
                />
                <path
                  className="rs-dl-belly"
                  d="M-25.6 2.9L-33.1 2.3L-33.5 4.2A2.1 2.1 0 0 0 -33 4.4C-30.9 4.9 -28.9 5.4 -26.8 6L-26.4 6Z"
                />
                <g className="rs-dl-j rs-dl-j5">
                  <path
                    className="rs-dl-body"
                    d="M-34.2 -4.6C-35.7 -4.2 -37.3 -3.9 -38.9 -3.6A5.2 5.2 0 0 0 -40.2 -3.2L-38.6 1.5L-39 3.5A2.3 2.3 0 0 0 -38.4 3.7C-36.6 4 -34.9 4.4 -33.1 4.9L-32.5 2.3Z"
                  />
                  <path
                    className="rs-dl-belly"
                    d="M-32.1 2.3L-38 3.3C-36.2 3.6 -34.3 4.1 -32.5 4.5L-32.1 4.5Z"
                  />
                  <g className="rs-dl-j rs-dl-j6">
                    <path
                      className="rs-dl-body"
                      d="M-38.9 -3.6C-40.4 -3.4 -41.9 -3.1 -43.4 -2.9A3.6 3.6 0 0 0 -44.3 -2.7L-43.6 .6L-43.9 2.8A2.4 2.4 0 0 0 -43.3 3C-41.7 3.2 -40 3.4 -38.4 3.7L-38 1.5Z"
                    />
                    <g className="rs-dl-j rs-dl-j7">
                      <path
                        className="rs-dl-far rs-dl-fluke"
                        d="M-45 -2.5C-47.5 -4.3 -51 -4.6 -55.4 -3.6C-53.8 -2.4 -53 -.8 -52.6 .8L-44 2Z"
                      />
                      <path
                        className="rs-dl-body rs-dl-fluke"
                        d="M-42 -3.1C-46 -2.7 -50.4 -1 -52.6 .8C-53.8 2.2 -56 3.4 -58.8 4C-55 7.2 -47.6 6.2 -42 3.1Z"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
        <g className="rs-dl-pn">
          <path
            className="rs-dl-edge"
            d="M6.4 4.6C6.8 10 2 16.4 -5.4 19Q-6.6 19.2 -6.2 18C-4.8 14.2 -4.6 10.6 -2.6 6.6C-.4 2.4 6.2 1 6.4 4.6Z"
          />
          <path
            className="rs-dl-fin"
            d="M6.4 4.6C6.8 10 2 16.4 -5.4 19Q-6.6 19.2 -6.2 18C-4.8 14.2 -4.6 10.6 -2.6 6.6C-.4 2.4 6.2 1 6.4 4.6Z"
          />
        </g>
      </g>
    </g>
    <g className="rs-dl-veil">{SEA}</g>
    <g className="rs-dl-line">
      <svg x="3" y="58" width="94" height="9">
        <path
          className="rs-dl-top"
          d="M-12 4.5q6 -2 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"
        />
      </svg>
    </g>
    <g className="rs-dl-sp">{SPLASH}</g>
    <g className="rs-dl-sp rs-dl-out">
      <g transform="scale(-1 1)">{SPLASH}</g>
    </g>
  </>
);

/** Bottlenose dolphin spinner. You can pick a behavior (leap / swim / spy-hop) and a morph (normal / albino). */
export function BottlenoseDolphinSpinner(
  props: AnimalSpinnerProps<BottlenoseDolphinMorph, BottlenoseDolphinBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="bottlenose-dolphin"
      prefix="dl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
