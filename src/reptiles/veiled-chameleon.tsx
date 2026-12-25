import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Veiled chameleon (Chamaeleo calyptratus). Spec: specs/004-veiled-chameleon/spec.md
//
// Perched on a branch, seen from the side (head to the left). A tall crest (casque), a laterally
// compressed torso, a spiral tail, and feet that clasp the branch.
// Behaviors: look around (the pupil goes once around the rim of the eye, the tail loosens and
// rewinds, the body rocks back and forth) / tongue strike (with the eye kept facing forward, the
// tongue shoots out in an instant and is pulled back slowly) / colour display (the bands
// brighten, the torso is made to look taller, the tail coils tight).
// Morphs: Translucent (Pied is another name for the same morph). The unpigmented skin (from the
// feet up the lower limbs, the casque, the jaw) is expressed by switching the color of the
// patches. The shape and the motion are the same.

/** Species metadata. */
export const VEILED_CHAMELEON_INFO = {
  id: "veiled-chameleon",
  group: "reptiles",
  nameJa: "エボシカメレオン",
  nameEn: "Veiled chameleon",
  scientificName: "Chamaeleo calyptratus",
  behaviors: [
    {
      id: "look-around",
      nameJa: "見回す",
      nameEn: "Look around",
      descriptionJa:
        "頭を動かさずに、円錐状のまぶたに包まれた眼だけを回して周りを見る。巻いた尾をゆるめては巻き直し、枝の上で体を前後に揺らす。",
      descriptionEn:
        "Scans its surroundings by swivelling its turret eye while the head stays still. The coiled tail loosens and rewinds, and the body rocks on the branch.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-strike",
      nameJa: "舌を撃ち出す",
      nameEn: "Tongue strike",
      descriptionJa:
        "獲物を捕るときのように、眼を前に向けて身を乗り出し、舌を一瞬で撃ち出す。引き戻すのは、撃ち出すよりも遅い。",
      descriptionEn:
        "Leans in with the eye fixed forward, as when catching prey, and fires its tongue in an instant. Pulling it back is slower than the shot.",
      cycleSeconds: 3,
    },
    {
      id: "display",
      nameJa: "体色で誇示する",
      nameEn: "Colour display",
      descriptionJa:
        "オスが相手に向けてするように、帯の色を明るくし、体を縦に平たくして大きく見せ、尾を固く巻いて体を揺らす。",
      descriptionEn:
        "Brightens its stripes, flattens its body to look taller, curls its tail tight and rocks, as males do when displaying to a rival.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "translucent", nameJa: "トランスルーセント", nameEn: "Translucent" },
  ],
  spec: "004-veiled-chameleon",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type VeiledChameleonMorph = (typeof VEILED_CHAMELEON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type VeiledChameleonBehavior = (typeof VEILED_CHAMELEON_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "translucent"] as const;
const BEHAVIORS = ["look-around", "tongue-strike", "display"] as const;

// glow is the color of the bands when they brighten (layered over the bands). In mono it is the
// same cut-out as the bands, so the color does not change.
// flesh is the color of the unpigmented parts (the tongue and the Translucent patches).
const PALETTE: Palette<"body" | "band" | "glow" | "eye" | "branch" | "flesh"> = {
  color: {
    body: "#58a83c",
    band: "#d9b534",
    glow: "#5ff2e0",
    eye: "#22301a",
    branch: "#8a623e",
    flesh: "#e88fa0",
  },
  mono: { body: "ink", band: "paper", glow: "paper", eye: "paper", branch: "ink", flesh: "ink" },
  primary: "body",
  secondary: "band",
  morphs: {
    // The body and band colors are the same as Normal. The unpigmented color (flesh: the patches
    // and the tongue) is a paler pink.
    translucent: { color: { flesh: "#eeaaa6" } },
  },
};

// The speed multiplier (var(--rs-speed)) is written directly in the CSS. Interpolating a constant
// with `${…}` makes the bundler treat this string as "possibly having side effects", and the CSS
// stays even in the bundle of a consumer that does not use this species (tree-shaking does not
// work).
// Body rocking: tilts about an axis at the height of the branch (the feet do not move from the
// branch).
// Tail: the spiral is made of nested segments, each rotated a little (a negative angle loosens
// it, a positive angle coils it tighter).
// Tongue (the stalk and the pad at the tip) and the bright bands: hidden by default (the artwork
// without animation = the rest pose) and shown only in their behavior.
const CSS = `
.rs-vc-body{fill:var(--rs-body)}
.rs-vc-limb{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-vc-band,.rs-vc-glow{fill:none;stroke:var(--rs-band);stroke-width:3.6;stroke-linecap:round}
.rs-vc-glow{stroke:var(--rs-glow);stroke-width:2.4;opacity:0}
.rs-vc-ring{fill:var(--rs-band)}
.rs-vc-pupil{fill:var(--rs-eye);transform-origin:31px 46.5px}
.rs-vc-mouth{fill:none;stroke:var(--rs-eye);stroke-width:.9;stroke-linecap:round}
.rs-vc-branch{fill:var(--rs-branch)}
.rs-vc-shin,.rs-vc-foot{fill:none;stroke:var(--rs-vc-p,var(--rs-body));stroke-width:4.4;stroke-linecap:round}
.rs-vc-foot{stroke-width:2.8}
.rs-vc-patch{fill:var(--rs-vc-p,var(--rs-body))}
.rs-vc-m-translucent{--rs-vc-p:var(--rs-flesh)}
.rs-vc-tongue{fill:none;stroke:var(--rs-flesh);stroke-width:2;transform-origin:24px 55.5px;transform:scaleX(0)}
.rs-vc-tip{fill:var(--rs-flesh);transform:translateX(18px)}
.rs-vc-rock{transform-origin:50px 80px}
.rs-vc-torso{transform-origin:54px 62px}
.rs-vc-t2{transform-origin:91.5px 60px}
.rs-vc-t3{transform-origin:71.5px 60px}
.rs-vc-t4{transform-origin:84.5px 60px}
.rs-vc-b-look-around .rs-vc-pupil{animation:rs-vc-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-look-around .rs-vc-t{animation:rs-vc-loosen calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-look-around .rs-vc-rock{animation:rs-vc-rock calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-look-around .rs-vc-glow{animation:rs-vc-tint calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-tongue-strike .rs-vc-rock{animation:rs-vc-lean calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-tongue-strike .rs-vc-tongue{animation:rs-vc-shoot calc(3s / var(--rs-speed)) linear infinite}
.rs-vc-b-tongue-strike .rs-vc-tip{animation:rs-vc-tip calc(3s / var(--rs-speed)) linear infinite}
.rs-vc-b-display .rs-vc-glow{animation:rs-vc-flare calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-display .rs-vc-torso{animation:rs-vc-flat calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-display .rs-vc-t{animation:rs-vc-curl calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-vc-b-display .rs-vc-rock{animation:rs-vc-rock calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-vc-look{0%,10%{transform:rotate(0deg)}22%,32%{transform:rotate(75deg)}44%,54%{transform:rotate(180deg)}66%,76%{transform:rotate(265deg)}90%,100%{transform:rotate(360deg)}}
@keyframes rs-vc-loosen{0%,15%,85%,100%{transform:rotate(0deg)}50%{transform:rotate(-16deg)}}
@keyframes rs-vc-rock{0%,100%{transform:skewX(-2.5deg)}50%{transform:skewX(2.5deg)}}
@keyframes rs-vc-tint{0%,100%{opacity:0}50%{opacity:.3}}
@keyframes rs-vc-lean{0%,82%,100%{transform:skewX(0deg)}34%,60%{transform:skewX(3deg)}}
@keyframes rs-vc-shoot{0%,38%,58%,100%{transform:scaleX(0)}41%,46%{transform:scaleX(1)}}
@keyframes rs-vc-tip{0%,38%,58%,100%{transform:translateX(18px)}41%,46%{transform:translateX(0px)}}
@keyframes rs-vc-flare{0%,100%{opacity:.1}35%,75%{opacity:1}}
@keyframes rs-vc-flat{0%,100%{transform:scale(1)}35%,75%{transform:scale(1.02,1.2)}}
@keyframes rs-vc-curl{0%,100%{transform:rotate(0deg)}35%,75%{transform:rotate(11deg)}}
`;

// The vertical bands on the torso and the bands on the casque. The same paths are drawn twice:
// in the band color and in the brightened color.
const STRIPES = "M43 37Q41 50 44 63M54 35Q52.5 50 55 64.5M65 37Q64.2 50 66 62";
const CREST = "M42 26Q41 33 42.6 40";

const ART = (
  <>
    {/* Everything above the branch. Rocks back and forth about an axis at the height of the
        branch */}
    <g className="rs-vc-rock">
      {/* Tongue. Kept retracted inside the mouth. The stalk is shortened, and the thick pad at the
          tip stays round and is shifted behind the head */}
      <path className="rs-vc-tongue" d="M24 55.5H8" />
      <circle className="rs-vc-tip" cx="7" cy="55.5" r="2.8" />

      {/* Tail. A spiral with the tip coiled inward (it can wrap around things; it is never
          shed) */}
      <path className="rs-vc-limb" strokeWidth="6.5" d="M72 46C79 41 91.5 45 91.5 60" />
      <g className="rs-vc-t rs-vc-t2">
        <path className="rs-vc-limb" strokeWidth="5" d="M91.5 60A10 10 0 0 1 71.5 60" />
        <g className="rs-vc-t rs-vc-t3">
          <path className="rs-vc-limb" strokeWidth="3.8" d="M71.5 60A6.5 6.5 0 0 1 84.5 60" />
          <g className="rs-vc-t rs-vc-t4">
            <path className="rs-vc-limb" strokeWidth="2.8" d="M84.5 60A3.5 3.5 0 0 1 77.5 60" />
          </g>
        </g>
      </g>

      {/* The two near-side limbs of the four. The elbow bends backward and the knee forward. The
          lower limbs lose their pigment in Translucent */}
      <path className="rs-vc-limb" strokeWidth="4.4" d="M40 63L45 71M62 64L57.5 71" />
      <path className="rs-vc-shin" d="M45 71L39 79M57.5 71L63 79" />

      {/* Torso. Laterally compressed (tall when seen from the side). It has vertical bands */}
      <g className="rs-vc-torso">
        <path
          className="rs-vc-body"
          d="M31 54C30 40 41 30 54 30C67 30 77 39 77 51C77 62 67 69 54 69C42 69 32 65 31 54Z"
        />
        <path className="rs-vc-band" d={STRIPES} />
        <path className="rs-vc-glow" d={STRIPES} />
      </g>

      {/* Head. It has a crest (casque) that rises high toward the back */}
      <path
        className="rs-vc-body"
        d="M20.5 54C22 48 26 42 30 37C33.5 29 36 19 39.5 13.5C40.6 11.8 43 11.8 44 13.8C47.5 20 50 31 49.5 43C48.5 55 42 62 33 62C27 62 22 59 20.5 54Z"
      />
      <path className="rs-vc-band" d={CREST} />
      <path className="rs-vc-glow" d={CREST} />
      {/* Unpigmented patches (Translucent). In Normal they are the same color as the body */}
      <path
        className="rs-vc-patch"
        d="M41 15C43 17.5 44 20.5 43.6 23C42 24 39.6 23.2 38.8 21C39.2 18.8 40 16.6 41 15ZM24 57.2C28 57.4 33 58.4 37 60.6C33 61.8 27 61 24 57.2Z"
      />
      <path className="rs-vc-mouth" d="M21.5 55.6L31.5 57" />

      {/* Eye. Wrapped in a cone-shaped eyelid, with the pupil showing through a small opening. Only
          the pupil travels around the rim of the eye */}
      <circle className="rs-vc-ring" cx="31" cy="46.5" r="7.4" />
      <circle className="rs-vc-body" cx="31" cy="46.5" r="6.1" />
      <circle className="rs-vc-pupil" cx="27.5" cy="46.5" r="2.1" />
    </g>

    {/* The branch and the feet that clasp it (the toes are split into two bundles). They do not
        move when the body rocks */}
    <rect className="rs-vc-branch" x="5" y="80" width="90" height="6" rx="3" />
    <path className="rs-vc-foot" d="M39 79L36 86M39 79L42.5 86M63 79L60 86M63 79L66.5 86" />
  </>
);

/**
 * Veiled chameleon spinner. You can pick a behavior (look around / tongue strike / colour
 * display) and a morph.
 */
export function VeiledChameleonSpinner(
  props: AnimalSpinnerProps<VeiledChameleonMorph, VeiledChameleonBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="veiled-chameleon"
      prefix="vc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
