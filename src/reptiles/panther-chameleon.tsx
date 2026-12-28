import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Panther chameleon (Furcifer pardalis). Spec: specs/014-panther-chameleon/spec.md
//
// An adult male perched on a branch, seen from the side (head to the right). A low crest (casque)
// that barely rises above the back, a snout ridge that juts out above the nose, a laterally
// compressed torso with vertical bars and a whitish stripe along the side, a spiral tail, and
// feet that clasp the branch.
// Behaviors: tongue strike (the eye searches while the body sways, then it locks forward, the body
// leans in, the tongue shoots out in an instant and is pulled back slowly) / excited colours (the
// skin brightens, blue bars turn whitish, red bars only brighten, and the torso inflates, as a male
// does on meeting a rival or a female) / sway and scan (the body rocks on the branch while the eye
// jumps between directions).
// Morphs: locales (the color forms of the males of one locality; not breeds). Only the colors
// differ.

/** Species metadata. */
export const PANTHER_CHAMELEON_INFO = {
  id: "panther-chameleon",
  group: "reptiles",
  nameJa: "パンサーカメレオン",
  nameEn: "Panther chameleon",
  scientificName: "Furcifer pardalis",
  behaviors: [
    {
      id: "tongue-strike",
      nameJa: "舌を撃ち出す",
      nameEn: "Tongue strike",
      descriptionJa:
        "眼で辺りを探ってから前に向け、身を乗り出して舌を一瞬で撃ち出し、獲物を捕る。舌を引き戻すのは、撃ち出すよりも遅い。",
      descriptionEn:
        "Searches with its eye, fixes it forward, leans in and fires its tongue in an instant to catch prey. Pulling the tongue back is slower than the shot.",
      cycleSeconds: 4,
    },
    {
      id: "excited-colour",
      nameJa: "興奮して体色が鮮やかになる",
      nameEn: "Excited colours",
      descriptionJa:
        "オスがほかのオスや受け入れ態勢のメスに出会ったときのように、体を膨らませながら体色を明るく鮮やかにし、青い帯を白っぽくする（赤い帯は明るくなるだけ）。実際には数分かけて起こり、元に戻る変化を、縮めて見せる。",
      descriptionEn:
        "Brightens its skin and turns its blue bars whitish (red bars only brighten) while puffing up its body, as an adult male does on meeting a rival male or a receptive female. The change, which really takes minutes and reverses, is shown sped up.",
      cycleSeconds: 4,
    },
    {
      id: "sway-scan",
      nameJa: "揺れながら見回す",
      nameEn: "Sway and scan",
      descriptionJa:
        "枝の上で体を前後に揺らしながら、頭を動かさずに眼だけをあちこちへ向けて周りを見る。",
      descriptionEn:
        "Rocks back and forth on the branch while its turret eye jumps from one direction to another and the head stays still.",
      cycleSeconds: 4,
    },
  ],
  // Locales: the color forms of adult males, named after their locality in Madagascar. They are
  // not breeds or genetic morphs.
  morphs: [
    { id: "ambilobe", nameJa: "アンビロベ", nameEn: "Ambilobe" },
    { id: "nosy-be", nameJa: "ノシベ", nameEn: "Nosy Be" },
    { id: "ambanja", nameJa: "アンバンジャ", nameEn: "Ambanja" },
    { id: "sambava", nameJa: "サンババ", nameEn: "Sambava" },
    { id: "tamatave", nameJa: "タマタブ", nameEn: "Tamatave" },
  ],
  spec: "014-panther-chameleon",
} as const satisfies SpeciesInfo;

