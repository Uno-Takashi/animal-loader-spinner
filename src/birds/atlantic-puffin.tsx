import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Atlantic puffin (Fratercula arctica). Spec: specs/111-atlantic-puffin/spec.md
//
// Seen from the side. Behaviors: billing (a pair face to face; the left bird leads, low and leaning forward, the right one
// stands more upright and answers a moment later; three taps with one bill in front, three with the other) / flight
// (one bird low over the sea; both wings beat from a V over the back to an inverted V under the body).
// Morphs: the breeding dress, and the rare white puffin.

/** Species metadata. */
export const ATLANTIC_PUFFIN_INFO = {
  id: "atlantic-puffin",
  group: "birds",
  nameJa: "ニシツノメドリ",
  nameEn: "Atlantic puffin",
  scientificName: "Fratercula arctica",
  behaviors: [
    {
      id: "billing",
      nameJa: "くちばしを打ち合わせる",
      nameEn: "Billing",
      descriptionJa:
        "向かい合った2羽が頭をすばやく左右に振り、くちばしを何度も打ち合わせる。ふつうはつがいの絆を強める行動だが、隣の鳥とすることもある。",
      descriptionEn:
        "Two birds face each other, swing their heads rapidly from side to side and tap their bills together again and again. It usually bonds a pair, though neighbors sometimes bill too.",
      cycleSeconds: 4,
    },
    {
      id: "flight",
      nameJa: "せわしなく羽ばたいて飛ぶ",
      nameEn: "Whirring flight",
      descriptionJa:
        "翼が短く、体を浮かせておくだけの面積しかないので、1分間に最大400回も羽ばたき、ほぼまっすぐに飛ぶ。",
      descriptionEn:
        "Its short wings have barely enough area to keep it in the air, so it beats them up to 400 times a minute and flies nearly in a straight line.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white", nameJa: "白い個体", nameEn: "White" },
  ],
  spec: "111-atlantic-puffin",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AtlanticPuffinMorph = (typeof ATLANTIC_PUFFIN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AtlanticPuffinBehavior = (typeof ATLANTIC_PUFFIN_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "white"] as const;
const BEHAVIORS = ["billing", "flight"] as const;

// slate: the inner half of the bill, the skin at the eye and the sea. yellow: the ridge and the strip on the bill, and the
// rosette at the gape. rim: the outline of the whole bird, for a white page and a dark one. gap: what parts the front bill
// from what is behind it, seam: the near wing from the body; both are paper in mono, but the seam of the white bird is ink,
// because the bird is paper.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "cheek"
  | "slate"
  | "bill"
  | "yellow"
  | "foot"
  | "eye"
  | "rim"
  | "gap"
  | "seam"
  | "ground"
> = {
  color: {
    body: "#2b303d",
    belly: "#fdfcf8",
    cheek: "#e3e5eb",
    slate: "#56677f",
    bill: "#f0482c",
    yellow: "#ffc935",
    foot: "#ff8a1f",
    eye: "#2b1a1c",
    rim: "#8b97ac",
    gap: "transparent",
    seam: "#56677f",
    ground: "#7fa05a",
  },
  mono: {
    body: "ink",
    belly: "paper",
    cheek: "paper",
    slate: "ink",
    bill: "ink",
    yellow: "paper",
    foot: "ink",
    eye: "ink",
    rim: "ink",
    gap: "paper",
    seam: "paper",
    ground: "ink",
  },
  primary: "body",
  secondary: "bill",
  morphs: {
    white: {
      color: { body: "#f1ede3", cheek: "#faf8f2", seam: "var(--rs-rim)" },
      mono: { body: "paper", seam: "ink" },
    },
  },
};

// "billing": t the trunk on the hip, n the neck, h the head, w how each bird holds it, f the face, k the bill. A head that swings to the side shows a
// shorter bill (k) and more or less of its face (f). In the first half of the cycle the leader (left) swings on the viewer's
// side and its bill lies in front, in the second half the other bird: so its mate runs the same keyframes half a cycle
// later, and 0.08 s more to answer. top: the leader's head once more, over the mate's, while its bill is the one in front.
// "flight": the far wing is the near one mirrored, and swings further; the hand does as the arm 0.1 s later; way drifts a
// little back and forth.
// Without motion the bills touch, and the wings are up.
// The outline of the flyer leaves the gap out: its line would make that of the bill thicker.
const CSS = `
.rs-pu-body{fill:var(--rs-body)}
.rs-pu-belly{fill:var(--rs-belly)}
.rs-pu-cheek{fill:var(--rs-cheek)}
.rs-pu-slate{fill:var(--rs-slate)}
.rs-pu-bill{fill:var(--rs-bill)}
.rs-pu-foot{fill:var(--rs-foot)}
.rs-pu-eye{fill:var(--rs-eye)}
.rs-pu-gape{fill:var(--rs-yellow)}
.rs-pu-line{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke:var(--rs-slate);stroke-width:.8}
.rs-pu-ring{fill:none;stroke:var(--rs-bill);stroke-width:.8}
.rs-pu-band{stroke:var(--rs-yellow);stroke-width:1.5}
.rs-pu-mouth{stroke:var(--rs-eye);stroke-width:.9}
.rs-pu-wing{stroke:var(--rs-slate);stroke-width:1.1}
.rs-pu-ground{stroke:var(--rs-ground);stroke-width:1.6}
.rs-pu-hem path{stroke:var(--rs-rim);stroke-width:3.1;stroke-linejoin:round}
[data-variant=color] .rs-pu-hem path{stroke-width:2.2}
.rs-pu-gap{stroke:var(--rs-gap);stroke-width:5.8}
.rs-pu-hem .rs-pu-gap{stroke:none}
.rs-pu-b-flight .rs-pu-pair{display:none}
.rs-pu-b-billing .rs-pu-solo{display:none}
.rs-pu-w{transform:translateY(2.4px) rotate(-8deg)}
.rs-pu-mate .rs-pu-w{transform:translateY(2.4px) rotate(16deg)}
.rs-pu-mate .rs-pu-f{transform:scaleX(.88)}
.rs-pu-sea{stroke:var(--rs-slate);stroke-width:1.8}
.rs-pu-near path{stroke:var(--rs-seam)}
.rs-pu-arm{transform:rotate(-34deg)}
.rs-pu-hand{transform-origin:0px -18.6px;transform:rotate(-8deg)}
.rs-pu-b-flight .rs-pu-arm{animation:rs-pu-arm calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-flight .rs-pu-far .rs-pu-arm{animation:rs-pu-far calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-flight .rs-pu-hand{animation:rs-pu-hand calc(.4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-pu-b-flight .rs-pu-bob{animation:rs-pu-bob calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-flight .rs-pu-way{animation:rs-pu-way calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-flight .rs-pu-sea{animation:rs-pu-sea calc(.8s / var(--rs-speed)) linear infinite}
@keyframes rs-pu-arm{0%,100%{transform:rotate(-34deg)}52%{transform:rotate(-112deg)}}
@keyframes rs-pu-far{0%,100%{transform:rotate(-36deg)}52%{transform:rotate(-128deg)}}
@keyframes rs-pu-hand{0%,100%{transform:rotate(14deg)}48%{transform:rotate(-48deg)}}
@keyframes rs-pu-bob{0%,100%{transform:translateY(1.4px)}52%{transform:translateY(-1.4px)}}
@keyframes rs-pu-way{0%,100%{transform:translateX(-1.2px)}50%{transform:translateX(1.2px)}}
@keyframes rs-pu-sea{0%{transform:translateX(0px)}100%{transform:translateX(-44px)}}
.rs-pu-t{transform-origin:22px 80px;transform:rotate(1deg)}
.rs-pu-n{transform-origin:29px 48px;transform:translateX(.2px) rotate(3deg)}
.rs-pu-h{transform-origin:33px 30px;transform:rotate(3deg)}
.rs-pu-f,.rs-pu-k{transform-origin:8px 0px}
.rs-pu-b-billing .rs-pu-t{animation:rs-pu-t calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-billing .rs-pu-n{animation:rs-pu-n calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-billing .rs-pu-h{animation:rs-pu-h calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-billing .rs-pu-f{animation:rs-pu-f calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-billing .rs-pu-k{animation:rs-pu-k calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pu-b-billing .rs-pu-mate .rs-pu-t,.rs-pu-b-billing .rs-pu-mate .rs-pu-n,.rs-pu-b-billing .rs-pu-mate .rs-pu-h,.rs-pu-b-billing .rs-pu-mate .rs-pu-f,.rs-pu-b-billing .rs-pu-mate .rs-pu-k{animation-delay:calc(-1.92s / var(--rs-speed))}
.rs-pu-b-billing .rs-pu-top{animation:rs-pu-top calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-pu-top{0%,43%{opacity:1}43.01%,93%{opacity:0}93.01%,100%{opacity:1}}
@keyframes rs-pu-t{0%,20%,50%,70%,100%{transform:rotate(1deg)}28%,78%{transform:rotate(1.6deg)}42%,92%{transform:rotate(-2deg)}}
@keyframes rs-pu-n{0%,10%,20%,50%,60%,70%,100%{transform:translateX(.2px) rotate(3deg)}28%,78%{transform:translateX(1px) rotate(3deg)}5%,15%,55%,65%{transform:translateX(-3px) rotate(-6deg)}42%,92%{transform:translateX(-3.4px) rotate(-6deg)}}
@keyframes rs-pu-h{0%,10%,20%,50%,60%,70%,100%{transform:rotate(3deg)}28%,78%{transform:rotate(1deg)}5%,15%,55%,65%{transform:rotate(-3deg)}42%,92%{transform:rotate(-4deg)}}
@keyframes rs-pu-f{0%,10%,20%,30%,100%{transform:scaleX(1)}5%,15%{transform:scaleX(1.06)}50%,60%,70%,80%{transform:scaleX(.88)}55%,65%{transform:scaleX(.62)}}
@keyframes rs-pu-k{0%,10%,20%,30%,50%,60%,70%,80%,100%{transform:scaleX(1)}5%,15%{transform:scaleX(.77)}42%,92%{transform:scaleX(.92)}55%,65%{transform:scaleX(.66)}}
`;

// The bill; 0 0 is the middle of the head.
const BILL = (
  <g className="rs-pu-k">
    <path
      className="rs-pu-bill"
      d="M7 -7C13 -8 20 -4.4 23 3.6C23.4 4.8 22.6 5.2 21.6 5C17.6 7.2 12 8.4 7 7.4Q8.8 0 7 -7Z"
    />
    <path
      className="rs-pu-slate"
      d="M7 -7C9.4 -7.4 11.6 -7.2 13.6 -6.4Q16.6 .6 12.6 7.8C10.8 8 8.8 7.8 7 7.4Q8.8 0 7 -7Z"
    />
    <path className="rs-pu-line rs-pu-mouth" d="M8 2C13 1.6 18 2.6 21.6 4.4" />
    <path className="rs-pu-line rs-pu-band" d="M14 -6.2Q17 .8 13 7.6" />
    <path className="rs-pu-line rs-pu-band" d="M7.6 -7Q9.2 0 7.6 7.2" />
  </g>
);

// The edge of the bill from the ridge round the tip, for the gap in mono.
const GAP = (
  <g className="rs-pu-k">
    <path
      className="rs-pu-line rs-pu-gap"
      d="M13 -7.4C18.4 -5.6 21.6 -1.6 23 3.6C23.4 4.8 22.6 5.2 21.6 5C18.8 6.6 16 7.4 13 7.8"
    />
  </g>
);

const HEAD = (
  <>
    <path
      className="rs-pu-body"
      d="M-10.6 3C-12 -5 -6.6 -11 .6 -11C4.6 -11 7.6 -9.4 9 -6.6L9 6.6C7 10 3 11.4 -1 11C-6 10.6 -10 8 -10.6 3Z"
    />
    <g className="rs-pu-f">
      <path
        className="rs-pu-cheek"
        d="M9 -6.6C5.6 -9.2 .6 -8.8 -3 -5.6C-5.4 -3.4 -6.8 -.6 -8.8 1.4C-7 6 -3 9.8 2 10.2C5.6 10.2 8 9 9 7Z"
      />
      <path className="rs-pu-line" d="M-8 1.2C-5 -1.8 -2.6 -1.6 .4 -1.4" />
      <path className="rs-pu-slate" d="M2.6 -7L6.2 -.8H-.2Z" />
      <circle className="rs-pu-eye" cx="3" cy="-2.4" r="1.7" />
      <circle className="rs-pu-ring" cx="3" cy="-2.4" r="1.9" />
      <circle className="rs-pu-belly" cx="3.6" cy="-3" r=".6" />
      <circle className="rs-pu-gape" cx="6.4" cy="1.8" r="2" />
    </g>
    {BILL}
  </>
);

// The head with the gap round its bill, for a bill that crosses something.
const FRONT_HEAD = (
  <>
    {GAP}
    <g className="rs-pu-hem">{BILL}</g>
    {HEAD}
  </>
);

const FOOT = (
  <path
    className="rs-pu-foot"
    d="M27.6 77V87.6C31 88 35.4 89 39 90.8L35 91.6L36 94.2L30.8 92.6L29 95L25 89.6L25.6 77Z"
  />
);
const FEET = (
  <>
    <g transform="translate(-13.6)">{FOOT}</g>
    {FOOT}
  </>
);

const NECK_AT = "translate(34.8 27.8) scale(1.04)";
const TRUNK = (
  <g className="rs-pu-t">
    <path className="rs-pu-body" d="M9 70L2.4 84.4C2.4 86 8 86.4 12 84L18 78Z" />
    <path
      className="rs-pu-belly"
      d="M21 45C12 54 7 66 7.6 77C9 83 15 84.6 21 84C31 83 38.6 74 40 63C40.6 57 40 52.6 38 49Z"
    />
    <path
      className="rs-pu-body"
      d="M27 36C16 42 7.4 59 5 72C4.4 76 3.8 80 3.4 82.4C9 83 17 78.6 22 72C26.6 66 29.4 57 28.4 46Z"
    />
    <path className="rs-pu-line rs-pu-wing" d="M27.6 55C26.6 64 19 74.6 8 79.4" />
    <g className="rs-pu-n">
      <path
        className="rs-pu-body"
        d="M23 50C22.4 42 25 36 25.8 28L43 34C42 40 42 45 40.8 50.6C36 55.4 27 55.6 23 50Z"
      />
      <g className="rs-pu-h">
        <g transform={NECK_AT}>
          <g className="rs-pu-w">{HEAD}</g>
        </g>
      </g>
    </g>
  </g>
);

// The front head where the neck carries it.
const FRONT = (
  <g className="rs-pu-t">
    <g className="rs-pu-n">
      <g className="rs-pu-h">
        <g transform={NECK_AT}>
          <g className="rs-pu-w">{FRONT_HEAD}</g>
        </g>
      </g>
    </g>
  </g>
);

// The places of the leader and its mate; A0 and B0 are those of the feet, which do not lean with the trunk.
const A = "translate(0 9) scale(.86) rotate(8 22 80)";
const A0 = "translate(0 9) scale(.86)";
const B = "translate(98.2 9) scale(-.86 .86) rotate(-8 22 80)";
const B0 = "translate(98.2 9) scale(-.86 .86)";

const WING = (
  <g className="rs-pu-arm">
    <path
      className="rs-pu-body"
      d="M-4 0C-6 -7 -6.2 -13 -5 -18.6A5 5 0 0 1 5 -18.6C6.2 -12 6 -6 4 0A4 4 0 0 1 -4 0Z"
    />
    <g className="rs-pu-hand">
      <path
        className="rs-pu-body"
        d="M-5 -18.6C-5 -27 -3 -36 1.6 -43C5 -35 5.6 -27 5 -18.6A5 5 0 0 1 -5 -18.6Z"
      />
    </g>
  </g>
);

const FLYER = (
  <>
    <path className="rs-pu-foot" d="M30 61L15.6 65.4C13.4 66.4 14 69 16.4 69.2L25 69.6L36 67Z" />
    <path className="rs-pu-belly" d="M64 38C75 47 73 61 60 67C46 72 28 70 18 61L36 48Z" />
    <path
      className="rs-pu-body"
      d="M76 33.8C58 33.2 42 38 28 49L11 58.6C9.4 60 10 62 12 62.2L22 62.6C32 60 44 53.4 54 51L66 49Z"
    />
    <path
      className="rs-pu-body"
      d="M63 36C59.6 43 59.6 51 62.4 57.4Q63.6 60.2 66.6 59.4C72 58 77 53.4 78 48L74 35Z"
    />
    <g transform="translate(75.4 45) rotate(4)">{FRONT_HEAD}</g>
  </>
);

const SEA = (
  <path
    className="rs-pu-line rs-pu-sea"
    d="M-2 0q4-3.6 8 0t8 0m8 0q3-2.8 6 0m14 0q4-3.6 8 0t8 0m8 0q3-2.8 6 0m14 0q4-3.6 8 0t8 0m8 0q3-2.8 6 0m14 0q4-3.6 8 0t8 0m8 0q3-2.8 6 0"
  />
);

const ART = (
  <>
    <g className="rs-pu-solo">
      <g transform="translate(0 88)">{SEA}</g>
      <g transform="translate(-18 94)">{SEA}</g>
      <g className="rs-pu-way">
        <g className="rs-pu-bob">
          <g className="rs-pu-hem rs-pu-far">
            <g transform="translate(59 50) scale(-.84 .9)">{WING}</g>
          </g>
          <g className="rs-pu-far" transform="translate(59 50) scale(-.84 .9)">
            {WING}
          </g>
          <g className="rs-pu-hem">
            <g transform="translate(15.4 18) scale(.7)">{FLYER}</g>
          </g>
          <g transform="translate(15.4 18) scale(.7)">{FLYER}</g>
          <g className="rs-pu-hem rs-pu-near" transform="translate(53 47) scale(1.14)">
            {WING}
          </g>
          {/* The back once more, over the seam at the shoulder: the wing grows out of it */}
          <g transform="translate(15.4 18) scale(.7)">
            <g className="rs-pu-hem">
              <path d="M63 34C54 34 46 37.6 38 42.4" />
            </g>
            <path className="rs-pu-body" d="M66 34C55 33.8 47 37 38 42.4V56L64 49.6Z" />
          </g>
          <g transform="translate(53 47) scale(1.14)">{WING}</g>
        </g>
      </g>
    </g>
    <g className="rs-pu-pair">
      <path
        className="rs-pu-line rs-pu-ground"
        d="M5 90.6H95M47 90L44.4 85M49 90L49.4 83M51 90L54 86"
      />
      <g className="rs-pu-hem">
        <g transform={A0}>{FEET}</g>
        <g transform={A}>{TRUNK}</g>
      </g>
      <g transform={A0}>{FEET}</g>
      <g transform={A}>{TRUNK}</g>
      <g className="rs-pu-mate">
        <g transform={B}>{FRONT}</g>
        <g className="rs-pu-hem">
          <g transform={B0}>{FEET}</g>
          <g transform={B}>{TRUNK}</g>
        </g>
        <g transform={B0}>{FEET}</g>
        <g transform={B}>{TRUNK}</g>
      </g>
      <g className="rs-pu-top" transform={A}>
        {FRONT}
      </g>
    </g>
  </>
);

/** Atlantic puffin spinner. */
export function AtlanticPuffinSpinner(
  props: AnimalSpinnerProps<AtlanticPuffinMorph, AtlanticPuffinBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="atlantic-puffin"
      prefix="pu"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
