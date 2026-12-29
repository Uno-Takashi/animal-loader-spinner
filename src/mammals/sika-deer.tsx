import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Sika deer (Cervus nippon). Spec: specs/129-sika-deer/spec.md
//
// The whole animal from the side, facing right, on four planted feet. The neck is two pieces, one turning on the
// other, and the head turns on the upper one; each piece ends in a full circle, so that no bend opens a gap.
// The inner <svg> is a clip that ends behind the lips: what the deer has drawn in of its leaf is in the mouth.
// Behaviors: bow (three nods with the ears forward, then a wait) / eat-leaf (a leaf falls and is picked up and eaten).
// Morphs: male and female, each in the spotted summer coat and in the plain winter coat.

/** Species metadata. */
export const SIKA_DEER_INFO = {
  id: "sika-deer",
  group: "mammals",
  nameJa: "ニホンジカ",
  nameEn: "Sika deer",
  scientificName: "Cervus nippon",
  behaviors: [
    {
      id: "bow",
      nameJa: "おじぎをする",
      nameEn: "Bow",
      descriptionJa:
        "耳を前に向けて頭を下げ、また上げる。奈良公園のシカが、鹿せんべいを持った人に向かって何度もくり返すしぐさで、長年の人とのかかわりの中で身についたと考えられている。",
      descriptionEn:
        "Turns its ears forward, lowers its head and raises it again. The deer of Nara Park do this over and over toward people who hold deer crackers, and the habit is thought to have developed through many years of contact with people.",
      cycleSeconds: 5,
    },
    {
      id: "eat-leaf",
      nameJa: "落ち葉を食べる",
      nameEn: "Eat a fallen leaf",
      descriptionJa:
        "地面に落ちた葉を拾って食べる。奈良公園のシカは、草のほかに落ち葉やどんぐりも食べる。",
      descriptionEn:
        "Picks a fallen leaf off the ground and eats it. Besides grass, the deer of Nara Park eat fallen leaves and acorns.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "male-summer", nameJa: "オス（夏毛）", nameEn: "Male (summer coat)" },
    { id: "female-summer", nameJa: "メス（夏毛）", nameEn: "Female (summer coat)" },
    { id: "male-winter", nameJa: "オス（冬毛）", nameEn: "Male (winter coat)" },
    { id: "female-winter", nameJa: "メス（冬毛）", nameEn: "Female (winter coat)" },
  ],
  spec: "129-sika-deer",
} as const satisfies SpeciesInfo;

/** Available morphs (sexes and seasonal coats). */
export type SikaDeerMorph = (typeof SIKA_DEER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SikaDeerBehavior = (typeof SIKA_DEER_INFO)["behaviors"][number]["id"];

const MORPHS = ["male-summer", "female-summer", "male-winter", "female-winter"] as const;
const BEHAVIORS = ["bow", "eat-leaf"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "spot"
  | "light"
  | "white"
  | "antler"
  | "beam"
  | "dark"
  | "eye"
  | "glint"
  | "leaf"
  | "ground"
> = {
  color: {
    body: "#c5763a",
    far: "#96552a",
    spot: "#fff3dc",
    light: "#fbead0",
    white: "#f6e4ca",
    antler: "#a0654f",
    beam: "#84503f",
    dark: "#5f4339",
    eye: "#34231e",
    glint: "#ffffff",
    leaf: "#6fa33c",
    ground: "#b9a77c",
  },
  mono: {
    body: "ink",
    far: "ink",
    spot: "paper",
    light: "paper",
    white: "ink",
    antler: "ink",
    beam: "ink",
    dark: "ink",
    eye: "paper",
    glint: "ink",
    leaf: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "spot",
  morphs: {
    "male-winter": {
      color: {
        body: "#84614b",
        far: "#684b3a",
        spot: "var(--rs-body)",
        antler: "#b89f7e",
        beam: "#927b5e",
        leaf: "#cf5a2c",
      },
      mono: { spot: "ink" },
    },
    "female-winter": {
      color: { body: "#918070", far: "#6f6154", spot: "var(--rs-body)", leaf: "#cf5a2c" },
      mono: { spot: "ink" },
    },
  },
};

const CSS = `
.rs-sk-f{fill:var(--rs-body)}
.rs-sk-fa .rs-sk-f{fill:var(--rs-far)}
.rs-sk-w{fill:var(--rs-white)}
.rs-sk-ta{stroke:var(--rs-far);stroke-width:.9;transform-origin:13px 48px}
.rs-sk-li{fill:var(--rs-light)}
.rs-sk-dk{fill:var(--rs-dark)}
.rs-sk-ey{fill:var(--rs-eye)}
.rs-sk-gl{fill:var(--rs-glint)}
.rs-sk-sp,.rs-sk-an,.rs-sk-gr,.rs-sk-mo{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-sk-sp{stroke:var(--rs-spot);stroke-width:3.2;stroke-dasharray:0 8.6 0 9.4 0 8}
.rs-sk-an{stroke:var(--rs-antler);stroke-width:3}
.rs-sk-fa .rs-sk-an{stroke:var(--rs-beam)}
.rs-sk-mo{stroke:var(--rs-dark);stroke-width:.8}
.rs-sk-gr{stroke:var(--rs-ground);stroke-width:1.4}
.rs-sk-le{fill:var(--rs-leaf)}
.rs-sk-ve{stroke:var(--rs-light);stroke-width:.9}
.rs-sk-k{transform-origin:20px 54px}
.rs-sk-e{transform-origin:-2px -4px;transform:rotate(-26deg)}
.rs-sk-e2{transform-origin:8px -3.4px}
.rs-sk-j{transform-origin:0px 2px}
.rs-sk-n1{transform:rotate(35deg)}
.rs-sk-n2{transform:rotate(-14deg)}
.rs-sk-h{transform:rotate(-9deg)}
.rs-sk-m-female-summer .rs-sk-an,.rs-sk-m-female-winter .rs-sk-an{display:none}
.rs-sk-in{transform:scale(0)}
.rs-sk-sw{transform-origin:59px 88px}
.rs-sk-b-bow .rs-sk-lf{display:none}
.rs-sk-b-bow .rs-sk-k{animation:rs-sk-give calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-bow .rs-sk-n1{animation:rs-sk-dip calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-bow .rs-sk-n2{animation:rs-sk-bend calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-bow .rs-sk-h{animation:rs-sk-nod calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-bow .rs-sk-e{animation:rs-sk-ear calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-sk-give{0%,4%,92%,100%{transform:rotate(0)}15%,18%,41%,44%,67%,70%{transform:rotate(1.4deg)}29%,55%,81%,84%{transform:rotate(-.5deg)}}
@keyframes rs-sk-dip{0%,4%,92%,100%{transform:rotate(35deg)}15%,18%,41%,44%,67%,70%{transform:rotate(84deg)}29%,31%,55%,57%,81%,84%{transform:rotate(29deg)}}
@keyframes rs-sk-bend{0%,5%,93%,100%{transform:rotate(-14deg)}16%,19%,42%,45%,68%,71%{transform:rotate(6deg)}30%,32%,56%,58%,82%,85%{transform:rotate(-19deg)}}
@keyframes rs-sk-nod{0%,5%,94%,100%{transform:rotate(-9deg)}17%,20%,43%,46%,69%,72%{transform:rotate(-5deg)}31%,33%,57%,59%,83%,86%{transform:rotate(-35deg)}}
@keyframes rs-sk-ear{0%,86%,96%,100%{transform:rotate(-26deg)}8%,80%{transform:rotate(2deg)}90%{transform:rotate(-38deg)}}
.rs-sk-b-eat-leaf .rs-sk-ta{transform:rotate(-72deg)}
.rs-sk-b-eat-leaf .rs-sk-k{transform:rotate(6deg);animation:rs-sk-lean calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-n1{transform:rotate(111deg);animation:rs-sk-reach calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-n2{transform:rotate(24deg);animation:rs-sk-curve calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-h{transform:rotate(-74deg);animation:rs-sk-pick calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-j{animation:rs-sk-chew calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-q{animation:rs-sk-hang calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-in{animation:rs-sk-bite calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sk-b-eat-leaf .rs-sk-lf{animation:rs-sk-fall calc(6s / var(--rs-speed)) linear infinite}
.rs-sk-b-eat-leaf .rs-sk-sw{animation:rs-sk-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-sk-lean{0%,45%,83%,100%{transform:rotate(0)}60%,68%{transform:rotate(6deg)}}
@keyframes rs-sk-reach{0%,16%,45%,83%,100%{transform:rotate(44deg)}27%{transform:rotate(39deg)}60%,66%,68%{transform:rotate(114deg)}63%{transform:rotate(111deg)}}
@keyframes rs-sk-curve{0%,46%,84%,100%{transform:rotate(-10deg)}61%,68%{transform:rotate(24deg)}}
@keyframes rs-sk-pick{0%,17%,45%,85%,100%{transform:rotate(-18deg)}28%{transform:rotate(-28deg)}61%,66%,68%{transform:rotate(-76deg)}64%{transform:rotate(-73deg)}}
@keyframes rs-sk-chew{0%,8.4%,16.7%,62%,66%,83.4%,91.7%,100%{transform:rotate(0)}4.2%,12.5%,64%,87.5%,95.8%{transform:rotate(7deg)}}
@keyframes rs-sk-hang{66%,68%{transform:rotate(112deg)}0%,83%,100%{transform:rotate(74deg)}}
@keyframes rs-sk-bite{66%,95%{transform:none}0%,4%,100%{transform:translateX(-4px)}8.4%,12%{transform:translateX(-9px)}17%{transform:translateX(-17px)}17.01%,65.99%{transform:scale(0)}}
@keyframes rs-sk-fall{0%,19%,66%,100%{transform:translateY(-98px)}47%,65.99%{transform:none}}
@keyframes rs-sk-sway{0%,19%,66%,100%{transform:translateX(24px) rotate(-40deg)}30%{transform:translateX(34px) rotate(40deg)}47%,65.99%{transform:none}}
`;

const HIND = (
  <>
    <path
      className="rs-sk-f rs-sk-lg"
      d="M10.6 53C10.4 45 27 45 27.4 54C27.6 61 24.4 65 20.8 69.4C18.6 72 18.2 75 18.3 78L18.6 88.6H15L14.2 78C13.8 75.6 12.4 74.6 12.6 72.6C13 69.6 16.6 68 16 64.6C15.4 61.4 11 59 10.6 53Z"
    />
    <path className="rs-sk-dk" d="M14.8 88H18.8L20.4 92.4H15.2Z" />
  </>
);
const FORE = (
  <>
    <path
      className="rs-sk-f rs-sk-lg"
      d="M44 56C44 49 56 49 56.4 56C56.6 61 54 66 53.2 72C53 74.4 53.6 76.6 53 79L52.8 88.6H49.4L49 79C48.2 76.6 48.8 74.4 48.6 72C48.2 66 44 61 44 56Z"
    />
    <path className="rs-sk-dk" d="M49.2 88H53L54.6 92.4H49.4Z" />
  </>
);
const ANTLER = (
  <path
    className="rs-sk-an"
    d="M0 0C-5 -2 -10.4 -5 -13.4 -9.4C-16 -13.4 -18 -17 -18.4 -23M-1.6 -.6C-1.6 -3.4 -.6 -6 1.4 -7.8M-13 -8.8C-13 -11.8 -12.2 -14.4 -10.6 -16.6"
  />
);
const LEAF = (
  <>
    <path className="rs-sk-le" d="M-2 -.5H3C5 -4.6 9.6 -5 14.4 0C9.6 4.4 5 4 3 .6H-2Z" />
    <path className="rs-sk-ve" d="M5 0H10.4" />
  </>
);

const ART = (
  <>
    <path className="rs-sk-gr" d="M5 93.4H72M78 93.4H85M91 93.4H95" />
    <g className="rs-sk-lf">
      <g className="rs-sk-sw">
        <g transform="translate(66.9 88.1) rotate(180) scale(.92)">{LEAF}</g>
      </g>
    </g>
    <g transform="translate(-2.4)">
      <g className="rs-sk-fa">
        <g transform="translate(9.4 -.4)">{HIND}</g>
        <g transform="translate(-8.6 -.4)">{FORE}</g>
      </g>
      <g className="rs-sk-k">
        <path
          className="rs-sk-w rs-sk-ta"
          d="M14.4 45.4C11 42.6 7.6 41.6 4.2 42.4C4.6 46.6 7.6 50 12 51Z"
        />
        <g transform="translate(49.5 53.6)">
          <g className="rs-sk-n1">
            <path
              className="rs-sk-f"
              d="M-10 0C-10 -5 -7.6 -9 -6.4 -13A7.2 7.2 0 0 1 8 -13C9 -8 12.4 -5 12.4 0A11.2 11.2 0 0 1 -10 0Z"
            />
            <g transform="translate(0 -13)">
              <g className="rs-sk-n2">
                <path
                  className="rs-sk-f"
                  d="M-6.4 0C-6.2 -5 -5.2 -8 -5 -12A5 5 0 0 1 5 -12C5.4 -8 8 -4 8 0A7.2 7.2 0 0 1 -6.4 0Z"
                />
                <g transform="translate(0 -12)">
                  <g className="rs-sk-h">
                    <g transform="scale(.92)">
                      <g className="rs-sk-fa">
                        <path
                          className="rs-sk-f rs-sk-e rs-sk-e2"
                          d="M6 -3.8C6 -8.4 9.8 -14 14.6 -16.6C15.6 -12 13.8 -6.6 10.2 -3.2Z"
                        />
                        <g transform="translate(5.6 -5.8) rotate(7) scale(.88)">{ANTLER}</g>
                      </g>
                      <g transform="translate(16 4.6)">
                        <g className="rs-sk-q">
                          <svg x="-2.5" y="-6" width="19" height="12" viewBox="-2.5 -6 19 12">
                            <g className="rs-sk-in">{LEAF}</g>
                          </svg>
                        </g>
                      </g>
                      <g className="rs-sk-j">
                        <path
                          className="rs-sk-w"
                          d="M0 1L18.6 3C19 6.8 14 7.2 10.6 7C7 7 3 8.4 0 6Z"
                        />
                      </g>
                      <path
                        className="rs-sk-f rs-sk-sk"
                        d="M-5.4 -.4C-5.4 -5.4 -1 -7.6 3.6 -7C8 -6.4 11.6 -3.6 16.4 -2.2C20 -1.2 21.6 1 20.6 3.2C19.6 5.2 14 4.4 10 5C6 5.6 3.4 7.4 -.6 6.6C-4 5.8 -5.4 3 -5.4 -.4Z"
                      />
                      <path
                        className="rs-sk-dk"
                        d="M16.6 -2.1C20 -1.2 21.6 .8 20.8 2.8C18.4 2.8 16.6 .8 16.6 -2.1Z"
                      />
                      <path className="rs-sk-mo" d="M19.6 3.8C17 4.6 14 4 11.6 4.8" />
                      <g className="rs-sk-na" transform="translate(-.6 -6) rotate(-14)">
                        {ANTLER}
                      </g>
                      <g className="rs-sk-e">
                        <path
                          className="rs-sk-f"
                          d="M-1 -2.4C-6 0 -13.6 -2 -17.6 -7C-12.4 -10.6 -4.6 -9.8 -.6 -5.6Z"
                        />
                        <path
                          className="rs-sk-li"
                          d="M-3 -4C-7.4 -2.8 -12 -4.2 -14.8 -6.9C-11 -8.6 -5.8 -7.8 -3 -4Z"
                        />
                      </g>
                      <circle className="rs-sk-ey" cx="6" cy="-1.4" r="2.4" />
                      <circle className="rs-sk-gl" cx="6.8" cy="-2.2" r=".8" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
        <path
          className="rs-sk-f rs-sk-tr"
          d="M10.6 53C10.4 47 14.6 44 20 43.6C28 43.2 36 45 43 43C52 41 60.4 47.6 59.8 55C59 62.4 52 65.8 44 66C36 66.2 28 64 22 63C15 62 10.8 59 10.6 53Z"
        />
        <path className="rs-sk-w" d="M23 63.2C30 64.4 38 66.2 44 66C40 63.4 32 61.2 25 60.8Z" />
      </g>
      {HIND}
      {FORE}
      <g className="rs-sk-k">
        <path
          className="rs-sk-dk rs-sk-bo"
          d="M16.6 43.6C12 45 9.9 49 10 53C10 57 11.6 60.4 14 62.4C18.6 57 19 49.6 16.6 43.6Z"
        />
        <path
          className="rs-sk-li rs-sk-ru"
          d="M14.6 47.4C12.2 48.8 11.2 50.6 11.2 53C11.2 56 12.2 58.6 13.8 60.4C16.8 56.6 17 51.4 14.6 47.4Z"
        />
        <path
          className="rs-sk-sp"
          d="M22 47.6C30 47 40 49 52.4 46.8M26.2 53.6C34 52.8 42 54.4 50 53M21.6 58.8C27 58 33 58.4 41 59"
        />
      </g>
    </g>
  </>
);

/**
 * Sika deer spinner. You can pick a behavior (bow / eat-leaf) and a morph (male or female, in the summer or the winter
 * coat).
 */
export function SikaDeerSpinner(props: AnimalSpinnerProps<SikaDeerMorph, SikaDeerBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="sika-deer"
      prefix="sk"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
