import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Great white shark (Carcharodon carcharias). Spec: specs/070-great-white-shark/spec.md
//
// Seen from the side, facing right; while it travels the view follows it and specks in the water pass by.
// Behaviors: swim and glide (up with beats of the tail, down with the tail still) / spy hop (the head out of the
// water). The tail of a shark beats from side to side, so from here it does not go up and down: it gets narrow and
// wide.
// Morphs: only the wild type.

/** Species metadata. */
export const GREAT_WHITE_SHARK_INFO = {
  id: "great-white-shark",
  group: "fishes",
  nameJa: "ホホジロザメ",
  nameEn: "Great white shark",
  scientificName: "Carcharodon carcharias",
  behaviors: [
    {
      id: "swim-glide",
      nameJa: "泳いで上り、滑って下る",
      nameEn: "Swim up, glide down",
      descriptionJa:
        "尾びれを左右に振って上へ泳ぎ、下りは尾を止めて滑るように沈む。水平に泳ぐよりエネルギーを使わない。",
      descriptionEn:
        "Swims up with beats of its tail from side to side, then holds it still and glides down. This costs it less energy than swimming on the level.",
      cycleSeconds: 6,
    },
    {
      id: "spy-hop",
      nameJa: "スパイホップ",
      nameEn: "Spy-hop",
      descriptionJa: "水面から頭を出して、水の上にあるものを見る。好奇心の強いサメで、目もよい。",
      descriptionEn:
        "Lifts its head out of the water to look at something above it. It is a curious shark with good eyesight.",
      cycleSeconds: 5,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "070-great-white-shark",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GreatWhiteSharkMorph = (typeof GREAT_WHITE_SHARK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GreatWhiteSharkBehavior = (typeof GREAT_WHITE_SHARK_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["swim-glide", "spy-hop"] as const;

// fin: the dorsal fin and the near pectoral fin. far: the far pectoral fin. line: the gill slits and the keel.
// edge: only for mono, the line around the near pectoral fin and the gap between the body and the surface. water: the specks, the surface and the sea; mono has
// only the surface, because specks would look like bumps where they touch the animal.
const PALETTE: Palette<
  "body" | "belly" | "fin" | "far" | "line" | "mouth" | "teeth" | "eye" | "glint" | "edge" | "water"
> = {
  color: {
    body: "#6d7b86",
    belly: "#e3e9ec",
    fin: "#5d6b75",
    far: "#46525b",
    line: "#46525b",
    mouth: "#5a3a42",
    teeth: "#ffffff",
    eye: "#161c22",
    glint: "#ffffff",
    edge: "transparent",
    water: "#86c5e2",
  },
  mono: {
    body: "ink",
    belly: "ink",
    fin: "ink",
    far: "ink",
    line: "paper",
    mouth: "paper",
    teeth: "ink",
    eye: "paper",
    glint: "ink",
    edge: "paper",
    water: "ink",
  },
  primary: "body",
  secondary: "belly",
};

// The body is one smooth outline cut across into pieces (head, trunk, j1 to j4). A piece that swings towards the
// viewer or away is narrowed (scaleX), and what follows is carried along (skewY): cuts stay vertical, so the
// outline has no steps. A piece narrows where it runs on under its neighbor, so that it does not show in a bend.
// Every piece moves a little later than the one before it.
// The surface is there twice: in color it runs in front of the shark, in mono behind it, or it would cut the gill
// slits to pieces.
const CSS = `
.rs-ws-body{fill:var(--rs-body)}
.rs-ws-belly{fill:var(--rs-belly)}
.rs-ws-fin{fill:var(--rs-fin)}
.rs-ws-far{fill:var(--rs-far)}
.rs-ws-eye{fill:var(--rs-eye)}
.rs-ws-glint{fill:var(--rs-glint)}
.rs-ws-mouth{fill:var(--rs-mouth)}
.rs-ws-teeth{fill:var(--rs-teeth)}
.rs-ws-gill,.rs-ws-edge,.rs-ws-specks,.rs-ws-top{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ws-gill{stroke:var(--rs-line);stroke-width:.9}
.rs-ws-edge{stroke:var(--rs-edge);stroke-width:2.4}
.rs-ws-specks{stroke:var(--rs-water);stroke-width:1.6;stroke-dasharray:1.6 24 2.6 14.8}
.rs-ws-top{stroke:var(--rs-water);stroke-width:2.2}
.rs-ws-rim{fill:none;stroke:var(--rs-edge);stroke-width:4.4}
.rs-ws-sea{fill:var(--rs-water);opacity:.28}
.rs-ws-specks,.rs-ws-surface{display:none}
[data-variant=color] .rs-ws-b-swim-glide .rs-ws-specks,[data-variant=color] .rs-ws-b-spy-hop .rs-ws-front,.rs-ws-b-spy-hop .rs-ws-behind{display:inline}
[data-variant=color] .rs-ws-behind{display:none}
.rs-ws-r{transform:translate(53.5px,50px) scale(.94)}
.rs-ws-h{transform-origin:11px 0px}
.rs-ws-j1{transform-origin:-10px 0px}
.rs-ws-j2{transform-origin:-19px 0px}
.rs-ws-j3{transform-origin:-28px 0px}
.rs-ws-j4{transform-origin:-36px 0px}
.rs-ws-pn,.rs-ws-pf{transform-origin:9px 6px;transform:rotate(12deg)}
.rs-ws-b-swim-glide .rs-ws-specks{animation:rs-ws-pass calc(6s / var(--rs-speed)) linear infinite}
.rs-ws-b-swim-glide .rs-ws-deep{animation:rs-ws-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-swim-glide .rs-ws-r{animation:rs-ws-rise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-swim-glide .rs-ws-p{animation:rs-ws-pitch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-swim-glide .rs-ws-h{animation:rs-ws-yaw calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-swim-glide .rs-ws-j{animation:rs-ws-bend calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-swim-glide .rs-ws-j2{animation-delay:calc(-5.92s / var(--rs-speed))}
.rs-ws-b-swim-glide .rs-ws-j3{animation-delay:calc(-5.84s / var(--rs-speed))}
.rs-ws-b-swim-glide .rs-ws-j4{animation:rs-ws-tail calc(6s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-5.76s / var(--rs-speed))}
.rs-ws-b-swim-glide .rs-ws-pn,.rs-ws-b-swim-glide .rs-ws-pf{animation:rs-ws-plane calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-spy-hop .rs-ws-r,.rs-ws-b-spy-hop .rs-ws-gap{transform:translate(47px,50px) scale(.8) rotate(-68deg);animation:rs-ws-peek calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-spy-hop .rs-ws-h{animation:rs-ws-look calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-spy-hop .rs-ws-j{animation:rs-ws-tread calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-spy-hop .rs-ws-j2{animation-delay:calc(-2.35s / var(--rs-speed))}
.rs-ws-b-spy-hop .rs-ws-j3{animation-delay:calc(-2.2s / var(--rs-speed))}
.rs-ws-b-spy-hop .rs-ws-j4{animation:rs-ws-scull calc(2.5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-2.05s / var(--rs-speed))}
.rs-ws-b-spy-hop .rs-ws-pn,.rs-ws-b-spy-hop .rs-ws-pf{animation:rs-ws-brace calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-ws-b-spy-hop .rs-ws-top{animation:rs-ws-sway calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ws-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:258}}
@keyframes rs-ws-sink{0%,100%{transform:translateY(-11.5px)}4%{transform:translateY(-12px)}62%{transform:translateY(12px)}}
@keyframes rs-ws-rise{4%{transform:translate(53.5px,59px) scale(.94)}62%{transform:translate(53.5px,42px) scale(.94)}0%,100%{transform:translate(53.5px,58.7px) scale(.94)}}
@keyframes rs-ws-pitch{0%,100%{transform:rotate(4deg)}30%{transform:rotate(-19deg)}60%{transform:rotate(0)}84%{transform:rotate(17deg)}}
@keyframes rs-ws-yaw{0%,60%,100%{transform:none}5%,23%,42%{transform:scaleX(1.02) skewY(-1.5deg)}14%,33%,51%{transform:scaleX(.95) skewY(1.5deg)}}
@keyframes rs-ws-bend{0%,60%,100%{transform:none}5%,23%,42%{transform:scaleX(1.02) skewY(-3deg)}14%,33%,51%{transform:scaleX(.88) skewY(4deg)}}
@keyframes rs-ws-tail{0%,60%,100%{transform:none}5%,23%,42%{transform:scaleX(1.06) skewY(-4deg)}14%,33%,51%{transform:scaleX(.4) skewY(5deg)}}
@keyframes rs-ws-plane{0%,100%{transform:rotate(14deg)}30%{transform:rotate(6deg)}80%{transform:rotate(22deg)}}
@keyframes rs-ws-peek{0%,100%{transform:translate(49px,62px) scale(.8) rotate(-30deg)}30%,62%{transform:translate(47px,48px) scale(.8) rotate(-71deg)}46%{transform:translate(47px,50.4px) scale(.8) rotate(-67deg)}}
@keyframes rs-ws-look{0%,28%,100%{transform:none}40%{transform:scaleX(.95) skewY(4deg)}58%{transform:scaleX(1.02) skewY(-4deg)}}
@keyframes rs-ws-tread{0%,100%{transform:scaleX(1.02) skewY(-3deg)}50%{transform:scaleX(.93) skewY(3deg)}}
@keyframes rs-ws-scull{0%,100%{transform:scaleX(1.1) skewY(-4deg)}50%{transform:scaleX(.5) skewY(4deg)}}
@keyframes rs-ws-brace{0%,100%{transform:rotate(6deg)}50%{transform:rotate(18deg)}}
@keyframes rs-ws-sway{0%,100%{transform:translate(-2px)}50%{transform:translate(-10px)}}
`;

const ART = (
  <>
    <g className="rs-ws-deep">
      <path className="rs-ws-specks" d="M5 15H92M16 30H95M8 52H88M24 70H95M7 86H90" />
    </g>
    <svg className="rs-ws-surface rs-ws-behind" x="3" y="31.5" width="94" height="9">
      <path
        className="rs-ws-top"
        d="M-12 4.5q6 -2 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"
      />
      <svg x="-3" y="-31.5" width="100" height="100">
        <g className="rs-ws-gap">
          <path
            className="rs-ws-rim"
            d="M6 -12C13.3 -11.8 15.7 -11.6 18 -11.2C21.3 -10.7 24.7 -9.7 28 -8.6C30.3 -7.8 32.7 -6.7 35 -5.4C36.7 -4.5 38.3 -3.1 40 -2C41.6 -1 42.6 0 42.4 1C42.2 2 41.4 2.1 40 2.6C38.3 3.6 36.7 4.7 35 5.6C32.7 6.8 30.3 8.1 28 9C24.7 10.2 21.3 11.3 18 11.8C15.7 12.2 13.3 12.4 6 12.4"
          />
        </g>
      </svg>
    </svg>
    <g className="rs-ws-r">
      <g className="rs-ws-p">
        <g className="rs-ws-pf">
          <path
            className="rs-ws-far"
            d="M17.6 7C16.6 14 12 19.4 5.4 22Q3.8 22.6 4.4 21C8 16.4 9 12 10 8Z"
          />
        </g>
        <path
          className="rs-ws-fin rs-ws-dorsal"
          d="M4.9 -10.6C1.2 -13.4 -2.4 -21.4 -8 -26.4Q-9.8 -27.4 -10 -25.4C-9.8 -20 -9.4 -13 -13.8 -7.8L-12 -5Z"
        />
        <g className="rs-ws-j rs-ws-j1">
          <path
            className="rs-ws-far rs-ws-pelvic"
            d="M-10.6 8.4C-12.4 11 -14 12.8 -16.6 13.4C-16.2 11.2 -16.2 9.4 -16.4 7Z"
          />
          <path
            className="rs-ws-body"
            d="M-8.7 -9L-10 -9.5C-13 -8.7 -16 -7.7 -19 -6.8V6.6C-16 7.6 -13 8.6 -10 9.5L-8.7 9Z"
          />
          <path
            className="rs-ws-belly"
            d="M-8.3 3.3C-9.9 3.6 -11.4 4.1 -13 3.9C-15.1 3.7 -17.3 2.5 -19.4 1.9V5.7C-15.7 7 -12 8.3 -8.3 9.2Z"
          />
          <g className="rs-ws-j rs-ws-j2">
            <path
              className="rs-ws-fin rs-ws-dorsal2"
              d="M-21.6 -5.4C-23.2 -7.2 -24.2 -7.8 -26 -8.2C-25.6 -6.6 -26.2 -5.2 -27.2 -3.6Z"
            />
            <path
              className="rs-ws-far rs-ws-anal"
              d="M-22.4 5C-24 6.8 -25 7.4 -26.8 7.8C-26.4 6.4 -26.8 5.2 -27.6 3.6Z"
            />
            <path
              className="rs-ws-body"
              d="M-17.7 -6.4L-19 -6.8C-20 -6.4 -21 -6.1 -22 -5.8C-24 -5.2 -26 -4.4 -28 -3.8V3.6C-26 4.2 -24 5 -22 5.6C-21 5.9 -20 6.2 -19 6.6L-17.7 6.2Z"
            />
            <path
              className="rs-ws-belly"
              d="M-17.3 2.6C-18.2 2.3 -19.1 2 -20 1.8C-22.8 1.3 -25.6 1.1 -28.4 1V2.8C-26.3 3.4 -24.1 4.2 -22 4.9C-20.4 5.4 -18.9 5.9 -17.3 6.4Z"
            />
            <g className="rs-ws-j rs-ws-j3">
              <path
                className="rs-ws-body"
                d="M-26.7 -3.4L-28 -3.8C-29.3 -3.3 -30.7 -2.9 -32 -2.6C-33.7 -2.2 -35.3 -2.1 -37 -2V2C-35.3 2.1 -33.7 2.1 -32 2.5C-30.7 2.8 -29.3 3.2 -28 3.6L-26.7 3.2Z"
              />
              <path
                className="rs-ws-belly"
                d="M-26.3 1.1C-26.9 1.1 -27.4 1 -28 1C-30.7 0.8 -33.3 0.8 -36 0.7V1.4C-34.7 1.4 -33.3 1.5 -32 1.8C-30.1 2.2 -28.2 2.8 -26.3 3.5Z"
              />
              <g className="rs-ws-j4">
                <path
                  className="rs-ws-body rs-ws-caudal"
                  d="M-34 -1.6L-36 -2.1C-40.6 -4.6 -45 -11.4 -49.6 -18.4Q-51 -20 -51 -18C-50.6 -11.6 -48 -5.4 -44.8 -.6C-46.6 4.4 -48.8 9 -49.4 14Q-49.4 15.8 -48 14.6C-43.9 10.9 -40.2 4.4 -36 2.1L-34 1.6Z"
                />
                <path className="rs-ws-gill rs-ws-keel" d="M-31 .1H-41" />
              </g>
            </g>
          </g>
        </g>
        <path
          className="rs-ws-body"
          d="M12.3 -11.3L11 -12C9.3 -12.1 7.7 -12.1 6 -12C1.3 -11.8 -3.3 -11 -8 -10C-8.7 -9.9 -9.3 -9.7 -10 -9.5V9.5C-9.3 9.7 -8.7 9.8 -8 10C-3.3 11.1 1.3 12.1 6 12.4C7.7 12.5 9.3 12.5 11 12.5L12.3 11.8Z"
        />
        <path
          className="rs-ws-belly"
          d="M12.7 3.3C10.8 4.2 8.9 2.4 7 2.6C4.7 2.9 2.3 4.9 0 5C-2 5.1 -4 3.4 -6 3.2C-7.5 3.1 -8.9 3.5 -10.4 3.7V8.7C-9.6 8.9 -8.8 9.1 -8 9.3C-3.3 10.4 1.3 11.4 6 11.7C8.2 11.9 10.5 11.8 12.7 11.7Z"
        />
        <g className="rs-ws-h">
          <path
            className="rs-ws-body rs-ws-head"
            d="M11 -12C13.3 -11.8 15.7 -11.6 18 -11.2C21.3 -10.7 24.7 -9.7 28 -8.6C30.3 -7.8 32.7 -6.7 35 -5.4C36.7 -4.5 38.3 -3.1 40 -2C41.6 -1 42.6 0 42.4 1C42.2 2 41.4 2.1 40 2.6C38.3 3.6 36.7 4.7 35 5.6C32.7 6.8 30.3 8.1 28 9C24.7 10.2 21.3 11.3 18 11.8C15.7 12.2 13.3 12.4 11 12.5Z"
          />
          <path
            className="rs-ws-belly"
            d="M11 3.5C11.5 3.5 12 3.5 12.5 3.4C14 3 15.5 -0.2 17 -0.4C18.3 -0.6 19.7 1.9 21 2C22.5 2.1 24 0.2 25.5 0.2C27 0.2 28.5 1.7 30 1.8C32 1.9 34 1.1 36 0.8C37.5 0.6 39.1 0.5 40.6 0.4Q41.4 1.4 40 1.9C38.3 2.9 36.7 4 35 4.9C32.7 6.1 30.3 7.4 28 8.3C24.7 9.5 21.3 10.6 18 11.1C15.7 11.5 13.3 11.7 11 11.8Z"
          />
          <path
            className="rs-ws-mouth"
            d="M37.4 3C34 3.6 30.6 4.4 27.6 3.6Q26.4 3.4 27 4.6C29.6 8 34.6 6.6 37.6 3.6Z"
          />
          <path
            className="rs-ws-teeth"
            d="M36.6 3L35 5.2L33.9 3.7L32.2 5.6L31.1 4.1L29.5 5.4L28.4 3.8Z"
          />
          <circle className="rs-ws-eye" cx="31.6" cy="-2.6" r="2.2" />
          <circle className="rs-ws-glint" cx="32.4" cy="-3.4" r=".7" />
          <path
            className="rs-ws-gill rs-ws-slits"
            d="M23.4 -4.8Q21.8 .2 23 4.8M21.3 -5Q19.7 .2 20.9 5.2M19.2 -5.1Q17.6 .2 18.8 5.2M17.1 -5.1Q15.5 0 16.7 4.6M15 -5.3Q13.4 -.9 14.5 2.9"
          />
        </g>
        <g className="rs-ws-pn">
          <path
            className="rs-ws-edge"
            d="M13.6 5.6C12.8 14 6.4 23.4 -3.4 27.8Q-5.6 28.4 -4.8 26.6C.4 21.4 3 14.4 5.6 7.6C7.4 3.6 13.6 2.6 13.6 5.6Z"
          />
          <path
            className="rs-ws-fin rs-ws-pectoral"
            d="M13.6 5.6C12.8 14 6.4 23.4 -3.4 27.8Q-5.6 28.4 -4.8 26.6C.4 21.4 3 14.4 5.6 7.6C7.4 3.6 13.6 2.6 13.6 5.6Z"
          />
        </g>
      </g>
    </g>
    <g className="rs-ws-surface rs-ws-front">
      <path className="rs-ws-sea" d="M3 36H97V84Q97 97 84.5 97H15.5Q3 97 3 84Z" />
      <svg x="3" y="31.5" width="94" height="9">
        <path
          className="rs-ws-top"
          d="M-12 4.5q6 -2 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"
        />
      </svg>
    </g>
  </>
);

/** Great white shark spinner. You can pick a behavior (swim up and glide down / spy-hop). */
export function GreatWhiteSharkSpinner(
  props: AnimalSpinnerProps<GreatWhiteSharkMorph, GreatWhiteSharkBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="great-white-shark"
      prefix="ws"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
