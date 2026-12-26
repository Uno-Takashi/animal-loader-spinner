import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Garden snail (Cornu aspersum). Spec: specs/084-garden-snail/spec.md
//
// Seen from its right, the side of the spire of a right-coiled shell, so it faces right and the whorls turn
// clockwise from the tip to the opening.
// Behaviors: glide (light waves run forward along the foot, and the eye tentacles draw in and stretch out one
// after the other) / hide (tentacles, head and foot go under the shell, which sinks to the ground; then the
// foot, the head and last the tentacles come out again).
// Morphs: forms that occur in nature; three of the shell, one of the body.

/** Species metadata. */
export const GARDEN_SNAIL_INFO = {
  id: "garden-snail",
  group: "mollusks",
  nameJa: "ヒメリンゴマイマイ",
  nameEn: "Garden snail",
  scientificName: "Cornu aspersum",
  behaviors: [
    {
      id: "glide",
      nameJa: "足ではう",
      nameEn: "Glide on its foot",
      descriptionJa:
        "足の筋肉の波を尾から頭へ送り、粘液の上をゆっくり進む。目のある長い触角は、頭の中に引っ込めたり伸ばしたりできる。",
      descriptionEn:
        "Moves slowly over its own slime, with waves of muscle that run along the foot from tail to head. It can draw its long eye tentacles into the head and stretch them out again.",
      cycleSeconds: 6,
    },
    {
      id: "hide",
      nameJa: "殻にこもる",
      nameEn: "Hide in its shell",
      descriptionJa:
        "危険を感じると、触角を引っ込め、体をすっかり殻の中にしまう。やがてまた出てくる。",
      descriptionEn:
        "When threatened it draws in its tentacles and pulls its whole body into the shell. Later it comes out again.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "yellow", nameJa: "黄色（帯なし）", nameEn: "Yellow (no bands)" },
    { id: "uniform", nameJa: "一様な赤褐色", nameEn: "Uniform red-brown" },
    { id: "albino", nameJa: "アルビノ（殻）", nameEn: "Albino (shell)" },
    { id: "white-body", nameJa: "白い体", nameEn: "White body" },
  ],
  spec: "084-garden-snail",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GardenSnailMorph = (typeof GARDEN_SNAIL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GardenSnailBehavior = (typeof GARDEN_SNAIL_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "yellow", "uniform", "albino", "white-body"] as const;
const BEHAVIORS = ["glide", "hide"] as const;

// far: the tentacle of the far side. skin: the grains of the skin and the waves of the foot. lip: the rim of
// the opening. trail: slime and ground.
const PALETTE: Palette<
  "shell" | "band" | "suture" | "lip" | "body" | "far" | "skin" | "eye" | "glint" | "trail"
> = {
  color: {
    shell: "#dda550",
    band: "#74431f",
    suture: "#4f2c17",
    lip: "#f3e4c0",
    body: "#94806c",
    far: "#75624f",
    skin: "#c6b49c",
    eye: "#241a16",
    glint: "#ffffff",
    trail: "#9fb0b8",
  },
  mono: {
    shell: "ink",
    band: "paper",
    suture: "paper",
    lip: "ink",
    body: "ink",
    far: "ink",
    skin: "paper",
    eye: "paper",
    glint: "ink",
    trail: "ink",
  },
  primary: "shell",
  secondary: "band",
  morphs: {
    yellow: {
      color: { shell: "#f0c02f", band: "var(--rs-shell)", suture: "#a8761a" },
      mono: { band: "ink" },
    },
    uniform: {
      color: { shell: "#8a3b22", band: "var(--rs-shell)", suture: "#48190d" },
      mono: { band: "ink" },
    },
    albino: {
      color: { shell: "#e8d9a6", band: "var(--rs-shell)", suture: "#a89058", lip: "#fffdf6" },
      mono: { band: "ink" },
    },
    "white-body": { color: { body: "#d9cdb8", far: "#bcad94", skin: "#fffdf8" } },
  },
};

const CSS = `
.rs-gs-shell{fill:var(--rs-shell)}
.rs-gs-fleck,.rs-gs-suture,.rs-gs-seam,.rs-gs-lip{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-gs-band{fill:var(--rs-band)}
.rs-gs-fleck{stroke:var(--rs-shell);stroke-width:1.3}
.rs-gs-suture,.rs-gs-seam{stroke:var(--rs-suture);stroke-width:1.8}
.rs-gs-seam{stroke-width:1.2}
.rs-gs-lip{stroke:var(--rs-lip);stroke-width:2.8}
.rs-gs-body{fill:var(--rs-body)}
.rs-gs-far .rs-gs-body{fill:var(--rs-far)}
.rs-gs-grain,.rs-gs-wave{fill:none;stroke:var(--rs-skin);stroke-width:1.5;stroke-linecap:round}
.rs-gs-grain{stroke-dasharray:0 4.6}
.rs-gs-wave{stroke-width:1.6;stroke-dasharray:4.4 4.6}
.rs-gs-eye{fill:var(--rs-eye)}
.rs-gs-glint{fill:var(--rs-glint)}
.rs-gs-trail,.rs-gs-ground{fill:none;stroke:var(--rs-trail);stroke-width:1.6;stroke-linecap:round}
.rs-gs-ground{stroke-dasharray:7 5 2 10}
.rs-gs-front{transform-origin:52px 88px}
.rs-gs-tail{transform-origin:48px 88px}
.rs-gs-house{transform-origin:46px 75px}
.rs-gs-b-glide .rs-gs-front{animation:rs-gs-lean calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-house{animation:rs-gs-carry calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-wave{animation:rs-gs-wave calc(1s / var(--rs-speed)) linear infinite}
.rs-gs-b-glide .rs-gs-ground{animation:rs-gs-pass calc(6s / var(--rs-speed)) linear infinite}
.rs-gs-b-glide .rs-gs-sway{animation:rs-gs-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-stalk{animation:rs-gs-stalk calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-tip{animation:rs-gs-tip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-eye{animation:rs-gs-eye calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-glide .rs-gs-far .rs-gs-sway,.rs-gs-b-glide .rs-gs-far .rs-gs-stalk,.rs-gs-b-glide .rs-gs-far .rs-gs-tip,.rs-gs-b-glide .rs-gs-far .rs-gs-eye{animation-delay:calc(-3s / var(--rs-speed))}
.rs-gs-b-glide .rs-gs-feel{animation:rs-gs-feel calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-front{animation:rs-gs-front calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-tail{animation:rs-gs-tail calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-wave,.rs-gs-b-hide .rs-gs-grain{animation:rs-gs-plain calc(6s / var(--rs-speed)) linear infinite}
.rs-gs-b-hide .rs-gs-house{animation:rs-gs-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-stalk{animation:rs-gs-hstalk calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-tip{animation:rs-gs-htip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-eye{animation:rs-gs-heye calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gs-b-hide .rs-gs-feel{animation:rs-gs-hfeel calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gs-lean{0%,100%{transform:skewX(0deg)}50%{transform:skewX(-4deg)}}
@keyframes rs-gs-carry{0%,100%{transform:translateX(0) rotate(0deg)}30%{transform:translateX(-1px) rotate(-1.6deg)}75%{transform:translateX(.6px) rotate(.8deg)}}
@keyframes rs-gs-wave{to{stroke-dashoffset:-9}}
@keyframes rs-gs-pass{to{stroke-dashoffset:24}}
@keyframes rs-gs-sway{0%,12%,100%{transform:rotate(0deg)}24%,32%{transform:rotate(5deg)}52%{transform:rotate(-7deg)}72%{transform:rotate(4deg)}}
@keyframes rs-gs-stalk{0%,12%,54%,100%{transform:scaleY(1)}22%,28%{transform:scaleY(.12)}}
@keyframes rs-gs-tip{0%,12%,54%,100%{transform:translateY(0)}22%,28%{transform:translateY(22px)}}
@keyframes rs-gs-eye{0%,12%,48%,100%{transform:scale(1)}18%,42%{transform:scale(0)}}
@keyframes rs-gs-feel{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(12deg)}}
@keyframes rs-gs-front{0%,9%,74%,100%{transform:scale(1)}26%,48%{transform:scale(.12,.04)}62%{transform:scale(.6,.8)}}
@keyframes rs-gs-tail{0%,9%,72%,100%{transform:scale(1)}26%,48%{transform:scale(.12,.04)}62%{transform:scale(.6,.8)}}
@keyframes rs-gs-plain{0%,8%,77%,100%{opacity:1}12%,71%{opacity:0}}
@keyframes rs-gs-sink{0%,9%,74%,100%{transform:translateY(0) rotate(0deg)}26%,33%,48%{transform:translateY(14px) rotate(7.6deg)}29.5%{transform:translateY(13px) rotate(5deg)}62%{transform:translateY(3px) rotate(-1deg)}}
@keyframes rs-gs-hstalk{0%,3%,92%,100%{transform:scaleY(1)}12%,72%{transform:scaleY(.05)}}
@keyframes rs-gs-htip{0%,3%,92%,100%{transform:translateY(0)}12%,72%{transform:translateY(23.75px)}}
@keyframes rs-gs-heye{0%,3%,88%,100%{transform:scale(1)}9%,83%{transform:scale(0)}}
@keyframes rs-gs-hfeel{0%,4%,86%,100%{transform:scale(1)}11%,74%{transform:scale(.1)}}
`;

const TENTACLE = (
  <g className="rs-gs-sway">
    <path
      className="rs-gs-body rs-gs-stalk"
      d="M-3.2 2C-2 -7 -1.8 -16 -1.6 -25H1.6C1.8 -16 2 -7 3.2 2Z"
    />
    <g className="rs-gs-tip">
      <circle className="rs-gs-body" cy="-25" r="3.6" />
      <g transform="translate(.6 -25.6)">
        <g className="rs-gs-eye">
          <circle r="2.2" />
          <circle className="rs-gs-glint" cx=".6" cy="-.7" r=".8" />
        </g>
      </g>
    </g>
  </g>
);

const FEELER = (
  <path className="rs-gs-body rs-gs-feel" d="M-1.6 1L-1.2 -5A1.5 1.5 0 1 1 1.2 -5L1.6 1Z" />
);

const ART = (
  <g transform="translate(0 -6)">
    <path className="rs-gs-trail" d="M3 89.5H42" />
    <path className="rs-gs-ground" d="M44 89.5H97" />
    <g className="rs-gs-tail">
      <path className="rs-gs-body" d="M54 88V70H40C29 71 19 82 3.6 86.2C2.4 86.8 2.6 88 4 88Z" />
      <path className="rs-gs-wave" d="M18 85.6H36" />
      <path className="rs-gs-grain" d="M22 81L31 77.5" />
    </g>
    <g className="rs-gs-front">
      <g className="rs-gs-far">
        <g transform="translate(80 65) rotate(-6)">{TENTACLE}</g>
        <g transform="translate(90 73) rotate(116)">{FEELER}</g>
      </g>
      <path
        className="rs-gs-body"
        d="M36 88V70C49 68 58 73 67 71C75 69 75.5 60.5 83 60.5C90 60.5 92.4 66.5 91.6 72C91 77 88.4 79 89.6 83.6C90.3 86.4 89.4 88 87 88Z"
      />
      <g transform="translate(88 77.5) rotate(142)">{FEELER}</g>
      <path className="rs-gs-wave" d="M36 85.6H87" />
      <path className="rs-gs-grain" d="M62 77.5L71 76L79 71M65 81.5L75 81L84 76" />
      <g transform="translate(86 65.5) rotate(11)">{TENTACLE}</g>
    </g>
    <g className="rs-gs-house">
      <g transform="translate(38.5 57) rotate(-8)">
        <path
          className="rs-gs-shell"
          d="M30.6 17.7C35.3 6.5 33.6 -5.4 27.6 -14.2C21.5 -22.9 12 -27.3 2.6 -27C-6.7 -26.7 -14.5 -21.8 -18.6 -14.8C-22.8 -7.8 -22.9 .3 -19.7 6.7C-16.6 13.1 -10.6 17 -4.4 17.7Z"
        />
        <path
          className="rs-gs-band"
          d="M29.2 16.6C34.8 2.8 30.4 -11.5 20.7 -19.4C10.9 -27.4 -1.7 -27.4 -10.6 -21.5C-19.4 -15.6 -22.5 -5.4 -20 3.2L-15 10.5L-18.5 2.9C-20.9 -5.1 -17.9 -14.7 -9.5 -20.1C-1.1 -25.5 10.8 -25.2 19.8 -17.5C28.7 -9.7 32.3 3.9 26.5 16.7ZM24.9 16.6C31.5 3.3 26.9 -11.1 16.9 -18.2C6.8 -25.3 -5.6 -23.5 -12.7 -16.2C-19.9 -8.9 -20 1.5 -14.9 8.3L-8.8 12.6L-13.7 7.6C-18.4 1.3 -18.2 -8.5 -11.4 -15.1C-4.6 -21.8 7.1 -23.2 16.2 -16.2C25.3 -9.2 29 4.6 22.1 16.7ZM20.7 16.6C28.1 4.4 24 -9.8 14.3 -16.3C4.5 -22.8 -7.2 -19.9 -12.8 -12.2C-18.4 -4.5 -16.5 5.2 -10.4 10L-4.4 12.1L-9.3 9C-14.9 4.6 -16.6 -4.4 -11.2 -11.3C-5.9 -18.3 5.1 -20.5 13.7 -14C22.4 -7.5 25.3 5.9 17.4 16.6ZM15.8 16.7C23 7.7 22 -4 15.5 -11C9.1 -18 -.6 -18.5 -7.1 -14C-13.6 -9.6 -15.2 -1.7 -12.3 4.2C-9.4 10 -3.2 12.3 2 10.6C7.1 8.9 9.7 4.1 8.9 -.3C8.2 -4.8 4.5 -7.4 .8 -7.3L-2.2 -6.2L.7 -6.5C4 -6.6 7.3 -4.1 7.9 -.2C8.5 3.8 6.1 8.2 1.4 9.5C-3.3 10.9 -8.9 8.5 -11.2 3.1C-13.5 -2.4 -11.6 -9.5 -5.4 -13.1C.8 -16.6 9.6 -15.4 14.9 -8.4C20.1 -1.5 19.9 9.3 12.4 16.6Z"
        />
        <path
          className="rs-gs-fleck"
          d="M25.4 17.3L19.4 16.3L15.5 11.7M31.3 10L26.6 5.1L21.8 6L18 2.9M30.6 -4.4L24.6 -6.7L20.9 -3.9L16.4 -5M24.7 -15.6L18.7 -15.2L16.6 -11.4L12.3 -10.6M13.6 -23.8L8.8 -20.8L8.7 -16.7L5.5 -14.2M1.7 -25.8L-1.2 -21.2L.4 -17.7L-1.2 -14.3M-11.4 -21.1L-11.4 -16.2L-8.4 -14.2L-8 -10.6M-19.9 -9.6L-17.2 -5.9L-13.9 -6L-11.7 -3.6"
        />
        <path
          className="rs-gs-suture"
          d="M-4.4 17.7C2 18.4 7.7 15.8 11.2 11.4C14.6 6.9 15.3 1.4 13.6 -3.2C11.8 -7.7 8 -10.7 3.8 -11.5C-.4 -12.3 -4.3 -10.9 -6.8 -8.1C-9.4 -5.4 -10.1 -1.7 -9.2 1.4C-8.3 4.5 -5.9 6.7 -3.1 7.5C-.4 8.2 2.3 7.4 4.1 5.7C5.9 4 6.6 1.7 6.2 -.5C5.7 -2.6 4.2 -4.2 2.5 -4.8C.7 -5.4 -1.2 -5.1 -2.5 -4C-3.7 -3 -4.3 -1.4 -4.1 0"
        />
        <path className="rs-gs-lip" d="M29.6 17.8H-4" />
        <path className="rs-gs-seam" d="M31.3 15.8H-2" />
      </g>
    </g>
  </g>
);

/**
 * Garden snail spinner. You can pick a behavior (glide / hide) and a morph (normal / yellow without bands /
 * uniform red-brown / albino shell / white body).
 */
export function GardenSnailSpinner(
  props: AnimalSpinnerProps<GardenSnailMorph, GardenSnailBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="garden-snail"
      prefix="gs"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
