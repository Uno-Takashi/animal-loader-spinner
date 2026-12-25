import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese pond turtle (Mauremys japonica). Spec: specs/019-japanese-pond-turtle/spec.md
//
// Seen from directly above (head up). The shell is a flat oval whose rear edge (the five rear
// marginal scutes on each side) is pointed like the teeth of a saw, with a small notch directly
// above the tail. There is exactly one keel along the middle of the back (the closely related
// Reeves' turtle has three).
// The limbs are more slender than a tortoise's, and the feet are webbed to the tips of the toes.
// The tail is thin and long.
// Behaviors: bask (stretch out the neck, then the limbs, spread the webbing and hold) / swim
// (paddle with the two diagonal limbs as a pair, alternating left and right).
// The shell is rigid, so its shape does not change in any behavior (it never stretches or
// shrinks).

/** Species metadata. */
export const JAPANESE_POND_TURTLE_INFO = {
  id: "japanese-pond-turtle",
  group: "reptiles",
  nameJa: "ニホンイシガメ",
  nameEn: "Japanese pond turtle",
  scientificName: "Mauremys japonica",
  behaviors: [
    {
      id: "bask",
      nameJa: "甲羅干しをする",
      nameEn: "Bask",
      descriptionJa:
        "晴れた日には、水辺の石や流木に上がって日光浴をする。甲羅干しをするカメは、首と四肢をいっぱいに伸ばした姿勢をとる。",
      descriptionEn:
        "On sunny days it suns itself on stones and driftwood by the water. Basking turtles hold the neck and the limbs fully stretched out.",
      cycleSeconds: 6,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "指先まで水かきのある 4 本の肢でこいで泳ぐ。淡水のカメは、対角にある前肢と後肢を組にして、左右交互にこぐ。",
      descriptionEn:
        "Swims by paddling with all four limbs, which are webbed to the tips of the toes. Freshwater turtles pair each forelimb with the opposite hind limb and stroke the two pairs alternately.",
      cycleSeconds: 2,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "019-japanese-pond-turtle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type JapanesePondTurtleMorph = (typeof JAPANESE_POND_TURTLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type JapanesePondTurtleBehavior =
  (typeof JAPANESE_POND_TURTLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["bask", "swim"] as const;

const PALETTE: Palette<"shell" | "seam" | "head" | "skin" | "eye"> = {
  color: { shell: "#c8922e", seam: "#74501a", head: "#b39b5c", skin: "#7b6646", eye: "#2a2116" },
  mono: { shell: "ink", seam: "paper", head: "ink", skin: "ink", eye: "paper" },
  primary: "shell",
  secondary: "skin",
};

// Bask: the neck translates front to back, and each limb translates toward its base (the shell is
//       drawn on top and is not see-through). The feet are never hidden completely.
//       The limbs follow in the order right fore → right hind → left hind → left fore, each 0.36 s
//       after the one before, and the webbing (the width of the foot) spreads once the limb is out.
// Swim: each limb rotates back and forth at its base. The webbing is spread while the limb strokes
//       backward and folded while it returns forward. The two diagonal limbs (left fore and right
//       hind, right fore and left hind) move together, and the two pairs are half a cycle apart.
// Only the feet are scaled (the webbing); no scale is ever applied to the shell.
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of being
// embedded as an expression (no `${…}`), so that bundlers can drop the CSS of unused species.
const CSS = `
.rs-jp-shell{fill:var(--rs-shell)}
.rs-jp-head{fill:var(--rs-head)}
.rs-jp-skin{fill:var(--rs-skin)}
.rs-jp-eye{fill:var(--rs-eye)}
.rs-jp-seam{fill:none;stroke:var(--rs-seam);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-jp-rim{fill:none;stroke:var(--rs-seam);stroke-width:5;stroke-dasharray:1 5.048;stroke-dashoffset:5.036}
.rs-jp-keel{fill:none;stroke:var(--rs-seam);stroke-width:2.2;stroke-linecap:round}
.rs-jp-leg{fill:none;stroke:var(--rs-skin);stroke-width:6.5;stroke-linecap:round}
.rs-jp-claw{fill:none;stroke:var(--rs-skin);stroke-width:1.3;stroke-linecap:round}
.rs-jp-all{transform-origin:50px 52px}
.rs-jp-tail{transform-origin:50px 80px}
.rs-jp-fl{transform-origin:36px 34px;--rs-jp-x:5.4px;--rs-jp-y:4.5px;--rs-jp-f:25deg;--rs-jp-r:-35deg}
.rs-jp-fr{transform-origin:64px 34px;--rs-jp-x:-5.4px;--rs-jp-y:4.5px;--rs-jp-f:-25deg;--rs-jp-r:35deg}
.rs-jp-hl{transform-origin:38px 70px;--rs-jp-x:4px;--rs-jp-y:-5.7px;--rs-jp-f:35deg;--rs-jp-r:-16deg}
.rs-jp-hr{transform-origin:62px 70px;--rs-jp-x:-4px;--rs-jp-y:-5.7px;--rs-jp-f:-35deg;--rs-jp-r:16deg}
.rs-jp-b-bask .rs-jp-neck{animation:rs-jp-crane calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-bask .rs-jp-limb{animation:rs-jp-reach calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-bask .rs-jp-web{animation:rs-jp-fan calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-bask .rs-jp-hr,.rs-jp-b-bask .rs-jp-hr .rs-jp-web{animation-delay:calc(-5.64s / var(--rs-speed))}
.rs-jp-b-bask .rs-jp-hl,.rs-jp-b-bask .rs-jp-hl .rs-jp-web{animation-delay:calc(-5.28s / var(--rs-speed))}
.rs-jp-b-bask .rs-jp-fl,.rs-jp-b-bask .rs-jp-fl .rs-jp-web{animation-delay:calc(-4.92s / var(--rs-speed))}
.rs-jp-b-swim .rs-jp-limb{animation:rs-jp-row calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-swim .rs-jp-web{animation:rs-jp-feather calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-swim .rs-jp-fr,.rs-jp-b-swim .rs-jp-fr .rs-jp-web{animation-delay:calc(-1s / var(--rs-speed))}
.rs-jp-b-swim .rs-jp-hl,.rs-jp-b-swim .rs-jp-hl .rs-jp-web{animation-delay:calc(-1s / var(--rs-speed))}
.rs-jp-b-swim .rs-jp-all{animation:rs-jp-yaw calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-jp-b-swim .rs-jp-tail{animation:rs-jp-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-jp-crane{0%,2%,96%,100%{transform:translateY(9px)}16%,84%{transform:translateY(0)}}
@keyframes rs-jp-reach{0%,6%,80%,100%{transform:translate(var(--rs-jp-x),var(--rs-jp-y))}20%,70%{transform:translate(0,0)}}
@keyframes rs-jp-fan{0%,20%,70%,100%{transform:scaleX(.5)}30%,62%{transform:scaleX(1)}}
@keyframes rs-jp-row{0%,100%{transform:rotate(var(--rs-jp-f))}50%{transform:rotate(var(--rs-jp-r))}}
@keyframes rs-jp-feather{0%,42%,100%{transform:scaleX(1)}54%,90%{transform:scaleX(.45)}}
@keyframes rs-jp-yaw{0%,100%{transform:rotate(2deg)}50%{transform:rotate(-2deg)}}
@keyframes rs-jp-sway{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
`;

// A foot, drawn with the ankle at the origin and the toes pointing up (the outer <g>'s transform
// decides where it goes and which way it points). The webbing joins the toe tips with straight
// lines (it reaches the tips of the toes). The claws stick out a little beyond it.
const WEB = "M-2.4 .8L-6 -5L-3.3 -7.7L0 -8.6L3.3 -7.7L6 -5L2.4 .8Z";

const ART = (
  <g className="rs-jp-all">
    {/* Tail: thin and long */}
    <path className="rs-jp-skin rs-jp-tail" d="M47.6 80L50 95L52.4 80Z" />

    {/* Limbs: more slender than a tortoise's, each ending in a webbed foot (5 claws on a forelimb,
        4 on a hind limb) */}
    <g className="rs-jp-limb rs-jp-fl">
      <path className="rs-jp-leg" d="M36 34L23.7 23.7" />
      <g transform="translate(23.7 23.7) rotate(-50)">
        <g className="rs-jp-web">
          <path className="rs-jp-skin" d={WEB} />
          <path
            className="rs-jp-claw"
            d="M-6 -5L-7.4 -6.2M-3.3 -7.7L-4 -9.4M0 -8.6V-10.5M3.3 -7.7L4 -9.4M6 -5L7.4 -6.2"
          />
        </g>
      </g>
    </g>
    <g className="rs-jp-limb rs-jp-fr">
      <path className="rs-jp-leg" d="M64 34L76.3 23.7" />
      <g transform="translate(76.3 23.7) rotate(50)">
        <g className="rs-jp-web">
          <path className="rs-jp-skin" d={WEB} />
          <path
            className="rs-jp-claw"
            d="M-6 -5L-7.4 -6.2M-3.3 -7.7L-4 -9.4M0 -8.6V-10.5M3.3 -7.7L4 -9.4M6 -5L7.4 -6.2"
          />
        </g>
      </g>
    </g>
    <g className="rs-jp-limb rs-jp-hl">
      <path className="rs-jp-leg" d="M38 70L28.8 83.1" />
      <g transform="translate(28.8 83.1) rotate(-145) scale(1.15)">
        <g className="rs-jp-web">
          <path className="rs-jp-skin" d={WEB} />
          <path
            className="rs-jp-claw"
            d="M-6 -5L-7.4 -6.2M-3.3 -7.7L-4 -9.4M0 -8.6V-10.5M3.3 -7.7L4 -9.4"
          />
        </g>
      </g>
    </g>
    <g className="rs-jp-limb rs-jp-hr">
      <path className="rs-jp-leg" d="M62 70L71.2 83.1" />
      <g transform="translate(71.2 83.1) rotate(145) scale(1.15)">
        <g className="rs-jp-web">
          <path className="rs-jp-skin" d={WEB} />
          <path
            className="rs-jp-claw"
            d="M-3.3 -7.7L-4 -9.4M0 -8.6V-10.5M3.3 -7.7L4 -9.4M6 -5L7.4 -6.2"
          />
        </g>
      </g>
    </g>

    {/* Head and neck. The neck stretches out and draws back straight, front to back (a hidden-necked
        turtle; it does not fold sideways). The head is rather small */}
    <g className="rs-jp-neck">
      <path
        className="rs-jp-head"
        d="M50 5C53.6 5 55.3 8.3 55.3 11C55.3 14 53.5 15.4 53.3 17.5V31H46.7V17.5C46.5 15.4 44.7 14 44.7 11C44.7 8.3 46.4 5 50 5Z"
      />
      <circle className="rs-jp-eye" cx="46.3" cy="9.6" r="1.2" />
      <circle className="rs-jp-eye" cx="53.7" cy="9.6" r="1.2" />
    </g>

    {/* Shell. Drawn on top (nothing shows through); its shape never changes. The rear edge is pointed
        at each marginal scute, with a notch directly above the tail */}
    <path
      className="rs-jp-shell"
      d="M73 60.2A24 29 0 1 0 27 60.2L26.1 66.9L29.2 66.4L29.8 73.3L32.7 72.1L35 78.6L37.5 76.7L41.5 82.4L43.4 79.9L49.1 84L50 81L50.9 84L56.6 79.9L58.5 82.4L62.5 76.7L65 78.6L67.3 72.1L70.2 73.3L70.8 66.4L73.9 66.9Z"
    />
    {/* Seams of the rim ring (25 scutes: the middle of the nuchal is directly above the head, and the
        seam that leads to the notch is directly above the tail) and the seam inside the ring */}
    <ellipse className="rs-jp-rim" cx="50" cy="52" rx="21.5" ry="26.5" />
    <ellipse className="rs-jp-seam" cx="50" cy="52" rx="19" ry="24" />
    {/* Seams of the 5 vertebral scutes (the central column; they are broad) and the 4 pairs of
        costal scutes (on either side) */}
    <path
      className="rs-jp-seam"
      d="M44 29.2L43.5 37.6L40 42.4L43.5 47.2L40 52L43.5 56.8L40 61.6L43.5 66.4L44 74.8M56 29.2L56.5 37.6L60 42.4L56.5 47.2L60 52L56.5 56.8L60 61.6L56.5 66.4L56 74.8M43.5 37.6H56.5M43.5 47.2H56.5M43.5 56.8H56.5M43.5 66.4H56.5M40 42.4L33.5 40M40 52H31M40 61.6L33.5 64M60 42.4L66.5 40M60 52H69M60 61.6L66.5 64"
    />
    {/* Keel: just one, along the middle of the back (a low ridge, broken at each vertebral scute) */}
    <path className="rs-jp-keel" d="M50 31.2V35M50 40.4V44.4M50 50V54M50 59.6V63.6M50 69V72.8" />
  </g>
);

/**
 * Japanese pond turtle spinner. The behavior (bask / swim) can be chosen. There is only the
 * wild-type morph.
 */
export function JapanesePondTurtleSpinner(
  props: AnimalSpinnerProps<JapanesePondTurtleMorph, JapanesePondTurtleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-pond-turtle"
      prefix="jp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
