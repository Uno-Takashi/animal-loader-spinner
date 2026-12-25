import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Asian water monitor (Varanus salvator). Spec: specs/030-water-monitor/spec.md
//
// Seen from directly above, lying along the diagonal of the frame (head toward the top right) to
// make room for its length: a narrow, elongated head, a long neck, a slender trunk and a tail as
// long as the rest of the animal. The toes are separate thin lines (clawed, not webbed).
// Behaviors: swimming (the limbs are held still against the body and the tail undulates from the
// base to the tip; the trunk barely moves) / tongue-flicking walk (the limbs step in diagonal
// pairs and the forked tongue goes in and out) / tail lash (the limbs stay planted and the tail is
// drawn to one side and whipped across: defense). Smelling and defense are never mixed.
// Morphs: expressed only as palette differences (the melanistic Black Dragon hides the ocelli and
// the tail bands by pointing them at the body token).

/** Species metadata. */
export const WATER_MONITOR_INFO = {
  id: "water-monitor",
  group: "reptiles",
  nameJa: "ミズオオトカゲ",
  nameEn: "Asian water monitor",
  scientificName: "Varanus salvator",
  behaviors: [
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swimming",
      descriptionJa:
        "四肢を体の側面にぴったり付けたまま動かさず、左右から押しつぶしたように平たい長い尾を、付け根から横に波打たせて進む。胴はほとんどくねらせない。",
      descriptionEn:
        "Holds its limbs still against its sides and drives itself with side-to-side waves of its long, flattened tail that start at the tail base. The trunk barely bends.",
      cycleSeconds: 2,
    },
    {
      id: "tongue-flick",
      nameJa: "舌を出し入れしながら歩く",
      nameEn: "Tongue-flicking walk",
      descriptionJa:
        "陸の上を歩きながら、先が二つに分かれた長い舌を出し入れして、周りのにおいを確かめる。",
      descriptionEn:
        "Walks on land while moving its long forked tongue in and out to smell its surroundings.",
      cycleSeconds: 4,
    },
    {
      id: "tail-lash",
      nameJa: "尾を打ちつけて身を守る",
      nameEn: "Tail lash",
      descriptionJa:
        "追い詰められると、長い尾をしならせて横なぐりに打ちつけ、相手を追い払う。筋肉質の尾は身を守る武器でもある。",
      descriptionEn:
        "When cornered it lashes its long tail sideways at the intruder. The muscular tail is also its weapon of defense.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    {
      id: "black-dragon",
      nameJa: "ブラックドラゴン（メラニスティック）",
      nameEn: "Black Dragon (melanistic)",
    },
  ],
  spec: "030-water-monitor",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type WaterMonitorMorph = (typeof WATER_MONITOR_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type WaterMonitorBehavior = (typeof WATER_MONITOR_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle). Same order as INFO.
const MORPHS = ["normal", "black-dragon"] as const;
const BEHAVIORS = ["swim", "tongue-flick", "tail-lash"] as const;

// spot: the yellow ocelli on the back, the tail bands and the streak behind each eye.
const PALETTE: Palette<"body" | "spot" | "eye" | "tongue"> = {
  color: { body: "#62604a", spot: "#e8c95a", eye: "#1b1912", tongue: "#6f83c4" },
  mono: { body: "ink", spot: "paper", eye: "paper", tongue: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Melanistic: charcoal all over, with no yellow markings (not pure black, so that the outline
    // stays visible on a dark background). The markings point at the body token (not its hex
    // again), so they stay hidden when the `color` prop replaces the body.
    "black-dragon": {
      color: { body: "#40424a", spot: "var(--rs-body)", eye: "#16171b" },
      mono: { spot: "ink" },
    },
  },
};

// No expressions are embedded in the CSS (with a `${…}` the consumer's bundler cannot drop the CSS
// of unused species).
// Limbs: there are two sets. The spread set (rs-wm-step) is the pose on land; the tucked set
// (rs-wm-tuck) lies back against the body and replaces it while swimming. The swap is static (not
// an animation), so it also holds under reduced motion.
// Tail: nested segments. In swimming the same swing is layered with a delay that grows from the
// base to the tip (the wave travels toward the tip); the angles grow toward the tip so that the
// tail curls instead of sweeping out of the frame. In the lash all segments move together: a slow
// draw to one side, a fast strike across, and a return.
// Tongue: retracted by default (the artwork without animation = the rest pose) and shown only in
// the tongue-flicking walk.
const CSS = `
.rs-wm-body{fill:var(--rs-body)}
.rs-wm-line{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-wm-toe{fill:none;stroke:var(--rs-body);stroke-width:1.3;stroke-linecap:round}
.rs-wm-band{fill:none;stroke:var(--rs-spot);stroke-dasharray:1.1 3.15}
.rs-wm-dot{fill:none;stroke:var(--rs-spot);stroke-width:1.9;stroke-linecap:round;stroke-dasharray:0 3.2}
.rs-wm-mark{fill:none;stroke:var(--rs-spot);stroke-width:.9;stroke-linecap:round}
.rs-wm-eye{fill:var(--rs-eye)}
.rs-wm-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;transform-origin:50px -4.5px;transform:scaleY(0)}
.rs-wm-tuck{opacity:0}
.rs-wm-b-swim .rs-wm-tuck{opacity:1}
.rs-wm-b-swim .rs-wm-step{opacity:0}
.rs-wm-fore{transform-origin:50px 47px}
.rs-wm-lf{transform-origin:44.6px 24.5px}
.rs-wm-rf{transform-origin:55.4px 24.5px}
.rs-wm-lh{transform-origin:45.5px 44px}
.rs-wm-rh{transform-origin:54.5px 44px}
.rs-wm-s1{transform-origin:50px 47px;--rs-wm-a:4deg}
.rs-wm-s2{transform-origin:50px 55.5px;--rs-wm-a:6deg}
.rs-wm-s3{transform-origin:50px 64px;--rs-wm-a:9deg}
.rs-wm-s4{transform-origin:50px 72.5px;--rs-wm-a:13deg}
.rs-wm-s5{transform-origin:50px 81px;--rs-wm-a:16deg}
.rs-wm-s6{transform-origin:50px 89.5px;--rs-wm-a:19deg}
.rs-wm-b-swim .rs-wm-seg{animation:rs-wm-wag calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-swim .rs-wm-fore{animation:rs-wm-bend calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-tongue-flick .rs-wm-seg{animation:rs-wm-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-swim .rs-wm-s2,.rs-wm-b-tongue-flick .rs-wm-s2{animation-delay:calc(-1.75s / var(--rs-speed))}
.rs-wm-b-swim .rs-wm-s3,.rs-wm-b-tongue-flick .rs-wm-s3{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-wm-b-swim .rs-wm-s4,.rs-wm-b-tongue-flick .rs-wm-s4{animation-delay:calc(-1.25s / var(--rs-speed))}
.rs-wm-b-swim .rs-wm-s5,.rs-wm-b-tongue-flick .rs-wm-s5{animation-delay:calc(-1s / var(--rs-speed))}
.rs-wm-b-swim .rs-wm-s6,.rs-wm-b-tongue-flick .rs-wm-s6{animation-delay:calc(-.75s / var(--rs-speed))}
.rs-wm-b-tongue-flick .rs-wm-fore{animation:rs-wm-bend calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-tongue-flick .rs-wm-step{animation:rs-wm-step calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-tongue-flick .rs-wm-alt{animation-delay:calc(-1s / var(--rs-speed))}
.rs-wm-b-tongue-flick .rs-wm-tongue{animation:rs-wm-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-wm-b-tail-lash .rs-wm-seg{animation:rs-wm-lash calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wm-b-tail-lash .rs-wm-fore{animation:rs-wm-brace calc(2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-wm-wag{0%,100%{transform:rotate(calc(var(--rs-wm-a) * -1.3))}50%{transform:rotate(calc(var(--rs-wm-a) * 1.3))}}
@keyframes rs-wm-sway{0%,100%{transform:rotate(calc(var(--rs-wm-a) * -.4))}50%{transform:rotate(calc(var(--rs-wm-a) * .4))}}
@keyframes rs-wm-bend{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rs-wm-step{0%,100%{transform:rotate(-15deg)}50%{transform:rotate(15deg)}}
@keyframes rs-wm-flick{0%,18%,30%,58%,70%,100%{transform:scaleY(0)}21%,27%,61%,67%{transform:scaleY(1)}24%,64%{transform:scaleY(.7)}}
@keyframes rs-wm-lash{0%,80%,100%{transform:rotate(0deg)}30%,36%{transform:rotate(calc(var(--rs-wm-a) * -1.2))}44%,50%{transform:rotate(calc(var(--rs-wm-a) * 1.7))}}
@keyframes rs-wm-brace{0%,80%,100%{transform:rotate(0deg)}30%,36%{transform:rotate(1.5deg)}44%,50%{transform:rotate(-2.5deg)}}
`;

// The artwork is drawn head-up along x = 50 and turned 45 degrees as a whole, so that the animal
// lies along the diagonal. The coordinates inside (including every transform-origin) are the
// unturned ones.
const ART = (
  <g transform="rotate(45 50 50)">
    {/* Tail: as long as the rest of the animal, tapering, with yellow bands. Narrow from above
        (it is flattened from side to side) */}
    <g className="rs-wm-seg rs-wm-s1">
      <path className="rs-wm-line" strokeWidth="9" d="M50 47V55.5" />
      <path className="rs-wm-band" strokeWidth="7" d="M50 51.8V55.5" />
      <g className="rs-wm-seg rs-wm-s2">
        <path className="rs-wm-line" strokeWidth="7.8" d="M50 55.5V64" />
        <path className="rs-wm-band" strokeWidth="5.8" d="M50 56.1V64" />
        <g className="rs-wm-seg rs-wm-s3">
          <path className="rs-wm-line" strokeWidth="6.6" d="M50 64V72.5" />
          <path className="rs-wm-band" strokeWidth="4.6" d="M50 64.6V72.5" />
          <g className="rs-wm-seg rs-wm-s4">
            <path className="rs-wm-line" strokeWidth="5.4" d="M50 72.5V81" />
            <path className="rs-wm-band" strokeWidth="3.4" d="M50 73.1V81" />
            <g className="rs-wm-seg rs-wm-s5">
              <path className="rs-wm-line" strokeWidth="4.4" d="M50 81V89.5" />
              <path className="rs-wm-band" strokeWidth="2.4" d="M50 81.6V89.5" />
              <g className="rs-wm-seg rs-wm-s6">
                <path className="rs-wm-line" strokeWidth="3.4" d="M50 89.5V99" />
                <path className="rs-wm-band" strokeWidth="1.6" d="M50 90.1V98" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    {/* Everything in front of the hips turns slightly around the hips */}
    <g className="rs-wm-fore">
      {/* Limbs while swimming: held back against the body */}
      <g className="rs-wm-tuck">
        <path
          className="rs-wm-line"
          strokeWidth="3"
          d="M44.8 25L40.6 35.5M55.2 25L59.4 35.5M45.6 44L42.6 54M54.4 44L57.4 54"
        />
        <path
          className="rs-wm-toe"
          d="M40.6 35.5L39.5 38.7M40.6 35.5L41.3 39M59.4 35.5L60.5 38.7M59.4 35.5L58.7 39M42.6 54L41.7 57.3M42.6 54L43.5 57.5M57.4 54L58.3 57.3M57.4 54L56.5 57.5"
        />
      </g>

      {/* Limbs on land: spread to the sides. The toes are separate thin lines (clawed, not
          webbed) */}
      <g className="rs-wm-step rs-wm-lf">
        <path className="rs-wm-line" strokeWidth="3.8" d="M44.6 24.5L37 26L34 20" />
        <path
          className="rs-wm-toe"
          d="M34 20L30.4 19.7M34 20L31.2 16.7M34 20L33.6 15.3M34 20L36.2 16.3"
        />
      </g>
      <g className="rs-wm-step rs-wm-rf">
        <path className="rs-wm-line" strokeWidth="3.8" d="M55.4 24.5L63 26L66 20" />
        <path
          className="rs-wm-toe"
          d="M66 20L69.6 19.7M66 20L68.8 16.7M66 20L66.4 15.3M66 20L63.8 16.3"
        />
      </g>
      <g className="rs-wm-step rs-wm-alt rs-wm-lh">
        <path className="rs-wm-line" strokeWidth="3.8" d="M45.5 44L37 43L34.5 49.5" />
        <path
          className="rs-wm-toe"
          d="M34.5 49.5L30.8 49.2M34.5 49.5L31 52.4M34.5 49.5L33 54.4M34.5 49.5L35.8 54.2"
        />
      </g>
      <g className="rs-wm-step rs-wm-alt rs-wm-rh">
        <path className="rs-wm-line" strokeWidth="3.8" d="M54.5 44L63 43L65.5 49.5" />
        <path
          className="rs-wm-toe"
          d="M65.5 49.5L69.2 49.2M65.5 49.5L69 52.4M65.5 49.5L67 54.4M65.5 49.5L64.2 54.2"
        />
      </g>

      {/* Long neck and slender trunk, with rows of yellow ocelli across the back */}
      <path
        className="rs-wm-body"
        d="M46.3 8C46.1 13 45.9 18 44.6 22C43.2 26 42.4 30 42.6 35C42.8 40 44.2 45.5 45.4 48.3C46.4 50.8 53.6 50.8 54.6 48.3C55.8 45.5 57.2 40 57.4 35C57.6 30 56.8 26 55.4 22C54.1 18 53.9 13 53.7 8Z"
      />
      <path
        className="rs-wm-dot"
        d="M48.4 14H51.7M48.4 19H51.7M46.8 24.5H53.3M45.2 29.5H54.9M45.2 34.5H54.9M45.2 39.5H54.9M46.8 44.5H53.3"
      />

      {/* Head: narrow and elongated, the snout tapering. The forked tongue is kept retracted
          under the snout */}
      <g className="rs-wm-head">
        <path className="rs-wm-tongue" d="M50 -4.5V-8.4L48.5 -11M50 -8.4L51.5 -11" />
        <path
          className="rs-wm-body"
          d="M50 -5C52 -5 53.1 -2.5 53.7 .5C54.3 3.5 55.8 5.5 55.8 8.2C55.8 11.3 53.2 12.8 50 12.8C46.8 12.8 44.2 11.3 44.2 8.2C44.2 5.5 45.7 3.5 46.3 .5C46.9 -2.5 48 -5 50 -5Z"
        />
        <circle className="rs-wm-eye" cx="46.7" cy="4.2" r="1.15" />
        <circle className="rs-wm-eye" cx="53.3" cy="4.2" r="1.15" />
        {/* The yellow edge of the dark band that runs back from each eye */}
        <path className="rs-wm-mark" d="M46.7 7.3L46.5 10M53.3 7.3L53.5 10" />
      </g>
    </g>
  </g>
);

/**
 * Asian water monitor spinner. You can pick a behavior (swimming / tongue-flicking walk / tail
 * lash) and a morph.
 */
export function WaterMonitorSpinner(
  props: AnimalSpinnerProps<WaterMonitorMorph, WaterMonitorBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="water-monitor"
      prefix="wm"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
