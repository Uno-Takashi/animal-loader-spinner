import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Common seahorse (Hippocampus kuda). Spec: specs/065-seahorse/spec.md
//
// Seen from the side, facing right: it stands upright in the water, its tail wound around a blade of seagrass.
// Behaviors: hold (the body rises, sinks and sways above the tail while the fins flutter) / snick (it bends
// towards a small crustacean, holds still, and flicks its head up to suck it in).
// Morphs: three color forms that occur in nature.

/** Species metadata. */
export const SEAHORSE_INFO = {
  id: "seahorse",
  group: "fishes",
  nameJa: "クロウミウマ",
  nameEn: "Common seahorse",
  scientificName: "Hippocampus kuda",
  behaviors: [
    {
      id: "hold",
      nameJa: "尾でつかまる",
      nameEn: "Hold on by the tail",
      descriptionJa: "泳ぎが苦手で、尾を海藻などに巻きつけて体を固定する。",
      descriptionEn:
        "A poor swimmer, it anchors itself by winding its tail around seaweed and the like.",
      cycleSeconds: 4,
    },
    {
      id: "snick",
      nameJa: "頭を振り上げて吸いこむ",
      nameEn: "Flick and suck in prey",
      descriptionJa:
        "待ちぶせして、小さな甲殻類が近づくと頭をすばやく上に振り、筒のような口で吸いこむ。",
      descriptionEn:
        "Lies in wait for small crustaceans, flicks its head up at great speed and sucks them in through its tube-like snout.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "yellow", nameJa: "黄色", nameEn: "Yellow" },
    { id: "dark", nameJa: "暗色", nameEn: "Dark" },
    { id: "spotted", nameJa: "斑点", nameEn: "Spotted" },
  ],
  spec: "065-seahorse",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SeahorseMorph = (typeof SEAHORSE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SeahorseBehavior = (typeof SEAHORSE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["yellow", "dark", "spotted"] as const;
const BEHAVIORS = ["hold", "snick"] as const;

// ring: the edges of the bony rings, the gill cover and the mouth; groove: every second ring of the trunk, left
// out in mono, where six lines turn the trunk gray at small sizes (painted under the spots, or its ink would cut
// them). fin: the dorsal fin, part of the outline;
// ear: the pectoral fin, which lies on the body. seam: where tail and blade cross, and the root of the dorsal fin.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "ring"
  | "groove"
  | "spot"
  | "fin"
  | "ear"
  | "seam"
  | "eye"
  | "pupil"
  | "glint"
  | "plant"
  | "leaf"
  | "prey"
> = {
  color: {
    body: "#f2b430",
    belly: "#f9d26c",
    ring: "#c67d14",
    groove: "var(--rs-ring)",
    spot: "transparent",
    fin: "#f7cf66",
    ear: "#fbe3a0",
    seam: "#b06f12",
    eye: "#fff4d6",
    pupil: "#2a1c14",
    glint: "#ffffff",
    plant: "#4f9d55",
    leaf: "#38794a",
    prey: "#e0634f",
  },
  mono: {
    body: "ink",
    belly: "ink",
    ring: "paper",
    groove: "ink",
    spot: "ink",
    fin: "ink",
    ear: "paper",
    seam: "paper",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    plant: "ink",
    leaf: "ink",
    prey: "ink",
  },
  primary: "body",
  secondary: "ring",
  morphs: {
    dark: {
      color: {
        body: "#66545a",
        belly: "#7f6a6d",
        ring: "#3f3136",
        fin: "#98827f",
        ear: "#a58d86",
        seam: "#2f2427",
      },
    },
    spotted: {
      color: {
        body: "#ecd6a4",
        belly: "#f6e8c6",
        ring: "#c3a164",
        spot: "#5d4231",
        fin: "#dcc08a",
        ear: "#fbf1d8",
        seam: "#9c7a45",
      },
      mono: { spot: "paper" },
    },
  },
};

// Everything that moves stands on the coil: the pieces of the tail (t3 to t1), the trunk (k) and the head (h)
// are nested from the seagrass upwards, each turning on the end of the one before. So the hold never slips.
const CSS = `
.rs-sh-body{fill:var(--rs-body)}
.rs-sh-belly{fill:var(--rs-belly)}
.rs-sh-ring,.rs-sh-groove,.rs-sh-spot,.rs-sh-bump,.rs-sh-seam,.rs-sh-leaf,.rs-sh-feel{fill:none;stroke-linecap:round}
.rs-sh-ring{stroke:var(--rs-ring);stroke-width:1.1}
.rs-sh-groove{stroke:var(--rs-groove);stroke-width:1.3}
.rs-sh-k .rs-sh-ring{stroke-width:1.3}
.rs-sh-spot{stroke:var(--rs-spot);stroke-width:3.8}
.rs-sh-bump{stroke:var(--rs-body);stroke-width:2.8}
.rs-sh-seam{stroke:var(--rs-seam);stroke-width:1}
.rs-sh-fin{fill:var(--rs-fin)}
.rs-sh-ear{fill:var(--rs-ear)}
.rs-sh-eye{fill:var(--rs-eye)}
.rs-sh-pupil{fill:var(--rs-pupil)}
.rs-sh-glint{fill:var(--rs-glint)}
.rs-sh-plant{fill:var(--rs-plant)}
.rs-sh-leaf{stroke:var(--rs-leaf);stroke-width:2.6}
.rs-sh-prey{fill:var(--rs-prey);opacity:0}
.rs-sh-feel{stroke:var(--rs-prey);stroke-width:.8}
.rs-sh-sway{transform-origin:58px 97px}
.rs-sh-t3{transform-origin:51px 89.5px}
.rs-sh-t2{transform-origin:42px 83.5px}
.rs-sh-t1{transform-origin:36.5px 75px}
.rs-sh-k{transform-origin:35.5px 66px}
.rs-sh-h{transform-origin:46px 27px}
.rs-sh-paddle{transform-origin:51px 25px}
.rs-sh-lb{transform-origin:63px 97px}
.rs-sh-ray{animation:rs-sh-wave calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-r2{animation-delay:calc(-.4s / var(--rs-speed))}
.rs-sh-r3{animation-delay:calc(-.3s / var(--rs-speed))}
.rs-sh-r4{animation-delay:calc(-.2s / var(--rs-speed))}
.rs-sh-r5{animation-delay:calc(-.1s / var(--rs-speed))}
.rs-sh-paddle{animation:rs-sh-row calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-sway{animation:rs-sh-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-lb{animation:rs-sh-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-hold .rs-sh-t3{animation:rs-sh-h3 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-hold .rs-sh-t2{animation:rs-sh-h2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-hold .rs-sh-t1{animation:rs-sh-h1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-hold .rs-sh-k{animation:rs-sh-hk calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-hold .rs-sh-h{animation:rs-sh-hh calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-sh-b-hold .rs-sh-look{animation:rs-sh-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-t3{animation:rs-sh-s3 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-t1{animation:rs-sh-s1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-k{animation:rs-sh-sk calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-h{animation:rs-sh-snick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-look{animation:rs-sh-aim calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sh-b-snick .rs-sh-prey{animation:rs-sh-prey calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-sh-wave{0%,100%{transform:rotate(-7deg) scaleX(.88)}50%{transform:rotate(7deg) scaleX(1.06)}}
@keyframes rs-sh-row{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(12deg) scaleX(.86)}}
@keyframes rs-sh-sway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.4deg)}}
@keyframes rs-sh-lean{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
@keyframes rs-sh-h3{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(8deg)}}
@keyframes rs-sh-h2{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-8deg)}}
@keyframes rs-sh-h1{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-7deg)}}
@keyframes rs-sh-hk{0%,100%{transform:rotate(1deg)}50%{transform:rotate(3deg)}}
@keyframes rs-sh-hh{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(5deg)}}
@keyframes rs-sh-look{0%,12%,62%,100%{transform:translate(0)}20%,36%{transform:translate(1px,-.8px)}44%,56%{transform:translate(-1.2px,.6px)}}
@keyframes rs-sh-s3{0%,100%{transform:rotate(-3deg)}38%,52%{transform:rotate(8deg)}60%{transform:rotate(3deg)}}
@keyframes rs-sh-s1{0%,100%{transform:rotate(3deg)}38%,52%{transform:rotate(-3deg)}60%{transform:rotate(0)}}
@keyframes rs-sh-sk{0%,100%{transform:rotate(0)}38%,52%{transform:rotate(4deg)}55%{transform:rotate(-1deg)}66%{transform:rotate(1deg)}}
@keyframes rs-sh-snick{0%,8%,100%{transform:rotate(0)}38%{transform:rotate(12deg)}52%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.3,0,.3,1)}54.5%,60%{transform:rotate(-20deg)}90%{transform:rotate(1deg)}}
@keyframes rs-sh-aim{0%,10%,72%,100%{transform:translate(0)}24%,56%{transform:translate(.9px,-1px)}}
@keyframes rs-sh-prey{0%,8%{transform:translate(102px,5px);opacity:0}16%{opacity:1}42%,54.2%{transform:translate(99.4px,16.4px);opacity:1}55.6%{transform:translate(89px,18.6px) scale(.5);opacity:1}55.7%,100%{transform:translate(89px,18.6px) scale(.5);opacity:0}}
`;

const ART = (
  <g transform="translate(-7)">
    <g className="rs-sh-prey">
      <path d="M-2.6 0C-2 -1.7 .6 -1.8 2 -.6L4.4 0L2 .6C.6 1.8 -2 1.7 -2.6 0Z" />
      <path className="rs-sh-feel" d="M-2 -.4Q-2 -3 .6 -3.4M-2 .4Q-2 3 .6 3.4" />
    </g>
    <path className="rs-sh-leaf rs-sh-lb" d="M55 97C45 97 34 95 26 87.6" />
    <path className="rs-sh-leaf rs-sh-lb" d="M63 97C76 96 86 84 95 68" />
    <g className="rs-sh-sway">
      <path
        className="rs-sh-body"
        d="M49.7 92.9C53.2 94 57.4 94.7 61 94.3C64.6 94 68.6 92.8 71.3 90.8C74 88.8 76.5 85.2 77.2 82.2C77.9 79.2 77 74.9 75.3 72.6L71.2 75.4C72 76.7 72.5 79 72 80.7C71.5 82.5 70 84.6 68.1 85.8C66.2 87 63.3 87.8 60.7 87.9C58 87.9 54.8 87.2 52.3 86.1A3.6 3.6 0 0 0 49.7 92.9Z"
      />
      <path
        className="rs-sh-ring"
        d="M71.8 89L69.6 86.2M74.6 85.7L71.7 83.9M76.3 81.6L73.1 80.8M76.5 77.5L73.3 78.1"
      />
      <path
        className="rs-sh-plant"
        d="M55.4 97.4C59 89 63.4 80 63.4 70C63.4 60 69 51 77.6 47C73 53 68.6 60 68.6 70C68.6 81 65 90 61 97.4Q58 99.4 55.4 97.4Z"
      />
      <path className="rs-sh-spot" d="M67.8 90h0" />
      <path className="rs-sh-seam" d="M59 88.5L56.6 93.8M65.6 87.6L63.2 93.6" />
      <path
        className="rs-sh-body"
        d="M75 72.2C73.4 70.3 70.4 68.7 68.1 68.4C65.7 68.1 62.6 69 60.8 70.3C59 71.5 57.5 74.1 57.2 76C56.9 78 57.9 80.7 59 82A1.6 1.6 0 0 0 61.6 80C61.2 79.3 60.5 78.1 60.7 77C61 75.9 62.1 74.3 63.2 73.6C64.4 73 66.4 72.7 67.7 73C69 73.2 70.2 74.1 71 75.2A2.5 2.5 0 0 0 75 72.2Z"
      />
      <path
        className="rs-sh-ring"
        d="M73.6 72L71.3 74M70.4 69.7L69.4 72.5M66.5 69.3L66.6 72.1M62.8 70.1L63.7 72.6M59 73.5L61 74.8M57.7 78.1L59.9 77.8"
      />
      <path className="rs-sh-seam" d="M63.6 67.6H68.6M64 73.7H68.4" />
      <g className="rs-sh-t3">
        <path className="rs-sh-bump" d="M40.9 88h0M45.1 90.8h0" />
        <path
          className="rs-sh-body"
          d="M39.1 86.4C40.6 87.8 42.2 89 44 90.1C45.8 91.2 47.7 92.2 49.7 92.9A3.6 3.6 0 0 0 52.3 86.1C50.8 85.5 49.5 84.7 48.3 83.8C47.1 82.8 45.9 81.7 44.9 80.6A4.1 4.1 0 0 0 39.1 86.4Z"
        />
        <g className="rs-sh-t2">
          <path className="rs-sh-bump" d="M32.5 77.7h0M34.7 81.3h0M37.8 85.1h0" />
          <path
            className="rs-sh-body"
            d="M32 76.7C32.8 78.5 33.8 80.2 35 81.8C36.2 83.4 37.6 85 39.1 86.4A4.1 4.1 0 0 0 44.9 80.6C43.9 79.5 43.1 78.3 42.5 77C41.8 75.8 41.3 74.5 41 73.3A4.8 4.8 0 0 0 32 76.7Z"
          />
          <g className="rs-sh-t1">
            <path className="rs-sh-bump" d="M30.6 72.8h0" />
            <path
              className="rs-sh-body"
              d="M29.8 65.2C29.6 67.3 29.9 69.2 30.2 71.1C30.6 73 31.2 74.9 32 76.7A4.8 4.8 0 0 0 41 73.3C40.7 72.1 40.6 71 40.6 70C40.7 68.9 40.9 67.8 41.2 66.8A5.8 5.8 0 0 0 29.8 65.2Z"
            />
            <g className="rs-sh-k">
              <g className="rs-sh-fin">
                <g transform="translate(33 54.6) rotate(18)">
                  <ellipse className="rs-sh-ray" cx="-5.6" rx="6.6" ry="2.9" />
                </g>
                <g transform="translate(33 57.2) rotate(9)">
                  <ellipse className="rs-sh-ray rs-sh-r2" cx="-6.5" rx="7.5" ry="3" />
                </g>
                <g transform="translate(33 60)">
                  <ellipse className="rs-sh-ray rs-sh-r3" cx="-6.9" rx="7.9" ry="3.1" />
                </g>
                <g transform="translate(33 62.8) rotate(-9)">
                  <ellipse className="rs-sh-ray rs-sh-r4" cx="-6.5" rx="7.5" ry="3" />
                </g>
                <g transform="translate(33 65.4) rotate(-18)">
                  <ellipse className="rs-sh-ray rs-sh-r5" cx="-5.6" rx="6.6" ry="2.9" />
                </g>
              </g>
              <path
                className="rs-sh-bump"
                d="M34.2 27.6h0M31.6 32.8h0M30.2 38h0M29.8 43.4h0M30 48.8h0"
              />
              <path
                className="rs-sh-body"
                d="M41 18C33 23 29.2 33 29.4 44C29.5 52 30.4 58 29.8 65.2A5.8 5.8 0 0 0 41.2 66.8C42 63.6 46 63.4 49 61C55 56.6 60 51 59.6 43.6C59 36 55.6 33 55.4 26Z"
              />
              <path
                className="rs-sh-belly"
                d="M55.6 29C56 34 59 37 59.6 43.6C60 51 55 56.6 49 61C47 62.6 44.6 63.2 43 64.4C46 58 49.6 52 49.8 44C49.8 38 48.6 33 48.6 29Z"
              />
              <path
                className="rs-sh-groove"
                d="M32 39.6Q43 43.4 56 40.2M32.4 50.8Q43 55 54.6 51.4M32.8 61.2L39.6 63.6"
              />
              <path
                className="rs-sh-spot"
                d="M37.8 31h0M44.2 39.9h0M35.8 43.4h0M53.4 43.6h0M44 51.5h0M51.4 50h0M36 54.5h0"
              />
              <path
                className="rs-sh-ring"
                d="M33 34Q43 37.6 53.4 35M32 45.2Q43 49.4 56.6 45.8M32.8 56.2Q41 60 49.6 57"
              />
              <path className="rs-sh-seam" d="M30.2 53.4C30.4 58 30 63 29.9 67" />
              <g className="rs-sh-h">
                <path
                  className="rs-sh-body"
                  d="M38.4 24.6C36.8 19.6 37 15 38.8 11.6C36.8 10.6 35 9 35.4 7.4C36 5.8 38 6.2 39.8 7.2C40 4.6 42.6 4 43.8 6.2C45.2 4.6 47.8 5.4 48 8L48.4 8.8C56 7.6 63 12 66.2 18C71 20.8 78 23.4 82.6 24.2C86.4 24 88 26.6 87.2 29.4C86.4 32.4 83.4 33.6 81 32C75 30.6 69 29.8 64.4 30.2C60.6 34.4 53 37.2 46.6 35.4C41.8 33.8 39.6 29.6 38.4 24.6Z"
                />
                <path className="rs-sh-spot" d="M44.8 14.4h0M46.2 32.2h0M71 25.2h0" />
                <path
                  className="rs-sh-ring"
                  d="M54 16.6C50 19 49.8 27 53.4 31.6M86.8 28.8L83.2 28"
                />
                <g className="rs-sh-paddle">
                  <path
                    className="rs-sh-ear"
                    d="M51 25C48 19.4 43 17.4 41 19.4C39.6 22.6 42.6 28.4 47.4 29.4C49.6 29.2 51 27.4 51 25Z"
                  />
                  <path className="rs-sh-ring" d="M47.6 24.4L43.6 21.6M47 26.6L43.6 25.2" />
                </g>
                <circle className="rs-sh-eye" cx="60" cy="19.4" r="4.6" />
                <g className="rs-sh-look">
                  <circle className="rs-sh-pupil" cx="60.6" cy="19.6" r="2.8" />
                  <circle className="rs-sh-glint" cx="61.6" cy="18.5" r=".95" />
                </g>
              </g>
            </g>
            <path className="rs-sh-spot" d="M35.4 66.6h0" />
            <path className="rs-sh-ring" d="M32.1 69.8L38.7 69.4M33.1 74.5L39 72.8" />
          </g>
          <path className="rs-sh-spot" d="M38.6 79.3h0" />
          <path className="rs-sh-ring" d="M34.9 78.5L40 75.9M37.5 82.3L41.8 79.1" />
        </g>
        <path
          className="rs-sh-ring"
          d="M40.6 85.7L44.1 82M43.8 88.2L46.7 84.4M47.4 90.4L49.6 86.3M51.2 91.8L52.6 87.6"
        />
      </g>
    </g>
  </g>
);

/**
 * Common seahorse spinner. You can pick a behavior (hold on by the tail / snick) and a morph (yellow / dark /
 * spotted).
 */
export function SeahorseSpinner(props: AnimalSpinnerProps<SeahorseMorph, SeahorseBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="seahorse"
      prefix="sh"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
