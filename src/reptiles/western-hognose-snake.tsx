import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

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
  group: "reptiles",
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

// Rolling over is drawn as a turn about the long axis of the body, travelling from head to tail.
// Head and neck: the outline stays; what is drawn on the back (rs-wh-d: neck blotches, head band)
// slides to one edge and is squashed away there, while what is drawn on the underside (rs-wh-v: the
// belly of the neck; rs-wh-vh: the open mouth, the lower jaw, the tongue) slides in from the other
// edge. The head narrows to a point, so its underside is sheared about the tip of the snout instead
// of shifted (rs-wh-chin): it stays inside the outline all the way. While squashed away the
// underside is also transparent (a shape squashed to no height can still leave a hairline when the
// head is turned or widened by another behavior). The
// eyes sit on the sides of the head, so they stay: one crosses the head (rs-wh-e1 / rs-wh-e2) while
// the other passes around the edge. Halfway the head is seen from its side and is narrower
// (rs-wh-sq). Righting turns on in the same direction.
// Body: the full-width line (rs-wh-ln) has a gap that travels along it (rs-wh-pinch), leaving only
// the slightly narrower core (rs-wh-co, 86 % like the head) there: the stretch that is on its
// side. Behind that front the body
// color hides the dorsal blotches and the belly band shows (rs-wh-roll). The dash periods equal the
// distance each offset travels in a cycle, so nothing jumps at the seam.
// Tail (rs-wh-tq): narrows as the front reaches it and swaps to its belly side (rs-wh-tu).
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
.rs-wh-ln{fill:none;stroke:var(--rs-body);stroke-width:18;stroke-linecap:round;stroke-dasharray:100 16;stroke-dashoffset:116px}
.rs-wh-co{fill:none;stroke:var(--rs-body);stroke-width:15.5}
.rs-wh-bl{fill:none;stroke:var(--rs-blotch);stroke-width:10.5;stroke-dasharray:6 6.5}
.rs-wh-tb{fill:none;stroke:var(--rs-blotch);stroke-width:3.4}
.rs-wh-m-anaconda .rs-wh-bl{stroke-width:6;stroke-dasharray:4 21;stroke-dashoffset:-6}
.rs-wh-m-anaconda .rs-wh-tb,.rs-wh-m-anaconda .rs-wh-nx{opacity:0}
.rs-wh-roll{fill:none;stroke-dasharray:108 116;stroke-dashoffset:116px}
.rs-wh-cv{stroke:var(--rs-body);stroke-width:12}
.rs-wh-bs{stroke:var(--rs-belly);stroke-width:8.5}
.rs-wh-tu{opacity:0}
.rs-wh-tq{transform-origin:46px 82px}
.rs-wh-all{transform-origin:50px 50px}
.rs-wh-f{transform-origin:50px 18px}
.rs-wh-hood{transform-origin:60px 18px;transform:scaleY(.58)}
.rs-wh-d,.rs-wh-sq,.rs-wh-hd{transform-origin:70px 18px}
.rs-wh-v{transform-origin:70px 18px;transform:translateY(-9px) scaleY(0);opacity:0}
.rs-wh-vh{transform-origin:90px 18px;transform:skewY(26.6deg) scaleY(0);opacity:0}
.rs-wh-e1{transform-origin:80px 11.5px}
.rs-wh-e2{transform-origin:80px 24.5px}
.rs-wh-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transform-origin:79.6px 18px}
.rs-wh-grain{fill:var(--rs-body);opacity:0}
.rs-wh-b-play-dead .rs-wh-all{animation:rs-wh-writhe calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-d{animation:rs-wh-over calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-v{animation:rs-wh-under calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-vh{animation:rs-wh-chin calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-sq{animation:rs-wh-side calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-e1{animation:rs-wh-eye1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-e2{animation:rs-wh-eye2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-wh-b-play-dead .rs-wh-ln{animation:rs-wh-pinch calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-roll{animation:rs-wh-roll calc(6s / var(--rs-speed)) linear infinite}
.rs-wh-b-play-dead .rs-wh-tq{animation:rs-wh-thin calc(6s / var(--rs-speed)) ease-in-out infinite}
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
@keyframes rs-wh-over{0%,16%{transform:translateY(0) scaleY(1)}24%{transform:translateY(9px) scaleY(0)}66%{transform:translateY(-9px) scaleY(0)}74%,100%{transform:translateY(0) scaleY(1)}}
@keyframes rs-wh-under{0%,16%{transform:translateY(-9px) scaleY(0);opacity:0}17%,73%{opacity:1}24%,66%{transform:translateY(0) scaleY(1)}74%,100%{transform:translateY(9px) scaleY(0);opacity:0}}
@keyframes rs-wh-chin{0%,16%{transform:skewY(26.6deg) scaleY(0);opacity:0}17%,73%{opacity:1}24%,66%{transform:skewY(0deg) scaleY(1)}74%,100%{transform:skewY(-26.6deg) scaleY(0);opacity:0}}
@keyframes rs-wh-side{0%,16%,24%,66%,74%,100%{transform:scaleY(1)}20%,70%{transform:scaleY(.86)}}
@keyframes rs-wh-eye1{0%,16%{transform:translateY(0) scaleY(1)}24%,66%{transform:translateY(13px) scaleY(1)}68.5%{transform:translateY(14.2px) scaleY(0)}71.5%{transform:translateY(-1.2px) scaleY(0)}74%,100%{transform:translateY(0) scaleY(1)}}
@keyframes rs-wh-eye2{0%,16%{transform:translateY(0) scaleY(1)}18.5%{transform:translateY(1.2px) scaleY(0)}21.5%{transform:translateY(-14.2px) scaleY(0)}24%,66%{transform:translateY(-13px) scaleY(1)}74%,100%{transform:translateY(0) scaleY(1)}}
@keyframes rs-wh-pinch{0%,22%{stroke-dashoffset:116px}36%,70%{stroke-dashoffset:0px}84%,100%{stroke-dashoffset:-116px}}
@keyframes rs-wh-roll{0%,22%{stroke-dashoffset:116px}36%{stroke-dashoffset:0px}70%{stroke-dashoffset:8px}84%,100%{stroke-dashoffset:-108px}}
@keyframes rs-wh-thin{0%,33.4%,36%,81.4%,84%,100%{transform:scaleY(1)}34.8%,82.8%{transform:scaleY(.86)}}
@keyframes rs-wh-tail{0%,34.3%,83.3%,100%{opacity:0}35.3%,82.3%{opacity:1}}
@keyframes rs-wh-loll{0%,26%,66%,100%{transform:scale(0)}32%,62%{transform:scale(1)}}
@keyframes rs-wh-hood{0%,4%,98%,100%{transform:scaleY(.58)}14%,26%,38%,88%{transform:scaleY(1)}20%,32%{transform:scaleY(.86)}}
@keyframes rs-wh-flat{0%,4%,98%,100%{transform:scaleY(1)}14%,88%{transform:scaleY(1.14)}}
@keyframes rs-wh-strike{0%,40%,58%,60%,78%,100%{transform:translateX(0)}44%,64%{transform:translateX(-2.5px)}48%,68%{transform:translateX(6px)}}
@keyframes rs-wh-dig{0%,100%{transform:translateX(0) rotate(-5deg)}25%,75%{transform:translateX(1.5px) rotate(5deg)}50%{transform:translateX(3px) rotate(-5deg)}}
@keyframes rs-wh-sweep{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes rs-wh-toss{0%{opacity:0;transform:translate(-2px,3px)}12%{opacity:1}50%,100%{opacity:0;transform:translate(4px,-3px)}}
`;

const ART = (
  <g className="rs-wh-all">
    {/* Tail and body. The tail ends in a fine point (no rattle). The body is a narrower core under
        a full-width line */}
    <path className="rs-wh-body rs-wh-tq" d={TAIL} />
    <path className="rs-wh-co" d={SPINE} />
    <path className="rs-wh-ln" d={SPINE} pathLength={100} />

    {/* Dorsal blotches: dark, squarish, in a row from the neck to the tail */}
    <path className="rs-wh-bl" d={BACK} />

    {/* The side seen when belly-up: the body color hides the dorsal blotches and the belly band
        lies on top of it (from head to tail) */}
    <path className="rs-wh-roll rs-wh-cv" d={SPINE} pathLength={100} />
    <path className="rs-wh-roll rs-wh-bs" d={SPINE} pathLength={100} />
    <g className="rs-wh-tq">
      <path className="rs-wh-tb" d="M38.5 77V87.4M31 78.5V86.4M24 80.4V85.6" />
      <g className="rs-wh-tu">
        <path className="rs-wh-body" d={TAIL} />
        <path className="rs-wh-belly" d="M47 77.75C37 78 26 81 17 84.5C26 86.2 37 86.3 47 86.25Z" />
      </g>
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
      {/* The neck joins the body and the head. Its rear end is round, like the ends of the
          full-width line of the body */}
      <path className="rs-wh-body" d="M50 9H72.5V27H50A9 9 0 0 1 50 9Z" />

      {/* The back of the neck: it can spread. A long blotch on each side, blunt behind the head
          and tapering to a point toward the body (a streak, so that it is not taken for an eye or
          an eye spot), and a shorter blotch between them */}
      <g className="rs-wh-d">
        <g className="rs-wh-hood">
          <path
            className="rs-wh-body"
            d="M40 18C44 9.5 53 2.5 62 2.5C69 2.5 72 9.5 73 18C72 26.5 69 33.5 62 33.5C53 33.5 44 26.5 40 18Z"
          />
          <path
            className="rs-wh-blotch"
            d="M49 10.5C54 7 60 6 64 6C67.5 6 67.5 12 64 12C60 12 54 11.5 49 10.5ZM49 25.5C54 29 60 30 64 30C67.5 30 67.5 24 64 24C60 24 54 24.5 49 25.5Z"
          />
          <ellipse className="rs-wh-blotch rs-wh-nx" cx="47" cy="18" rx="3.6" ry="4.4" />
        </g>
      </g>
      {/* The underside of the neck: the end of the belly band, at the throat */}
      <path
        className="rs-wh-belly rs-wh-v"
        d="M40 13.75H68Q71.5 13.75 71.5 18Q71.5 22.25 68 22.25H40Z"
      />

      {/* The head: short and broad, barely wider than the neck, narrowing to the upturned snout,
          which shows from above as a point. The outline is the same from above and from below */}
      <g className="rs-wh-hd">
        <g className="rs-wh-sq">
          <path
            className="rs-wh-body"
            d="M66 10C69 9.4 71.5 7.7 74.5 7.7C78 7.7 82.5 9.6 85 13C86.3 14.9 87.6 16.5 90 18C87.6 19.5 86.3 21.1 85 23C82.5 26.4 78 28.3 74.5 28.3C71.5 28.3 69 26.6 66 26Z"
          />
          {/* From above: the dark band across the top, between the eyes, and a dark stripe behind
              each eye. The mouth is closed */}
          <g className="rs-wh-d">
            <path className="rs-wh-blotch" d="M77.4 13.6Q79 18 77.4 22.4H81Q82.6 18 81 13.6Z" />
            <path
              className="rs-wh-blotch"
              d="M77.8 10.2L73.8 9.1L73.6 10.7L77.6 11.8ZM77.8 25.8L73.8 26.9L73.6 25.3L77.6 24.2Z"
            />
          </g>
          {/* From below: the mouth gapes (the lining shows around the lower jaw, which is pulled
              back) and the tongue lolls out over the lip */}
          <g className="rs-wh-vh">
            <path
              className="rs-wh-mouth"
              d="M72 18C72 14.4 73.6 12.8 76 12.8C80.4 12.8 85 15 87.6 18C85 21 80.4 23.2 76 23.2C73.6 23.2 72 21.6 72 18Z"
            />
            <path
              className="rs-wh-body"
              d="M71.8 15.6C75 15.1 78 15.8 79.6 18C78 20.2 75 20.9 71.8 20.4Z"
            />
            <path
              className="rs-wh-tongue"
              d="M79.6 18Q85.6 17.8 88.4 13.4L91 12.6M88.4 13.4L88.2 10.6"
            />
          </g>
          {/* The eyes are on the sides of the head: seen from above and from below, always open */}
          <circle className="rs-wh-eye rs-wh-e1" cx="80" cy="11.5" r="1.5" />
          <circle className="rs-wh-eye rs-wh-e2" cx="80" cy="24.5" r="1.5" />
        </g>
      </g>
    </g>
  </g>
);

/**
 * Western hognose snake spinner. A behavior (play dead / hood bluff / dig with the snout) and a
 * morph can be chosen.
 */
export function WesternHognoseSnakeSpinner(
  props: AnimalSpinnerProps<WesternHognoseSnakeMorph, WesternHognoseSnakeBehavior>,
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
