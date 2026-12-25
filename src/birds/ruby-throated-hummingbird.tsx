import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ruby-throated hummingbird (Archilochus colubris). Spec: specs/068-ruby-throated-hummingbird/spec.md
//
// From the side, head to the right.
// Behaviors: hover (in front of a tubular flower on whirring wings: the bill goes in, the bird drinks and
// flies out backward) / perch (on a twig with the wings folded, looking around).
// Morphs: the adult male and the adult female.

/** Species metadata. */
export const RUBY_THROATED_HUMMINGBIRD_INFO = {
  id: "ruby-throated-hummingbird",
  group: "birds",
  nameJa: "ノドアカハチドリ",
  nameEn: "Ruby-throated hummingbird",
  scientificName: "Archilochus colubris",
  behaviors: [
    {
      id: "hover",
      nameJa: "空中で止まって蜜を吸う",
      nameEn: "Hovering at a flower",
      descriptionJa:
        "はねを1秒間に40回以上動かして空中の1点で止まり、長いくちばしと舌を花の奥まで伸ばして蜜を吸う。後ろ向きにも飛べる。",
      descriptionEn:
        "Stays in one place in the air on wings that beat more than 40 times a second, and reaches deep into the flower with its long bill and tongue to drink nectar. It can fly backward too.",
      cycleSeconds: 4,
    },
    {
      id: "perch",
      nameJa: "枝で見張る",
      nameEn: "Keeping watch",
      descriptionJa:
        "枝にとまってまわりを見る。蜜のある場所を守り、近づくほかのハチドリを追い払う。",
      descriptionEn:
        "Sits on a twig and looks around. It defends its source of nectar and chases other hummingbirds away.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [
    { id: "male", nameJa: "オス", nameEn: "Male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
  ],
  spec: "068-ruby-throated-hummingbird",
} as const satisfies SpeciesInfo;

/** Available morphs (the two sexes). */
export type RubyThroatedHummingbirdMorph =
  (typeof RUBY_THROATED_HUMMINGBIRD_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RubyThroatedHummingbirdBehavior =
  (typeof RUBY_THROATED_HUMMINGBIRD_INFO)["behaviors"][number]["id"];

// Kept apart from the metadata, so that the descriptions stay out of the bundle.
const MORPHS = ["male", "female"] as const;
const BEHAVIORS = ["hover", "perch"] as const;

// edge: the rim of the pale parts, which keeps them visible on a white page. dusk: the throat of the male when
// the light does not catch it. mask: the black below his eye. seam: the line that parts the folded wing from the
// body, also in mono.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "edge"
  | "gorget"
  | "dusk"
  | "mask"
  | "wing"
  | "tail"
  | "bill"
  | "eye"
  | "glint"
  | "flower"
  | "inside"
  | "leaf"
  | "twig"
  | "seam"
> = {
  color: {
    body: "#2fa36a",
    belly: "#eceee4",
    edge: "#b3bdae",
    gorget: "#e0183f",
    dusk: "#7a1f35",
    mask: "#2b3a38",
    wing: "#74798f",
    tail: "#4f5468",
    bill: "#59606e",
    eye: "#1b2224",
    glint: "#ffffff",
    flower: "#f58a4b",
    inside: "#b9472b",
    leaf: "#6fa552",
    twig: "#9c7a5c",
    seam: "var(--rs-tail)",
  },
  mono: {
    body: "ink",
    belly: "ink",
    edge: "ink",
    gorget: "paper",
    dusk: "paper",
    mask: "ink",
    wing: "ink",
    tail: "ink",
    bill: "ink",
    eye: "paper",
    glint: "ink",
    flower: "ink",
    inside: "paper",
    leaf: "ink",
    twig: "ink",
    seam: "paper",
  },
  primary: "body",
  secondary: "gorget",
  morphs: {
    female: {
      mono: { gorget: "ink", dusk: "ink" },
      color: {
        body: "#4aa873",
        gorget: "#eceee4",
        dusk: "var(--rs-gorget)",
        mask: "var(--rs-body)",
      },
    },
  },
};

// The trunk turns about the neck (0, 0 of its group), so that the head keeps its place while the body swings
// below it. Each open wing sweeps from behind to the front and back; its blade is narrow at both ends of the
// stroke and mirrored there (scaleX below 0), so that the same edge always leads. The pale copies follow a
// little later: the blur.
//
// On the twig the whole bird leans about its feet (sway), and these are drawn apart and never move.
const CSS = `
.rs-hu-body{fill:var(--rs-body)}
.rs-hu-belly{fill:var(--rs-belly);stroke:var(--rs-edge);stroke-width:.8;stroke-linejoin:round}
.rs-hu-gorget{fill:var(--rs-gorget);stroke:var(--rs-edge);stroke-width:.8}
.rs-hu-mask{fill:var(--rs-mask)}
.rs-hu-wing{fill:var(--rs-wing)}
.rs-hu-tail{fill:var(--rs-tail)}
.rs-hu-bill{fill:var(--rs-bill)}
.rs-hu-foot{fill:none;stroke:var(--rs-bill);stroke-width:1.5;stroke-linecap:round}
.rs-hu-eye{fill:var(--rs-eye)}
.rs-hu-glint{fill:var(--rs-glint)}
.rs-hu-flower{fill:var(--rs-flower)}
.rs-hu-inside{fill:var(--rs-inside)}
.rs-hu-leaf{fill:var(--rs-leaf)}
.rs-hu-stem{fill:none;stroke:var(--rs-leaf);stroke-width:2.2;stroke-linecap:round}
.rs-hu-wood{fill:none;stroke:var(--rs-twig);stroke-width:3.2;stroke-linecap:round}
.rs-hu-seam{fill:var(--rs-seam)}
.rs-hu-far{opacity:.6}
.rs-hu-tongue{stroke:var(--rs-edge);stroke-width:.9;stroke-linecap:round;transform:translateX(-6px)}
.rs-hu-hen{opacity:0}
.rs-hu-tip{fill:var(--rs-belly);stroke:var(--rs-edge);stroke-width:.6;stroke-linejoin:round}
.rs-hu-m-female .rs-hu-hen{opacity:1}
.rs-hu-m-female .rs-hu-fork,.rs-hu-m-female .rs-hu-flank{opacity:0}
.rs-hu-twig,.rs-hu-folded{opacity:0}
.rs-hu-b-perch .rs-hu-twig,.rs-hu-b-perch .rs-hu-folded{opacity:1}
.rs-hu-b-perch .rs-hu-bloom,.rs-hu-b-perch .rs-hu-open,.rs-hu-b-perch .rs-hu-tuck{opacity:0}
.rs-hu-bloom{transform-origin:96px 60px}
.rs-hu-bird{transform:translate(45px,36px)}
.rs-hu-b-perch .rs-hu-bird{transform:translate(56px,38px) scale(1.12)}
.rs-hu-sway{transform-origin:52px 67px}
.rs-hu-folded{transform-origin:-4px -4px}
.rs-hu-trunk{transform:rotate(-50deg)}
.rs-hu-b-perch .rs-hu-trunk{transform:rotate(-56deg)}
.rs-hu-w2{opacity:.32}
.rs-hu-w3{opacity:.18}
.rs-hu-flap{transform:rotate(-40deg)}
.rs-hu-b-hover .rs-hu-bird{animation:rs-hu-go calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-hover .rs-hu-trunk{animation:rs-hu-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-hover .rs-hu-rudder{animation:rs-hu-flick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-hover .rs-hu-tongue{animation:rs-hu-lick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-hover .rs-hu-bloom{animation:rs-hu-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-hover .rs-hu-flap{animation:rs-hu-flap calc(.25s / var(--rs-speed)) linear infinite;animation-delay:calc(-.09s / var(--rs-speed))}
.rs-hu-b-hover .rs-hu-w2{animation-delay:calc(-.065s / var(--rs-speed))}
.rs-hu-b-hover .rs-hu-w3{animation-delay:calc(-.04s / var(--rs-speed))}
.rs-hu-b-perch .rs-hu-head{animation:rs-hu-look calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-perch .rs-hu-gorget{animation:rs-hu-shine calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-perch .rs-hu-sway{animation:rs-hu-sway calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-perch .rs-hu-folded{animation:rs-hu-shrug calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hu-b-perch .rs-hu-rudder{animation:rs-hu-wag calc(4.8s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hu-go{0%,100%{transform:translate(45px,36px)}8%{transform:translate(45.4px,37px)}15%{transform:translate(44.4px,36px)}26%,31%{transform:translate(59.4px,34.4px)}40%,54%{transform:translate(58.6px,34.6px)}47%,60%{transform:translate(59.6px,34.4px)}71%{transform:translate(42.6px,36.4px)}80%{transform:translate(44px,35.4px)}90%{transform:translate(45.3px,36.6px)}}
@keyframes rs-hu-lean{0%,15%,100%{transform:rotate(-50deg)}8%{transform:rotate(-51.5deg)}26%{transform:rotate(-28deg)}34%,58%{transform:rotate(-31deg)}46%{transform:rotate(-28deg)}67%{transform:rotate(-66deg)}80%{transform:rotate(-47deg)}90%{transform:rotate(-51deg)}}
@keyframes rs-hu-flick{0%,100%{transform:rotate(0deg)}20%{transform:rotate(-8deg)}32%,58%{transform:rotate(12deg)}45%{transform:rotate(8deg)}66%{transform:rotate(23deg)}78%{transform:rotate(-6deg)}88%{transform:rotate(3deg)}}
@keyframes rs-hu-lick{0%,64%,88%,100%{transform:translateX(-6px)}70%,78%{transform:translateX(0px)}}
@keyframes rs-hu-nod{0%,24%,100%{transform:rotate(0deg)}30%,60%{transform:rotate(1.2deg)}70%{transform:rotate(-1.5deg)}80%{transform:rotate(.6deg)}}
@keyframes rs-hu-flap{0%,100%{transform:rotate(-66deg) scale(-.45,.98)}2%{transform:rotate(-66deg) scale(.45,.98)}12.5%{transform:rotate(-53deg) scale(.85,.94)}25%{transform:rotate(-22deg) scale(1,.9)}37.5%{transform:rotate(9deg) scale(.85,1.02)}48%{transform:rotate(22deg) scale(.45,1)}50%{transform:rotate(22deg) scale(-.45,1)}62.5%{transform:rotate(9deg) scale(-.85,.92)}75%{transform:rotate(-22deg) scale(-1,.9)}87.5%{transform:rotate(-53deg) scale(-.85,1.02)}}
@keyframes rs-hu-look{0%,18%,100%{transform:rotate(0deg)}25%,44%{transform:rotate(-24deg)}52%,72%{transform:rotate(12deg)}84%{transform:rotate(-2deg)}}
@keyframes rs-hu-shine{0%,44%,82%,100%{fill:var(--rs-gorget)}52%,72%{fill:var(--rs-dusk)}}
@keyframes rs-hu-sway{0%,17%,100%{transform:rotate(0deg)}26%,44%{transform:rotate(-4deg)}54%,71%{transform:rotate(5deg)}80%,92%{transform:rotate(-1deg)}}
@keyframes rs-hu-shrug{0%,78%,96%,100%{transform:translateY(0px) rotate(0deg)}83%{transform:translateY(-1px) rotate(4deg)}87%{transform:translateY(0px) rotate(0deg)}91%{transform:translateY(-1px) rotate(3deg)}}
@keyframes rs-hu-wag{0%,20%,100%{transform:rotate(0deg)}27%,46%{transform:rotate(-5deg)}55%,74%{transform:rotate(4deg)}84%{transform:rotate(10deg)}92%{transform:rotate(-3deg)}}
`;

// An open wing, its joint at (0, 0), pointing up; the leading edge is on the right.
const WING = "M1.8 2C5 -8 4 -22 -3 -34C-7 -25 -11 -14 -8.6 -4C-7 1 -2 4 1.8 2Z";

const ART = (
  <>
    <g className="rs-hu-twig">
      <path
        className="rs-hu-leaf"
        d="M77 70C79 61 86 58 94 59C93 67 87 71 77 70ZM18 63C15 71 19 77 26 81C29 74 26 67 18 63Z"
      />
      <path className="rs-hu-wood" d="M5 60Q50 69 96 70" />
    </g>
    <g className="rs-hu-bloom">
      <path className="rs-hu-stem" d="M94.6 31C97 44 95 66 88 97M95.2 56Q91 50 87 50" />
      <path
        className="rs-hu-flower"
        d="M89 47.6C83 47 79 49 76 52Q80 54.6 89 52.4A2.4 2.4 0 0 0 89 47.6Z"
      />
      <path className="rs-hu-leaf" d="M94 62C83 58 75 62 70 70C81 74 90 71 94 62Z" />
      <g transform="translate(81 32) rotate(-8)">
        <path
          className="rs-hu-flower"
          d="M1 -5C0 -10 -3 -12.6 -6.6 -11C-4 -7 -4 -4 -3.4 0C-4 4 -4 7 -6.6 11C-3 12.6 0 10 1 5Z"
        />
        <ellipse className="rs-hu-inside" rx="2.4" ry="5.6" />
      </g>
    </g>
    <g className="rs-hu-sway">
      <g className="rs-hu-bird">
        <g transform="translate(-3.5 5.5)">
          <g className="rs-hu-trunk">
            <g className="rs-hu-open rs-hu-far" transform="translate(-4 -4) rotate(52)">
              <path className="rs-hu-wing rs-hu-flap rs-hu-w2" d={WING} />
              <path className="rs-hu-wing rs-hu-flap" d={WING} />
            </g>
            <g transform="translate(-31 0)">
              <g className="rs-hu-rudder">
                <path
                  className="rs-hu-tail rs-hu-fork"
                  d="M0 -3C-7 -4 -13 -5 -21 -4.8L-16.4 0L-20 5.4C-13 5 -6 3.8 0 3Z"
                />
                <g className="rs-hu-hen">
                  <path
                    className="rs-hu-tail"
                    d="M0 -3C-6 -4 -11 -5.4 -17 -5.6Q-20.6 0 -16.4 6C-11 5.6 -5 3.8 0 3Z"
                  />
                  <path
                    className="rs-hu-tip"
                    d="M-13 -5.2L-17 -5.6L-18.6 -2L-14 -2.6ZM-12.4 5.5L-16.4 6L-18.4 2.4L-13.6 2.8Z"
                  />
                </g>
              </g>
            </g>
            <path
              className="rs-hu-body"
              d="M3 -7C-6 -10 -18 -8 -32 -2.9A3 3 0 0 0 -33 2.3C-25 9.6 -15 13 -7 11.4C1 9.6 6 4 6 -1Z"
            />
            <path
              className="rs-hu-belly"
              d="M6 -1C-2 1 -8 1 -14 2.4C-20 3.4 -26 3 -33 2.3C-25 9.6 -15 13 -7 11.4C1 9.6 6 4 6 -1Z"
            />
            <path
              className="rs-hu-body rs-hu-flank"
              d="M-2 0C-7 5 -13 7 -19 7C-25 6.8 -30 4.6 -32.6 2C-25 -2 -10 -4 -2 0Z"
            />
            <path className="rs-hu-foot rs-hu-tuck" d="M-19 11.6L-18 14.4M-22 10.8L-21.4 13.4" />
            <g className="rs-hu-folded">
              <path
                className="rs-hu-wing"
                d="M-3 -3C-11 -6 -20 -4 -28 -2.6C-36 -1.6 -42 -1 -48 .6C-38 3 -27 5.4 -17 5.6C-8 5.6 -3 2.6 -3 -3Z"
              />
              <path
                className="rs-hu-seam"
                d="M-3 -3C-3 2.6 -8 5.6 -17 5.6C-27 5.4 -38 3 -48 .6C-38 2.2 -27 4.1 -17 4.2C-9 4.1 -4.4 1.6 -3 -3Z"
              />
            </g>
            <g className="rs-hu-open" transform="translate(-8 -3) rotate(50)">
              <path className="rs-hu-wing rs-hu-flap rs-hu-w3" d={WING} />
              <path className="rs-hu-wing rs-hu-flap rs-hu-w2" d={WING} />
              <path className="rs-hu-wing rs-hu-flap" d={WING} />
            </g>
          </g>
        </g>
        <g transform="rotate(-8)">
          <g className="rs-hu-head">
            <path className="rs-hu-tongue" d="M23.5 0H30.5" />
            <path className="rs-hu-bill" d="M5 -1.8L28.5 -.6V.5L5 1.8Z" />
            <path
              className="rs-hu-body"
              d="M9 -1C7 -6 3 -8.8 -1.6 -8.8C-7 -8.8 -10 -5 -10 0C-10 6 -6 10 0 10C6 9 9 4 9 -1Z"
            />
            <path
              className="rs-hu-gorget"
              d="M8.6 .8C3 3.4 -3 3 -8.6 2C-9 8 -5.6 12 -.6 12.4C5.6 12 9 6 8.6 .8Z"
            />
            <path className="rs-hu-mask" d="M9 -1C5 -1.6 -4 -1 -9 1C-5 4 3 4.6 8.8 1.4Z" />
            <circle className="rs-hu-eye" cx="1.6" cy="-2" r="2.3" />
            <circle className="rs-hu-glint" cx="2.4" cy="-2.8" r=".8" />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-hu-bloom">
      <g transform="translate(81 32) rotate(-8)">
        <path
          className="rs-hu-flower"
          d="M0 -5.6C5 -4.4 9 -3.4 13.4 -2.8A2.8 2.8 0 0 1 13.4 2.8C9 3.4 5 4.4 0 5.6A2.4 5.6 0 0 0 0 -5.6Z"
        />
      </g>
    </g>
    <path
      className="rs-hu-foot rs-hu-twig"
      d="M50 65.4L49 69.6M50 65.4L52 69.8M55.4 65.6L55 70.2M55.4 65.6L58 70"
    />
  </>
);

/**
 * Ruby-throated hummingbird spinner. You can pick a behavior (hovering at a flower / keeping watch on a twig)
 * and a sex as the morph (male / female).
 */
export function RubyThroatedHummingbirdSpinner(
  props: AnimalSpinnerProps<RubyThroatedHummingbirdMorph, RubyThroatedHummingbirdBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="ruby-throated-hummingbird"
      prefix="hu"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
