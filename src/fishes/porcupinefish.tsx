import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Long-spine porcupinefish (Diodon holocanthus). Spec: specs/089-porcupinefish/spec.md
//
// Seen from the side, facing right.
// Behaviors: inflate (it swallows water gulp by gulp until it is a ball and its spines stand out, stays so, lets the
// water out and is slender again) / swim (slender, over the bottom, with fluttering fins).
// Morph: normal, the wild type.

/** Species metadata. */
export const PORCUPINEFISH_INFO = {
  id: "porcupinefish",
  group: "fishes",
  nameJa: "ハリセンボン",
  nameEn: "Long-spine porcupinefish",
  scientificName: "Diodon holocanthus",
  behaviors: [
    {
      id: "inflate",
      nameJa: "ふくらむ",
      nameEn: "Inflate",
      descriptionJa:
        "身の危険を感じると、水を何度も飲みこんで胃にため、丸くふくらむ。皮膚がのびて、ねていたとげが立つ。危険が去ると、もとの体に戻る。",
      descriptionEn:
        "When threatened, it pumps water into its stomach, gulp after gulp, until it is a ball. The skin stretches and the spines, which lay flat, stand up. Once the danger has passed, it deflates.",
      cycleSeconds: 6,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "とげをねかせ、海底の近くをゆっくり泳ぐ。おもに胸びれ、背びれ、しりびれを動かして進む。",
      descriptionEn:
        "Swims slowly near the bottom with its spines laid flat. It moves mainly with its pectoral, dorsal and anal fins.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "089-porcupinefish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PorcupinefishMorph = (typeof PORCUPINEFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PorcupinefishBehavior = (typeof PORCUPINEFISH_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["inflate", "swim"] as const;

// quill: the spines on the back, pale on the tan skin. In mono they are ink on the ink body and so out of sight, but
// would bite into a paper marking: none of them reaches one, however it is turned.
// ray: the edge and the rays of the fins, which in mono part them from the body.
const PALETTE: Palette<
  | "body"
  | "blotch"
  | "belly"
  | "fin"
  | "ray"
  | "spine"
  | "quill"
  | "iris"
  | "pupil"
  | "beak"
  | "mouth"
  | "water"
> = {
  color: {
    body: "#d39a55",
    blotch: "#5f3d2a",
    belly: "#f0d9ae",
    fin: "#f3cf73",
    ray: "#c08c3a",
    spine: "#b98243",
    quill: "#f6e3bd",
    iris: "#f6b73c",
    pupil: "#17222e",
    beak: "#ffffff",
    mouth: "#8f4038",
    water: "#6fb7dc",
  },
  mono: {
    body: "ink",
    blotch: "paper",
    belly: "ink",
    fin: "ink",
    ray: "paper",
    spine: "ink",
    quill: "ink",
    iris: "paper",
    pupil: "ink",
    beak: "paper",
    mouth: "paper",
    water: "ink",
  },
  primary: "body",
  secondary: "blotch",
};

// The artwork is the ball. Without motion it stays one in "inflate"; "swim" lays it flat with the same transforms that
// the keyframes begin with. The skin with all that is on it is stretched as one, and so is the ring of spines, which lies
// behind the fins; the spines turn at their roots. Head and fins keep their shape and ride on the skin, and the fins
// flutter about their roots. (0, 0) is the center of the ball.
const CSS = `
.rs-pp-body{fill:var(--rs-body)}
.rs-pp-belly{fill:var(--rs-belly)}
.rs-pp-blotch{fill:var(--rs-blotch)}
.rs-pp-spine{fill:var(--rs-spine)}
.rs-pp-quill{fill:var(--rs-quill)}
.rs-pp-under{fill:var(--rs-spine)}
.rs-pp-dot{fill:none;stroke:var(--rs-blotch);stroke-width:2.2;stroke-linecap:round}
.rs-pp-fin{fill:var(--rs-fin);stroke:var(--rs-ray);stroke-width:1.1;stroke-linejoin:round}
.rs-pp-ray,.rs-pp-lip,.rs-pp-water,.rs-pp-ground{fill:none;stroke:var(--rs-ray);stroke-width:1.1;stroke-linecap:round}
.rs-pp-lip{stroke:var(--rs-blotch);stroke-width:1.2}
.rs-pp-iris{fill:var(--rs-iris)}
.rs-pp-pupil{fill:var(--rs-pupil)}
.rs-pp-beak{fill:var(--rs-beak)}
.rs-pp-mouth{fill:var(--rs-mouth)}
.rs-pp-water,.rs-pp-ground{stroke:var(--rs-water);stroke-width:1.6}
.rs-pp-water{opacity:0;stroke-dasharray:3 5}
.rs-pp-ground{display:none;stroke:var(--rs-spine);stroke-dasharray:14 9 5 12}
.rs-pp-b-swim .rs-pp-ground{display:inline}
.rs-pp-skin{transform-origin:0px 5px}
.rs-pp-jaw{transform-origin:22px 7px}
.rs-pp-pec{transform-origin:9px 9px}
.rs-pp-dorsal,.rs-pp-anal{transform-origin:-19px -15.5px}
.rs-pp-caudal{transform-origin:-32px 3px}
.rs-pp-b-swim .rs-pp-size{transform:translateX(2.4px) scale(1.07)}
.rs-pp-b-swim .rs-pp-skin{transform:scale(1.1,.52)}
.rs-pp-b-swim .rs-pp-stand{transform:rotate(-72deg)}
.rs-pp-b-swim .rs-pp-head{transform:translate(3px,0)}
.rs-pp-b-swim .rs-pp-rear{transform:translate(-4px,0)}
.rs-pp-b-swim .rs-pp-up{transform:translate(-1px,13px) rotate(-4deg)}
.rs-pp-b-swim .rs-pp-down{transform:translate(-1px,-8.5px) rotate(4deg)}
.rs-pp-b-inflate .rs-pp-skin{animation:rs-pp-skin calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-stand{animation:rs-pp-stand calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-head{animation:rs-pp-head calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-rear{animation:rs-pp-rear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-up{animation:rs-pp-up calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-down{animation:rs-pp-down calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-jaw{animation:rs-pp-gulp calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-inflate .rs-pp-in{animation:rs-pp-in calc(6s / var(--rs-speed)) linear infinite}
.rs-pp-b-inflate .rs-pp-out{animation:rs-pp-out calc(6s / var(--rs-speed)) linear infinite}
.rs-pp-b-inflate .rs-pp-fish{animation:rs-pp-rock calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-swim .rs-pp-fish{animation:rs-pp-bob calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-b-swim .rs-pp-ground{animation:rs-pp-pass calc(4s / var(--rs-speed)) linear infinite}
.rs-pp-pec{animation:rs-pp-pec calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-dorsal,.rs-pp-anal{animation:rs-pp-fan calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-pp-caudal{animation:rs-pp-caudal calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-pp-skin{0%,14%,90%,100%{transform:scale(1.1,.52)}18%{transform:scale(1.08,.62)}21%{transform:scale(1.085,.6)}25%{transform:scale(1.06,.71)}28%{transform:scale(1.065,.69)}32%{transform:scale(1.045,.8)}35%{transform:scale(1.05,.78)}39%{transform:scale(1.03,.88)}42%{transform:scale(1.035,.86)}46%{transform:scale(1.01,.96)}49%{transform:scale(1.015,.945)}54%,70%{transform:scale(1)}}
@keyframes rs-pp-stand{0%,14%,90%,100%{transform:rotate(-72deg)}32%{transform:rotate(-48deg)}54%,70%{transform:rotate(0)}}
@keyframes rs-pp-head{0%,14%,90%,100%{transform:translate(3px,0)}54%,70%{transform:translate(0,0)}}
@keyframes rs-pp-rear{0%,14%,90%,100%{transform:translate(-4px,0)}54%,70%{transform:translate(0,0)}}
@keyframes rs-pp-up{0%,14%,90%,100%{transform:translate(-1px,13px) rotate(-4deg)}54%,70%{transform:translate(0,0) rotate(0)}}
@keyframes rs-pp-down{0%,14%,90%,100%{transform:translate(-1px,-8.5px) rotate(4deg)}54%,70%{transform:translate(0,0) rotate(0)}}
@keyframes rs-pp-gulp{0%,11%,18%,25%,32%,39%,46%,54%,70%,90%,100%{transform:rotate(0)}14%,21%,28%,35%,42%,49%{transform:rotate(25deg)}74%,82%{transform:rotate(18deg)}}
@keyframes rs-pp-in{0%,11%{opacity:0;stroke-dashoffset:0}18%,25%,32%,39%,46%{opacity:0}14%,21%,28%,35%,42%,49%{opacity:1}53%,100%{opacity:0;stroke-dashoffset:-56}}
@keyframes rs-pp-out{0%,71%{opacity:0;stroke-dashoffset:0}74%,84%{opacity:1}89%,100%{opacity:0;stroke-dashoffset:-32}}
@keyframes rs-pp-rock{0%,100%{transform:translateY(0) rotate(0)}14%{transform:translateY(-1px) rotate(-3deg)}54%{transform:translateY(0) rotate(0)}59%{transform:rotate(3deg)}66%{transform:rotate(-3deg)}72%{transform:rotate(0)}84%{transform:translateX(-2px) rotate(2deg)}}
@keyframes rs-pp-bob{0%,100%{transform:translateY(-1px) rotate(-4deg)}50%{transform:translateY(2px) rotate(4deg)}}
@keyframes rs-pp-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:80}}
@keyframes rs-pp-pec{0%,100%{transform:rotate(-16deg) scaleX(1)}50%{transform:rotate(18deg) scaleX(.7)}}
@keyframes rs-pp-fan{0%,100%{transform:skewX(-9deg)}50%{transform:skewX(12deg)}}
@keyframes rs-pp-caudal{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.72)}}
`;

// The spines of the outline, those on the back and those on the belly. The ring and the belly are written for the upper
// half and mirrored. The ring has a gap where the dorsal and the anal fin stand.
const RING = (
  <>
    <g transform="translate(25.1 -14.5) rotate(60)">
      <path className="rs-pp-stand" d="M-2 2L0 -8L2 2Z" />
    </g>
    <g transform="translate(21.2 -19.8) rotate(47)">
      <path className="rs-pp-stand" d="M-2 2L0 -9.5L2 2Z" />
    </g>
    <g transform="translate(16.2 -24.0) rotate(34)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(10.4 -27.1) rotate(21)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(4.0 -28.7) rotate(8)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(-2.5 -28.9) rotate(-5)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(-9.0 -27.6) rotate(-18)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(-14.9 -24.9) rotate(-31)">
      <path className="rs-pp-stand" d="M-2 2L0 -10L2 2Z" />
    </g>
    <g transform="translate(-27.3 -9.9) rotate(-70)">
      <path className="rs-pp-stand" d="M-2 2L0 -8L2 2Z" />
    </g>
  </>
);

const QUILLS = (
  <>
    <g transform="translate(12.3 -18.2) rotate(34)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
    <g transform="translate(-2.6 -20.4) rotate(-7)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
    <g transform="translate(-12.4 -7) rotate(-61)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
  </>
);

const UNDER = (
  <>
    <g transform="translate(11 -18.5) rotate(31)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
    <g transform="translate(-1.5 -21) rotate(-4)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
    <g transform="translate(-12.5 -14.5) rotate(-41)">
      <path className="rs-pp-stand" d="M-1.2 1L0 -6.5L1.2 1Z" />
    </g>
  </>
);

const FIN = (
  <>
    <path
      className="rs-pp-fin"
      d="M-17 -18C-18.6 -25 -22 -30 -26 -30C-30 -29.4 -32.4 -26 -32 -22.4C-31 -18 -27 -14.6 -21 -13Z"
    />
    <path className="rs-pp-ray" d="M-22.6 -19.6L-25.6 -26M-23.6 -18L-28.8 -22.6" />
  </>
);

const ART = (
  <>
    <path className="rs-pp-ground" d="M0 91H100" />
    <g transform="translate(52.5 50)">
      <g className="rs-pp-size">
        <g className="rs-pp-fish">
          <g className="rs-pp-skin rs-pp-spine">
            {RING}
            <g transform="scale(1 -1)">{RING}</g>
          </g>
          <g className="rs-pp-rear">
            <g className="rs-pp-caudal">
              <path
                className="rs-pp-fin"
                d="M-32 .6C-36 -2.4 -40 -4.8 -43 -4.4C-46.4 -1 -46.4 7 -43 10.4C-40 10.8 -36 8.2 -32 5.4Z"
              />
              <path className="rs-pp-ray" d="M-35 1.6L-41.6 -1.2M-35 3H-42.6M-35 4.4L-41.6 7.2" />
            </g>
            <path
              className="rs-pp-body"
              d="M-10 -8C-20 -7 -28 -1 -34 -.2V6.2C-28 7 -20 13 -10 14Z"
            />
          </g>
          <g className="rs-pp-up">
            <g className="rs-pp-dorsal">{FIN}</g>
          </g>
          <g className="rs-pp-down">
            <g transform="scale(1 -1)">
              <g className="rs-pp-anal">{FIN}</g>
            </g>
          </g>
          <g className="rs-pp-skin">
            <circle className="rs-pp-body" r="29" />
            <path className="rs-pp-belly" d="M-28.6 5C-18 6.4 -8 6 0 5H28.6A29 29 0 0 1 -28.6 5Z" />
            <path
              className="rs-pp-blotch"
              d="M.4 -25.8C2.4 -26.9 5 -26.6 7 -25.4C7.8 -22.4 7.6 -19.4 6.8 -17C5.2 -15.4 2 -15.6 1.2 -17.6C.2 -20.4 0 -23 .4 -25.8ZM-5.2 -13.4C-2.4 -14.6 2.4 -13 3.4 -10C4.4 -7 1.2 -4.4 -1.8 -4.6C-4.2 -3.4 -7.6 -4.4 -8 -7.4C-8.2 -10 -7.2 -12.6 -5.2 -13.4ZM-11.4 -21.6C-9.6 -19.6 -10.4 -16.4 -12.6 -14.6C-13.4 -11.6 -17.4 -10.4 -20 -12.4C-21.8 -13.8 -21.4 -15.6 -19.8 -17.4C-17.6 -19.8 -14 -22.8 -11.4 -21.6Z"
            />
            <path
              className="rs-pp-dot"
              d="M-6.5 -17H-5.5M-24.6 -8H-23.6M-21.6 -1H-20.6M-14.6 1.6H-13.6M-9 -1.6H-8"
            />
            <g className="rs-pp-quill">{QUILLS}</g>
            <g className="rs-pp-under" transform="scale(1 -1)">
              {UNDER}
            </g>
          </g>
          <g className="rs-pp-head">
            <path className="rs-pp-water rs-pp-in" d="M42.6 -1L37.2 3M43.2 5H37.4M42.6 11L37.2 7" />
            <path
              className="rs-pp-water rs-pp-out"
              d="M37.2 3L42.6 -1M37.4 5H43.2M37.2 7L42.6 11"
            />
            <path className="rs-pp-mouth" d="M22 3H33.6L32 10.4L24 11Z" />
            <g className="rs-pp-jaw">
              <path className="rs-pp-beak" d="M26.4 4L33.6 3.2V7H28Z" />
              <path
                className="rs-pp-belly"
                d="M22 3.4C25 6 29.6 6.4 32.4 5C35 4.8 36 8 34 10C31 13 26 14.6 21 14.4Z"
              />
            </g>
            <path
              className="rs-pp-body"
              d="M6 -12.6C13 -15.4 22 -15 27 -9.8C29.6 -7 31 -4 31.6 -1.2C34 -1.8 36 .2 35.2 2.6C34.6 4.4 32.4 4.8 30 4.8L24 5H6Z"
            />
            <path
              className="rs-pp-belly"
              d="M6 5H23C24.6 8 25.6 11 25.6 14C20 17 13 17.8 6 17.2Z"
            />
            <path className="rs-pp-lip" d="M34.4 4C31 6.4 26.6 6.4 23.8 3.4" />
            <path
              className="rs-pp-blotch"
              d="M12.6 -12.6C15.4 -13 18.4 -12.8 21 -12L22.4 -3L22 8.4C21.6 11.6 19.6 12.8 17.6 12.6C15.2 12.4 14 10.4 14 8L13.6 -3Z"
            />
            <circle className="rs-pp-iris" cx="18" cy="-2" r="6.4" />
            <circle className="rs-pp-pupil" cx="18.6" cy="-2" r="4.6" />
            <circle className="rs-pp-beak" cx="20.3" cy="-3.8" r="1.5" />
            <g className="rs-pp-pec">
              <path
                className="rs-pp-fin"
                d="M9 9C6.4 1.6 0 -1.6 -5.6 .4C-9.4 4 -9.4 12.4 -5.6 16.4C0 18.4 6.4 16 9 9Z"
              />
              <path className="rs-pp-ray" d="M4 7L-4 3.8M4 8.8H-5.4M4 10.6L-4 13.6" />
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

/** Long-spine porcupinefish spinner. You can pick a behavior (inflate / swim). */
export function PorcupinefishSpinner(
  props: AnimalSpinnerProps<PorcupinefishMorph, PorcupinefishBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="porcupinefish"
      prefix="pp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