/** Available morphs (locales). */
export type PantherChameleonMorph = (typeof PANTHER_CHAMELEON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PantherChameleonBehavior = (typeof PANTHER_CHAMELEON_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["ambilobe", "nosy-be", "ambanja", "sambava", "tamatave"] as const;
const BEHAVIORS = ["tongue-strike", "excited-colour", "sway-scan"] as const;

// glow is the body color when excited (always lighter than body). stripe is the whitish side
// stripe. shine is the color the bars turn when excited: blue and purple bars turn as whitish as
// the stripe, and red bars (Sambava, Tamatave) stay red and only brighten (red pigment does not
// whiten). In mono glow is ink and shine is paper, the same as body and bar, so nothing changes
// color.
const PALETTE: Palette<"body" | "bar" | "stripe" | "glow" | "shine" | "eye" | "branch" | "flesh"> =
  {
    color: {
      body: "#cf4630",
      bar: "#2f7ec6",
      stripe: "#eef0e4",
      glow: "#f5713f",
      shine: "#eef0e4",
      eye: "#2a1f1c",
      branch: "#8a623e",
      flesh: "#ec93a6",
    },
    mono: {
      body: "ink",
      bar: "paper",
      stripe: "paper",
      glow: "ink",
      shine: "paper",
      eye: "paper",
      branch: "ink",
      flesh: "ink",
    },
    primary: "body",
    secondary: "bar",
    morphs: {
      "nosy-be": { color: { body: "#2c9fb4", bar: "#2a62ad", glow: "#6fd6cb" } },
      ambanja: { color: { body: "#35a57e", bar: "#6b55b9", glow: "#a9d44c" } },
      sambava: { color: { body: "#4c9b3c", bar: "#c9452f", glow: "#e6c530", shine: "#ec5f40" } },
      tamatave: { color: { body: "#b3302b", bar: "#7c1d26", glow: "#e5503a", shine: "#a8262f" } },
    },
  };

// The speed multiplier (var(--rs-speed)) is written directly in the CSS. Interpolating a constant
// with `${…}` makes the bundler treat this string as "possibly having side effects", and the CSS
// stays even in the bundle of a consumer that does not use this species.
// Body rocking and leaning: skews about an axis at the height of the branch (the feet do not move
// from the branch). A negative angle leans toward the head (to the right).
// Tongue (the stalk and the pad at the tip): hidden inside the head by default (the artwork
// without animation = the rest pose) and shown only in the tongue strike.
// Excited colours: the fills and strokes in the body color go to the glow color, and the bars go
// to the shine color. They only ever get lighter.
const CSS = `
.rs-pc-body{fill:var(--rs-body)}
.rs-pc-limb{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-pc-bar{fill:none;stroke:var(--rs-bar);stroke-linecap:round}
.rs-pc-stripe{fill:none;stroke:var(--rs-stripe);stroke-width:2.6;stroke-linecap:round}
.rs-pc-pupil{fill:var(--rs-eye);transform-origin:67.5px 46.5px}
.rs-pc-mouth{fill:none;stroke:var(--rs-eye);stroke-width:.9;stroke-linecap:round}
.rs-pc-branch{fill:var(--rs-branch)}
.rs-pc-foot{fill:none;stroke:var(--rs-body);stroke-width:2.8;stroke-linecap:round}
.rs-pc-tongue{fill:none;stroke:var(--rs-flesh);stroke-width:2;transform-origin:77px 55.4px;transform:scaleX(0)}
.rs-pc-tip{fill:var(--rs-flesh);transform:translateX(-19px)}
.rs-pc-rock{transform-origin:50px 80px}
.rs-pc-torso{transform-origin:46px 51px}
.rs-pc-b-tongue-strike .rs-pc-pupil{animation:rs-pc-seek calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-tongue-strike .rs-pc-rock{animation:rs-pc-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-tongue-strike .rs-pc-tongue{animation:rs-pc-shoot calc(4s / var(--rs-speed)) linear infinite}
.rs-pc-b-tongue-strike .rs-pc-tip{animation:rs-pc-tip calc(4s / var(--rs-speed)) linear infinite}
.rs-pc-b-excited-colour .rs-pc-body{animation:rs-pc-fill calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-excited-colour .rs-pc-limb,.rs-pc-b-excited-colour .rs-pc-foot{animation:rs-pc-line calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-excited-colour .rs-pc-bar{animation:rs-pc-pale calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-excited-colour .rs-pc-torso{animation:rs-pc-puff calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-sway-scan .rs-pc-rock{animation:rs-pc-rock calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-pc-b-sway-scan .rs-pc-pupil{animation:rs-pc-scan calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-pc-seek{0%,6%,44%,100%{transform:rotate(0deg)}13%,22%{transform:rotate(-100deg)}30%,37%{transform:rotate(75deg)}}
@keyframes rs-pc-lean{0%,23%,46%,96%,100%{transform:skewX(0deg)}11%,35%{transform:skewX(3deg)}56%,84%{transform:skewX(-4deg)}}
@keyframes rs-pc-shoot{0%,62%,82%,100%{transform:scaleX(0)}64.5%,69%{transform:scaleX(1)}}
@keyframes rs-pc-tip{0%,62%,82%,100%{transform:translateX(-19px)}64.5%,69%{transform:translateX(0px)}}
@keyframes rs-pc-fill{0%,100%{fill:var(--rs-body)}35%,70%{fill:var(--rs-glow)}}
@keyframes rs-pc-line{0%,100%{stroke:var(--rs-body)}35%,70%{stroke:var(--rs-glow)}}
@keyframes rs-pc-pale{0%,100%{stroke:var(--rs-bar)}35%,70%{stroke:var(--rs-shine)}}
@keyframes rs-pc-puff{0%,100%{transform:scale(1)}35%,70%{transform:scale(1.03,1.16)}}
@keyframes rs-pc-rock{0%,100%{transform:skewX(4deg)}50%{transform:skewX(-4deg)}}
@keyframes rs-pc-scan{0%,12%,90%,100%{transform:rotate(0deg)}18%,34%{transform:rotate(-110deg)}40%,58%{transform:rotate(80deg)}64%,82%{transform:rotate(-45deg)}}
`;

const ART = (
  <>
    {/* Everything above the branch. Rocks and leans about an axis at the height of the branch */}
    <g className="rs-pc-rock">
      {/* Tongue. Kept inside the mouth: the stalk is squashed to nothing, and the thick pad at the
          tip stays round and is shifted behind the head */}
      <path className="rs-pc-tongue" d="M77 55.4H93" />
      <circle className="rs-pc-tip" cx="93.5" cy="55.4" r="2.7" />

      {/* Tail. A spiral with the tip coiled inward (prehensile; it is never shed) */}
      <path className="rs-pc-limb" strokeWidth="6.5" d="M27 46C20 41 7.5 45 7.5 60" />
      <path className="rs-pc-limb" strokeWidth="5" d="M7.5 60A10 10 0 0 0 27.5 60" />
      <path className="rs-pc-limb" strokeWidth="3.8" d="M27.5 60A6.5 6.5 0 0 0 14.5 60" />
      <path className="rs-pc-limb" strokeWidth="2.8" d="M14.5 60A3.5 3.5 0 0 0 21.5 60" />

      {/* The two near-side limbs of the four. The elbow bends backward and the knee forward */}
      <path className="rs-pc-limb" strokeWidth="4.4" d="M60 63L55 71L61 79M38 64L42.5 71L37 79" />

      {/* Torso. Laterally compressed (tall when seen from the side), with vertical bars */}
      <g className="rs-pc-torso">
        <path
          className="rs-pc-body"
          d="M69 54C70 42 59 33.5 46 33.5C33 33.5 23 41 23 52C23 62 33 69 46 69C58 69 68 65 69 54Z"
        />
        <path
          className="rs-pc-bar"
          strokeWidth="3.6"
          d="M30 41.5Q31.5 46 31 51M39.5 38Q41 45 40.5 53M49 38Q50.5 46 50 54.5M35.5 63L35 65.5M45 64.5L45 67"
        />
      </g>

      {/* Head. The crest (casque) is low, barely above the line of the back, and the ridge over
          the eye ends in a projection that juts out above the nose */}
      <path
        className="rs-pc-body"
        d="M85 49.4C80 45 74.5 39.6 68 36C64 33.2 60 30.2 56.5 29C54.2 28.4 52.8 30.2 53 33C51 40 50.5 46 51 52C52 58 58 62 67 62C73 62 77.8 60.4 79.8 56.8L79.2 54.2C79.8 53.4 80.4 52.9 81.4 52.6C83.2 52.4 84.6 51.4 85 49.4Z"
      />
      <path className="rs-pc-mouth" d="M79.4 55.4L69.5 57" />

      {/* Whitish stripe along the side, from behind the lip toward the hips */}
      <path className="rs-pc-stripe" d="M27.5 54Q45 61 63.5 59.6" />

      {/* Eye. A turret wrapped in the eyelid, with the pupil showing through a small opening. Only
          the pupil moves */}
      <circle className="rs-pc-bar" strokeWidth="1.3" cx="67.5" cy="46.5" r="5.6" />
      <circle className="rs-pc-body" cx="67.5" cy="46.5" r="5" />
      <circle className="rs-pc-pupil" cx="70.6" cy="46.5" r="1.9" />
    </g>

    {/* The branch and the feet that clasp it (the toes are split into two bundles). They do not
        move when the body rocks */}
    <rect className="rs-pc-branch" x="5" y="80" width="90" height="6" rx="3" />
    <path className="rs-pc-foot" d="M61 79L58 86M61 79L64.5 86M37 79L34 86M37 79L40 86" />
  </>
);

/**
 * Panther chameleon spinner. You can pick a behavior (tongue strike / excited colours / sway and
 * scan) and a morph (a locale).
 */
export function PantherChameleonSpinner(
  props: AnimalSpinnerProps<PantherChameleonMorph, PantherChameleonBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="panther-chameleon"
      prefix="pc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
