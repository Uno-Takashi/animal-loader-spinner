import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Crested gecko (Correlophus ciliatus). Spec: specs/008-crested-gecko/spec.md
//
// Clinging upright to a trunk, head up, seen directly from the side. The crest of eyelash-like
// projections stands above the eye, runs back over the head and continues, smaller, down the
// back. The toes are wide and spread (adhesive toe pads), and the tip of the tail hooks around the
// trunk (the tail tip has an adhesive pad too).
// It has no eyelids, so there are no eyelid elements and no blinking motion.
// Behaviors: eye lick / leap from trunk to trunk and back (the view follows the body, so it is the
// trunks that move).
// Morphs: a ground color plus pattern elements that are hidden by default and shown under the
// morph's class.

/** Species metadata. */
export const CRESTED_GECKO_INFO = {
  id: "crested-gecko",
  group: "reptiles",
  nameJa: "クレステッドゲッコー",
  nameEn: "Crested gecko",
  scientificName: "Correlophus ciliatus",
  behaviors: [
    {
      id: "eye-lick",
      nameJa: "舌で眼を舐める",
      nameEn: "Eye lick",
      descriptionJa:
        "まぶたが無く、眼は透明な鱗に覆われている。まばたきの代わりに、舌を伸ばして眼の表面を舐め、汚れを拭って潤す。",
      descriptionEn:
        "It has no eyelids; a clear scale covers each eye. Instead of blinking, it reaches out its tongue and licks the eye to keep it clean and moist.",
      cycleSeconds: 4,
    },
    {
      id: "leap",
      nameJa: "跳び移る",
      nameEn: "Leap",
      descriptionJa:
        "樹上で暮らし、枝から枝へ跳び移る。後肢で踏み切り、前肢を前へ伸ばして飛ぶ。垂直な面にも、指の裏の細かい毛で貼り付いて着地できる。尾の先にも同じ毛がある。",
      descriptionEn:
        "An arboreal gecko that jumps from branch to branch. It pushes off with its hind limbs, reaches forward with its forelimbs, and can land even on a vertical surface, clinging to it with the adhesive pads under its toes. The tip of its tail has one too.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（パターンレス）", nameEn: "Normal (Patternless)" },
    { id: "tiger", nameJa: "タイガー", nameEn: "Tiger" },
    { id: "flame", nameJa: "フレイム", nameEn: "Flame" },
    { id: "harlequin", nameJa: "ハーレクイン", nameEn: "Harlequin" },
    { id: "pinstripe", nameJa: "ピンストライプ", nameEn: "Pinstripe" },
    { id: "dalmatian", nameJa: "ダルメシアン", nameEn: "Dalmatian" },
  ],
  spec: "008-crested-gecko",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CrestedGeckoMorph = (typeof CRESTED_GECKO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CrestedGeckoBehavior = (typeof CRESTED_GECKO_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "tiger", "flame", "harlequin", "pinstripe", "dalmatian"] as const;
const BEHAVIORS = ["eye-lick", "leap"] as const;

// `spot` is the color of the pattern. Normal shows no pattern, so nothing is cut out in mono
// either (the default assignment is ink; only the morphs with a pattern make it paper).
const PALETTE: Palette<"body" | "spot" | "eye" | "tongue" | "trunk"> = {
  color: { body: "#cf9552", spot: "#f5e3b5", eye: "#3b2516", tongue: "#e58a9b", trunk: "#7d5a3c" },
  mono: { body: "ink", spot: "ink", eye: "paper", tongue: "ink", trunk: "ink" },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Thin dark stripes on a pale yellowish-tan ground.
    tiger: { color: { body: "#d6b35c", spot: "#96602f" }, mono: { spot: "paper" } },
    // An orange ground. Only the top of the head and the back are cream.
    flame: { color: { body: "#d9783a" }, mono: { spot: "paper" } },
    // A dark reddish-brown ground. Cream on the flanks and the limbs as well as the back.
    harlequin: { color: { body: "#99402e" }, mono: { spot: "paper" } },
    // A grayish-brown ground. A thin cream line along the edge of the back.
    pinstripe: { color: { body: "#9c8466", spot: "#f3e6c4" }, mono: { spot: "paper" } },
    // Black spots on a pale orange ground.
    dalmatian: { color: { body: "#e8a878", spot: "#2e221b" }, mono: { spot: "paper" } },
  },
};

// No expressions are embedded in the CSS (with a `${…}`, the consumer's bundler cannot drop the
// CSS of unused species).
// Tongue: retracted by default (the artwork without animation = the rest pose) and extended only
//   in the "eye lick" behavior. It leaves the tip of the mouth, loops up in front of the snout
//   and its tip sweeps across the eye (rs-cg-lick). The head lifts a little while it licks.
//   Every frame of rs-cg-lick writes both functions (scale and rotate), the hidden ones too, so
//   each step is interpolated function by function.
// The artwork is drawn lying down, head to the right, and one group stands it up (the rotate in ART).
//   What turns inside that group (head, limbs, tail) is written in the lying coordinates; the body
//   as a whole (rs-cg-geck) and the trunks are in the coordinates of the frame.
// Leap: twice per cycle, to the trunk on the left and back. The view follows the body, which stays
//   in the middle: the trunk it leaves (rs-cg-tr-a) slides out of the frame, and the next one
//   (rs-cg-tr-b) slides in. It turns to face the other way as it pushes off: scale(±1,1) narrows,
//   changes sign in one step (so it never becomes a line) and widens again. In the air the pose is
//   held, with the head about 35 degrees above the horizontal; the snout meets the trunk first, and the
//   body swings up against it.
// The limbs and the tail segments turn with the same keyframes by a per-part angle (--rs-cg-a),
//   once per leap: the limbs stretch forward and backward in the air, and the tail swings off the
//   trunk before the feet leave it and hooks around the next one after the landing.
const CSS = `
.rs-cg-body{fill:var(--rs-body)}
.rs-cg-eye{fill:var(--rs-eye)}
.rs-cg-trunk{fill:var(--rs-trunk)}
.rs-cg-limb,.rs-cg-toe,.rs-cg-tail{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-cg-limb{stroke-width:4.8}
.rs-cg-toe{stroke-width:2.5}
.rs-cg-mouth{fill:none;stroke:var(--rs-eye);stroke-width:.9;stroke-linecap:round}
.rs-cg-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:2.6;stroke-linecap:round;transform-origin:91px 52.4px;transform:scale(0)}
.rs-cg-dor{fill:var(--rs-spot);opacity:0}
.rs-cg-pin,.rs-cg-har,.rs-cg-dot,.rs-cg-tig{fill:none;stroke:var(--rs-spot);stroke-linecap:round;opacity:0}
.rs-cg-pin{stroke-width:1.5}
.rs-cg-har{stroke-width:2.8}
.rs-cg-dot{stroke-width:2.1}
.rs-cg-tig{stroke-width:1.8}
.rs-cg-m-tiger .rs-cg-tig,.rs-cg-m-flame .rs-cg-dor,.rs-cg-m-harlequin .rs-cg-dor,.rs-cg-m-harlequin .rs-cg-har,.rs-cg-m-pinstripe .rs-cg-pin,.rs-cg-m-dalmatian .rs-cg-dot{opacity:1}
.rs-cg-geck{transform-origin:50px 50px}
.rs-cg-head{transform-origin:66px 49px}
.rs-cg-fl{transform-origin:61px 55.5px;--rs-cg-a:-46deg}
.rs-cg-hl{transform-origin:38.5px 55px;--rs-cg-a:46deg}
.rs-cg-t1{transform-origin:36px 52px;--rs-cg-a:34deg}
.rs-cg-t2{transform-origin:15.5px 59px;--rs-cg-a:-10deg}
.rs-cg-t3{transform-origin:12.6px 73px;--rs-cg-a:-10deg}
.rs-cg-tr-b{transform:translateX(-60px)}
.rs-cg-torso{transform-origin:50px 61px;animation:rs-cg-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-cg-b-eye-lick .rs-cg-tongue{animation:rs-cg-lick calc(4s / var(--rs-speed)) linear infinite}
.rs-cg-b-eye-lick .rs-cg-head{animation:rs-cg-tilt calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cg-b-leap .rs-cg-geck{animation:rs-cg-jump calc(4s / var(--rs-speed)) linear infinite}
.rs-cg-b-leap .rs-cg-leg{animation:rs-cg-kick calc(2s / var(--rs-speed)) linear infinite}
.rs-cg-b-leap .rs-cg-t{animation:rs-cg-free calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-cg-b-leap .rs-cg-tr-a{animation:rs-cg-go calc(4s / var(--rs-speed)) linear infinite}
.rs-cg-b-leap .rs-cg-tr-b{animation:rs-cg-come calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-cg-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.035)}}
@keyframes rs-cg-lick{0%,12%,34%,58%,80%,100%{transform:scale(0) rotate(0deg)}17%,29%,63%,75%{transform:scale(1) rotate(8deg)}23%,69%{transform:scale(1) rotate(-8deg)}}
@keyframes rs-cg-tilt{0%,10%,36%,56%,82%,100%{transform:rotate(0deg)}17%,29%,63%,75%{transform:rotate(-4deg)}}
@keyframes rs-cg-jump{0%,13%,89%,100%{transform:translate(0px,0px) rotate(0deg) scale(1,1)}17%{transform:translate(1px,1px) rotate(3deg) scale(.92,1.03)}20%{transform:translate(-1px,-1px) rotate(-20deg) scale(.4,1)}20.01%{transform:translate(-1px,-1px) rotate(-20deg) scale(-.4,1)}24%{transform:translate(0px,-3px) rotate(-55deg) scale(-1,1)}28%{transform:translate(0px,-5px) rotate(-55deg) scale(-1,1)}31%{transform:translate(0px,-2px) rotate(-55deg) scale(-1,1)}35%{transform:translate(-1px,1px) rotate(0deg) scale(-.93,1.02)}39%,63%{transform:translate(0px,0px) rotate(0deg) scale(-1,1)}67%{transform:translate(-1px,1px) rotate(-3deg) scale(-.92,1.03)}70%{transform:translate(1px,-1px) rotate(20deg) scale(-.4,1)}70.01%{transform:translate(1px,-1px) rotate(20deg) scale(.4,1)}74%{transform:translate(0px,-3px) rotate(55deg) scale(1,1)}78%{transform:translate(0px,-5px) rotate(55deg) scale(1,1)}81%{transform:translate(0px,-2px) rotate(55deg) scale(1,1)}85%{transform:translate(1px,1px) rotate(0deg) scale(.93,1.02)}}
@keyframes rs-cg-kick{0%,36%,72%,100%{transform:rotate(0deg)}46%,62%{transform:rotate(var(--rs-cg-a))}}
@keyframes rs-cg-free{0%,20%,82%,100%{transform:rotate(0deg)}34%,64%{transform:rotate(var(--rs-cg-a))}}
@keyframes rs-cg-go{0%,19%,85%,100%{transform:translateX(0px)}24%{transform:translateX(24px)}31%,74%{transform:translateX(60px)}81%{transform:translateX(20px)}}
@keyframes rs-cg-come{0%,24%,81%,100%{transform:translateX(-60px)}31%{transform:translateX(-20px)}35%,69%{transform:translateX(0px)}74%{transform:translateX(-24px)}}
`;

const ART = (
  <>
    {/* Trunks. In the leap it goes from one to the other; at rest the second is outside the frame */}
    <rect className="rs-cg-trunk rs-cg-tr-a" x="63" y="3" width="6" height="94" rx="3" />
    <rect className="rs-cg-trunk rs-cg-tr-b" x="31" y="3" width="6" height="94" rx="3" />

    <g className="rs-cg-geck">
      {/* Stands the body up: (x, y) goes to (y - 5, 100 - x), the head up and the belly to the trunk */}
      <g transform="rotate(-90 47.5 52.5)">
        {/* Tail. One tail that tapers toward the tip; the tip hooks around the trunk. No crest */}
        <g className="rs-cg-t rs-cg-t1">
          <path className="rs-cg-tail" strokeWidth="7.4" d="M36 52C28.5 50.5 20.5 52.5 15.5 59" />
          <path className="rs-cg-har" d="M24 53h3" />
          <path className="rs-cg-dot" d="M27 52h.1M19.5 55.5h.1" />
          <path className="rs-cg-tig" d="M29 49.5L28.5 54M22 51.5L21 56.5" />
          <g className="rs-cg-t rs-cg-t2">
            <path
              className="rs-cg-tail"
              strokeWidth="5.4"
              d="M15.5 59C12.3 63.5 11.6 68.5 12.6 73"
            />
            <g className="rs-cg-t rs-cg-t3">
              <path
                className="rs-cg-tail"
                strokeWidth="3.6"
                d="M12.6 73C13.8 78.4 19.4 80.4 21.6 75.6"
              />
            </g>
          </g>
        </g>

        {/* Torso. The crest continues from the neck along the edge of the back as small points */}
        <g className="rs-cg-torso">
          <path
            className="rs-cg-body"
            d="M34 51C34 44.5 41 41 50 41C58 41 65 42 68 46C70 50.5 68.5 57 63 60C56 62.5 45 62.5 39 60.5C35.5 59 34 55.5 34 51ZM41 44L42.6 41L44.4 42L46.4 40L48.4 41.4L50.6 39.2L52.8 41.2L55.2 38.6L57.4 41.2L60 38.2L62 41.6L63 44Z"
          />
          {/* Patterns (shown per morph): the pale band on the back, the thin line along the edge
            of the back, the flank patches, the spots, the stripes */}
          <path
            className="rs-cg-dor"
            d="M37.5 47.5C40 44 45 42.4 50 42.2C57 42 63 42.6 66.5 45.5L64.5 48.5L61.5 46.5L58.5 49.5L55 46.8L51.5 49.6L48 47L44.5 50L41.5 47.6L39 50.2Z"
          />
          <path className="rs-cg-pin" d="M38 46.6C41 43.6 46 42.6 50 42.5C57 42.3 63 42.8 66 45" />
          <path className="rs-cg-har" d="M44 55h3M52.5 53.5h2.5M60 55h1.5" />
          <path
            className="rs-cg-dot"
            d="M42 50h.1M47 56.5h.1M50.5 47h.1M55 53h.1M60 48.5h.1M62.5 56h.1M40.5 56h.1"
          />
          <path
            className="rs-cg-tig"
            d="M41 44.5L39.5 54M47 42.5L46 56M53.5 42L53 57M60 42.5L60.5 56M65.5 45L66 53"
          />
        </g>

        {/* The two limbs on the near side. The toes are wide lines that spread (adhesive toe
          pads) */}
        <g className="rs-cg-leg rs-cg-hl">
          <path className="rs-cg-limb" d="M38.5 55L45.4 60.6L40 66.8" />
          <path
            className="rs-cg-toe"
            d="M40 66.8L35.4 67M40 66.8L37.4 70.8M40 66.8L42.2 71M40 66.8L44.6 67.2"
          />
          <path className="rs-cg-har" d="M45.4 60.6h.1" />
        </g>
        <g className="rs-cg-leg rs-cg-fl">
          <path className="rs-cg-limb" d="M61 55.5L56.6 62.4L62.6 66.8" />
          <path
            className="rs-cg-toe"
            d="M62.6 66.8L58 67.2M62.6 66.8L60.8 71M62.6 66.8L65.8 70.6M62.6 66.8L67.2 67"
          />
          <path className="rs-cg-har" d="M56.6 62.4h.1" />
        </g>

        {/* Head. A large wedge that narrows to the snout. The eyelash-like crest is tallest above
          the eye and runs back to the nape. No eyelids */}
        <g className="rs-cg-head">
          <path
            className="rs-cg-body"
            d="M64 45C64 40 67.5 37.5 72 37.5L78.5 37.5C82 37.6 84.6 39.4 87 41.6C89.6 44 92.4 46.4 92.8 49.4C93.1 52.2 91 53.7 88 54.3C82 55.6 75.5 57.2 70.2 56.7C66 56.2 64 51 64 45ZM64.5 43L65.4 38.2L67.4 34.8L68.8 38L70.8 33.2L72.8 37.5L75 31.8L77 37.4L79.4 31.4L81.2 37.6L83.4 33.6L84.4 39L86.4 37.8L86.5 42Z"
          />
          <path
            className="rs-cg-dor"
            d="M65.4 43.4C66.2 39.8 69 38.6 72.5 38.6L76.4 38.6L74.6 41.4L72.4 43.2L70 41.4L67.6 43.8Z"
          />
          <path className="rs-cg-pin" d="M65.6 42C67 39.4 70 38.6 74 38.7" />
          <path className="rs-cg-dot" d="M69 47h.1M74.5 51.5h.1M87 48h.1M68.5 53h.1" />
          <path className="rs-cg-mouth" d="M91.6 51.6Q84 53.8 77.6 52" />
          <circle className="rs-cg-eye" cx="79.5" cy="43.2" r="3.6" />
          {/* Tongue. Leaves the tip of the mouth and reaches the surface of the eye (shown only in
            the "eye lick" behavior) */}
          <path className="rs-cg-tongue" d="M91 52.4Q100 41 82.2 41.6" />
        </g>
      </g>
    </g>
  </>
);

/** Crested gecko spinner. You can pick a behavior (eye lick / leap) and a morph. */
export function CrestedGeckoSpinner(
  props: AnimalSpinnerProps<CrestedGeckoMorph, CrestedGeckoBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="crested-gecko"
      prefix="cg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
