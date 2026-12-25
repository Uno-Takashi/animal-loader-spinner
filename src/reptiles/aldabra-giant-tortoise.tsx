import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Aldabra giant tortoise (Aldabrachelys gigantea). Spec: specs/027-aldabra-giant-tortoise/spec.md
//
// Seen from the side, standing (head on the right). The shell is a plain, high dome with no
// markings; only the scute seams are drawn (11 marginal scutes along the lower rim, 4 costal scutes
// above them, 5 vertebral scutes along the top). The front of the shell is not raised into a saddle.
// The legs are thick vertical columns, like an elephant's, and carry the underside of the shell
// well clear of the ground. The neck is very long and the head is small and pointed.
// Behaviors: walk with the shell held high (the fore leg lands after the hind leg on the same side,
// and the two diagonal legs land almost together) / stretch the neck up (as when browsing on
// branches) / withdraw the head (quick to go in, slow to come out).
// The shell is rigid, so its shape does not change in any behavior. Webbing, thigh spurs, shell
// markings and props (trees, birds) are not drawn.

/** Species metadata. */
export const ALDABRA_GIANT_TORTOISE_INFO = {
  id: "aldabra-giant-tortoise",
  group: "reptiles",
  nameJa: "アルダブラゾウガメ",
  nameEn: "Aldabra giant tortoise",
  scientificName: "Aldabrachelys gigantea",
  behaviors: [
    {
      id: "walk",
      nameJa: "甲羅を持ち上げて歩く",
      nameEn: "Walk with the shell held high",
      descriptionJa:
        "ゾウのような太い柱状の肢をまっすぐ下に伸ばし、重い甲羅を地面から高く持ち上げて、ゆっくり歩く。休むときは腹甲を地面につけて伏せる。",
      descriptionEn:
        "Walks slowly with its thick, columnar, elephant-like legs extended straight down and its heavy shell carried high above the ground. When it rests, it lies with the belly shell on the ground.",
      cycleSeconds: 4,
    },
    {
      id: "neck-stretch",
      nameJa: "首を高く伸ばす",
      nameEn: "Stretch the neck up",
      descriptionJa:
        "体のわりにとても長い首をいっぱいに伸ばして、地面から 1 m ほどの高さにある木の枝の葉まで食べる。",
      descriptionEn:
        "Extends its neck, which is very long even for its size, as far as it will go to browse on branches up to about a metre above the ground.",
      cycleSeconds: 6,
    },
    {
      id: "withdraw",
      nameJa: "頭を引っ込める",
      nameEn: "Withdraw the head",
      descriptionJa:
        "危険を感じると、頭をすばやく甲羅の中へ引っ込める。頭と首は甲羅の中にすっかり収まる。首は横に折りたたまず、まっすぐ後ろへ引く。",
      descriptionEn:
        "When threatened, it quickly withdraws its head; the head and neck fit entirely inside the shell. It pulls the head straight back rather than folding the neck sideways.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "027-aldabra-giant-tortoise",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AldabraGiantTortoiseMorph =
  (typeof ALDABRA_GIANT_TORTOISE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AldabraGiantTortoiseBehavior =
  (typeof ALDABRA_GIANT_TORTOISE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["walk", "neck-stretch", "withdraw"] as const;

// shell: the carapace. seam: the scute seams, the toenails and the mouth line. skin: the head, the
// neck, the near legs and the tail. far: the legs on the far side. gap: the edge of the near legs
// (paper in mono, so that a near leg stays apart from the far leg behind it; in color it refers to
// the skin token, so it is the skin color and follows `secondaryColor` with it).
const PALETTE: Palette<"shell" | "seam" | "skin" | "far" | "gap" | "eye"> = {
  color: {
    shell: "#7a6e60",
    seam: "#55493f",
    skin: "#8f897f",
    far: "#736d64",
    gap: "var(--rs-skin)",
    eye: "#211c17",
  },
  mono: { shell: "ink", seam: "paper", skin: "ink", far: "ink", gap: "paper", eye: "paper" },
  primary: "shell",
  secondary: "skin",
};

// Walk: each leg rotates about its hip (hidden under the shell). While the foot is on the ground
//       (75 % of the cycle) it moves backward at constant speed; then it is lifted and returns
//       forward (25 %). The near side is the animal's right side. The landing order is left hind
//       → left fore → right hind → right fore, and the two diagonal legs land 0.4 s apart.
//       The shell, neck and tail pitch a little; the feet stay on the ground.
// Neck stretch: the neck swings up about the front opening of the shell and lengthens (the line is
//       scaled along its own length and the head slides with its end), then reaches a little
//       further twice.
// Withdraw: the neck drops level with the front opening and shortens to nothing while the head
//       slides straight back under the shell. In takes 0.3 s; out takes 2.9 s, with a pause.
// Inside the neck's own coordinate system the origin is the front opening and +x runs along the
// neck. Only the neck line is ever scaled; no scale is applied to the shell.
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of being
// embedded as an expression (no `${…}`), so that bundlers can drop the CSS of unused species.
const CSS = `
.rs-ag-shell{fill:var(--rs-shell)}
.rs-ag-skin{fill:var(--rs-skin)}
.rs-ag-far{fill:var(--rs-far)}
.rs-ag-gap{fill:var(--rs-gap)}
.rs-ag-eye{fill:var(--rs-eye)}
.rs-ag-seam{fill:none;stroke:var(--rs-seam);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-ag-nail{fill:none;stroke:var(--rs-seam);stroke-width:1.2;stroke-linecap:round}
.rs-ag-line{fill:none;stroke:var(--rs-skin);stroke-width:8.5;stroke-linecap:round;transform-origin:0px 0px}
.rs-ag-body{transform-origin:40px 46px}
.rs-ag-neck{transform-origin:72.5px 58.5px}
.rs-ag-head{transform-origin:16px 0px}
.rs-ag-nf{transform-origin:66px 56px}
.rs-ag-nh{transform-origin:20px 56px}
.rs-ag-ff{transform-origin:58px 56px}
.rs-ag-fh{transform-origin:28px 56px}
.rs-ag-b-walk .rs-ag-leg{animation:rs-ag-step calc(4s / var(--rs-speed)) linear infinite}
.rs-ag-b-walk .rs-ag-nh{animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-ag-b-walk .rs-ag-nf{animation-delay:calc(-2s / var(--rs-speed))}
.rs-ag-b-walk .rs-ag-fh{animation-delay:calc(-1.6s / var(--rs-speed))}
.rs-ag-b-walk .rs-ag-body{animation:rs-ag-rock calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-neck-stretch .rs-ag-neck{animation:rs-ag-raise calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-neck-stretch .rs-ag-line{animation:rs-ag-extend calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-neck-stretch .rs-ag-reach{animation:rs-ag-slide calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-neck-stretch .rs-ag-head{animation:rs-ag-tilt calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-withdraw .rs-ag-neck{animation:rs-ag-duck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-withdraw .rs-ag-line{animation:rs-ag-shrink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-withdraw .rs-ag-reach{animation:rs-ag-pull calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ag-b-withdraw .rs-ag-head{animation:rs-ag-level calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ag-step{0%,100%{transform:translateY(0) rotate(-13deg)}75%{transform:translateY(0) rotate(13deg)}87.5%{transform:translateY(-3px) rotate(0deg)}}
@keyframes rs-ag-rock{0%,100%{transform:rotate(1.2deg)}50%{transform:rotate(-1.2deg)}}
@keyframes rs-ag-raise{0%,8%,94%,100%{transform:rotate(0deg)}38%,74%{transform:rotate(-35deg)}}
@keyframes rs-ag-extend{0%,8%,94%,100%{transform:scaleX(1)}38%,56%,74%{transform:scaleX(2.1)}47%,65%{transform:scaleX(2.25)}}
@keyframes rs-ag-slide{0%,8%,94%,100%{transform:translateX(0)}38%,56%,74%{transform:translateX(17.6px)}47%,65%{transform:translateX(20px)}}
@keyframes rs-ag-tilt{0%,8%,94%,100%{transform:rotate(0deg)}38%,56%,74%{transform:rotate(14deg)}47%,65%{transform:rotate(2deg)}}
@keyframes rs-ag-duck{0%,6%,72%,100%{transform:rotate(0deg)}8.5%,52%{transform:rotate(30deg)}}
@keyframes rs-ag-shrink{0%,6%,72%,100%{transform:scaleX(1)}8.5%{transform:scaleX(.25)}11%,52%{transform:scaleX(0)}}
@keyframes rs-ag-pull{0%,6%,72%,100%{transform:translateX(0)}8.5%{transform:translateX(-12px)}11%,24%{transform:translateX(-30px)}40%,52%{transform:translateX(-17px)}}
@keyframes rs-ag-level{0%,6%,72%,100%{transform:rotate(0deg)}8.5%,52%{transform:rotate(-30deg)}}
`;

// The three toenails of a foot, as offsets from the middle of the sole (each path's own transform
// places them).
const NAILS = "M.8 -2.8V-1.2M2.9 -2.8V-1.2M4.6 -2.6V-1.4";

const ART = (
  <>
    {/* Tail. Short; only its tip shows below the rear of the shell */}
    <path className="rs-ag-skin rs-ag-body" d="M12 58L6 68L13 64Z" />

    {/* Far legs (the animal's left side), in a darker gray */}
    <g className="rs-ag-leg rs-ag-fh">
      <rect className="rs-ag-far" x="23" y="50" width="10" height="34" rx="3" />
      <path className="rs-ag-nail" transform="translate(28 84)" d={NAILS} />
    </g>
    <g className="rs-ag-leg rs-ag-ff">
      <rect className="rs-ag-far" x="53" y="50" width="10" height="34" rx="3" />
      <path className="rs-ag-nail" transform="translate(58 84)" d={NAILS} />
    </g>

    {/* Neck and head. They come out of the front opening of the shell, below the rim of the
        carapace. Inside the inner <g>, the origin is the opening and +x runs along the neck (30°
        above the horizontal at rest). The neck is long; the head is small and pointed */}
    <g className="rs-ag-body">
      <g className="rs-ag-neck">
        <g transform="translate(72.5 58.5) rotate(-30)">
          <path className="rs-ag-line" d="M-3 0H16" />
          <g className="rs-ag-reach">
            <g className="rs-ag-head">
              <g transform="translate(16 0) rotate(30)">
                <path
                  className="rs-ag-skin"
                  d="M-2.9 -1C-2.6 -4.5 .8 -6.4 4 -5.4L8.8 -3.2C10.5 -2.3 10.5 -.1 9 .6L2.4 3.6C-.6 4.6 -3.2 2.6 -2.9 -1Z"
                />
                <circle className="rs-ag-eye" cx="4.1" cy="-2.4" r="1.1" />
                <path className="rs-ag-seam" d="M9.6 -.4L5 1.1" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    {/* Near legs (the animal's right side). Thick vertical columns with flat feet and short
        toenails; no webbing and no spurs. The wider shape underneath is the edge that keeps a near
        leg apart from the far leg behind it in mono */}
    <g className="rs-ag-leg rs-ag-nh">
      <rect className="rs-ag-gap" x="13.8" y="50" width="12.4" height="34" rx="3.8" />
      <rect className="rs-ag-skin" x="15" y="50" width="10" height="34" rx="3" />
      <path className="rs-ag-nail" transform="translate(20 84)" d={NAILS} />
    </g>
    <g className="rs-ag-leg rs-ag-nf">
      <rect className="rs-ag-gap" x="59.8" y="50" width="12.4" height="34" rx="3.8" />
      <rect className="rs-ag-skin" x="61" y="50" width="10" height="34" rx="3" />
      <path className="rs-ag-nail" transform="translate(66 84)" d={NAILS} />
    </g>

    {/* Shell. Drawn on top (nothing shows through); its shape never changes. A high dome with a
        flat underside (the plastron) that stays well above the feet. The front rim is not raised */}
    <g className="rs-ag-body">
      <path
        className="rs-ag-shell"
        d="M7 59C7 38 21 21 40 21C58 21 72 33 74.5 52.5L66 66H19Q10 65 7 59Z"
      />
      {/* Seams only (the shell has no markings): the lower edge of the carapace, the marginal row
          (10 seams = 11 scutes), the arc under the vertebral row (4 seams = 5 scutes) and the 3
          seams between the 4 costal scutes */}
      <path
        className="rs-ag-seam rs-ag-rim"
        d="M7.5 59Q42 64 74 53M7.4 52.5Q42 57.5 73 46.8M9.4 52.8C11 37 25 27.5 40 27.5C55 27.5 69 35 71 47.4"
      />
      <path
        className="rs-ag-seam rs-ag-marginal"
        d="M13.3 53.3V59.7M19.3 53.8V60.3M25.4 54V60.5M31.5 54.1V60.5M37.5 53.8V60.3M43.5 53.3V59.8M49.6 52.6V59M55.6 51.5V58M61.6 50.2V56.6M67.6 48.5V55"
      />
      <path
        className="rs-ag-seam rs-ag-vertebral"
        d="M15.9 37.7L13.9 36.5M29.9 29L27.8 24.2M46.5 28L47.7 22.4M62 33.8L64.4 31.6"
      />
      <path
        className="rs-ag-seam rs-ag-costal"
        d="M22.3 32.4L20.9 53.9M38.1 27.5V53.8M54.6 30L56.1 51.4"
      />
    </g>
  </>
);

/**
 * Aldabra giant tortoise spinner. The behavior (walk with the shell held high / stretch the neck
 * up / withdraw the head) can be chosen. There is only the wild-type morph.
 */
export function AldabraGiantTortoiseSpinner(
  props: AnimalSpinnerProps<AldabraGiantTortoiseMorph, AldabraGiantTortoiseBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="aldabra-giant-tortoise"
      prefix="ag"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
