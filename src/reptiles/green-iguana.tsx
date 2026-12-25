import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Green iguana (Iguana iguana). Spec: specs/013-green-iguana/spec.md
//
// Seen from directly side-on, on a branch (head on the right). The outline shows the spines on the
// back (dorsal crest), the flap under the throat (dewlap), the large round scale on the cheek and
// the long tail with dark bands. The tail hangs off the branch to gain length (it is not coiled:
// the tail is not prehensile).
// Behaviors: head bob (fans the dewlap and bobs the head: a display) / tail whip (keeps the dewlap
// extended and lashes the tail like a whip: defense) / basking (stays still in the sun; the dewlap
// opens slowly and the breathing is slow and deep). Display, defense and basking are never mixed
// within one behavior.
// Morphs: expressed only as palette differences.

/** Species metadata. */
export const GREEN_IGUANA_INFO = {
  id: "green-iguana",
  group: "reptiles",
  nameJa: "グリーンイグアナ",
  nameEn: "Green iguana",
  scientificName: "Iguana iguana",
  behaviors: [
    {
      id: "head-bob",
      nameJa: "ヘッドボビング",
      nameEn: "Head bob",
      descriptionJa:
        "喉の垂れ（デュラップ）を広げ、頭を上下に振る。オスが見通しのよい枝の上で縄張りを示す合図で、求愛でも使う。",
      descriptionEn:
        "Fans out its dewlap and bobs its head: the display a male gives from an exposed perch to advertise his territory, also used in courtship.",
      cycleSeconds: 4,
    },
    {
      id: "tail-whip",
      nameJa: "尾を振って身を守る",
      nameEn: "Tail whip",
      descriptionJa:
        "追い詰められると、デュラップを広げて体を大きく見せ、長い尾を鞭のように打ちつけて身を守る。",
      descriptionEn:
        "When cornered it spreads its dewlap, makes its body look bigger and lashes its long tail like a whip to defend itself.",
      cycleSeconds: 4,
    },
    {
      id: "bask",
      nameJa: "日光浴",
      nameEn: "Basking",
      descriptionJa:
        "水辺に張り出した枝の上でじっと日光を浴びて体温を上げる。デュラップをゆっくり広げて、熱を受けることもある。",
      descriptionEn:
        "Stays still on a branch over the water and warms itself in the sun, sometimes slowly spreading its dewlap, which takes up heat.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（グリーン）", nameEn: "Normal (Green)" },
    { id: "red", nameJa: "レッド", nameEn: "Red" },
    { id: "blue", nameJa: "ブルー（アザンティック）", nameEn: "Blue (Axanthic)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "013-green-iguana",
} as const satisfies SpeciesInfo;

/** Selectable morphs. */
export type GreenIguanaMorph = (typeof GREEN_IGUANA_INFO)["morphs"][number]["id"];
/** Selectable behaviors. */
export type GreenIguanaBehavior = (typeof GREEN_IGUANA_INFO)["behaviors"][number]["id"];

// Keep the identifiers separately (referencing the metadata from the component would pull even the
// description text into the consumer's bundle). Same order as INFO.
const MORPHS = ["normal", "red", "blue", "albino"] as const;
const BEHAVIORS = ["head-bob", "tail-whip", "bask"] as const;

// band: the tail bands and the line of the mouth. shield: the rim of the large round scale on the
// cheek (its face takes the dewlap color, so that in mono it is a ring and only the eye is a hole).
const PALETTE: Palette<"body" | "dewlap" | "band" | "shield" | "eye" | "branch"> = {
  color: {
    body: "#4f9f45",
    dewlap: "#93c456",
    band: "#27472b",
    shield: "#d9e8bd",
    eye: "#2a1d12",
    branch: "#8a623e",
  },
  mono: {
    body: "ink",
    dewlap: "ink",
    band: "paper",
    shield: "paper",
    eye: "paper",
    branch: "ink",
  },
  primary: "body",
  secondary: "band",
  morphs: {
    // Red to red-orange on the body, the head and the tail.
    red: { color: { body: "#cb4a2f", dewlap: "#e88d55", band: "#6e2318", shield: "#f1cfb4" } },
    // Lacks yellow pigment (axanthic): the green is gone, leaving blue to turquoise.
    blue: { color: { body: "#3a97c7", dewlap: "#7cc3e2", band: "#1d4a6b", shield: "#d3e8f1" } },
    // Lacks black pigment: a yellow body, bands that are not dark, and a reddish eye.
    albino: {
      color: {
        body: "#edc548",
        dewlap: "#f6d877",
        band: "#f0a58c",
        shield: "#fbf1cd",
        eye: "#c2504a",
      },
    },
  },
};

// No expressions are embedded in the CSS (with a `${…}` the consumer's bundler cannot drop the CSS
// of unused species).
// Dewlap: by default it hangs small (the artwork without animation = the rest pose); the
// keyframes of each behavior spread it.
// Head: rotates around the base of the neck (a negative angle lifts the snout). The spines on the
// neck move with it.
// Tail: nested segments that hang off the branch. To lash, the base lifts it and each segment
// further out straightens a little later. The scaleX at the base stands for a tail swung toward
// the viewer looking shorter (how a sideways lash looks from directly side-on).
// Basking: only the dewlap (slowly) and the torso (slow, deep breaths) move.
const CSS = `
.rs-gi-body{fill:var(--rs-body)}
.rs-gi-shield{fill:var(--rs-dewlap);stroke:var(--rs-shield);stroke-width:.9}
.rs-gi-eye{fill:var(--rs-eye)}
.rs-gi-branch{fill:var(--rs-branch)}
.rs-gi-line{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-gi-ring{fill:none;stroke:var(--rs-band);stroke-dasharray:2 3.2}
.rs-gi-lip{fill:none;stroke:var(--rs-band);stroke-width:.8;stroke-linecap:round}
.rs-gi-dewlap{fill:var(--rs-dewlap);transform-origin:79px 34px;transform:scale(.62)}
.rs-gi-head{transform-origin:71px 43px}
.rs-gi-torso{transform-origin:60px 61.5px;animation:rs-gi-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-t1{transform-origin:50px 56px}
.rs-gi-t2{transform-origin:36px 60.5px;--rs-gi-a:6deg}
.rs-gi-t3{transform-origin:23px 62.5px;--rs-gi-a:20deg}
.rs-gi-t4{transform-origin:12.5px 68px;--rs-gi-a:36deg}
.rs-gi-t5{transform-origin:8px 79px;--rs-gi-a:28deg}
.rs-gi-b-head-bob .rs-gi-head{animation:rs-gi-bob calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-head-bob .rs-gi-dewlap{animation:rs-gi-fan calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-tail-whip .rs-gi-dewlap{animation:rs-gi-hold calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-tail-whip .rs-gi-torso{animation:rs-gi-tall calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-tail-whip .rs-gi-t1{animation:rs-gi-lash calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-tail-whip .rs-gi-seg{animation:rs-gi-flick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-tail-whip .rs-gi-t3{animation-delay:calc(-3.95s / var(--rs-speed))}
.rs-gi-b-tail-whip .rs-gi-t4{animation-delay:calc(-3.9s / var(--rs-speed))}
.rs-gi-b-tail-whip .rs-gi-t5{animation-delay:calc(-3.85s / var(--rs-speed))}
.rs-gi-b-bask .rs-gi-dewlap{animation:rs-gi-warm calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gi-b-bask .rs-gi-torso{animation:rs-gi-deep calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gi-bob{0%,6%,88%,100%{transform:rotate(0deg)}16%{transform:rotate(-16deg)}26%{transform:rotate(4deg)}34%,46%,58%,70%,76%{transform:rotate(-13deg)}40%,52%,64%{transform:rotate(-3deg)}}
@keyframes rs-gi-fan{0%,92%,100%{transform:scale(.62)}8%,80%{transform:scale(1)}}
@keyframes rs-gi-hold{0%,100%{transform:scale(1)}50%{transform:scale(.94)}}
@keyframes rs-gi-tall{0%,100%{transform:scale(1,1.1)}50%{transform:scale(1,1.14)}}
@keyframes rs-gi-lash{0%,10%,32%,50%,72%,100%{transform:rotate(0deg) scaleX(1)}18%,58%{transform:rotate(16deg) scaleX(.55)}26%,66%{transform:rotate(8deg) scaleX(.62)}}
@keyframes rs-gi-flick{0%,10%,32%,50%,72%,100%{transform:rotate(0deg)}18%,58%{transform:rotate(var(--rs-gi-a))}}
@keyframes rs-gi-warm{0%,100%{transform:scale(.62)}32%,66%{transform:scale(1)}}
@keyframes rs-gi-deep{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.07)}}
@keyframes rs-gi-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}
`;

const ART = (
  <>
    {/* Branch */}
    <rect className="rs-gi-branch" x="4" y="65" width="92" height="5.5" rx="2.75" />

    {/* Far-side limbs */}
    <path
      className="rs-gi-line"
      strokeWidth="4.2"
      d="M47 56L53 60.5L48.5 63.8M73 46L77.5 54.5L79 63.6"
    />
    <path className="rs-gi-line" strokeWidth="1.6" d="M48.5 63.8L54 64.4M79 63.6L84 64.4" />

    {/* Tail: longer than the head and torso, tapering, with dark bands. It hangs in front of the
        branch (it is not coiled around it) */}
    <g className="rs-gi-t1">
      <path className="rs-gi-line" strokeWidth="7.5" d="M50 56Q43 57.5 36 60.5" />
      <path className="rs-gi-ring" strokeWidth="5.4" d="M46 56.8Q41 58.3 36 60.5" />
      <path
        className="rs-gi-body rs-gi-crest"
        d="M47.8 53.3L44.4 51.1L44.8 54.4L41.6 52.5L41.8 55.5L38.9 54L39 56.6L36.4 55.3L36.3 57.7Z"
      />
      <g className="rs-gi-seg rs-gi-t2">
        <path className="rs-gi-line" strokeWidth="6.3" d="M36 60.5Q29.5 62.5 23 62.5" />
        <path className="rs-gi-ring" strokeWidth="4.5" d="M36 60.5Q29.5 62.5 23 62.5" />
        <g className="rs-gi-seg rs-gi-t3">
          <path className="rs-gi-line" strokeWidth="5.1" d="M23 62.5Q16 63 12.5 68" />
          <path className="rs-gi-ring" strokeWidth="3.7" d="M23 62.5Q16 63 12.5 68" />
          <g className="rs-gi-seg rs-gi-t4">
            <path className="rs-gi-line" strokeWidth="4" d="M12.5 68Q9 73 8 79" />
            <path className="rs-gi-ring" strokeWidth="2.9" d="M12.5 68Q9 73 8 79" />
            <g className="rs-gi-seg rs-gi-t5">
              <path className="rs-gi-line" strokeWidth="3" d="M8 79Q7.2 86 7 93" />
              <path className="rs-gi-ring" strokeWidth="2.1" d="M8 79Q7.2 86 7 92" />
            </g>
          </g>
        </g>
      </g>
    </g>

    {/* Neck and head. They bob up and down around the base of the neck */}
    <g className="rs-gi-head">
      {/* Dewlap: one fold hanging from the chin to the chest */}
      <path className="rs-gi-dewlap" d="M89 32.5C91 41 87 51 79 52.5C76.5 53 75 51 75 48L79 33Z" />
      {/* Spines on the neck: longer than the ones on the back */}
      <path
        className="rs-gi-body rs-gi-crest"
        d="M75.6 24.1L65.7 24L73.7 27.6L64.5 27.9L71.9 31.1L63.5 31.9L70.3 34.7L62.6 35.7L68.7 38.5Z"
      />
      <path
        className="rs-gi-body"
        d="M73 26C74 21.5 80 19.5 86 21C91 22.2 94.5 25 94.5 28C94.5 31 91 32.8 87 33L80 34C79 39 78 44 76 48L66 44C69 38 71.5 31 73 26Z"
      />
      <path className="rs-gi-lip" d="M94 29.2L85 30.6" />
      {/* The large round scale on the cheek */}
      <circle className="rs-gi-shield" cx="80.5" cy="30.8" r="2.3" />
      <circle className="rs-gi-eye" cx="86.5" cy="25.3" r="1.9" />
    </g>

    {/* Torso and the spines on the back */}
    <g className="rs-gi-torso">
      <path
        className="rs-gi-body rs-gi-crest"
        d="M66.9 37.8L61.8 33.1L64.3 38.8L59 34.8L61.8 40L56.3 36.8L59.2 41.5L53.9 38.9L56.8 43.2L51.6 41.3L54.5 45.1L49.5 43.7L52.5 47.2L47.7 46.2L50.6 49.2L46.2 48.7L49.1 51.3Z"
      />
      <path
        className="rs-gi-body"
        d="M46 55C48 48 58 39 67 36.5C73 35 76 41 75 47C73 54 64 61.5 54 61.5C49 61.5 45 59 46 55Z"
      />
    </g>

    {/* Near-side limbs. The toes are long and slender (the tips are not spread) */}
    <path
      className="rs-gi-line"
      strokeWidth="4.2"
      d="M51 56L57.5 60L52.5 63.8M70 47L67.5 55L71.5 63.6"
    />
    <path
      className="rs-gi-line"
      strokeWidth="1.6"
      d="M52.5 63.8L58 64.4M52.5 63.8L55.5 66.5M71.5 63.6L76.5 64.4M71.5 63.6L74.5 66.5"
    />
  </>
);

/** Green iguana spinner. The behavior (head bob / tail whip / basking) and the morph can be chosen. */
export function GreenIguanaSpinner(
  props: AnimalSpinnerProps<GreenIguanaMorph, GreenIguanaBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="green-iguana"
      prefix="gi"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
