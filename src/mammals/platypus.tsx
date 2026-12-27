import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Platypus (Ornithorhynchus anatinus). Spec: specs/097-platypus/spec.md
//
// Seen from above, as from a bridge, heading to the upper right: only there bill, four feet and tail show at once.
// Behaviors: swim (forefeet row in turn, the bill sweeps, eyes and ears shut) / chew (floats with its feet spread, the lower
// jaw comes out beside the bill on one side, then on the other, rings spread from the bill).
// Morphs: normal, and the leucistic animal described by Streeting et al. The outline is the same for both.

/** Species metadata. */
export const PLATYPUS_INFO = {
  id: "platypus",
  group: "mammals",
  nameJa: "カモノハシ",
  nameEn: "Platypus",
  scientificName: "Ornithorhynchus anatinus",
  behaviors: [
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "水かきのある大きな前足で、左右交互に水をかいて進む。目と耳を閉じ、くちばしを左右に振って獲物を探す。",
      descriptionEn:
        "Rows with its big webbed forefeet, one after the other. Eyes and ears shut, it sweeps its bill from side to side to find prey.",
      cycleSeconds: 2.4,
    },
    {
      id: "chew",
      nameJa: "水面で食べる",
      nameEn: "Chew at the surface",
      descriptionJa:
        "水面に浮かび、ほおにためた獲物を、下あごを左右に動かしてかむ。前足をゆっくり動かし、波紋を広げる。",
      descriptionEn:
        "Floats at the surface and chews the prey stored in its cheeks, the lower jaw working from side to side. Its forefeet move slowly, and rings spread on the water.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "leucistic", nameJa: "リューシスティック", nameEn: "Leucistic" },
  ],
  spec: "097-platypus",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PlatypusMorph = (typeof PLATYPUS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PlatypusBehavior = (typeof PLATYPUS_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "leucistic"] as const;
const BEHAVIORS = ["swim", "chew"] as const;

// rim: the edge of the fur. coat: the ticks on the trunk. hair: those on the tail, and the crease at its root. tip: its end.
// blaze: the patch on the bill of the leucistic animal. shield: the flap of skin at the base of the bill. jaw: the lower bill.
// seam: the lines between bill, shield and jaw, and the nostrils. patch: the pale spot by the eye. web, toe: the feet.
const PALETTE: Palette<
  | "body"
  | "rim"
  | "hair"
  | "tip"
  | "tail"
  | "coat"
  | "jaw"
  | "bill"
  | "blaze"
  | "shield"
  | "seam"
  | "patch"
  | "eye"
  | "glint"
  | "web"
  | "toe"
  | "water"
> = {
  color: {
    body: "#91643f",
    rim: "#64432c",
    hair: "#6f4a2f",
    tip: "#6f4d39",
    tail: "var(--rs-body)",
    coat: "var(--rs-hair)",
    jaw: "#d9ab94",
    bill: "#768593",
    blaze: "var(--rs-bill)",
    shield: "#566370",
    seam: "#3f4a55",
    patch: "#f3ddb3",
    eye: "#1f1612",
    glint: "#ffffff",
    web: "#84727a",
    toe: "#5a4a51",
    water: "#58a6c4",
  },
  mono: {
    body: "ink",
    rim: "ink",
    hair: "paper",
    tip: "ink",
    tail: "ink",
    coat: "ink",
    jaw: "ink",
    bill: "ink",
    blaze: "ink",
    shield: "paper",
    seam: "paper",
    patch: "ink",
    eye: "paper",
    glint: "ink",
    web: "ink",
    toe: "paper",
    water: "ink",
  },
  primary: "body",
  secondary: "bill",
  morphs: {
    leucistic: {
      color: {
        body: "#f5f2ec",
        rim: "#8b8f98",
        hair: "#77726f",
        tip: "#55504f",
        tail: "#a8a29c",
        coat: "#cfccc8",
        bill: "#59636f",
        seam: "#20252c",
        blaze: "#eceae6",
        shield: "#3c4049",
        patch: "#ffffff",
      },
      mono: {
        body: "paper",
        hair: "ink",
        tail: "paper",
        coat: "paper",
        patch: "paper",
        blaze: "paper",
        shield: "ink",
        eye: "ink",
        glint: "paper",
      },
    },
  },
};

const CSS = `
.rs-py-fur{fill:var(--rs-body)}
.rs-py-rim{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2.6;stroke-linejoin:round}
.rs-py-tip{fill:var(--rs-tip)}
.rs-py-fur .rs-py-tail{fill:var(--rs-tail)}
.rs-py-coat{stroke:var(--rs-coat);stroke-width:1.4}
.rs-py-ln{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-py-hair{stroke:var(--rs-hair);stroke-width:1.4}
.rs-py-bill{fill:var(--rs-bill)}
.rs-py-blaze{fill:var(--rs-blaze)}
.rs-py-shield{fill:var(--rs-shield)}
.rs-py-seam{stroke:var(--rs-seam);stroke-width:2.6}
.rs-py-nose{fill:var(--rs-seam)}
.rs-py-jaw{fill:var(--rs-jaw);transform-origin:0px -30px}
.rs-py-gap{fill:var(--rs-seam);opacity:0}
.rs-py-patch{fill:var(--rs-patch)}
.rs-py-lid,.rs-py-ear{stroke:var(--rs-eye);stroke-width:1.4}
.rs-py-iris{fill:var(--rs-eye)}
.rs-py-eye{opacity:0}
.rs-py-b-chew .rs-py-eye{opacity:1}
.rs-py-b-chew .rs-py-lid{opacity:0}
.rs-py-glint{fill:var(--rs-glint)}
.rs-py-web{fill:var(--rs-web)}
.rs-py-toe{stroke:var(--rs-toe);stroke-width:1.2}
.rs-py-water{stroke:var(--rs-water);stroke-width:1.8}
.rs-py-ring{fill:none;stroke:var(--rs-water);stroke-width:2;opacity:0;transform-origin:0px -36px}
.rs-py-cheek{transform-origin:-8px -23.6px;transform:scale(.6)}
.rs-py-b-chew .rs-py-cheek{transform:none}
.rs-py-all{transform-origin:0px 6px}
.rs-py-head{transform-origin:0px -17px}
.rs-py-rear{transform-origin:0px 12px}
.rs-py-tail{transform-origin:0px 31px}
.rs-py-arm{transform-origin:-11px -9px}
.rs-py-paw{transform-origin:-11px -20px}
.rs-py-hind{transform-origin:-10px 28px}
.rs-py-b-swim .rs-py-arm{transform:rotate(-98deg)}
.rs-py-b-swim .rs-py-paw{transform:rotate(15deg)}
.rs-py-b-swim .rs-py-r .rs-py-arm{transform:translateX(2.6px) rotate(-97deg)}
.rs-py-b-swim .rs-py-r .rs-py-paw{transform:rotate(-26deg) scaleX(.4)}
.rs-py-b-swim .rs-py-all{animation:rs-py-yaw calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-swim .rs-py-head{animation:rs-py-sweep calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-swim .rs-py-rear{animation:rs-py-bend calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-swim .rs-py-tail{animation:rs-py-steer calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-swim .rs-py-arm{animation:rs-py-stroke calc(1.2s / var(--rs-speed)) linear infinite}
.rs-py-b-swim .rs-py-paw{animation:rs-py-feather calc(1.2s / var(--rs-speed)) linear infinite}
.rs-py-b-swim .rs-py-r .rs-py-arm,.rs-py-b-swim .rs-py-r .rs-py-paw{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-py-b-swim .rs-py-hind{animation:rs-py-trim calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-swim .rs-py-tail,.rs-py-b-swim .rs-py-hind{animation-delay:calc(-.3s / var(--rs-speed))}
.rs-py-b-swim .rs-py-water{animation:rs-py-pass calc(1.2s / var(--rs-speed)) linear infinite}
.rs-py-b-chew .rs-py-water{display:none}
.rs-py-b-chew .rs-py-hind{transform:rotate(34deg)}
.rs-py-b-chew .rs-py-eye{animation:rs-py-look calc(4s / var(--rs-speed)) linear infinite}
.rs-py-b-chew .rs-py-lid{animation:rs-py-blink calc(4s / var(--rs-speed)) linear infinite}
.rs-py-b-chew .rs-py-jaw{transform:translateX(-5px) rotate(-15deg);animation:rs-py-grind calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-gap{opacity:1;transform:translateX(-1.8px);animation:rs-py-part calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-head{transform:rotate(4deg);animation:rs-py-nod calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-arm{transform:translateX(-2.5px) rotate(-68deg);animation:rs-py-scull calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-r .rs-py-arm{transform:translateX(-2.5px) rotate(-92deg);animation-delay:calc(-1s / var(--rs-speed))}
.rs-py-b-chew .rs-py-all{transform:translateY(6.5px) scale(.95);animation:rs-py-drift calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-tail{animation:rs-py-steer calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-py-b-chew .rs-py-all,.rs-py-b-chew .rs-py-tail{animation-delay:calc(-1s / var(--rs-speed))}
.rs-py-b-chew .rs-py-ring{animation:rs-py-ripple calc(4s / var(--rs-speed)) linear infinite}
.rs-py-b-chew .rs-py-late{transform:scale(.84);opacity:.8;animation-delay:calc(-2s / var(--rs-speed))}
@keyframes rs-py-yaw{0%,100%{transform:rotate(2deg)}50%{transform:rotate(-2deg)}}
@keyframes rs-py-drift{0%,100%{transform:translateY(6.5px) scale(.95) rotate(2deg)}50%{transform:translateY(6.5px) scale(.95) rotate(-2deg)}}
@keyframes rs-py-bend{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-4deg)}}
@keyframes rs-py-sweep{0%,100%{transform:rotate(-15deg)}50%{transform:rotate(15deg)}}
@keyframes rs-py-steer{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes rs-py-trim{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes rs-py-stroke{0%,100%{transform:rotate(-44deg)}8%{transform:rotate(-52deg)}40%{transform:translateX(-1px) rotate(-138deg)}48%{transform:translateX(-1px) rotate(-146deg)}58%{transform:translateX(2px) rotate(-146deg)}88%{transform:translateX(3px) rotate(-60deg)}}
@keyframes rs-py-feather{0%,100%{transform:rotate(-10deg) scaleX(.6)}10%{transform:rotate(14deg) scaleX(1)}38%{transform:rotate(16deg) scaleX(1)}50%{transform:rotate(0) scaleX(.55)}60%{transform:rotate(-14deg) scaleX(.4)}86%{transform:rotate(-34deg) scaleX(.4)}}
@keyframes rs-py-pass{0%{stroke-dashoffset:7.5}100%{stroke-dashoffset:-22.5}}
@keyframes rs-py-grind{0%,100%{transform:translateX(-5px) rotate(-15deg)}50%{transform:translateX(5px) rotate(15deg)}}
@keyframes rs-py-look{0%,70%,75%,100%{opacity:1}70.01%,74.99%{opacity:0}}
@keyframes rs-py-blink{0%,70%,75%,100%{opacity:0}70.01%,74.99%{opacity:1}}
@keyframes rs-py-part{0%,8%,92%,100%{transform:translateX(-1.8px)}20%,30%,70%,80%{transform:translateX(0)}42%,58%{transform:translateX(1.8px)}}
@keyframes rs-py-nod{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-4deg)}}
@keyframes rs-py-scull{0%,100%{transform:translateX(-2.5px) rotate(-68deg)}50%{transform:translateX(-2.5px) rotate(-92deg)}}
@keyframes rs-py-ripple{0%{transform:scale(.68);opacity:0}15%{opacity:1}60%{opacity:.7}100%{transform:scale(1);opacity:0}}
`;

// The feet of the left side, the head up; the right ones are their mirror image.
const HIND = (
  <g className="rs-py-hind">
    <path
      className="rs-py-web"
      d="M-9 25L-17 25.6C-22 27 -26 31 -28.4 36.6L-25.4 35.4L-26 40.6L-23 37.8L-22 43L-19.6 39L-17 42.6L-16 38.4L-12.6 40C-10 36 -8 32 -7 29Z"
    />
    <path className="rs-py-ln rs-py-toe" d="M-15 30L-23 34.6M-14 31L-20.6 37M-13 32L-17.4 37.8" />
  </g>
);
const FORE = (
  <g className="rs-py-arm">
    <g className="rs-py-paw">
      <path
        className="rs-py-web"
        d="M-14 -18C-20 -22 -25 -28 -24 -34Q-22.4 -37 -19.6 -35.6Q-18 -39.4 -14.8 -37.8Q-11 -40.6 -7.2 -37.8Q-4 -39.4 -2.4 -35.6Q.4 -37 2 -34C3 -28 -2 -22 -8 -18Z"
      />
      <path
        className="rs-py-ln rs-py-toe"
        d="M-11 -22V-34M-13 -22L-17 -32.6M-9 -22L-5 -32.6M-14.4 -23.4L-20.6 -30.4M-7.6 -23.4L-1.4 -30.4"
      />
    </g>
  </g>
);
const ARM = (
  <path
    className="rs-py-arm"
    d="M-16.4 -9C-15.6 -14 -15 -17 -14.4 -20A3.6 3.6 0 0 1 -7.6 -20C-7 -17 -6.4 -14 -5.6 -9A5.4 5.4 0 0 1 -16.4 -9Z"
  />
);
const CHEEK = <ellipse className="rs-py-cheek" cx="-9.8" cy="-24" rx="5.4" ry="8" />;
// All of the fur in one: drawn twice, first as the rim.
const FUR = (
  <>
    {ARM}
    <g className="rs-py-r" transform="scale(-1 1)">
      {ARM}
    </g>
    <g className="rs-py-rear">
      <path
        className="rs-py-tail"
        d="M-7.5 31C-10.5 38 -12 46 -10.6 53Q-9 59 0 59.6Q9 59 10.6 53C12 46 10.5 38 7.5 31A7.5 7.5 0 0 0 -7.5 31Z"
      />
      <path d="M-17 12C-17 20 -15.4 29 -8.6 33C-5 36 5 36 8.6 33C15.4 29 17 20 17 12A17 17 0 0 0 -17 12Z" />
    </g>
    <path d="M-11.4 -19C-14.4 -13 -16.6 -3 -17 12A17 17 0 0 0 17 12C16.6 -3 14.4 -13 11.4 -19Z" />
    <g className="rs-py-head">
      {CHEEK}
      <g className="rs-py-r" transform="scale(-1 1)">
        {CHEEK}
      </g>
      <path d="M-12.4 -17C-13.4 -23 -13.6 -30 -8.4 -33.6H8.4C13.6 -30 13.4 -23 12.4 -17A12.4 12.4 0 0 1 -12.4 -17Z" />
    </g>
  </>
);
const EYE = (
  <>
    <ellipse
      className="rs-py-patch"
      cx="-9.8"
      cy="-30.2"
      rx="1.6"
      ry="2.3"
      transform="rotate(16 -9.8 -30.2)"
    />
    <path className="rs-py-ln rs-py-lid" d="M-9.4 -28Q-12.4 -23.6 -10.4 -19" />
    <path className="rs-py-ln rs-py-ear" d="M-11.2 -23.1Q-11.3 -21.1 -10.4 -19" />
    <g className="rs-py-eye">
      <circle className="rs-py-iris" cx="-9.6" cy="-26.4" r="2.3" />
      <circle className="rs-py-glint" cx="-9" cy="-27.2" r=".8" />
    </g>
  </>
);

const BILL = (
  <path d="M-7.4 -32.4Q-9.6 -33 -9.2 -36C-8.8 -40 -11 -43 -11 -48.6C-11 -55 -6.4 -58 0 -58C6.4 -58 11 -55 11 -48.6C11 -43 8.8 -40 9.2 -36Q9.6 -33 7.4 -32.4Q0 -30.4 -7.4 -32.4Z" />
);

const ART = (
  <g transform="translate(50 50) rotate(45) scale(.92)">
    <circle className="rs-py-ring" cx="0" cy="-36" r="27.5" strokeDasharray="50 10 32 9 58 13.8" />
    <circle
      className="rs-py-ring rs-py-late"
      cx="0"
      cy="-36"
      r="27.5"
      strokeDasharray="50 10 32 9 58 13.8"
    />
    <path className="rs-py-ln rs-py-water" strokeDasharray="12 18" d="M-46 -20V24" />
    <path className="rs-py-ln rs-py-water" strokeDasharray="12 18" d="M46 -20V24" />
    <path className="rs-py-ln rs-py-water" strokeDasharray="8 22" d="M-55 -10V14" />
    <path className="rs-py-ln rs-py-water" strokeDasharray="8 22" d="M55 -10V14" />
    <g className="rs-py-all">
      <g className="rs-py-rear">
        {HIND}
        <g transform="scale(-1 1)">{HIND}</g>
      </g>
      {FORE}
      <g className="rs-py-r" transform="scale(-1 1)">
        {FORE}
      </g>
      <g className="rs-py-head">
        <path
          className="rs-py-jaw"
          d="M-7 -30C-8 -38 -9 -42 -9 -46.5C-9 -52.5 -5 -55.5 0 -55.5C5 -55.5 9 -52.5 9 -46.5C9 -42 8 -38 7 -30Z"
        />
      </g>
      <g className="rs-py-rim">{FUR}</g>
      <g className="rs-py-fur">{FUR}</g>
      <g className="rs-py-rear">
        <g className="rs-py-tail">
          <path
            className="rs-py-tip"
            d="M-11.6 47L-7.6 51.6L-5.4 48.6L-2.6 53L0 49.6L2.6 53L5.4 48.6L7.6 51.6L11.6 47C12.2 57.4 8.6 60 0 60.2C-8.6 60 -12.2 57.4 -11.6 47Z"
          />
          <path
            className="rs-py-ln rs-py-hair"
            d="M-8 33.4Q0 38.4 8 33.4M-5.4 41V45M0 42.4V46.4M5.4 41V45"
          />
        </g>
        <path className="rs-py-ln rs-py-coat" d="M-8 12V16M8 12V16M0 19V23" />
      </g>
      <path className="rs-py-ln rs-py-coat" d="M-5 -1V3M5 -1V3M0 6V10" />
      <g className="rs-py-head">
        <g className="rs-py-gap">{BILL}</g>
        <g className="rs-py-bill">{BILL}</g>
        <path
          className="rs-py-blaze"
          d="M-2.8 -34C-4 -36 -1.8 -38 -2.2 -40.4Q-.4 -42.6 1.2 -40.6C3.2 -39.4 1.6 -36.4 3.2 -34Q0 -33 -2.8 -34Z"
        />
        <path
          className="rs-py-shield"
          d="M-7.6 -33C-8 -29 -6 -25 0 -25C6 -25 8 -29 7.6 -33Q0 -30.6 -7.6 -33Z"
        />
        <path className="rs-py-ln rs-py-seam" d="M-7.6 -32.8Q0 -30.4 7.6 -32.8" />
        <ellipse
          className="rs-py-nose"
          cx="-2.5"
          cy="-49.6"
          rx="1.7"
          ry="1.1"
          transform="rotate(-28 -2.5 -49.6)"
        />
        <ellipse
          className="rs-py-nose"
          cx="2.5"
          cy="-49.6"
          rx="1.7"
          ry="1.1"
          transform="rotate(28 2.5 -49.6)"
        />
        {EYE}
        <g transform="scale(-1 1)">{EYE}</g>
      </g>
    </g>
  </g>
);

/** Platypus spinner. */
export function PlatypusSpinner(props: AnimalSpinnerProps<PlatypusMorph, PlatypusBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="platypus"
      prefix="py"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
