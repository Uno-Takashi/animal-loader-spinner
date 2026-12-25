import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Turkestan cockroach, "red runner" (Periplaneta lateralis). Spec: specs/052-red-runner-roach/spec.md
//
// Seen from directly above, as in its keeping box. Six spiny legs from the thorax, two long antennae,
// the head half hidden under the shield. Behaviors: walk (once round the frame, three legs at a time,
// the feet stay on their spot of the ground) / antenna search (it stands and the antennae sweep the
// space ahead). Morphs: male (slender, long wings, a pale rim on the shield) / female (dark and broad,
// wing stubs with a cream stripe) / nymph (no wings, red front). They are sexes and a life stage, so
// the outline differs too.

/** Species metadata. */
export const RED_RUNNER_ROACH_INFO = {
  id: "red-runner-roach",
  group: "insects",
  nameJa: "レッドローチ",
  nameEn: "Red runner cockroach",
  scientificName: "Periplaneta lateralis",
  behaviors: [
    {
      id: "walk",
      nameJa: "歩き回る",
      nameEn: "Walking around",
      descriptionJa: "長い触角で前を探りながら、6本のあしで歩き回る。",
      descriptionEn: "Walks around on its six legs, feeling the way ahead with its long antennae.",
      cycleSeconds: 6,
    },
    {
      id: "antenna-search",
      nameJa: "触角で探る",
      nameEn: "Antenna search",
      descriptionJa: "立ち止まり、長い2本の触角を動かして体の前の空間を探る。",
      descriptionEn:
        "Stands still and searches the space in front of it with its two long antennae.",
      cycleSeconds: 3.6,
    },
  ],
  morphs: [
    { id: "male", nameJa: "オス", nameEn: "Male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
    { id: "nymph", nameJa: "幼虫", nameEn: "Nymph" },
  ],
  spec: "052-red-runner-roach",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RedRunnerRoachMorph = (typeof RED_RUNNER_ROACH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedRunnerRoachBehavior = (typeof RED_RUNNER_ROACH_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["male", "female", "nymph"] as const;
const BEHAVIORS = ["walk", "antenna-search"] as const;

// body: the wings of the male, the abdomen of the others. shield: shield, head and thorax. edge: the
// thin rim that parts the pieces of the body. line: veins, segments. stripe: the pale outer edge of
// the wings, and of the male's shield.
const PALETTE: Palette<"body" | "shield" | "leg" | "edge" | "line" | "stripe" | "shine" | "eye"> = {
  color: {
    body: "#c4702b",
    shield: "#b65d23",
    leg: "#c0703a",
    edge: "#8a4218",
    line: "#99501f",
    stripe: "#f0cf8e",
    shine: "#dc9450",
    eye: "#1d120d",
  },
  mono: {
    body: "ink",
    shield: "ink",
    leg: "ink",
    edge: "ink",
    line: "paper",
    stripe: "paper",
    shine: "ink",
    eye: "paper",
  },
  primary: "body",
  secondary: "shield",
  morphs: {
    female: {
      color: {
        body: "#4b2a20",
        shield: "#5a2f22",
        leg: "#96502f",
        edge: "#8c5540",
        line: "#23110c",
        stripe: "#f0dcaa",
        shine: "#8a5644",
      },
    },
    nymph: {
      color: {
        body: "#50302a",
        shield: "#b04e24",
        leg: "#b9683a",
        edge: "#8a4a30",
        line: "#271511",
        shine: "#d5794a",
      },
    },
  },
};

// The artwork stands head up. In "walk" it is made smaller and carried round (50, 50), head along the
// circle. In its own coordinates the center of that circle is at (70.5, 52), and at
// (29.5, 52) in the mirrored half.
//
// A leg is built from the foot up. While it carries weight, the foot (rs-rr-foot) turns about the
// center of the circle exactly as fast as the animal goes round, the other way: it stands still on the
// ground. The shin turns about the ankle (a to d), the thigh in it about the knee (f to i), so that
// its upper end stays under the thorax. These angles are the solution for the four poses of a step;
// e and j are for leaning forward. A change of the walk or of the body's lean needs new angles.
// x and y: where the foot stands in the middle of a step, seen from its place at rest. o: how far out
// it swings.
const CSS = `
.rs-rr-body{fill:var(--rs-body);stroke:var(--rs-edge);stroke-width:.8}
.rs-rr-shield{fill:var(--rs-shield);stroke:var(--rs-edge);stroke-width:.8}
.rs-rr-eye{fill:var(--rs-eye)}
.rs-rr-fem,.rs-rr-tib,.rs-rr-tar,.rs-rr-spine,.rs-rr-ant,.rs-rr-tip,.rs-rr-line,.rs-rr-seam,.rs-rr-stripe,.rs-rr-shine,.rs-rr-rim{fill:none;stroke:var(--rs-leg);stroke-linecap:round;stroke-linejoin:round}
.rs-rr-fem{stroke-width:3.8}
.rs-rr-tib{stroke-width:2.7}
.rs-rr-tar{stroke-width:1.9}
.rs-rr-spine{stroke-width:1}
.rs-rr-ant,.rs-rr-tip{stroke-width:2.1}
.rs-rr-line{stroke:var(--rs-line);stroke-width:.8}
.rs-rr-seam{stroke:var(--rs-line);stroke-width:1.2}
.rs-rr-stripe,.rs-rr-rim{stroke:var(--rs-stripe);stroke-width:2}
.rs-rr-rim{stroke-width:1.3}
.rs-rr-shine{stroke:var(--rs-shine);stroke-width:1.7}
.rs-rr-long,.rs-rr-flap,.rs-rr-abd,.rs-rr-back,.rs-rr-rim{display:none}
.rs-rr-m-male .rs-rr-long,.rs-rr-m-male .rs-rr-rim,.rs-rr-m-female .rs-rr-abd,.rs-rr-m-female .rs-rr-flap,.rs-rr-m-nymph .rs-rr-abd,.rs-rr-m-nymph .rs-rr-back{display:inline}
.rs-rr-go{transform-origin:50px 50px}
.rs-rr-trunk{transform-origin:50px 52px}
.rs-rr-top{transform-origin:50px 48px}
.rs-rr-m-male .rs-rr-top{transform:scale(.94,1)}
.rs-rr-head{transform-origin:50px 43px}
.rs-rr-ant{transform-origin:46.8px 38px}
.rs-rr-tip{transform-origin:37.8px 19.4px}
.rs-rr-foot{transform-origin:70.5px 52px}
.rs-rr-r .rs-rr-foot{transform-origin:29.5px 52px}
.rs-rr-l{--rs-rr-s:1;--rs-rr-m:20deg}
.rs-rr-r{--rs-rr-s:-1;--rs-rr-m:-4deg}
.rs-rr-n1 .rs-rr-tib{transform-origin:27.8px 27.6px}
.rs-rr-n1 .rs-rr-fem{transform-origin:31.6px 39.4px}
.rs-rr-n2 .rs-rr-tib{transform-origin:21.4px 65px}
.rs-rr-n2 .rs-rr-fem{transform-origin:30.4px 55.4px}
.rs-rr-n3 .rs-rr-tib{transform-origin:26px 85.6px}
.rs-rr-n3 .rs-rr-fem{transform-origin:29px 70px}
.rs-rr-l .rs-rr-n1{--rs-rr-x:3.4px;--rs-rr-y:0.2px;--rs-rr-o:1.8px;--rs-rr-a:9.2deg;--rs-rr-b:18.1deg;--rs-rr-c:20.1deg;--rs-rr-d:10.4deg;--rs-rr-e:6.6deg;--rs-rr-f:2.9deg;--rs-rr-g:-21.7deg;--rs-rr-h:-36.5deg;--rs-rr-i:-13.6deg;--rs-rr-j:-19.5deg}
.rs-rr-l .rs-rr-n2{--rs-rr-x:-1.7px;--rs-rr-y:-3.9px;--rs-rr-o:-3.3px;--rs-rr-a:18.8deg;--rs-rr-b:11.8deg;--rs-rr-c:10.6deg;--rs-rr-d:27.4deg;--rs-rr-e:2.8deg;--rs-rr-f:-3deg;--rs-rr-g:-3.7deg;--rs-rr-h:-15.1deg;--rs-rr-i:-33.1deg;--rs-rr-j:-16.3deg}
.rs-rr-l .rs-rr-n3{--rs-rr-x:6.1px;--rs-rr-y:2.3px;--rs-rr-o:4.5px;--rs-rr-a:-18.2deg;--rs-rr-b:-17.8deg;--rs-rr-c:-12.5deg;--rs-rr-d:-12.3deg;--rs-rr-e:7deg;--rs-rr-f:21.3deg;--rs-rr-g:9.3deg;--rs-rr-h:-9.7deg;--rs-rr-i:4.3deg;--rs-rr-j:-19.5deg}
.rs-rr-r .rs-rr-n1{--rs-rr-x:0px;--rs-rr-y:0.1px;--rs-rr-o:-2.4px;--rs-rr-a:-14.7deg;--rs-rr-b:.4deg;--rs-rr-c:8.4deg;--rs-rr-d:-19.8deg;--rs-rr-e:6.6deg;--rs-rr-f:29.7deg;--rs-rr-g:-.9deg;--rs-rr-h:-17.9deg;--rs-rr-i:29.1deg;--rs-rr-j:-19.5deg}
.rs-rr-r .rs-rr-n2{--rs-rr-x:0px;--rs-rr-y:0px;--rs-rr-o:-1.6px;--rs-rr-a:-2.1deg;--rs-rr-b:0deg;--rs-rr-c:3deg;--rs-rr-d:12.3deg;--rs-rr-e:2.8deg;--rs-rr-f:10.5deg;--rs-rr-g:0deg;--rs-rr-h:-12.3deg;--rs-rr-i:-21.8deg;--rs-rr-j:-16.3deg}
.rs-rr-r .rs-rr-n3{--rs-rr-x:0px;--rs-rr-y:0px;--rs-rr-o:-3.2px;--rs-rr-a:-7.6deg;--rs-rr-b:0deg;--rs-rr-c:9.7deg;--rs-rr-d:14.7deg;--rs-rr-e:7deg;--rs-rr-f:14.5deg;--rs-rr-g:0deg;--rs-rr-h:-19.6deg;--rs-rr-i:-19.7deg;--rs-rr-j:-19.5deg}
.rs-rr-b-walk .rs-rr-go{animation:rs-rr-round calc(6s / var(--rs-speed)) linear infinite}
.rs-rr-b-walk .rs-rr-trunk{animation:rs-rr-sway calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-walk .rs-rr-foot{animation:rs-rr-step calc(.4s / var(--rs-speed)) linear infinite}
.rs-rr-b-walk .rs-rr-tib{animation:rs-rr-shin calc(.4s / var(--rs-speed)) linear infinite}
.rs-rr-b-walk .rs-rr-fem{animation:rs-rr-thigh calc(.4s / var(--rs-speed)) linear infinite}
.rs-rr-b-walk .rs-rr-l .rs-rr-n2,.rs-rr-b-walk .rs-rr-l .rs-rr-n2 .rs-rr-j,.rs-rr-b-walk .rs-rr-r .rs-rr-odd,.rs-rr-b-walk .rs-rr-r .rs-rr-odd .rs-rr-j{animation-delay:calc(-.2s / var(--rs-speed))}
.rs-rr-b-walk .rs-rr-ant{animation:rs-rr-feel calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-walk .rs-rr-tip{animation:rs-rr-trail calc(1.2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1.08s / var(--rs-speed))}
.rs-rr-b-antenna-search .rs-rr-ant{animation:rs-rr-search calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-antenna-search .rs-rr-tip{animation:rs-rr-whip calc(3.6s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3.5s / var(--rs-speed))}
.rs-rr-b-antenna-search .rs-rr-r .rs-rr-ant{animation-delay:calc(-2.5s / var(--rs-speed))}
.rs-rr-b-antenna-search .rs-rr-r .rs-rr-tip{animation-delay:calc(-2.4s / var(--rs-speed))}
.rs-rr-b-antenna-search .rs-rr-head{animation:rs-rr-look calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-antenna-search .rs-rr-trunk{animation:rs-rr-lean calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-antenna-search .rs-rr-tib{animation:rs-rr-shin2 calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-rr-b-antenna-search .rs-rr-fem{animation:rs-rr-thigh2 calc(3.6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rr-round{0%{transform:rotate(0deg) translate(-16px,0px) scale(.78) translate(0px,-2px)}100%{transform:rotate(360deg) translate(-16px,0px) scale(.78) translate(0px,-2px)}}
@keyframes rs-rr-sway{0%,100%{transform:rotate(-1.3deg)}50%{transform:rotate(1.3deg)}}
@keyframes rs-rr-step{0%,100%{transform:rotate(calc(6.6deg*var(--rs-rr-s))) translate(var(--rs-rr-x),var(--rs-rr-y))}55%{transform:rotate(calc(-6.6deg*var(--rs-rr-s))) translate(var(--rs-rr-x),var(--rs-rr-y));animation-timing-function:ease-in}78%{transform:rotate(0deg) translate(var(--rs-rr-o),var(--rs-rr-y));animation-timing-function:ease-out}}
@keyframes rs-rr-shin{0%,100%{transform:rotate(var(--rs-rr-a))}27.5%{transform:rotate(var(--rs-rr-b))}55%{transform:rotate(var(--rs-rr-c));animation-timing-function:ease-in}78%{transform:rotate(var(--rs-rr-d));animation-timing-function:ease-out}}
@keyframes rs-rr-thigh{0%,100%{transform:rotate(var(--rs-rr-f))}27.5%{transform:rotate(var(--rs-rr-g))}55%{transform:rotate(var(--rs-rr-h));animation-timing-function:ease-in}78%{transform:rotate(var(--rs-rr-i));animation-timing-function:ease-out}}
@keyframes rs-rr-feel{0%,100%{transform:rotate(calc(var(--rs-rr-m) - 5deg))}50%{transform:rotate(calc(var(--rs-rr-m) + 5deg))}}
@keyframes rs-rr-trail{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-rr-search{0%,60%,100%{transform:rotate(0deg)}12%{transform:rotate(-16deg)}28%{transform:rotate(13deg)}40%{transform:rotate(-8deg)}74%{transform:rotate(-14deg)}88%{transform:rotate(9deg)}}
@keyframes rs-rr-whip{0%,60%,100%{transform:rotate(0deg)}12%{transform:rotate(-7deg)}28%{transform:rotate(4deg)}40%{transform:rotate(-5deg)}74%{transform:rotate(-6deg)}88%{transform:rotate(3deg)}}
@keyframes rs-rr-look{0%,100%{transform:rotate(2deg)}20%{transform:rotate(-4deg)}55%{transform:rotate(4deg)}78%{transform:rotate(-1.5deg)}}
@keyframes rs-rr-lean{0%,42%,90%,100%{transform:translate(0px,0px)}58%,72%{transform:translate(0px,-2.6px)}}
@keyframes rs-rr-shin2{0%,42%,90%,100%{transform:rotate(0deg)}58%,72%{transform:rotate(var(--rs-rr-e))}}
@keyframes rs-rr-thigh2{0%,42%,90%,100%{transform:rotate(0deg)}58%,72%{transform:rotate(var(--rs-rr-j))}}
`;

// The legs of one side, front to back. The other side is the same drawing mirrored.
const LEGS = (
  <>
    <g className="rs-rr-foot rs-rr-n1 rs-rr-odd">
      <path className="rs-rr-tar" d="M27.8 27.6L25 23L22.8 22M25 23L25.4 20.6" />
      <g className="rs-rr-tib rs-rr-j">
        <path d="M27.8 27.6L31.6 39.4" />
        <path className="rs-rr-spine" d="M29.1 31.7L25.9 31.6M30.4 35.6L27.2 35.5" />
        <path className="rs-rr-fem rs-rr-j" d="M31.6 39.4L48 49.5" />
      </g>
    </g>
    <g className="rs-rr-foot rs-rr-n2">
      <path className="rs-rr-tar" d="M21.4 65L17.8 68.8L15.2 69M17.8 68.8L17.8 71.4" />
      <g className="rs-rr-tib rs-rr-j">
        <path d="M21.4 65L30.4 55.4" />
        <path className="rs-rr-spine" d="M23.9 62.3L21 61.3M27 59L24.1 58" />
        <path className="rs-rr-fem rs-rr-j" d="M30.4 55.4L48 54.9" />
      </g>
    </g>
    <g className="rs-rr-foot rs-rr-n3 rs-rr-odd">
      <path className="rs-rr-tar" d="M26 85.6L24.4 91L22.2 92.4M24.4 91L25.8 93.2" />
      <g className="rs-rr-tib rs-rr-j">
        <path d="M26 85.6L29 70" />
        <path
          className="rs-rr-spine"
          d="M26.8 81.7L23.7 82.4M27.5 77.8L24.5 78.5M28.2 73.9L25.2 74.6"
        />
        <path className="rs-rr-fem rs-rr-j" d="M29 70L47.8 61.2" />
      </g>
    </g>
  </>
);

const ANTENNA = (
  <g className="rs-rr-ant">
    <path d="M46.8 38C45 31.4 42 25 37.8 19.4" />
    <path className="rs-rr-tip" d="M37.8 19.4C34.4 14.8 30.4 10.8 25.6 8" />
  </g>
);

const ART = (
  <g className="rs-rr-go">
    <g className="rs-rr-l">{LEGS}</g>
    <g className="rs-rr-r" transform="matrix(-1 0 0 1 100 0)">
      {LEGS}
    </g>
    <g className="rs-rr-trunk">
      <g className="rs-rr-head">
        <g className="rs-rr-l">{ANTENNA}</g>
        <g className="rs-rr-r" transform="matrix(-1 0 0 1 100 0)">
          {ANTENNA}
        </g>
        <path
          className="rs-rr-shield"
          d="M50 35.6C54 35.6 56 37.4 56 40.2C56 43.4 53.6 46 50 46C46.4 46 44 43.4 44 40.2C44 37.4 46 35.6 50 35.6Z"
        />
        <path
          className="rs-rr-eye"
          d="M45.4 41C44.7 39 45.6 37.4 47.6 37C47.8 38.6 46.8 40.2 45.4 41Z"
        />
        <path
          className="rs-rr-eye"
          d="M54.6 41C55.3 39 54.4 37.4 52.4 37C52.2 38.6 53.2 40.2 54.6 41Z"
        />
      </g>
      {/* Male: the wings cover the abdomen */}
      <g className="rs-rr-long">
        <path
          className="rs-rr-body"
          d="M41 50C39.6 59 39.4 73 42 83C43.6 89.4 46.8 93.6 50.6 94C53.8 93.6 56.4 89.4 58 83C60.6 73 60.4 59 59 50Z"
        />
        <path
          className="rs-rr-stripe"
          d="M42.3 56.4C41.7 60.4 41.5 64.8 41.7 69M57.7 56.4C58.3 60.4 58.5 64.8 58.3 69"
        />
        <path className="rs-rr-seam" d="M50 57C52.6 66 53.8 78 52.8 88.6" />
        <path
          className="rs-rr-line"
          d="M46.6 58C45.4 66 45.4 76 47.6 87M44.6 72C44.8 76 45 79 45.8 82.6M55.4 60C56.2 68 56.4 76 55.4 83"
        />
      </g>
      {/* Female and nymph: the segments of the abdomen, and two cerci at its end */}
      <g className="rs-rr-abd">
        <path className="rs-rr-tar" d="M45.4 88L41 94M54.6 88L59 94" />
        <path
          className="rs-rr-body"
          d="M38.6 54C35.6 62 35.8 76 39.6 84C42 89.4 46 92 50 92C54 92 58 89.4 60.4 84C64.2 76 64.4 62 61.4 54Z"
        />
        <path
          className="rs-rr-line"
          d="M40 69.4C46 71 54 71 60 69.4M40 74.4C46 76 54 76 60 74.4M41 79.4C46.6 81 53.4 81 59 79.4M43 84.4C47.4 85.8 52.6 85.8 57 84.4"
        />
      </g>
      {/* Female: wings that end at the thorax */}
      <g className="rs-rr-flap">
        <path
          className="rs-rr-shield"
          d="M39.4 50C37.4 56 37.4 61 40.4 65C44 65.4 47.6 62 50 57.4C52.4 62 56 65.4 59.6 65C62.6 61 62.6 56 60.6 50Z"
        />
        <path
          className="rs-rr-stripe"
          d="M39.8 54.4C39.2 57.4 39.4 60 40.4 62.4M60.2 54.4C60.8 57.4 60.6 60 59.6 62.4"
        />
      </g>
      {/* Nymph: the two hind plates of the thorax */}
      <g className="rs-rr-back">
        <path
          className="rs-rr-shield"
          d="M39 56C37.4 59.6 37.2 62 37.6 65C45 67.4 55 67.4 62.4 65C62.8 62 62.6 59.6 61 56Z"
        />
        <path
          className="rs-rr-shield"
          d="M39.8 49C38.2 53 38 55.6 38.4 58.4C45.6 60.8 54.4 60.8 61.6 58.4C62 55.6 61.8 53 60.2 49Z"
        />
        <path
          className="rs-rr-line"
          d="M42.6 58.8C47 60 53 60 57.4 58.8M42 64.2C47 65.4 53 65.4 58 64.2"
        />
      </g>
      {/* The shield, over the back of the head */}
      <g className="rs-rr-top">
        <path
          className="rs-rr-shield"
          d="M50 40.4C55.4 40.4 59.4 43.4 60.6 48.6C61.2 51.8 58 54 50 54C42 54 38.8 51.8 39.4 48.6C40.6 43.4 44.6 40.4 50 40.4Z"
        />
        <path className="rs-rr-line" d="M43 52.6C47 53.6 53 53.6 57 52.6" />
        <path className="rs-rr-shine" d="M45 47.8C45.6 45.8 46.8 44.8 48.6 44.2" />
        <path
          className="rs-rr-rim"
          d="M41.6 50.4C41 47.4 42 45.2 44.4 43.4M58.4 50.4C59 47.4 58 45.2 55.6 43.4"
        />
      </g>
    </g>
  </g>
);

/**
 * Red runner cockroach (Turkestan cockroach) spinner. You can pick a behavior (walking around /
 * antenna search) and a morph (male / female / nymph).
 */
export function RedRunnerRoachSpinner(
  props: AnimalSpinnerProps<RedRunnerRoachMorph, RedRunnerRoachBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="red-runner-roach"
      prefix="rr"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
