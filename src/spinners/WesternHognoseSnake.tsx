import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// Western hognose snake (Heterodon nasicus). Spec: specs/010-western-hognose-snake/spec.md
//
// Seen from directly above. A short, stout body bent into an S; at the tip of the head the upturned
// snout (the rostral scale) sticks out as a small point.
// Behaviors: play dead (rolls belly-up from head to tail, mouth agape and tongue lolling) / hood
// bluff (flattens the neck and lunges with the mouth closed) / dig (sweeps the snout from side to
// side and throws sand).
// It has no eyelids, so it never blinks (the eyes stay open while it plays dead). No fangs, no
// rattle, no spectacle marking.
// Morphs: expressed as palette overrides. Only Anaconda also makes the dorsal blotches smaller and
// sparser.

/** Species metadata. */
export const WESTERN_HOGNOSE_SNAKE_INFO = {
  id: "western-hognose-snake",
  nameJa: "セイブシシバナヘビ",
  nameEn: "Western hognose snake",
  scientificName: "Heterodon nasicus",
  behaviors: [
    {
      id: "play-dead",
      nameJa: "死んだふりをする",
      nameEn: "Play dead",
      descriptionJa:
        "威嚇が効かないと、体をよじって仰向けになり、口を開けて舌を垂らし、動かなくなる。まぶたが無いので、眼は開いたまま。しばらくすると起き直る。",
      descriptionEn:
        "When bluffing fails it writhes, rolls onto its back and lies still with its mouth agape and tongue lolling. It has no eyelids, so the eyes stay open. After a while it rights itself.",
      cycleSeconds: 6,
    },
    {
      id: "hood-bluff",
      nameJa: "首を広げて威嚇する",
      nameEn: "Hood bluff",
      descriptionJa:
        "追い詰められると、首を平たく広げて大きな音で息を吐き、頭を突き出す。突き出すときも口は閉じたままで、噛みつかない（はったり）。",
      descriptionEn:
        "When cornered it flattens its neck into a hood, hisses loudly and lunges. The strikes are bluffs made with the mouth closed; it does not bite.",
      cycleSeconds: 4,
    },
    {
      id: "dig",
      nameJa: "鼻先で土を掘る",
      nameEn: "Dig with the snout",
      descriptionJa:
        "上へ反った鼻先を鋤のように使い、頭を左右に振って砂を掘る。砂に潜ったり、潜っているヒキガエルを掘り出したりする。",
      descriptionEn:
        "Uses its upturned snout as a spade, sweeping its head from side to side to dig into sand, to burrow or to unearth buried toads.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "anaconda", nameJa: "アナコンダ（コンダ）", nameEn: "Anaconda (Conda)" },
    { id: "arctic", nameJa: "アークティック", nameEn: "Arctic" },
    { id: "axanthic", nameJa: "アザンティック", nameEn: "Axanthic" },
  ],
  spec: "010-western-hognose-snake",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type WesternHognoseSnakeMorph = (typeof WESTERN_HOGNOSE_SNAKE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type WesternHognoseSnakeBehavior =
  (typeof WESTERN_HOGNOSE_SNAKE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "albino", "anaconda", "arctic", "axanthic"] as const;
const BEHAVIORS = ["play-dead", "hood-bluff", "dig"] as const;

const PALETTE: Palette<"body" | "blotch" | "belly" | "eye" | "mouth" | "tongue"> = {
  color: {
    body: "#c9a063",
    blotch: "#5a4028",
    belly: "#2d2622",
    eye: "#231a12",
    mouth: "#eeb0ae",
    tongue: "#b13a52",
  },
  mono: {
    body: "ink",
    blotch: "paper",
    belly: "paper",
    eye: "paper",
    mouth: "paper",
    tongue: "ink",
  },
  primary: "body",
  secondary: "blotch",
  morphs: {
    // Produces no black pigment (melanin). Orange blotches on a pale yellow-orange ground. The
    // eyes are red, and the belly is not black either.
    albino: {
      color: {
        body: "#f0c284",
        blotch: "#e07f33",
        belly: "#fff1dc",
        eye: "#d6455c",
        tongue: "#e2708b",
      },
    },
    // Fewer blotches (same colors as Normal; the blotches are thinned out in the CSS under
    // rs-wh-m-anaconda).
    anaconda: {},
    // High contrast: darker blotches on a lighter ground.
    arctic: { color: { body: "#cdc8be", blotch: "#3f3531", belly: "#262220", eye: "#1c1917" } },
    // Less yellow pigment: dark gray blotches on a gray ground.
    axanthic: { color: { body: "#a3a19d", blotch: "#48474a", belly: "#232325", eye: "#19191b" } },
  },
};

// The center line of the body, from the neck (behind the head) to the base of the tail: an S with
// two bends. Its length is normalized to 100 with pathLength.
const SPINE = "M58 18H36A16 16 0 0 0 36 50H62A16 16 0 0 1 62 82H44";
// The same line starting behind the neck: the row of dorsal blotches is a dashed line on it.
const BACK = "M37.5 18H36A16 16 0 0 0 36 50H62A16 16 0 0 1 62 82H44";
// The tail: short, tapering to a fine point.
const TAIL = "M46 73C36 73.2 24 77 13 84.5C24 88 36 90.9 46 91Z";

// Swapping back and belly (rs-wh-roll): on the center line lie a line in the body color (hiding the
// dorsal blotches) and a line in the belly color; their dash offset goes 105 → 0 → -105. The belly
// appears from head to tail and the back returns in the same direction (the dash period is 210, so
// nothing jumps at the seam; at rest the dash is clear of both ends of the line).
// Head and neck (rs-wh-f): a dorsal side (rs-wh-d = the neck that can spread + the head seen from
// above) and a ventral side (rs-wh-v = the belly of the neck + a profile with the mouth open) are
// stacked and flipped about the body axis (scaleY). The ventral side is squashed away by default
// (the artwork without animation = lying on its belly with the mouth closed).
// Neck (rs-wh-hood): squashed to the width of the body by default, spread only in "hood bluff".
// Sand grains (rs-wh-grain): hidden by default, thrown only in "dig".
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-wh-body{fill:var(--rs-body)}
.rs-wh-blotch{fill:var(--rs-blotch)}
.rs-wh-belly{fill:var(--rs-belly)}
.rs-wh-eye{fill:var(--rs-eye)}
.rs-wh-mouth{fill:var(--rs-mouth)}
.rs-wh-ln{fill:none;stroke:var(--rs-body);stroke-width:18}
.rs-wh-bl{fill:none;stroke:var(--rs-blotch);stroke-width:10.5;stroke-dasharray:6 6.5}
.rs-wh-tb{fill:none;stroke:var(--rs-blotch);stroke-width:3.4}
.rs-wh-m-anaconda .rs-wh-bl{stroke-width:6;stroke-dasharray:4 21;stroke-dashoffset:-6}
.rs-wh-m-anaconda .rs-wh-tb,.rs-wh-m-anaconda .rs-wh-nx{opacity:0}
.rs-wh-roll{fill:none;stroke-dasharray:101 109;stroke-dashoffset:105px}
.rs-wh-cv{stroke:var(--rs-body);stroke-width:13}
.rs-wh-bs{stroke:var(--rs-belly);stroke-width:8.5}
.rs-wh-tu{opacity:0}
.rs-wh-all{transform-origin:50px 50px}
.rs-wh-f{transform-origin:50px 18px}
.rs-wh-hood{transform-origin:60px 18px;transform:scaleY(.58)}
.rs-wh-d{transform-origin:68px 18px}
.rs-wh-v{transform-origin:68px 18px;transform:scaleY(0)}
.rs-wh-hd{transform-origin:70px 18px}
.rs-wh-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transform-origin:79px 15.5px}
.rs-wh-grain{fill:var(--rs-body);opacity:0}
.rs-wh-b-play-dead .rs-wh-all{animation:rs-wh-writhe calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-d{animation:rs-wh-over calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-v{animation:rs-wh-under calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-roll{animation:rs-wh-roll calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-tu{animation:rs-wh-tail calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-tongue{animation:rs-wh-loll calc(6s / var(--rs-speed)) ease-out infinite}
.rs-wh-b-hood-bluff .rs-wh-hood{animation:rs-wh-hood calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-hood-bluff .rs-wh-hd{animation:rs-wh-flat calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-hood-bluff .rs-wh-f{animation:rs-wh-strike calc(4s / var(--rs-speed)) ease-out infinite}
.rs-wh-b-dig .rs-wh-f{animation:rs-wh-dig calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-dig .rs-wh-hd{animation:rs-wh-sweep calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-dig .rs-wh-grain{animation:rs-wh-toss calc(1s / var(--rs-speed)) ease-out infinite}
.rs-wh-b-dig .rs-wh-g2{animation-delay:calc(-.5s / var(--rs-speed))}
@keyframes rs-wh-writhe{0%,2%,16%,100%{transform:rotate(0deg)}5.5%,12.5%{transform:rotate(-4.5deg)}9%{transform:rotate(4.5deg)}}
@keyframes rs-wh-over{0%,16%,74%,100%{transform:scaleY(1)}20%,70%{transform:scaleY(0)}}
@keyframes rs-wh-under{0%,20%,70%,100%{transform:scaleY(0)}24%,66%{transform:scaleY(1)}}
@keyframes rs-wh-roll{0%,22%{stroke-dashoffset:105px}36%,70%{stroke-dashoffset:0px}84%,100%{stroke-dashoffset:-105px}}
@keyframes rs-wh-tail{0%,35%,84%,100%{opacity:0}36%,83%{opacity:1}}
@keyframes rs-wh-loll{0%,26%,66%,100%{transform:scaleX(0)}32%,62%{transform:scaleX(1)}}
@keyframes rs-wh-hood{0%,4%,98%,100%{transform:scaleY(.58)}14%,26%,38%,88%{transform:scaleY(1)}20%,32%{transform:scaleY(.86)}}
@keyframes rs-wh-flat{0%,4%,98%,100%{transform:scaleY(1)}14%,88%{transform:scaleY(1.14)}}
@keyframes rs-wh-strike{0%,40%,58%,60%,78%,100%{transform:translateX(0)}44%,64%{transform:translateX(-2.5px)}48%,68%{transform:translateX(6px)}}
@keyframes rs-wh-dig{0%,100%{transform:translateX(0) rotate(-5deg)}25%,75%{transform:translateX(1.5px) rotate(5deg)}50%{transform:translateX(3px) rotate(-5deg)}}
@keyframes rs-wh-sweep{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes rs-wh-toss{0%{opacity:0;transform:translate(-2px,3px)}12%{opacity:1}50%,100%{opacity:0;transform:translate(4px,-3px)}}
`;

const ART = (
  <g className="rs-wh-all">
    {/* Tail and body. The tail ends in a fine point (no rattle) */}
    <path className="rs-wh-body" d={TAIL} />
    <path className="rs-wh-ln" d={SPINE} pathLength={100} />

    {/* Dorsal blotches: dark, squarish, in a row from the neck to the tail */}
    <path className="rs-wh-bl" d={BACK} />
    <path className="rs-wh-tb" d="M38.5 77V87.4M31 78.5V86.4M24 80.4V85.6" />

    {/* The side seen when belly-up: the body color hides the dorsal blotches and the belly band
        lies on top of it (from head to tail) */}
    <path className="rs-wh-roll rs-wh-cv" d={SPINE} pathLength={100} />
    <path className="rs-wh-roll rs-wh-bs" d={SPINE} pathLength={100} />
    <g className="rs-wh-tu">
      <path className="rs-wh-body" d={TAIL} />
      <path className="rs-wh-belly" d="M47 77.75C37 78 26 81 17 84.5C26 86.2 37 86.3 47 86.25Z" />
    </g>

    {/* Sand grains thrown while digging (on either side of the snout) */}
    <g className="rs-wh-grain">
      <circle cx="89.5" cy="8" r="1.5" />
      <circle cx="92" cy="10" r="1.1" />
      <circle cx="87.5" cy="5.5" r="1" />
    </g>
    <g transform="translate(0 36) scale(1 -1)">
      <g className="rs-wh-grain rs-wh-g2">
        <circle cx="89.5" cy="8" r="1.5" />
        <circle cx="92" cy="10" r="1.1" />
        <circle cx="87.5" cy="5.5" r="1" />
      </g>
    </g>

    {/* Head and neck (it faces +x) */}
    <g className="rs-wh-f">
      <path className="rs-wh-body" d="M48 9H72V27H48Z" />

      {/* Dorsal side: the neck that can spread, and the head seen from above */}
      <g className="rs-wh-d">
        <g className="rs-wh-hood">
          <path
            className="rs-wh-body"
            d="M40 18C44 9.5 53 2.5 62 2.5C69 2.5 72 9.5 73 18C72 26.5 69 33.5 62 33.5C53 33.5 44 26.5 40 18Z"
          />
          <ellipse className="rs-wh-blotch rs-wh-nx" cx="47.5" cy="18" rx="2.7" ry="7.5" />
          <ellipse className="rs-wh-blotch" cx="56" cy="18" rx="2.7" ry="9.5" />
          <ellipse className="rs-wh-blotch rs-wh-nx" cx="64.5" cy="18" rx="2.7" ry="9.5" />
        </g>
        {/* The head is about as wide as the neck. At its tip the upturned snout sticks out as a
            small point. The mouth is closed */}
        <g className="rs-wh-hd">
          <path
            className="rs-wh-body"
            d="M68 8.8C73 7.2 80 8.3 83 12.4C84.1 13.9 84.5 14.8 85.3 15.4L89.2 18L85.3 20.6C84.5 21.2 84.1 22.1 83 23.6C80 27.7 73 28.8 68 27.2Z"
          />
          <path className="rs-wh-blotch" d="M74.6 12H77.2V24H74.6Z" />
          <circle className="rs-wh-eye" cx="80" cy="12.2" r="1.8" />
          <circle className="rs-wh-eye" cx="80" cy="23.8" r="1.8" />
        </g>
      </g>

      {/* Ventral side: the belly of the neck and the head lying on its side in profile (back
          down). The mouth gapes and the tongue lolls. The eye stays open */}
      <g className="rs-wh-v">
        <path className="rs-wh-belly" d="M47 13.75H67L71.5 18L67 22.25H47Z" />
        <path className="rs-wh-mouth" d="M72 17.5L86 7L86.6 22.8Z" />
        <path className="rs-wh-body" d="M70 9L84.8 4.2L86 7L72 17.5H70Z" />
        <path
          className="rs-wh-body"
          d="M70 27C76 28 81 27.6 84.2 26L88.8 28.2L86.6 22.8L72 17.5H70Z"
        />
        <circle className="rs-wh-eye" cx="80.6" cy="24.3" r="1.7" />
        <path className="rs-wh-tongue" d="M79 15.5Q86 12.5 91 15.5L93.4 14.3M91 15.5L92.8 17.5" />
      </g>
    </g>
  </g>
);

/**
 * Western hognose snake spinner. A behavior (play dead / hood bluff / dig with the snout) and a
 * morph can be chosen.
 */
export function WesternHognoseSnakeSpinner(
  props: ReptileSpinnerProps<WesternHognoseSnakeMorph, WesternHognoseSnakeBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="western-hognose-snake"
      prefix="wh"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
