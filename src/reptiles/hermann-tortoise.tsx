import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Hermann's tortoise (Testudo hermanni). Spec: specs/006-hermann-tortoise/spec.md
//
// Seen from directly above (head up). The shell is an oval, and its seams draw the 5 vertebral
// scutes, the 4 pairs of costal scutes, and the marginal ring (1 nuchal scute + 12 pairs of
// marginal scutes = 25 scutes). There is a seam directly above the tail because the last pair
// (the supracaudal scutes) is divided into two scutes (in the closely related Greek tortoise it
// is not divided).
// The limbs are thick, short clubs with only the claws showing. Webbing and thigh spurs are not
// drawn.
// Behaviors: retreat into the shell, then come out warily, head first / walk (the forelimb lands
// after the hind limb on the same side, and the two diagonal limbs land almost together).
// The shell is rigid, so its shape does not change in any behavior (it never stretches or
// shrinks).

/** Species metadata. */
export const HERMANN_TORTOISE_INFO = {
  id: "hermann-tortoise",
  group: "reptiles",
  nameJa: "ヘルマンリクガメ",
  nameEn: "Hermann's tortoise",
  scientificName: "Testudo hermanni",
  behaviors: [
    {
      id: "retreat",
      nameJa: "甲羅に引き込む",
      nameEn: "Retreat into the shell",
      descriptionJa:
        "頭 · 四肢 · 尾を甲羅の中へ引き込んで身を守る（おとなは、この守りのおかげで天敵が少ない）。首は横に折りたたまず、まっすぐ後ろへ引く。",
      descriptionEn:
        "Tucks its head, limbs and tail into the shell, which leaves adults with few predators. It pulls its head straight back rather than folding the neck sideways.",
      cycleSeconds: 6,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa:
        "後肢の次に同じ側の前肢を着き、対角の前肢と後肢をほぼ同時に着きながら、ゆっくり歩く。肢が地面に着いている時間が長い。",
      descriptionEn:
        "Walks slowly in a lateral-sequence, diagonally coupled gait: diagonal limbs land almost together and each foot stays on the ground for most of the stride.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "006-hermann-tortoise",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HermannTortoiseMorph = (typeof HERMANN_TORTOISE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HermannTortoiseBehavior = (typeof HERMANN_TORTOISE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["retreat", "walk"] as const;

const PALETTE: Palette<"shell" | "mark" | "seam" | "skin" | "eye"> = {
  color: { shell: "#e2b23a", mark: "#33271b", seam: "#8f6a1f", skin: "#a8975c", eye: "#2a2116" },
  mono: { shell: "ink", mark: "ink", seam: "paper", skin: "ink", eye: "paper" },
  primary: "shell",
  secondary: "mark",
};

// Retreat: the head, limbs and tail are hidden by translating them under the shell (the shell is
// drawn on top and is not see-through). Coming out is slow; pulling in is instant.
// Walk: each limb rotates back and forth at its base. While it is on the ground (75 % of the
//       cycle) it moves backward at constant speed, and while it is lifted (25 %) it returns
//       forward.
//       The landing order is left hind → left fore → right hind → right fore. The two diagonal
//       limbs (left fore and right hind, right fore and left hind) land almost together, 0.3 s
//       apart.
// The speed multiplier (var(--rs-speed)) is written directly into the CSS instead of
// interpolating a constant. With a `${…}` in the template literal, the consumer's bundler
// (esbuild) cannot remove "the CSS of unused species", and this CSS stays in a bundle that
// imports only other species.
const CSS = `
.rs-ht-shell{fill:var(--rs-shell)}
.rs-ht-mark{fill:var(--rs-mark)}
.rs-ht-skin{fill:var(--rs-skin)}
.rs-ht-eye{fill:var(--rs-eye)}
.rs-ht-seam{fill:none;stroke:var(--rs-seam);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.rs-ht-rim{fill:none;stroke:var(--rs-seam);stroke-width:5.5;stroke-dasharray:1 5.869;stroke-dashoffset:5.652}
.rs-ht-leg{fill:none;stroke:var(--rs-skin);stroke-width:10.5;stroke-linecap:round}
.rs-ht-claw{fill:none;stroke:var(--rs-skin);stroke-width:2;stroke-linecap:round}
.rs-ht-all{transform-origin:50px 53px}
.rs-ht-head{transform-origin:50px 22px}
.rs-ht-fl{transform-origin:39px 35px;--rs-ht-x:15px;--rs-ht-y:15px;--rs-ht-f:18deg;--rs-ht-r:-20deg}
.rs-ht-fr{transform-origin:61px 35px;--rs-ht-x:-15px;--rs-ht-y:15px;--rs-ht-f:-18deg;--rs-ht-r:20deg}
.rs-ht-hl{transform-origin:39px 73px;--rs-ht-x:13px;--rs-ht-y:-13px;--rs-ht-f:20deg;--rs-ht-r:-18deg}
.rs-ht-hr{transform-origin:61px 73px;--rs-ht-x:-13px;--rs-ht-y:-13px;--rs-ht-f:-20deg;--rs-ht-r:18deg}
.rs-ht-tail{--rs-ht-x:0px;--rs-ht-y:-10px}
.rs-ht-b-retreat .rs-ht-neck{animation:rs-ht-peek calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-retreat .rs-ht-head{animation:rs-ht-look calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-retreat .rs-ht-part{animation:rs-ht-tuck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-walk .rs-ht-limb{animation:rs-ht-step calc(3s / var(--rs-speed)) linear infinite}
.rs-ht-b-walk .rs-ht-hr{animation-delay:calc(-2.7s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-fr{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-hl{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-ht-b-walk .rs-ht-all{animation:rs-ht-yaw calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ht-b-walk .rs-ht-head{animation:rs-ht-steady calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ht-peek{0%,6%,96%,100%{transform:translateY(17px)}16%,26%{transform:translateY(7px)}38%,92%{transform:translateY(0)}}
@keyframes rs-ht-look{0%,56%,86%,100%{transform:rotate(0deg)}64%{transform:rotate(-16deg)}76%{transform:rotate(16deg)}}
@keyframes rs-ht-tuck{0%,40%,96%,100%{transform:translate(var(--rs-ht-x),var(--rs-ht-y))}54%,92%{transform:translate(0,0)}}
@keyframes rs-ht-step{0%,100%{transform:rotate(var(--rs-ht-f))}75%{transform:rotate(var(--rs-ht-r))}}
@keyframes rs-ht-yaw{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-ht-steady{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
`;

const ART = (
  <g className="rs-ht-all">
    {/* Tail. Short, with a pointed tip (there is a horny scale at the tip) */}
    <path className="rs-ht-skin rs-ht-part rs-ht-tail" d="M45.5 83L50 93.5L54.5 83Z" />

    {/* Limbs. Thick, short clubs. The toes are not separate; only short claws show (5 in front, 4
        behind; no webbing) */}
    <g className="rs-ht-part rs-ht-limb rs-ht-fl">
      <path className="rs-ht-leg" d="M39 35L25.5 23.5" />
      <path
        className="rs-ht-claw"
        d="M21.1 23.8L18.9 23.9M21.3 22.1L19.2 21.4M22.2 20.6L20.5 19.2M23.5 19.6L22.5 17.6M25.1 19.1L24.9 16.9"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-fr">
      <path className="rs-ht-leg" d="M61 35L74.5 23.5" />
      <path
        className="rs-ht-claw"
        d="M74.9 19.1L75.1 16.9M76.5 19.6L77.5 17.6M77.8 20.6L79.5 19.2M78.7 22.1L80.8 21.4M78.9 23.8L81.1 23.9"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-hl">
      <path className="rs-ht-leg" d="M39 73L27 82" />
      <path
        className="rs-ht-claw"
        d="M25.7 86.2L25.1 88.3M24.1 85.3L22.7 87M23 83.8L21 84.8M22.6 82.1L20.4 82.1"
      />
    </g>
    <g className="rs-ht-part rs-ht-limb rs-ht-hr">
      <path className="rs-ht-leg" d="M61 73L73 82" />
      <path
        className="rs-ht-claw"
        d="M77.4 82.1L79.6 82.1M77 83.8L79 84.8M75.9 85.3L77.3 87M74.3 86.2L74.9 88.3"
      />
    </g>

    {/* Head and neck. The neck goes straight in and out (Cryptodira; it does not fold sideways) */}
    <g className="rs-ht-neck">
      <g className="rs-ht-head">
        <path
          className="rs-ht-skin"
          d="M50 5.5C54.6 5.5 56.2 9.4 56.2 12.6C56.2 16 54.2 17.6 54 20V34H46V20C45.8 17.6 43.8 16 43.8 12.6C43.8 9.4 45.4 5.5 50 5.5Z"
        />
        <circle className="rs-ht-eye" cx="45.7" cy="11.4" r="1.3" />
        <circle className="rs-ht-eye" cx="54.3" cy="11.4" r="1.3" />
      </g>
    </g>

    {/* Shell. Drawn on top (what is inside does not show through). Its shape does not change */}
    <ellipse className="rs-ht-shell" cx="50" cy="53" rx="27" ry="33" />
    {/* Black markings (one per scute) */}
    <ellipse className="rs-ht-mark" cx="50" cy="31.5" rx="4.3" ry="3" />
    <ellipse className="rs-ht-mark" cx="50" cy="42" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="53" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="64" rx="5" ry="3.3" />
    <ellipse className="rs-ht-mark" cx="50" cy="74.5" rx="4.3" ry="3" />
    <ellipse className="rs-ht-mark" cx="39.3" cy="35.2" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="36" cy="46.8" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="36" cy="59.2" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="39.3" cy="70.8" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="60.7" cy="35.2" rx="3.3" ry="3.6" />
    <ellipse className="rs-ht-mark" cx="64" cy="46.8" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="64" cy="59.2" rx="4.3" ry="3.9" />
    <ellipse className="rs-ht-mark" cx="60.7" cy="70.8" rx="3.3" ry="3.6" />
    {/* Seams of the marginal ring (25 scutes; directly above the head is the middle of the nuchal
        scute, directly above the tail is the seam between the two supracaudal scutes) and the seam
        inside the ring */}
    <ellipse className="rs-ht-rim" cx="50" cy="53" rx="24.25" ry="30.25" />
    <ellipse className="rs-ht-seam" cx="50" cy="53" rx="21.5" ry="27.5" />
    {/* Seams of the 5 vertebral scutes (the middle row) and the 4 pairs of costal scutes (on both
        sides of it) */}
    <path
      className="rs-ht-seam"
      d="M44 26.2L44.5 36.5L41 42L44.5 47.5L41 53L44.5 58.5L41 64L44.5 69.5L44 79.8M56 26.2L55.5 36.5L59 42L55.5 47.5L59 53L55.5 58.5L59 64L55.5 69.5L56 79.8M44.5 36.5H55.5M44.5 47.5H55.5M44.5 58.5H55.5M44.5 69.5H55.5M41 42L30.9 39.5M41 53H28.5M41 64L30.9 66.5M59 42L69.1 39.5M59 53H71.5M59 64L69.1 66.5"
    />
  </g>
);

/**
 * Hermann's tortoise spinner. You can pick a behavior (retreat into the shell / walk). The only
 * morph is the wild type.
 */
export function HermannTortoiseSpinner(
  props: AnimalSpinnerProps<HermannTortoiseMorph, HermannTortoiseBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="hermann-tortoise"
      prefix="ht"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
