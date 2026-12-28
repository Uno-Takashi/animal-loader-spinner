import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Chambered nautilus (Nautilus pompilius). Spec: specs/115-chambered-nautilus/spec.md
//
// Seen from the side, the head to the right, floating in open water; it swims to the left, shell first.
// Behaviors: jet (water shoots out of the funnel, the shell is pushed to the upper left and rocks, and swings back while
// the tentacles sink) / hide (tentacles and funnel go in, the hood turns down on the edge of the shell; it opens a little,
// the eye looks out between the tips of the tentacles, and then they come out again).

/** Species metadata. */
export const CHAMBERED_NAUTILUS_INFO = {
  id: "chambered-nautilus",
  group: "mollusks",
  nameJa: "オウムガイ",
  nameEn: "Chambered nautilus",
  scientificName: "Nautilus pompilius",
  behaviors: [
    {
      id: "jet",
      nameJa: "ジェット推進",
      nameEn: "Jet",
      descriptionJa:
        "漏斗から水を吹き出し、殻の側を先にして後ろ向きに泳ぐ。ひと吹きごとに殻が揺れ、振り子のように元へ戻る。",
      descriptionEn:
        "Blows water out through its funnel and swims backward, shell first. Each jet rocks the shell, which swings back like a pendulum.",
      cycleSeconds: 2.4,
    },
    {
      id: "hide",
      nameJa: "殻にこもる",
      nameEn: "Hide in its shell",
      descriptionJa:
        "触られると体を殻の中に引っ込め、厚くて革のような頭巾で殻の口をふさぐ。やがてまた出てくる。",
      descriptionEn:
        "When touched it draws back into its shell and closes the opening with its thick, leathery hood. Later it comes out again.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "115-chambered-nautilus",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ChamberedNautilusMorph = (typeof CHAMBERED_NAUTILUS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ChamberedNautilusBehavior = (typeof CHAMBERED_NAUTILUS_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["jet", "hide"] as const;

// edge: the outline of the shell. wart: the light warts and seams of the hood, the sheen on the black. far: the tentacles
// behind the others. crease: the lines between the tentacles and around eye and funnel. dark: the pupil, and the black that
// covers the coil where the hood lies on it.
const PALETTE: Palette<
  | "shell"
  | "flame"
  | "edge"
  | "hood"
  | "wart"
  | "skin"
  | "arm"
  | "far"
  | "crease"
  | "dark"
  | "eye"
  | "water"
> = {
  color: {
    shell: "#f8ead0",
    flame: "#b9432b",
    edge: "#b98457",
    hood: "#96502a",
    wart: "#f7e2b4",
    skin: "#efcf9f",
    arm: "#dda063",
    far: "#b87843",
    crease: "#a8683a",
    dark: "#38241f",
    eye: "#fdf6e6",
    water: "#64acca",
  },
  mono: {
    shell: "paper",
    flame: "ink",
    edge: "ink",
    hood: "ink",
    wart: "paper",
    skin: "ink",
    arm: "ink",
    far: "ink",
    crease: "paper",
    dark: "ink",
    eye: "paper",
    water: "ink",
  },
  primary: "shell",
  secondary: "flame",
};

const CSS = `
.rs-nt-shell{fill:var(--rs-shell)}
.rs-nt-flame{fill:var(--rs-flame)}
.rs-nt-rim,.rs-nt-sheen,.rs-nt-crease,.rs-nt-hem,.rs-nt-sheath,.rs-nt-lip,.rs-nt-funnel,.rs-nt-jet,.rs-nt-speck,.rs-nt-wart,.rs-nt-slit{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-nt-rim{stroke:var(--rs-edge);stroke-width:2.6}
.rs-nt-hood{fill:var(--rs-hood)}
.rs-nt-wart{stroke:var(--rs-wart);stroke-width:2.1}
.rs-nt-hem{stroke:var(--rs-wart);stroke-width:1.6}
.rs-nt-sheen{stroke:var(--rs-wart);stroke-width:1.3}
.rs-nt-skin{fill:var(--rs-skin)}
.rs-nt-sheath{stroke:var(--rs-skin);stroke-width:4.2}
.rs-nt-lip{stroke:var(--rs-crease);stroke-width:6.8}
.rs-nt-funnel{stroke:var(--rs-skin);stroke-width:4.6}
.rs-nt-crease{stroke:var(--rs-crease);stroke-width:1}
.rs-nt-arm{fill:var(--rs-arm)}
.rs-nt-far .rs-nt-arm{fill:var(--rs-far)}
.rs-nt-dark,.rs-nt-pupil{fill:var(--rs-dark)}
.rs-nt-slit{stroke:var(--rs-dark);stroke-width:1.2}
.rs-nt-eye{fill:var(--rs-eye);stroke:var(--rs-crease);stroke-width:1.1}
.rs-nt-jet,.rs-nt-speck{stroke:var(--rs-water)}
.rs-nt-jet{opacity:0;stroke-width:2.6;stroke-dasharray:13 21;stroke-dashoffset:15}
.rs-nt-speck{opacity:0;stroke-width:3}
.rs-nt-rock{transform-origin:38px 50px}
.rs-nt-body{transform-origin:38.5px 43px}
.rs-nt-look{transform-origin:56.5px 52.8px;transform:rotate(-9deg)}
.rs-nt-arm{transform:rotate(16deg)}
.rs-nt-bend{transform-origin:5px 0px;transform:rotate(2deg)}
.rs-nt-tip{transform-origin:10px 0px}
.rs-nt-b-jet .rs-nt-surge{animation:rs-nt-surge calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-jet .rs-nt-rock{transform:rotate(5deg);animation:rs-nt-rock calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-jet .rs-nt-look{transform:rotate(-14deg);animation:rs-nt-look calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-jet .rs-nt-body{animation:rs-nt-pull calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-jet .rs-nt-arm{transform:rotate(-8deg);animation:rs-nt-arm calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-jet .rs-nt-bend{transform:rotate(-2deg);animation:rs-nt-bend calc(2.4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-2.34s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-tip{animation-delay:calc(-2.28s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-far .rs-nt-arm{animation-delay:calc(-2.3s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-far .rs-nt-bend{animation-delay:calc(-2.2s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-jet{opacity:1;stroke-dashoffset:-1;animation:rs-nt-jet calc(2.4s / var(--rs-speed)) linear infinite}
.rs-nt-b-jet .rs-nt-speck{opacity:1;animation:rs-nt-drift calc(2.4s / var(--rs-speed)) linear infinite}
.rs-nt-b-jet .rs-nt-s2,.rs-nt-b-jet .rs-nt-s4{transform:translateX(-13px)}
.rs-nt-b-jet .rs-nt-s2{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-s3{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-nt-b-jet .rs-nt-s4{animation-delay:calc(-1.8s / var(--rs-speed))}
.rs-nt-b-hide .rs-nt-rock{transform:translate(3px,1px);animation:rs-nt-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-hide .rs-nt-body{transform:rotate(11deg);animation:rs-nt-shut calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-hide .rs-nt-draw{transform:translateX(-8px) rotate(-16deg);animation:rs-nt-draw calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-nt-b-hide .rs-nt-bend{animation:rs-nt-feel calc(3s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.95s / var(--rs-speed))}
.rs-nt-b-hide .rs-nt-tip{animation-delay:calc(-.65s / var(--rs-speed))}
.rs-nt-b-hide .rs-nt-far .rs-nt-bend{animation-delay:calc(-2s / var(--rs-speed))}
.rs-nt-b-hide .rs-nt-far .rs-nt-tip{animation-delay:calc(-1.7s / var(--rs-speed))}
@keyframes rs-nt-surge{0%,8%,100%{transform:translate(6px,3.6px);animation-timing-function:cubic-bezier(.35,0,.25,1)}50%{transform:translate(-5px,-3.4px);animation-timing-function:cubic-bezier(.35,.15,.65,.85)}}
@keyframes rs-nt-rock{0%,8%,100%{transform:rotate(0deg)}32%{transform:rotate(10deg)}60%{transform:rotate(-8deg)}83%{transform:rotate(3deg)}}
@keyframes rs-nt-look{0%,8%,100%{transform:rotate(-9deg)}32%{transform:rotate(-23deg)}60%{transform:rotate(-2deg)}83%{transform:rotate(-12deg)}}
@keyframes rs-nt-pull{0%,6%,76%,100%{transform:rotate(0deg)}28%{transform:rotate(4.5deg)}}
@keyframes rs-nt-arm{0%,100%{transform:rotate(12deg)}14%{transform:rotate(-8deg)}30%,38%{transform:rotate(-10deg)}70%{transform:rotate(17deg)}}
@keyframes rs-nt-bend{0%,100%{transform:rotate(8deg)}14%,38%{transform:rotate(-2deg)}70%{transform:rotate(11deg)}}
@keyframes rs-nt-jet{0%,9%{stroke-dashoffset:15}46%,100%{stroke-dashoffset:-19}}
@keyframes rs-nt-drift{0%{transform:translateX(-18px);opacity:0}20%,80%{opacity:1}100%{transform:translateX(18px);opacity:0}}
@keyframes rs-nt-feel{0%,100%{transform:rotate(13deg)}50%{transform:rotate(-9deg)}}
@keyframes rs-nt-sink{0%,10%,92%,100%{transform:translate(0px,0px) rotate(0deg)}32%{transform:translate(4px,2px) rotate(7deg)}42%{transform:translate(5px,3px) rotate(-3deg)}52%,62%{transform:translate(5px,3px) rotate(0deg)}}
@keyframes rs-nt-shut{0%,14%,88%,100%{transform:rotate(0deg)}28%,56%{transform:rotate(34deg)}70%,78%{transform:rotate(11deg)}}
@keyframes rs-nt-draw{0%,6%,98%,100%{transform:translateX(0px) rotate(0deg)}21%,56%{transform:translateX(-19px) rotate(-16deg)}72%,82%{transform:translateX(-8px) rotate(-16deg)}}
`;

/** One tentacle, from the opening of its sheath to the right. */
const ARM = (
  <>
    <g className="rs-nt-draw">
      <g className="rs-nt-arm">
        <path d="M-5 -1.6L5 -1.2A1.2 1.2 0 0 1 5 1.2L-5 1.6Z" />
        <g className="rs-nt-bend">
          <path d="M5 -1.2L10 -.9A.9 .9 0 0 1 10 .9L5 1.2A1.2 1.2 0 0 1 5 -1.2Z" />
          <path
            className="rs-nt-bend rs-nt-tip"
            d="M10 -.9L15 -.6A.6 .6 0 0 1 15 .6L10 .9A.9 .9 0 0 1 10 -.9Z"
          />
        </g>
      </g>
    </g>
    <path className="rs-nt-sheath" d="M-9 0H0" />
  </>
);

const ART = (
  <g transform="translate(-1 -2)">
    <g transform="translate(74 18) rotate(32)">
      <path className="rs-nt-speck" d="M0 0h0" />
      <path className="rs-nt-speck rs-nt-s2" d="M0 -5h0" />
    </g>
    <g transform="translate(26 88) rotate(32)">
      <path className="rs-nt-speck rs-nt-s3" d="M0 0h0" />
      <path className="rs-nt-speck rs-nt-s4" d="M0 -4.5h0" />
    </g>
    <g className="rs-nt-surge">
      <g className="rs-nt-rock">
        <g transform="rotate(9 38 50)">
          <path className="rs-nt-dark" d="M38.5 43L54.6 32.1C58 39.4 56.1 47.7 51.4 52.4Z" />
          <path className="rs-nt-rim" d="M54.6 32.1C58 39.4 56.1 47.7 51.4 52.4" />
          <path className="rs-nt-sheen" d="M52.8 41C53.1 42.1 53.1 43.2 52.8 44.4" />
          <g className="rs-nt-body">
            <path
              className="rs-nt-jet"
              d="M81.7 68.3L97.4 73.1M80.5 69.9L94.4 78.2M79.1 71.6L89.7 82.2"
            />
            <g className="rs-nt-far">
              <g transform="translate(73.4 51.4) rotate(-11)">{ARM}</g>
              <g transform="translate(73.8 54.8) rotate(0)">{ARM}</g>
              <g transform="translate(73.8 57.7) rotate(11)">{ARM}</g>
              <g transform="translate(73.4 59.6) rotate(20)">{ARM}</g>
            </g>
            <g transform="translate(73.8 61) rotate(25)">{ARM}</g>
            <g transform="translate(75.4 59.2) rotate(16)">{ARM}</g>
            <g transform="translate(76.4 56.4) rotate(6)">{ARM}</g>
            <g transform="translate(76.8 53.2) rotate(-5)">{ARM}</g>
            <g transform="translate(76 49.8) rotate(-17)">{ARM}</g>
            <g transform="translate(73.4 64.4) rotate(40)">
              <g className="rs-nt-draw">
                <path className="rs-nt-lip" d="M-10 0H4" />
                <path className="rs-nt-funnel" d="M-10 0H4" />
              </g>
            </g>
            <path
              className="rs-nt-skin"
              d="M40 44L74 48C76.4 52 76.4 56 74.6 59.6C72.4 63.6 69 65.6 64 65.6L42 58Z"
            />
            <path
              className="rs-nt-crease"
              d="M65 52.2L71 52.1M65.4 54.8L71.4 55.4M64.8 57.4L70.4 58.6M63 59.8L68 61.5"
            />
            <g className="rs-nt-look">
              <circle className="rs-nt-eye" cx="56.5" cy="52.8" r="6" />
              <circle className="rs-nt-pupil" cx="56.5" cy="52.6" r="1.8" />
              <path className="rs-nt-slit" d="M56.5 53V57.7" />
            </g>
            <path
              className="rs-nt-hood"
              d="M56 32.4C62.4 32 73 37.4 80 45C82.4 47.6 81.4 50 78.6 49.6C70 48.5 62 48.6 54.6 49C48 49.3 43 47.6 40.6 44C46 42.6 53.6 38.6 56 32.4Z"
            />
            <path
              className="rs-nt-hem"
              d="M56 32.4C53.6 38.6 46 42.6 40.6 44C43 47.6 48 49.3 54.6 49C62 48.6 70 48.5 78.6 49.6"
            />
            <path
              className="rs-nt-wart"
              d="M60.4 36.4h0M66 38.6h0M57.6 41.2h0M63.4 43h0M69.4 42.6h0M52.6 45h0M74 45.4h0M68 46.4h0"
            />
          </g>
          <path
            className="rs-nt-shell"
            d="M73 70.2C64.6 78 53 81.9 42.3 81.2C31.4 80.6 21.7 75.2 15.8 67.7C9.9 60.2 7.8 50.7 9.2 42.5C10.7 34.3 15.6 27.4 21.8 23.6C28.1 19.8 35.4 19 41.5 20.9C47.6 22.7 52.3 27.1 54.6 32.1C52 38 46.4 41.9 40.8 44.2C42.8 51.4 47.6 58.6 55.6 61.6C62 64 68 63.4 72.4 66.6C74 67.9 74.2 69.2 73 70.2Z"
          />
          <path
            className="rs-nt-flame rs-nt-fan"
            d="M40.8 45.6Q42.7 55.1 45.3 63.9Q40.9 55.6 38.4 46.6ZM39.4 46.1Q39 53.5 36.9 60.9Q36.9 53.4 37.2 45.9ZM38.3 46.2Q36 50.9 31.8 54.7Q34.1 50 36.3 45.3ZM36.8 45.7Q34.2 47.7 30.4 48Q33 46.2 35.6 44.2Z"
          />
          <path
            className="rs-nt-flame"
            d="M28.8 77.9C28.2 71.6 34.2 69.6 33.5 60.4C28.9 64.7 26.3 69.6 20 72.1M17.6 69.8C20.8 62.3 27.1 62.9 31.1 52.8C24.2 56.9 20 60.1 11.7 61.1M10.5 58.2C14.1 53.8 19.4 57.1 24.6 50.7C18.9 50 14.2 51.2 8.8 48M8.9 44.8C15.7 42.3 18.9 47.3 27.8 43.7C21.3 41.1 16.8 40.2 11.8 34.6M13.2 32.2C18.4 31.8 18.6 37.9 26 37.4C23.9 32.8 20.7 30.1 21 24.2M23.7 22.6C29 26.2 26.3 31 33.3 35.6C32.8 29.6 31.6 25.9 34.4 19.9M37.7 20.1C40.2 24.2 35.4 26.4 38.7 32.1C41.8 28.9 42.7 25.5 47.8 24"
          />
          <path
            className="rs-nt-rim"
            d="M41.6 46.8C44 53.1 48.6 59 55.6 61.6C62 64 68 63.4 72.4 66.6C74 67.9 74.2 69.2 73 70.2C64.6 78 53 81.9 42.3 81.2C31.4 80.6 21.7 75.2 15.8 67.7C9.9 60.2 7.8 50.7 9.2 42.5C10.7 34.3 15.6 27.4 21.8 23.6C28.1 19.8 35.4 19 41.5 20.9C47.6 22.7 52.3 27.1 54.6 32.1"
          />
        </g>
      </g>
    </g>
  </g>
);

/** Chambered nautilus spinner. You can pick a behavior (jet / hide). There is one morph. */
export function ChamberedNautilusSpinner(
  props: AnimalSpinnerProps<ChamberedNautilusMorph, ChamberedNautilusBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="chambered-nautilus"
      prefix="nt"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
