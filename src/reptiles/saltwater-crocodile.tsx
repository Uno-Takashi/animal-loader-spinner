import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Saltwater crocodile (Crocodylus porosus). Spec: specs/026-saltwater-crocodile/spec.md
//
// Seen from directly side-on (head on the right). The outline shows the long toothed jaws (upper
// and lower teeth both visible with the mouth shut, with one large lower tooth near the front), the
// eye and the nostril raised above the line of the snout, a low heavy body on short limbs, low
// scutes on the back (none on the neck) and a long tail with a saw-toothed crest and dark bands.
// Behaviors: death roll (tucks the limbs, lines the tail up with the body and spins three times
// around one straight long axis) / low float (hangs at an angle under a water surface with only the eye and the
// nostril above it) / mouth gaping (lies still and holds the mouth wide open). Feeding, hiding and
// resting are never mixed within one behavior.
// The artwork without animation is the crocodile on land, right side up, mouth shut, no water.

/** Species metadata. */
export const SALTWATER_CROCODILE_INFO = {
  id: "saltwater-crocodile",
  group: "reptiles",
  nameJa: "イリエワニ",
  nameEn: "Saltwater crocodile",
  scientificName: "Crocodylus porosus",
  behaviors: [
    {
      id: "death-roll",
      nameJa: "デスロール",
      nameEn: "Death roll",
      descriptionJa:
        "大きな獲物は、かみついたまま体を長軸のまわりにぐるぐると回転させてねじ切り、飲み込める大きさにする。",
      descriptionEn:
        "Tears large prey into pieces it can swallow by biting on and spinning its whole body around its long axis.",
      cycleSeconds: 4,
    },
    {
      id: "float",
      nameJa: "目と鼻だけ出して浮かぶ",
      nameEn: "Low float",
      descriptionJa:
        "体を水中に沈め、目と鼻の穴だけを水面に出して浮かぶ。獲物を待ち伏せるときや、体が熱くなりすぎたときに見られる。",
      descriptionEn:
        "Floats with its body under water and only its eyes and nostrils above the surface, as when it waits for prey or cools off after getting too hot.",
      cycleSeconds: 6,
    },
    {
      id: "gape",
      nameJa: "口を開けてじっとする",
      nameEn: "Mouth gaping",
      descriptionJa:
        "口を大きく開けたまま、じっと動かずにいる。頭の温度が上がりすぎるのを防ぐ働きがあるとされるが、はっきりした理由はまだわかっていない。",
      descriptionEn:
        "Rests motionless with its mouth held wide open. This is thought to keep the head from overheating, but its function is not settled.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "026-saltwater-crocodile",
} as const satisfies SpeciesInfo;

/** Selectable morphs. */
export type SaltwaterCrocodileMorph = (typeof SALTWATER_CROCODILE_INFO)["morphs"][number]["id"];
/** Selectable behaviors. */
export type SaltwaterCrocodileBehavior =
  (typeof SALTWATER_CROCODILE_INFO)["behaviors"][number]["id"];

// Keep the identifiers separately (referencing the metadata from the component would pull even the
// description text into the consumer's bundle). Same order as INFO.
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["death-roll", "float", "gape"] as const;

// belly: the pale underside and the teeth. band: the dark markings, the tail bands, the line of
// the mouth and the ridge of the snout. water: the surface line of the "float" behavior.
const PALETTE: Palette<"body" | "belly" | "band" | "eye" | "water"> = {
  color: { body: "#6a7a43", belly: "#d9c77f", band: "#35401f", eye: "#e6da55", water: "#3f9ccf" },
  mono: { body: "ink", belly: "ink", band: "paper", eye: "paper", water: "ink" },
  primary: "body",
  secondary: "belly",
};

// No expressions are embedded in the CSS (with a `${…}` the consumer's bundler cannot drop the CSS
// of unused species).
// Every part (head, torso, three tail segments) is drawn straight along the axis y = 50 of its own
// group. A part is: a core along the axis (hidden at rest), a pale belly view and a back view (both
// scaleY(0) at rest) and a "flip" group holding the side-on outline.
// Death roll: the flip groups go scaleY 1 → -1 → 1 (the outline turning around its own axis). The
//   belly view swells only on the way from 1 to -1 and the back view only on the way back, so the
//   order is back up → belly toward the viewer → belly up → back toward the viewer. The core keeps
//   the body from vanishing while the outline is edge-on. Before the first turn the limbs shrink
//   into the body and the tail segments turn onto the axis of the torso, so that every part spins
//   around the same straight line. The bend of the head and the tail that was measured in rolling
//   alligators lies in the horizontal plane, that is toward the viewer of a side view: it is drawn
//   only as a shortening of the head and of the tail (scaleX), never as a bow up or down.
// Low float: the whole animal is lifted and tilted about the neck (tail down) and the head is
//   rotated back by the same angle, so the head stays level under the fixed surface line.
// Mouth gaping: the top of the head (upper jaw, eye) rotates about the jaw joint; the lower jaw
//   stays. The torso breathes.
// The tail droops to the ground at rest: --rs-sc-r is the rest angle of a segment. --rs-sc-n is the
// length that is left of the head or of a tail segment while it is bent toward the viewer in the
// death roll (nested segments shorten with the first one, so theirs is 1).
const CSS = `
.rs-sc-body{fill:var(--rs-body)}
.rs-sc-belly{fill:var(--rs-belly)}
.rs-sc-eye{fill:var(--rs-eye)}
.rs-sc-leg{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-sc-mark{fill:none;stroke:var(--rs-band);stroke-linecap:round}
.rs-sc-core{fill:var(--rs-body);opacity:0}
.rs-sc-under{fill:var(--rs-belly);transform-origin:50px 50px;transform:scaleY(0)}
.rs-sc-over{transform-origin:50px 50px;transform:scaleY(0)}
.rs-sc-bars{fill:none;stroke:var(--rs-band);stroke-dasharray:.9 1.9}
.rs-sc-water{fill:none;stroke:var(--rs-water);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:12 4;opacity:0}
.rs-sc-flip{transform-origin:50px 50px}
.rs-sc-all{transform-origin:68px 50px}
.rs-sc-head{transform-origin:68px 50px;--rs-sc-n:.92}
.rs-sc-upper{transform-origin:74px 50px}
.rs-sc-hind{transform-origin:47.5px 54px}
.rs-sc-fore{transform-origin:62.5px 54.5px}
.rs-sc-seg{transform:rotate(var(--rs-sc-r))}
.rs-sc-t1{transform-origin:44px 50px;--rs-sc-r:-6deg;--rs-sc-n:.86}
.rs-sc-t2{transform-origin:30px 50px;--rs-sc-r:-6deg;--rs-sc-n:1}
.rs-sc-t3{transform-origin:17px 50px;--rs-sc-r:-5deg;--rs-sc-n:1}
.rs-sc-b-death-roll .rs-sc-flip{animation:rs-sc-roll calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-death-roll .rs-sc-core{animation:rs-sc-solid calc(4s / var(--rs-speed)) linear infinite}
.rs-sc-b-death-roll .rs-sc-under{animation:rs-sc-show calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-death-roll .rs-sc-over{animation:rs-sc-back calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-death-roll .rs-sc-limb{animation:rs-sc-tuck calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-death-roll .rs-sc-head{animation:rs-sc-cant calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-death-roll .rs-sc-seg{animation:rs-sc-cant calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-float .rs-sc-all{animation:rs-sc-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-float .rs-sc-head{animation:rs-sc-level calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-float .rs-sc-seg{animation:rs-sc-drift calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-float .rs-sc-t2{animation-delay:calc(-2.6s / var(--rs-speed))}
.rs-sc-b-float .rs-sc-t3{animation-delay:calc(-2.2s / var(--rs-speed))}
.rs-sc-b-float .rs-sc-water{animation:rs-sc-ripple calc(3s / var(--rs-speed)) linear infinite}
.rs-sc-b-gape .rs-sc-upper{animation:rs-sc-gape calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-gape .rs-sc-head{animation:rs-sc-lift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sc-b-gape .rs-sc-torso{animation:rs-sc-breathe calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-sc-roll{0%,18%,38%,58%,78%,100%{transform:scaleY(1)}28%,48%,68%{transform:scaleY(-1)}}
@keyframes rs-sc-solid{0%,16%,80%,100%{opacity:0}17%,79%{opacity:1}}
@keyframes rs-sc-show{0%,18%,28%,38%,48%,58%,68%,100%{transform:scaleY(0)}23%,43%,63%{transform:scaleY(1)}}
@keyframes rs-sc-back{0%,28%,38%,48%,58%,68%,78%,100%{transform:scaleY(0)}33%,53%,73%{transform:scaleY(1)}}
@keyframes rs-sc-tuck{0%,5%,92%,100%{transform:rotate(0deg) scale(1)}15%,81%{transform:rotate(55deg) scale(.15)}}
@keyframes rs-sc-cant{0%,5%,92%,100%{transform:rotate(var(--rs-sc-r,0deg)) scaleX(1)}16%,80%{transform:rotate(0deg) scaleX(var(--rs-sc-n))}}
@keyframes rs-sc-sink{0%,100%{transform:translateY(-11.5px) rotate(-12deg)}26%,80%{transform:translateY(-8.6px) rotate(-22deg)}}
@keyframes rs-sc-level{0%,100%{transform:rotate(12deg)}26%,80%{transform:rotate(22deg)}}
@keyframes rs-sc-drift{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rs-sc-ripple{0%{opacity:1;stroke-dashoffset:0}100%{opacity:1;stroke-dashoffset:-16}}
@keyframes rs-sc-gape{0%,6%,96%,100%{transform:rotate(0deg)}30%,74%{transform:rotate(-26deg)}}
@keyframes rs-sc-lift{0%,6%,96%,100%{transform:rotate(0deg)}30%,74%{transform:rotate(-6deg)}}
@keyframes rs-sc-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.05)}}
`;

const ART = (
  <>
    <g className="rs-sc-all">
      {/* Tail: three nested segments, deep at the base and tapering, with a saw-toothed crest on
          top, dark bands on the side and a pale underside */}
      <g className="rs-sc-seg rs-sc-t1">
        <path className="rs-sc-core" d="M45 45.8L30 47V53L45 54.2Z" />
        <path className="rs-sc-under" d="M45 47.1L30 48V52L45 52.9Z" />
        <path className="rs-sc-over rs-sc-bars" strokeWidth="4.4" d="M44 50H31" />
        <g className="rs-sc-flip">
          <path
            className="rs-sc-body rs-sc-crest"
            d="M46 43.4L44.6 41.3L43 43.9L41.4 41.7L39.8 44.2L38.2 42L36.6 44.6L35 42.5L33.4 45L31.8 43L30 45.6V54.6L46 57.4Z"
          />
          <path className="rs-sc-belly" d="M46 57.4L30 54.6V52.2L46 53.6Z" />
          <path className="rs-sc-mark" strokeWidth="2" d="M41.5 46V52M36.3 46.5V51.6M31.6 47V51" />
        </g>
        <g className="rs-sc-seg rs-sc-t2">
          <path className="rs-sc-core" d="M31 46.9L17 48.2V51.8L31 53.1Z" />
          <path className="rs-sc-under" d="M31 47.9L17 49V51L31 52.1Z" />
          <path className="rs-sc-over rs-sc-bars" strokeWidth="2.8" d="M30 50H18" />
          <g className="rs-sc-flip">
            <path
              className="rs-sc-body rs-sc-crest"
              d="M31.5 45.4L30 43.6L28.4 46L26.8 44.2L25.2 46.5L23.6 44.7L22 47L20.4 45.3L18.8 47.3L17 47.5V52.7L31.5 54.8Z"
            />
            <path className="rs-sc-belly" d="M31.5 54.8L17 52.7V51.2L31.5 52.4Z" />
            <path className="rs-sc-mark" strokeWidth="1.8" d="M27 47.6V51.6M22.6 48.2V51.2" />
          </g>
          <g className="rs-sc-seg rs-sc-t3">
            <path className="rs-sc-core" d="M18 48.1L5 49Q3.6 50 5 51L18 51.9Z" />
            <path className="rs-sc-under" d="M18 48.9L5.5 49.6V50.4L18 51.1Z" />
            <path className="rs-sc-over rs-sc-bars" strokeWidth="1.4" d="M17 50H7" />
            <g className="rs-sc-flip">
              <path
                className="rs-sc-body rs-sc-crest"
                d="M18.5 47.3L17 45.8L15.4 47.8L13.8 46.3L12.2 48.1L10.6 46.8L9 48.4L7.4 47.3L5.8 48.7L4.5 48.8Q3 50 4.5 51.2L18.5 52.9Z"
              />
              <path className="rs-sc-mark" strokeWidth="1.6" d="M14.6 48.8V51.4M10.2 49.2V51" />
            </g>
          </g>
        </g>
      </g>

      {/* Neck and head. The neck carries no scutes */}
      <g className="rs-sc-head">
        <path className="rs-sc-core" d="M67 45.8L74 45.5L92 47.3Q97 50 92 52.7L74 54.5L67 54.2Z" />
        <path
          className="rs-sc-under"
          d="M67 47.1L74 46.8L91.5 48.5Q95 50 91.5 51.5L74 53.2L67 52.9Z"
        />
        {/* Seen from above: an eye on each side of the head */}
        <path
          className="rs-sc-over rs-sc-eye"
          d="M76.2 46.6h2.6v1.7h-2.6zM76.2 51.7h2.6v1.7h-2.6z"
        />
        <g className="rs-sc-flip">
          {/* Neck and lower jaw (the part that stays when the mouth opens) */}
          <path
            className="rs-sc-body"
            d="M66 45.8L73.5 44.4L74 50.3Q85 52.4 95.2 50.9Q96.6 51.8 96.2 53.4Q94.6 55.2 90 56L80 57.8Q72 59 66 58.2Z"
          />
          <path
            className="rs-sc-belly"
            d="M66 58.2Q72 59 80 57.8L90 56Q94.6 55.2 96.2 53.4L95.2 52.8Q93.4 53.8 90 54.3L80 55.6Q72 56.4 66 55.2Z"
          />
          {/* Top of the head and upper jaw: one piece, as in the skull. The eye and the nostril are
              raised above the line of the snout */}
          <g className="rs-sc-upper">
            <path
              className="rs-sc-body"
              d="M72 44.3L75.9 43.9Q76.8 41 78.9 41Q80.9 41 81.9 44.2Q86.5 46.4 91.4 47Q92.2 44.1 94.6 44.2Q97 44.6 97.1 48Q97 50.6 95.6 51.4Q85 53 74 50.6L72 49Z"
            />
            {/* The ridge that runs forward from the eye, and the line of the mouth */}
            <path
              className="rs-sc-mark rs-sc-ridge"
              strokeWidth=".7"
              d="M82.3 45.7Q87 47.6 91 48.2"
            />
            <path className="rs-sc-mark rs-sc-lip" strokeWidth=".8" d="M75 50.8Q85 53 95.4 51.3" />
            <path
              className="rs-sc-belly rs-sc-tooth"
              d="M78.2 51.3L79.2 54L80.2 51.5ZM82.3 51.7L83.3 54.4L84.3 51.8ZM86.4 51.9L87.4 54.5L88.4 51.9ZM92.4 51.7L93.4 54.2L94.4 51.5Z"
            />
            <circle className="rs-sc-eye" cx="78.9" cy="43.3" r="1.8" />
            <path className="rs-sc-mark" strokeWidth=".7" d="M78.9 42.2V44.4" />
          </g>
          {/* Lower teeth stay visible with the mouth shut; the fourth is the large one */}
          <path
            className="rs-sc-belly rs-sc-tooth"
            d="M80.3 51.7L81.2 49.2L82.1 51.8ZM84.4 52L85.3 49.5L86.2 52ZM89 52L90.3 48L91.6 51.9Z"
          />
        </g>
      </g>

      {/* Torso with the limbs. The scutes of the back are lower than the crest of the tail */}
      <g>
        <path className="rs-sc-core" d="M43 45.8Q56 43 69 45.8V54.2Q56 57 43 54.2Z" />
        <path className="rs-sc-under" d="M43 47.1Q56 44.4 69 47.1V52.9Q56 55.6 43 52.9Z" />
        <path className="rs-sc-over rs-sc-bars" strokeWidth="6.4" d="M45 50H65" />
        <g className="rs-sc-flip rs-sc-torso">
          {/* Far-side limbs */}
          <g className="rs-sc-limb rs-sc-hind">
            <path className="rs-sc-leg" strokeWidth="4.4" d="M51.5 54L56.5 58L53 62" />
            <path className="rs-sc-leg" strokeWidth="2.6" d="M53 62L57.5 63" />
          </g>
          <g className="rs-sc-limb rs-sc-fore">
            <path className="rs-sc-leg" strokeWidth="3.8" d="M66 54L63.5 58.4L66.5 62" />
            <path className="rs-sc-leg" strokeWidth="2.4" d="M66.5 62L70 63" />
          </g>
          <path
            className="rs-sc-body rs-sc-scutes"
            d="M42 50C42 45.5 44 43.2 46 43L47.5 41.4L49 43L50.5 41.2L52 42.8L53.5 41.1L55 42.9L56.5 41.4L58 43.4L59.5 42.2L61 44.2L62.5 43.2L64 45C67.5 45.4 70 47 70 50C70 54.5 67 57.8 63 58.3C57 59 50 58.8 46 57.6C43.5 57 42 54 42 50Z"
          />
          <path
            className="rs-sc-belly"
            d="M42.6 53.3C50 55.2 60 55.5 69.3 53.4C68.4 56.4 66 58 63 58.3C57 59 50 58.8 46 57.6C44.2 57.1 43 55.5 42.6 53.3Z"
          />
          <path
            className="rs-sc-mark"
            strokeWidth="1.8"
            d="M48 47.5h.01M52.5 46.2h.01M57 47.6h.01M61.5 46.6h.01M50.5 51h.01M55 51.6h.01M59.5 50.8h.01M64.5 50h.01"
          />
          {/* Near-side limbs: short, the hind limb the larger */}
          <g className="rs-sc-limb rs-sc-hind">
            <path className="rs-sc-leg" strokeWidth="4.4" d="M47.5 54L52.5 58.2L48.5 62" />
            <path className="rs-sc-leg" strokeWidth="2.6" d="M48.5 62L53.5 63" />
          </g>
          <g className="rs-sc-limb rs-sc-fore">
            <path className="rs-sc-leg" strokeWidth="3.8" d="M62.5 54.5L59.5 58.6L62.5 62" />
            <path className="rs-sc-leg" strokeWidth="2.4" d="M62.5 62L66.5 63" />
          </g>
        </g>
      </g>
    </g>

    {/* Water surface: shown only by the "float" behavior */}
    <path className="rs-sc-water" d="M3 36.9H97" />
  </>
);

/**
 * Saltwater crocodile spinner. The behavior (death roll / low float / mouth gaping) can be
 * chosen.
 */
export function SaltwaterCrocodileSpinner(
  props: AnimalSpinnerProps<SaltwaterCrocodileMorph, SaltwaterCrocodileBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="saltwater-crocodile"
      prefix="sc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
