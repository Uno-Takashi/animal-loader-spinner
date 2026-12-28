import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Alligator snapping turtle (Macrochelys temminckii). Spec: specs/029-alligator-snapping-turtle/spec.md
//
// Seen from the side (head to the left), low on its limbs. The carapace has three rows of raised
// keels: the middle row is the five peaks of the upper outline, the near row is the four knobs on
// the face of the shell, and the far row is the four smaller peaks showing behind the outline.
// The head is very large and ends in a hooked beak; the tail is long and thick, with bumps on top.
// Behaviors: snap (wait with the jaws agape and the lure wriggling, shut them in an instant, then
// open them slowly) / lure (lie still with the jaws agape and wriggle the worm-like appendage on the
// tongue) / walk (walk on the bottom with the mouth closed).
// The shell is rigid, so its shape does not change in any behavior.

/** Species metadata. */
export const ALLIGATOR_SNAPPING_TURTLE_INFO = {
  id: "alligator-snapping-turtle",
  group: "reptiles",
  nameJa: "ワニガメ",
  nameEn: "Alligator snapping turtle",
  scientificName: "Macrochelys temminckii",
  behaviors: [
    {
      id: "snap",
      nameJa: "顎を閉じる",
      nameEn: "Snap",
      descriptionJa: "獲物が舌の突起に近づくと、開けていた口をすばやく力強く閉じて捕らえる。",
      descriptionEn:
        "When prey comes close to the lure, it shuts its gaping mouth with great speed and force.",
      cycleSeconds: 4,
    },
    {
      id: "lure",
      nameJa: "ルアーで誘う",
      nameEn: "Lure",
      descriptionJa:
        "日中、水底でじっと動かずに口を大きく開け、舌にあるミミズのような突起をくねらせて魚をおびき寄せる。",
      descriptionEn:
        "By day it lies motionless on the bottom with its jaws agape and wriggles the worm-like appendage on its tongue to draw fish in.",
      cycleSeconds: 2,
    },
    {
      id: "walk",
      nameJa: "水底を歩く",
      nameEn: "Walk on the bottom",
      descriptionJa:
        "泳ぐことはめったになく、水底をゆっくり歩いて移動する。昼は隠れ、夜に活動する。",
      descriptionEn:
        "It seldom swims; it gets about by walking slowly on the bottom. It hides by day and is active at night.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "029-alligator-snapping-turtle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AlligatorSnappingTurtleMorph =
  (typeof ALLIGATOR_SNAPPING_TURTLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AlligatorSnappingTurtleBehavior =
  (typeof ALLIGATOR_SNAPPING_TURTLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["snap", "lure", "walk"] as const;

// shade: the far row of keels. keel: the near row of keels and the rim of the shell.
// mouth: the inside of the mouth, a mid gray (the sources call the mouth gray and camouflaged). It
// is not black: a near-black mouth reads as a hole, and merges with a dark page. dark: the eye.
const PALETTE: Palette<"shell" | "shade" | "keel" | "skin" | "mouth" | "dark" | "lure"> = {
  color: {
    shell: "#6f5a45",
    shade: "#57452f",
    keel: "#b39c74",
    skin: "#9b8560",
    mouth: "#6c6663",
    dark: "#3d302c",
    lure: "#ea6f8b",
  },
  mono: {
    shell: "ink",
    shade: "ink",
    keel: "paper",
    skin: "ink",
    mouth: "paper",
    dark: "paper",
    lure: "ink",
  },
  primary: "shell",
  secondary: "skin",
};

// The head (skull and lower jaw) turns about the jaw joint (31, 56). The lower jaw turns about the
// same point inside the head, and the inside of the mouth (a wedge drawn between the jaws) is
// squeezed toward the lower jaw as the jaws shut, down to a thin line between the closed jaws.
// Snap: the lower jaw rises 41 degrees and the skull comes down 18 degrees in 4 % of the cycle
//       (0.16 s), stay shut, and open again over 50 % (2 s). The lure shrinks away while shut. The
//       wait with the jaws agape is 36 % (1.44 s): in it only the lure moves, which is hard to see at
//       the size of the gallery.
// Lure: only the lure moves. Its two free ends bend up and down, half a period apart, and the
//       tip of each end follows a quarter of a period behind.
// Walk: the shut mouth and the lowered head are a pose (no animation), so they hold under reduced
//       motion. The limbs swing about their bases, the two diagonal limbs together and the two
//       pairs half a cycle apart: back slowly (the foot on the bottom), forward quickly (lifted).
// No scale is ever applied to the shell.
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of being
// embedded as an expression (no `${…}`), so that bundlers can drop the CSS of unused species.
const CSS = `
.rs-as-shell{fill:var(--rs-shell)}
.rs-as-shade{fill:var(--rs-shade)}
.rs-as-keel{fill:var(--rs-keel)}
.rs-as-skin{fill:var(--rs-skin)}
.rs-as-mouth{fill:var(--rs-mouth)}
.rs-as-dark{fill:var(--rs-dark)}
.rs-as-lure{fill:var(--rs-lure)}
.rs-as-rim{fill:none;stroke:var(--rs-keel);stroke-width:1;stroke-linecap:round}
.rs-as-leg{fill:none;stroke:var(--rs-skin);stroke-width:6.5;stroke-linecap:round}
.rs-as-claw{fill:none;stroke:var(--rs-skin);stroke-width:1.3;stroke-linecap:round}
.rs-as-wisp{fill:none;stroke:var(--rs-lure);stroke-width:1.9;stroke-linecap:round}
.rs-as-head,.rs-as-jaw,.rs-as-gape{transform-origin:31px 56px}
.rs-as-bait,.rs-as-worm{transform-origin:20.5px 56px}
.rs-as-ha{transform-origin:19.5px 55px;--rs-as-lo:-12deg;--rs-as-hi:32deg}
.rs-as-hp{transform-origin:21.5px 55px;--rs-as-lo:12deg;--rs-as-hi:-32deg}
.rs-as-ha .rs-as-tip{transform-origin:16.8px 53.8px}
.rs-as-hp .rs-as-tip{transform-origin:24.2px 53.8px}
.rs-as-nf{transform-origin:41px 62px}
.rs-as-ff{transform-origin:46px 62px}
.rs-as-nh{transform-origin:66px 62px}
.rs-as-fh{transform-origin:61px 62px}
.rs-as-body{transform-origin:52px 62px}
.rs-as-tail{transform-origin:71px 60px}
.rs-as-b-lure .rs-as-worm,.rs-as-b-snap .rs-as-worm{animation:rs-as-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-lure .rs-as-horn,.rs-as-b-lure .rs-as-tip,.rs-as-b-snap .rs-as-horn,.rs-as-b-snap .rs-as-tip{animation:rs-as-wriggle calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-as-worm .rs-as-ha .rs-as-tip{animation-delay:calc(-.75s / var(--rs-speed))}
.rs-as-worm .rs-as-horn.rs-as-hp{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-as-worm .rs-as-hp .rs-as-tip{animation-delay:calc(-.25s / var(--rs-speed))}
.rs-as-b-snap .rs-as-head{animation:rs-as-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-snap .rs-as-jaw{animation:rs-as-bite calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-snap .rs-as-gape{animation:rs-as-shut calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-snap .rs-as-bait{animation:rs-as-hide calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-walk .rs-as-head{transform:rotate(-24deg)}
.rs-as-b-walk .rs-as-jaw{transform:rotate(41deg)}
.rs-as-b-walk .rs-as-gape{transform:scaleY(.08)}
.rs-as-b-walk .rs-as-bait{transform:scale(0)}
.rs-as-b-walk .rs-as-limb{animation:rs-as-step calc(3s / var(--rs-speed)) linear infinite}
.rs-as-b-walk .rs-as-ff,.rs-as-b-walk .rs-as-nh{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-as-b-walk .rs-as-body{animation:rs-as-rock calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-as-b-walk .rs-as-tail{animation:rs-as-drag calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-as-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-as-wriggle{0%,100%{transform:rotate(var(--rs-as-lo))}50%{transform:rotate(var(--rs-as-hi))}}
@keyframes rs-as-nod{0%,34%,98%,100%{transform:rotate(0deg)}38%,48%{transform:rotate(-18deg)}}
@keyframes rs-as-bite{0%,34%,98%,100%{transform:rotate(0deg)}38%,48%{transform:rotate(41deg)}}
@keyframes rs-as-shut{0%,34%,98%,100%{transform:scaleY(1)}38%,48%{transform:scaleY(.08)}}
@keyframes rs-as-hide{0%,34%,54%,100%{transform:scale(1)}37%,48%{transform:scale(0)}}
@keyframes rs-as-step{0%,100%{transform:translateY(0) rotate(16deg)}65%{transform:translateY(0) rotate(-16deg)}82%{transform:translateY(-1.5px) rotate(0deg)}}
@keyframes rs-as-rock{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes rs-as-drag{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
`;

// The three claws of a foot, drawn from the ankle at the origin, pointing forward and down.
const CLAWS = "M-2.4 1.8L-4.2 2.9M-1.4 2.8L-2.8 4.1M0 3.2L-.8 4.7";

const ART = (
  <g transform="translate(0 -4)">
    {/* Limbs: short and stout, ending in claws. The far pair is drawn first, between the near pair */}
    <g className="rs-as-limb rs-as-ff">
      <path className="rs-as-leg" d="M46 62L44.5 67.5" />
      <path className="rs-as-claw" transform="translate(44.5 67.5)" d={CLAWS} />
    </g>
    <g className="rs-as-limb rs-as-fh">
      <path className="rs-as-leg" d="M61 62L62 67.5" />
      <path className="rs-as-claw" transform="translate(62 67.5)" d={CLAWS} />
    </g>
    <g className="rs-as-limb rs-as-nf">
      <path className="rs-as-leg" d="M41 62L38 67.5" />
      <path className="rs-as-claw" transform="translate(38 67.5)" d={CLAWS} />
    </g>
    <g className="rs-as-limb rs-as-nh">
      <path className="rs-as-leg" d="M66 62L69 67.5" />
      <path className="rs-as-claw" transform="translate(69 67.5)" d={CLAWS} />
    </g>

    <g className="rs-as-body">
      {/* Tail: thick at the base and long, with a row of bumps along its upper side */}
      <path
        className="rs-as-skin rs-as-tail"
        d="M69 55Q82 58 93.5 67.5Q80 68.5 69 65ZM75.4 57.9a1.6 1.6 0 0 1 3.2 0ZM79 59.4a1.5 1.5 0 0 1 3 0ZM82.4 61.2a1.3 1.3 0 0 1 2.6 0ZM85.7 63.4a1.1 1.1 0 0 1 2.2 0Z"
      />

      {/* Neck and throat: a disc about the jaw joint, so the head can turn on it */}
      <circle className="rs-as-skin" cx="31" cy="56" r="11" />

      <g className="rs-as-head">
        {/* Lower jaw, dropped 14 degrees. Its tip points up. With it turn the inside of the mouth
            and the lure on the tongue */}
        <g className="rs-as-jaw">
          <g transform="rotate(-14 31 56)">
            <path className="rs-as-mouth rs-as-gape" d="M32 56H12.5L17.3 42.8Z" />
            {/* Lure: a body on the tongue and two free ends, one toward the front and one toward
                the back */}
            <g className="rs-as-bait">
              <g className="rs-as-worm">
                <g className="rs-as-horn rs-as-ha">
                  <path className="rs-as-wisp" d="M20.5 55.2L16.8 53.8" />
                  <path className="rs-as-wisp rs-as-tip" d="M16.8 53.8L14.6 51.6" />
                </g>
                <g className="rs-as-horn rs-as-hp">
                  <path className="rs-as-wisp" d="M20.5 55.2L24.2 53.8" />
                  <path className="rs-as-wisp rs-as-tip" d="M24.2 53.8L26.8 51.6" />
                </g>
                <ellipse className="rs-as-lure" cx="20.5" cy="55.5" rx="1.8" ry="1.2" />
              </g>
            </g>
            <path className="rs-as-skin" d="M31 56H13L11 54Q10.6 58.8 15 60.6Q22 62.6 31 62Z" />
          </g>
        </g>
        {/* Skull, raised 30 degrees: a very large head that ends in a beak hooked downward. One eye,
            on the side of the head */}
        <g transform="rotate(30 31 56)">
          <path
            className="rs-as-skin"
            d="M31 56H13.5Q10.6 56.4 8.8 60Q6.6 53.5 9.6 49Q13 45.3 21 45H31Z"
          />
          <circle className="rs-as-dark" cx="16.5" cy="50.5" r="1.3" />
        </g>
      </g>

      {/* Far row of keels: four smaller peaks showing behind the upper outline */}
      <path
        className="rs-as-shade"
        d="M42 47L45.6 41.3L48 46ZM49 45L52.2 39.2L54.5 44ZM55.5 45L58.8 39.4L61 45ZM62 47L65.4 42L67.5 47Z"
      />
      {/* Shell. Drawn on top (nothing shows through); its shape never changes. The five peaks of
          the upper outline are the middle row of keels */}
      <path
        className="rs-as-shell"
        d="M38 49.5L42.6 41.5L44.6 44.9L49.2 38.6L51.2 42.7L55.8 38.1L57.8 42.9L62.4 39.9L64.4 45.5L69 44.1L71 50.4Q75 56 73.5 61Q72 65.5 68 65.5H37Q33 65.5 33.5 60Q34 54 38 49.5Z"
      />
      {/* Rim along the front and the lower edge of the shell */}
      <path className="rs-as-rim" d="M38 49.5Q34 54 33.5 60Q33 65.5 37 65.5H68" />
      {/* Near row of keels: four knobs on the face of the shell */}
      <path
        className="rs-as-keel"
        d="M40 57L44.5 52L46 57ZM47.5 54.5L52 49.5L53.5 54.5ZM55 54.5L59.5 49.5L61 54.5ZM62 57L66.5 52L68 57Z"
      />
    </g>
  </g>
);

/**
 * Alligator snapping turtle spinner. The behavior (snap / lure / walk) can be chosen. There is
 * only the wild-type morph.
 */
export function AlligatorSnappingTurtleSpinner(
  props: AnimalSpinnerProps<AlligatorSnappingTurtleMorph, AlligatorSnappingTurtleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="alligator-snapping-turtle"
      prefix="as"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
