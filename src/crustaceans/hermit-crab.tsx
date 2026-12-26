import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Caribbean hermit crab (Coenobita clypeatus). Spec: specs/071-hermit-crab/spec.md
//
// Seen from its left and a little from the front, so that the large left claw is the near one: the crab looks
// out of a spiral snail shell whose tip points up and back.
// Behaviors: hide (the head goes in, the legs let the shell down and fold, and the purple claw shuts the opening;
// antennae, then eyes, look out over the claw before the crab stands up again) / walk (six legs in two
// alternating sets of three, the shell swaying along).
// Morphs: life stages, the red-brown adult and the pale juvenile.

/** Species metadata. */
export const HERMIT_CRAB_INFO = {
  id: "hermit-crab",
  group: "crustaceans",
  nameJa: "カリブオカヤドカリ",
  nameEn: "Caribbean hermit crab",
  scientificName: "Coenobita clypeatus",
  behaviors: [
    {
      id: "hide",
      nameJa: "殻にこもる",
      nameEn: "Hide in its shell",
      descriptionJa:
        "危険を感じると体を殻に引っ込め、大きな紫色のはさみで殻の口をふさぐ。しばらくすると、また出てくる。",
      descriptionEn:
        "When it senses danger it pulls its body into the shell and closes the entrance with its large purple claw. After a while it comes out again.",
      cycleSeconds: 5,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "殻を背負って陸の上を歩く。夏になると、メスは卵を放つために海まで移動する。",
      descriptionEn:
        "Walks over land with its shell on its back. In summer the females travel to the sea to release their eggs.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "成体", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼体", nameEn: "Juvenile" },
  ],
  spec: "071-hermit-crab",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type HermitCrabMorph = (typeof HERMIT_CRAB_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HermitCrabBehavior = (typeof HERMIT_CRAB_INFO)["behaviors"][number]["id"];

const MORPHS = ["adult", "juvenile"] as const;
const BEHAVIORS = ["hide", "walk"] as const;

// far: the legs of the far side and the tips of the near ones. band: the blotches and seams of the shell.
// lip: the rim of the opening, and the ground. edge: the line that parts overlapping limbs.
// gap: in mono, what parts the antennae from the shell behind them.
const PALETTE: Palette<
  | "body"
  | "far"
  | "claw"
  | "face"
  | "shell"
  | "band"
  | "lip"
  | "hole"
  | "eye"
  | "glint"
  | "edge"
  | "gap"
> = {
  color: {
    body: "#d2512f",
    far: "#a33a2a",
    claw: "#7450ae",
    face: "#e99a63",
    shell: "#dcbd8b",
    band: "#7d5a41",
    lip: "#c29a65",
    hole: "#4a2f2c",
    eye: "#241a1f",
    glint: "#ffffff",
    edge: "#5c2430",
    gap: "transparent",
  },
  mono: {
    body: "ink",
    far: "ink",
    claw: "ink",
    face: "ink",
    shell: "ink",
    band: "paper",
    lip: "ink",
    hole: "paper",
    eye: "paper",
    glint: "ink",
    edge: "paper",
    gap: "paper",
  },
  primary: "body",
  secondary: "claw",
  morphs: {
    juvenile: { color: { body: "#e0b48a", far: "#b98a66", face: "#ecc9a4" } },
  },
};

const CSS = `
.rs-hc-shell{fill:var(--rs-shell)}
.rs-hc-band{fill:none;stroke:var(--rs-band);stroke-width:4;stroke-linecap:round}
.rs-hc-sut{fill:none;stroke:var(--rs-band);stroke-width:1.5}
.rs-hc-lip{fill:var(--rs-lip)}
.rs-hc-hole{fill:var(--rs-hole)}
.rs-hc-ground{fill:none;stroke:var(--rs-lip);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:8 4.4 .1 5.44}
.rs-hc-leg,.rs-hc-far,.rs-hc-tip,.rs-hc-claw,.rs-hc-face{stroke:var(--rs-edge);stroke-width:1.2;stroke-linejoin:round}
.rs-hc-leg{fill:var(--rs-body)}
.rs-hc-far,.rs-hc-tip{fill:var(--rs-far)}
.rs-hc-claw{fill:var(--rs-claw)}
.rs-hc-face{fill:var(--rs-face)}
.rs-hc-dot{fill:none;stroke:var(--rs-edge);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:0 4.4}
.rs-hc-eye{fill:var(--rs-eye)}
.rs-hc-glint{fill:var(--rs-glint)}
.rs-hc-ant,.rs-hc-gap{fill:none;stroke:var(--rs-far);stroke-width:1.5;stroke-linecap:round}
.rs-hc-gap{stroke:var(--rs-gap);stroke-width:4}
.rs-hc-feel{transform-origin:21px 51px}
.rs-hc-head{transform-origin:30px 56px}
.rs-hc-eyes{transform-origin:28px 50px}
.rs-hc-l3{transform-origin:42px 62px}
.rs-hc-l2{transform-origin:36px 62px}
.rs-hc-r3{transform-origin:36px 62px}
.rs-hc-r2{transform-origin:22px 62px}
.rs-hc-l1{transform-origin:29px 62px}
.rs-hc-r1{transform-origin:18px 62px}
.rs-hc-pinch{transform-origin:-9px 2px}
.rs-hc-b-hide .rs-hc-sink{animation:rs-hc-sink calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-head{animation:rs-hc-head calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-feel{animation:rs-hc-feel calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-eyes{animation:rs-hc-look calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-l3{animation:rs-hc-l3 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-l2{animation:rs-hc-l2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-r3{animation:rs-hc-r3 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-r2{animation:rs-hc-r2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-r1{animation:rs-hc-r1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-l1{animation:rs-hc-door calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-hide .rs-hc-pinch{animation:rs-hc-pinch calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-walk .rs-hc-limb{animation:rs-hc-step calc(1.2s / var(--rs-speed)) linear infinite}
.rs-hc-b-walk .rs-hc-two{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-hc-b-walk .rs-hc-ground{animation:rs-hc-pass calc(1.2s / var(--rs-speed)) linear infinite}
.rs-hc-b-walk .rs-hc-house{transform-origin:57px 80px;animation:rs-hc-haul calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-walk .rs-hc-head{animation:rs-hc-nod calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-hc-b-walk .rs-hc-feel{animation:rs-hc-sway calc(2.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hc-sink{0%,10%,92%,100%{transform:translateY(0)}19%,83%{transform:translateY(9px)}}
@keyframes rs-hc-head{0%,7%,92%,100%{transform:translate(0,0) scale(1)}18%,56%{transform:translate(9.5px,0) scale(.6)}65%,80%{transform:translate(8px,-1px) scale(.78)}}
@keyframes rs-hc-feel{0%,5%,92%,100%{transform:scale(1)}3%{transform:rotate(5deg) scale(1)}13%,47%{transform:rotate(0deg) scale(.05)}56%{transform:rotate(8deg) scale(.7)}66%{transform:rotate(-4deg) scale(.75)}74%{transform:rotate(6deg) scale(.75)}}
@keyframes rs-hc-look{0%,8%,64%,78%,100%{transform:translateY(0) rotate(0deg)}18%,56%{transform:translateY(16px) rotate(0deg)}68%{transform:translateY(0) rotate(-7deg)}74%{transform:translateY(0) rotate(7deg)}}
@keyframes rs-hc-l3{0%,10%,92%,100%{transform:translate(0,0) rotate(0deg) scale(1)}19%,83%{transform:translate(0,0) rotate(0deg) scale(1,.69)}26%,76%{transform:translate(5px,-11px) rotate(45deg) scale(.58)}}
@keyframes rs-hc-l2{0%,10%,92%,100%{transform:translate(0,0) rotate(0deg) scale(1)}19%,83%{transform:translate(0,0) rotate(0deg) scale(1,.69)}23%,79%{transform:translate(6px,-7px) rotate(34deg) scale(.62)}27%,75%{transform:translate(10.5px,1px) rotate(84deg) scale(.59)}}
@keyframes rs-hc-r3{0%,10%,92%,100%{transform:translate(0,0) rotate(0deg) scale(1)}19%,83%{transform:translate(0,0) rotate(0deg) scale(1,.68)}24%,77%{transform:translate(1.5px,-10px) rotate(0deg) scale(.4)}}
@keyframes rs-hc-r2{0%,10%,92%,100%{transform:translate(0,0) rotate(0deg) scale(1)}19%,83%{transform:translate(0,0) rotate(0deg) scale(1,.68)}24%,77%{transform:translate(20px,-8px) rotate(0deg) scale(.4)}}
@keyframes rs-hc-r1{0%,10%,92%,100%{transform:translate(0,0) scale(1)}19%,83%{transform:translate(0,-9px) scale(1)}25%,77%{transform:translate(22px,-9px) scale(.4)}}
@keyframes rs-hc-door{0%,10%,92%,100%{transform:translate(0,0) rotate(0deg) scale(1)}19%,83%{transform:translate(0,-9px) rotate(0deg) scale(1)}31%,48%{transform:translate(12.4px,-12.2px) rotate(20deg) scale(1.04)}58%,77%{transform:translate(1px,-8px) rotate(-3deg) scale(1)}}
@keyframes rs-hc-pinch{0%,22%,58%,100%{transform:rotate(0deg)}30%,48%{transform:rotate(-24deg)}}
@keyframes rs-hc-step{0%{transform:translateY(0) skewX(-10deg)}55%{transform:translateY(0) skewX(10deg)}78%{transform:translateY(-4.5px) skewX(0deg)}100%{transform:translateY(0) skewX(-10deg)}}
@keyframes rs-hc-pass{to{stroke-dashoffset:-17.94}}
@keyframes rs-hc-haul{0%,50%,100%{transform:translateY(0) rotate(0deg)}25%{transform:translateY(-1.4px) rotate(-2deg)}75%{transform:translateY(-1.4px) rotate(2deg)}}
@keyframes rs-hc-nod{0%,50%,100%{transform:translateY(0)}25%,75%{transform:translateY(-1px)}}
@keyframes rs-hc-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
`;

const ART = (
  <g>
    <path className="rs-hc-ground" d="M4 92.5H96" />
    <g transform="translate(1.5)">
      <g className="rs-hc-sink">
        <g className="rs-hc-house">
          <g transform="translate(56 50) rotate(44)">
            <path
              className="rs-hc-shell"
              d="M-20 -12C-36 -8 -35 14 -21 23C-9 30 9 30 21 23C35 14 35 -13 20.5 -19C22 -25 18 -31 12.6 -32.5C14 -37 10.6 -42 7 -42.5C6.6 -47.5 3 -51 .5 -52C-2.6 -51 -6.4 -46 -7 -40C-11 -38 -14 -33 -12.6 -28C-18 -26 -22 -20 -20 -12Z"
            />
            <path
              className="rs-hc-band"
              d="M-23 -7C-18 -2 -26 3 -21 8M-9 -9C-3 -3 -12 3 -7 11M4 -12C10 -5 1 2 6 10C8 14 4 18 5 22M17 -13C23 -6 14 1 19 9C21 13 17 15 17 18M-11 -23C-8 -20 -12 -18 -11 -15M1 -25C4 -22 0 -19 1 -16M12 -27C15 -24 11 -21 13 -19M0 -37.6C2 -36 0 -34.6 .6 -33"
            />
            <path
              className="rs-hc-sut"
              d="M-20 -12C-9 -8 10 -11 20.5 -19M-12.6 -28C-4 -25.6 7 -27.4 12.6 -32.5M-7 -40C-2 -38.6 4 -39.4 7 -42.5"
            />
          </g>
          <ellipse
            className="rs-hc-lip"
            rx="18.5"
            ry="21"
            transform="translate(40 60) rotate(20)"
          />
          <ellipse
            className="rs-hc-hole"
            rx="15"
            ry="17.5"
            transform="translate(39 61) rotate(20)"
          />
        </g>
        <g className="rs-hc-limb rs-hc-r2">
          <path
            className="rs-hc-far"
            d="M26 54C14 50 4 56 3 67C2 76 4 83 7 90C10 83 10 76 11 71C12 66 18 63 25 63Z"
          />
        </g>
        <g className="rs-hc-limb rs-hc-two rs-hc-r3">
          <path
            className="rs-hc-far"
            d="M34 66C44 66 47 74 45 80C44 84 42 87 39 90C39 84 38 78 33 76Z"
          />
        </g>
        <g className="rs-hc-limb rs-hc-l3">
          <path
            className="rs-hc-leg"
            d="M40 58C52 52 68 56 73 68C76 77 74 85 71 91C67 86 67 80 64 74C60 68 52 68 42 69C36 68 36 59 40 58Z"
          />
          <path
            className="rs-hc-tip"
            d="M75 77C75 82 73 87 71 91C67.6 86.6 67.4 81.6 65.4 77C68 74.6 72 74.6 75 77Z"
          />
          <path className="rs-hc-dot" d="M50 60Q64 60 69 71" />
        </g>
        <g className="rs-hc-limb rs-hc-two rs-hc-l2">
          <path
            className="rs-hc-leg"
            d="M34 58C46 54 57 60 60 71C61 79 58 86 54 91C51 85 52 78 49 73C46 69 40 69 34 70C28 69 29 59 34 58Z"
          />
          <path
            className="rs-hc-tip"
            d="M60.4 78C59.6 83 57 88 54 91C51.4 87 51.6 82 50.6 77C53.4 75 57.6 75.4 60.4 78Z"
          />
          <path className="rs-hc-dot" d="M44 61Q54 63 55.6 72" />
        </g>
        <g className="rs-hc-limb rs-hc-two rs-hc-r1">
          <g transform="translate(15 77) scale(.7)">
            <path
              className="rs-hc-leg"
              d="M-2 -13C8 -14 13 -6 12 3C11 10 6 15 -2 18C1 14 1 9 -1 5C-2 10 -5 13.6 -9.4 14.6C-14 8 -14 -11 -2 -13Z"
            />
          </g>
        </g>
        <g className="rs-hc-head">
          <g className="rs-hc-feel">
            <path
              className="rs-hc-gap"
              d="M20 52C11 48 8 34 11 24C12 19 9 14 5 12M23 50C17 42 18 28 23 20C26 15 25 9 21 6M18 54L11.5 47L5.5 48"
            />
            <path
              className="rs-hc-ant"
              d="M20 52C11 48 8 34 11 24C12 19 9 14 5 12M23 50C17 42 18 28 23 20C26 15 25 9 21 6M18 54L11.5 47L5.5 48"
            />
          </g>
          <g className="rs-hc-eyes">
            <g transform="translate(32 34) rotate(5)">
              <path
                className="rs-hc-face"
                d="M-2.6 16C-2.6 9 -4.6 5 -4.6 -.6C-4.6 -8 4.6 -8 4.6 -.6C4.6 5 2.6 9 2.6 16Z"
              />
              <ellipse className="rs-hc-eye" cy="-1.2" rx="3.2" ry="4.4" />
              <circle className="rs-hc-glint" cx="-.9" cy="-2.8" r="1.2" />
            </g>
            <g transform="translate(20.6 37) rotate(-9)">
              <path
                className="rs-hc-face"
                d="M-2.6 16C-2.6 9 -4.6 5 -4.6 -.6C-4.6 -8 4.6 -8 4.6 -.6C4.6 5 2.6 9 2.6 16Z"
              />
              <ellipse className="rs-hc-eye" cy="-1.2" rx="3.2" ry="4.4" />
              <circle className="rs-hc-glint" cx="-.9" cy="-2.8" r="1.2" />
            </g>
          </g>
          <path
            className="rs-hc-face"
            d="M46 50C40 42 20 41 16 53C13 63 23 69 32 69C41 69 47 62 46 50Z"
          />
        </g>
        <g className="rs-hc-limb rs-hc-l1">
          <g transform="translate(29 71.5)">
            <path
              className="rs-hc-claw rs-hc-pinch"
              d="M-11.6 1C-13 7 -12 12 -8.8 15.4C-3.5 14 -.6 9 0 3Z"
            />
            <path
              className="rs-hc-claw"
              d="M-2 -13C8 -14 13 -6 12 3C11 10 6 15 -2 18C1 14 1 9 -1 5C-4 7 -9 7 -11.8 4C-13.6 -5 -10 -12 -2 -13Z"
            />
            <path className="rs-hc-dot" d="M-7 -6Q0 -11 6 -5M-8 0Q0 -5 8 1" />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Caribbean hermit crab spinner. You can pick a behavior (hide / walk) and a morph (the adult / the pale
 * juvenile).
 */
export function HermitCrabSpinner(props: AnimalSpinnerProps<HermitCrabMorph, HermitCrabBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="hermit-crab"
      prefix="hc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
