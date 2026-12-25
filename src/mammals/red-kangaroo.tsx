import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Red kangaroo (Osphranter rufus). Spec: specs/047-red-kangaroo/spec.md
//
// Seen from the side, facing right; while it travels the view follows it and the ground passes below.
// Behaviors: hop (both hind feet together, the tail held out behind) / tail walk (the tail is set down as a
// fifth leg while both hind legs swing forward) / forearm lick (cooling, standing on feet and tail).
// Morphs: the two natural colors, red and blue-grey. The outline is the same for both.

/** Species metadata. */
export const RED_KANGAROO_INFO = {
  id: "red-kangaroo",
  group: "mammals",
  nameJa: "アカカンガルー",
  nameEn: "Red kangaroo",
  scientificName: "Osphranter rufus",
  behaviors: [
    {
      id: "hop",
      nameJa: "ジャンプ",
      nameEn: "Hop",
      descriptionJa:
        "両方の後ろ足で同時に地面をけって、跳びながら進む。長いしっぽは後ろに伸ばし、体のつり合いをとる。",
      descriptionEn:
        "Travels in hops, pushing off with both hind feet at the same time. The long tail is stretched out behind and balances the body.",
      cycleSeconds: 2.2,
    },
    {
      id: "tail-walk",
      nameJa: "しっぽをついて歩く",
      nameEn: "Tail walk",
      descriptionJa:
        "ゆっくり進むときの歩き方。前足としっぽで体を支え、両方の後ろ足をそろえて前へ運ぶ。しっぽは5本目の足のように体を押し出す。",
      descriptionEn:
        "How it moves slowly: propped on its forelegs and tail, it swings both hind legs forward together. The tail pushes the body along like a fifth leg.",
      cycleSeconds: 2,
    },
    {
      id: "forearm-lick",
      nameJa: "前足をなめる",
      nameEn: "Forearm lick",
      descriptionJa: "暑いときに前足（前腕）をなめる。だ液が蒸発して、体の熱を逃がす。",
      descriptionEn:
        "Licks its forearms when it is hot. The saliva evaporates and carries heat away from the body.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "red", nameJa: "赤", nameEn: "Red" },
    { id: "blue-grey", nameJa: "青灰色", nameEn: "Blue-grey" },
  ],
  spec: "047-red-kangaroo",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RedKangarooMorph = (typeof RED_KANGAROO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedKangarooBehavior = (typeof RED_KANGAROO_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["red", "blue-grey"] as const;
const BEHAVIORS = ["hop", "tail-walk", "forearm-lick"] as const;

// far: the thigh and the arm of the far side, and the line of the mouth, which mono leaves out. leg: the whitish
// shank and foot, darker than the belly so that they hold on a white page; shin: those of the far side. line: the
// edge of the thigh. edge: only for mono, the line under the near foot that keeps it apart from the planted tail;
// it is shorter than the foot, so that the silhouette stays in one piece. dark: nose, paws, toes. stripe: the
// white mark from the corner of the mouth to the ear. The ground is there so that the height of a hop and the
// hold of a foot can be seen.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "far"
  | "leg"
  | "shin"
  | "line"
  | "edge"
  | "dark"
  | "stripe"
  | "ear"
  | "eye"
  | "tongue"
  | "ground"
> = {
  color: {
    body: "#b9653b",
    belly: "#ecd9c0",
    far: "#8f4a2c",
    leg: "#ddbc95",
    shin: "#b08a66",
    line: "#8a4527",
    edge: "transparent",
    dark: "#523d37",
    stripe: "#f7ecdd",
    ear: "#dba58c",
    eye: "#271812",
    tongue: "#e2848a",
    ground: "#c2a878",
  },
  mono: {
    body: "ink",
    belly: "ink",
    far: "ink",
    leg: "ink",
    shin: "ink",
    line: "paper",
    edge: "paper",
    dark: "ink",
    stripe: "paper",
    ear: "paper",
    eye: "paper",
    tongue: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    "blue-grey": {
      color: {
        body: "#8893a1",
        belly: "#efe9e1",
        far: "#68727f",
        leg: "#d3cdc6",
        shin: "#a39d98",
        line: "#5f6976",
        ear: "#cfa9a2",
      },
    },
  },
};

// The artwork stands on both feet and the tail; without motion it stays like that in every behavior.
// Trunk (k), neck (n), head (d), arm (u, e, w) and tail (t0 to tc) turn around the joint before them.
// A hind leg is built from the ground up: the ball of the foot (r) is placed, then heel (m), shank (s) and thigh
// (h) turn on it. A foot that carries weight can therefore keep exactly the speed of the ground, and what is
// rounded in the angles ends at the hip, inside the trunk.
// The tail is one piece drawn eight times, each smaller than the one before.
// Both legs, and both arms, are the same drawing with the same motion: a kangaroo moves them in pairs.
// The poses were solved from the timetable in the plan, so the angles are not round numbers.
const CSS = `
.rs-rk-f{fill:var(--rs-body)}
.rs-rk-far .rs-rk-f{fill:var(--rs-far)}
.rs-rk-lg{fill:var(--rs-leg)}
.rs-rk-far .rs-rk-lg{fill:var(--rs-shin)}
.rs-rk-be{fill:var(--rs-belly)}
.rs-rk-dk{fill:var(--rs-dark)}
.rs-rk-ln,.rs-rk-gr{fill:none;stroke-linecap:round}
.rs-rk-st{fill:var(--rs-stripe)}
.rs-rk-ln{stroke:var(--rs-line);stroke-width:1.3}
.rs-rk-ed{stroke:var(--rs-edge);stroke-width:2.6}
.rs-rk-mo{stroke:var(--rs-far)}
.rs-rk-far .rs-rk-ln{display:none}
.rs-rk-ea{fill:var(--rs-ear)}
.rs-rk-ey{fill:var(--rs-eye)}
.rs-rk-to{fill:var(--rs-tongue);transform-origin:80.6px 29px;transform:scaleY(0)}
.rs-rk-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:13 7 4 14}
.rs-rk-k{transform-origin:43px 62px}
.rs-rk-r,.rs-rk-m{transform-origin:56px 88.6px}
.rs-rk-s{transform-origin:42.5px 86.4px}
.rs-rk-h{transform-origin:54.5px 71.7px}
.rs-rk-n{transform-origin:57px 38px}
.rs-rk-d{transform-origin:63px 26px}
.rs-rk-q{transform-origin:60px 20px}
.rs-rk-u{transform-origin:60px 43px}
.rs-rk-e{transform-origin:57.5px 52px}
.rs-rk-w{transform-origin:65px 60px}
.rs-rk-t0{transform:rotate(137.9deg)}
.rs-rk-ta{transform:translateX(8.5px) rotate(2.6deg) scale(.86)}
.rs-rk-tb{transform:translateX(8.5px) rotate(10.4deg) scale(.86)}
.rs-rk-tc{transform:translateX(8.5px) rotate(7.4deg) scale(.86)}
.rs-rk-b-hop .rs-rk-z{transform:translateX(4px)}
.rs-rk-b-hop .rs-rk-gr{animation:rs-rk-pass calc(2.2s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-b{animation:rs-rk-hop-b calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-k{animation:rs-rk-hop-k calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-r{animation:rs-rk-hop-r calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-m{animation:rs-rk-hop-m calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-s{animation:rs-rk-hop-s calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-h{animation:rs-rk-hop-h calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-n{animation:rs-rk-hop-n calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-u{animation:rs-rk-hop-u calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-t0{animation:rs-rk-hop-t calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-ta{animation:rs-rk-hop-ta calc(1.1s / var(--rs-speed)) linear infinite}
.rs-rk-b-hop .rs-rk-tb{animation:rs-rk-hop-ta calc(1.1s / var(--rs-speed)) linear infinite;animation-delay:calc(-1.034s / var(--rs-speed))}
.rs-rk-b-hop .rs-rk-tc{animation:rs-rk-hop-ta calc(1.1s / var(--rs-speed)) linear infinite;animation-delay:calc(-.968s / var(--rs-speed))}
.rs-rk-b-tail-walk .rs-rk-b{animation:rs-rk-walk-b calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-k{animation:rs-rk-walk-k calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-r{animation:rs-rk-walk-r calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-m{animation:rs-rk-walk-m calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-s{animation:rs-rk-walk-s calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-h{animation:rs-rk-walk-h calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-d{animation:rs-rk-walk-d calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-u{animation:rs-rk-walk-u calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-e{animation:rs-rk-walk-f calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-w{animation:rs-rk-walk-w calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-t0{animation:rs-rk-walk-t calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-ta{animation:rs-rk-walk-ta calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-tb{animation:rs-rk-walk-tb calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-tail-walk .rs-rk-gr{animation:rs-rk-step calc(2s / var(--rs-speed)) linear infinite}
.rs-rk-b-forearm-lick .rs-rk-n{animation:rs-rk-lick-n calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rk-b-forearm-lick .rs-rk-d{animation:rs-rk-lick-d calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rk-b-forearm-lick .rs-rk-q{animation:rs-rk-lick-q calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rk-b-forearm-lick .rs-rk-to{animation:rs-rk-lick-to calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rk-b-forearm-lick .rs-rk-near .rs-rk-u{animation:rs-rk-lick-u calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rk-b-forearm-lick .rs-rk-near .rs-rk-w{animation:rs-rk-lick-w calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rk-step{0%{stroke-dashoffset:0}100%{stroke-dashoffset:38}}
@keyframes rs-rk-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:152}}
@keyframes rs-rk-hop-r{0%,100%{transform:translate(-4px,0) rotate(0)}23%{transform:translate(-21.2px,-.2px) rotate(2deg)}26%{transform:translate(-22.9px,-1.8px) rotate(9deg)}30%{transform:translate(-25.5px,-5.1px) rotate(24deg)}35%{transform:translate(-30px,-10px) rotate(54deg)}42%{transform:translate(-41px,-13px) rotate(107deg)}47%{transform:translate(-44px,-13px) rotate(120deg)}50%{transform:translate(-43px,-13px) rotate(121deg)}56%{transform:translate(-40px,-13px) rotate(115deg)}60%{transform:translate(-33px,-15px) rotate(98deg)}70%{transform:translate(-11px,-16px) rotate(44deg)}78%{transform:translate(1px,-18px) rotate(21deg)}82%{transform:translate(2px,-17px) rotate(12deg)}94%{transform:translate(1px,-4px) rotate(-6deg)}}
@keyframes rs-rk-hop-m{0%,100%{transform:rotate(24deg)}11%{transform:rotate(19deg)}26%{transform:rotate(32deg)}39%{transform:rotate(1deg)}81%{transform:rotate(6deg)}88%{transform:rotate(22deg)}}
@keyframes rs-rk-hop-s{0%,100%{transform:rotate(-18deg)}14%{transform:rotate(21deg)}34%{transform:rotate(-1deg)}48%{transform:rotate(-80deg)}55%{transform:rotate(-82deg)}67%{transform:rotate(-29deg)}96%{transform:rotate(-21deg)}}
@keyframes rs-rk-hop-h{0%,100%{transform:rotate(-3deg)}14%{transform:rotate(-17deg)}21%{transform:rotate(1deg)}44%{transform:rotate(3deg)}48%{transform:rotate(18deg)}54%{transform:rotate(15deg)}67%{transform:rotate(-27deg)}82%{transform:rotate(-29deg)}96%{transform:rotate(0)}}
@keyframes rs-rk-hop-k{0%,100%{transform:rotate(33deg)}14%{transform:rotate(37deg)}31%{transform:rotate(28deg)}}
@keyframes rs-rk-hop-t{0%,100%{transform:rotate(135deg)}13%{transform:rotate(129deg)}35%{transform:rotate(145deg)}60%{transform:rotate(153deg)}}
@keyframes rs-rk-hop-ta{0%,100%{transform:translateX(8.5px) rotate(-2deg) scale(.86)}21%{transform:translateX(8.5px) rotate(-3deg) scale(.86)}41%,67%{transform:translateX(8.5px) rotate(4deg) scale(.86)}88%{transform:translateX(8.5px) rotate(-1deg) scale(.86)}}
@keyframes rs-rk-hop-n{0%,100%{transform:rotate(-29deg)}15%{transform:rotate(-30deg)}57%{transform:rotate(-24deg)}}
@keyframes rs-rk-hop-u{0%,100%{transform:rotate(-34deg)}21%{transform:rotate(-40deg)}59%{transform:rotate(-18deg)}73%{transform:rotate(-21deg)}}
@keyframes rs-rk-hop-b{0%,100%{transform:translateY(-4.5px);animation-timing-function:ease-out}15%{transform:translateY(3.1px);animation-timing-function:ease-in}30%{transform:translateY(-4.5px);animation-timing-function:ease-out}65%{transform:translateY(-18.5px);animation-timing-function:ease-in}}
@keyframes rs-rk-walk-r{0%,100%{transform:translate(-10.8px,0) rotate(0)}21%{transform:translate(-18.8px,-.1px) rotate(2deg)}27%{transform:translate(-21.1px,-2.5px) rotate(12deg)}28%{transform:translate(-21.2px,-3px) rotate(14deg)}34%{transform:translate(-18px,-8px) rotate(33deg)}45%{transform:translate(1px,-6px) rotate(11deg)}54%{transform:translate(6.5px,-.2px) rotate(-1deg)}55%{transform:translate(6.3px,0) rotate(0)}}
@keyframes rs-rk-walk-m{0%,100%{transform:rotate(12deg)}23%{transform:rotate(36deg)}37%{transform:rotate(6deg)}49%{transform:rotate(13deg)}55%,83%{transform:rotate(0)}}
@keyframes rs-rk-walk-s{0%,100%{transform:rotate(16deg)}24%{transform:rotate(12deg)}35%{transform:rotate(24deg)}47%{transform:rotate(-22deg)}92%{transform:rotate(14deg)}}
@keyframes rs-rk-walk-h{0%,100%{transform:rotate(-6deg)}29%{transform:rotate(-17deg)}34%{transform:rotate(-40deg)}42%{transform:rotate(-45deg)}49%{transform:rotate(-28deg)}54%{transform:rotate(4deg)}}
@keyframes rs-rk-walk-b{0%,80%,100%{transform:translateY(1px)}14%{transform:translateY(1.6px)}45%{transform:translateY(-1.4px)}}
@keyframes rs-rk-walk-k{0%,62%,100%{transform:rotate(65deg)}30%{transform:rotate(63deg)}82%{transform:rotate(59deg)}}
@keyframes rs-rk-walk-t{0%,100%{transform:rotate(71deg)}18%,59%{transform:rotate(21deg)}27%{transform:rotate(-20deg)}43%{transform:rotate(3deg)}70%{transform:rotate(37deg)}86%{transform:rotate(85deg)}}
@keyframes rs-rk-walk-ta{0%,86%,100%{transform:translateX(8.5px) rotate(1.4deg) scale(.86)}27%{transform:translateX(8.5px) rotate(28.9deg) scale(.86)}46%{transform:translateX(8.5px) rotate(20.3deg) scale(.86)}71%{transform:translateX(8.5px) rotate(13.2deg) scale(.86)}}
@keyframes rs-rk-walk-tb{0%,100%{transform:translateX(8.5px) rotate(13.2deg) scale(.86)}9%{transform:translateX(8.5px) rotate(19deg) scale(.86)}45%{transform:translateX(8.5px) rotate(17.9deg) scale(.86)}93%{transform:translateX(8.5px) rotate(8.3deg) scale(.86)}}
@keyframes rs-rk-walk-d{0%,100%{transform:rotate(-39deg)}28%{transform:rotate(-32deg)}87%{transform:rotate(-42deg)}}
@keyframes rs-rk-walk-u{0%,100%{transform:rotate(-93deg)}15%{transform:rotate(-57deg)}27%{transform:rotate(-41deg)}54%{transform:rotate(-34deg)}62%{transform:rotate(-39deg)}74%{transform:rotate(12deg)}79%{transform:rotate(9deg)}96%{transform:rotate(-90deg)}}
@keyframes rs-rk-walk-f{0%,97%,100%{transform:rotate(14deg)}9%{transform:rotate(-11deg)}16%{transform:rotate(-20deg)}26%{transform:rotate(-16deg)}57%{transform:rotate(32deg)}61%,62%{transform:rotate(51deg)}74%{transform:rotate(-78deg)}77%{transform:rotate(-83deg)}}
@keyframes rs-rk-walk-w{0%,100%{transform:rotate(-32deg)}12%{transform:rotate(-31deg)}61%{transform:rotate(-109deg)}63%{transform:rotate(-106deg)}75%{transform:rotate(22deg)}}
@keyframes rs-rk-lick-n{0%,14%,90%,100%{transform:rotate(0)}30%,44%,58%,72%{transform:rotate(4deg)}37%,51%,65%{transform:rotate(15deg)}}
@keyframes rs-rk-lick-d{0%,14%,90%,100%{transform:rotate(0)}30%,44%,58%,72%{transform:rotate(60deg)}37%,51%,65%{transform:rotate(34deg)}}
@keyframes rs-rk-lick-u{0%,14%,90%,100%{transform:rotate(0)}30%,72%{transform:rotate(-60deg)}}
@keyframes rs-rk-lick-w{0%,14%,90%,100%{transform:rotate(0)}30%,72%{transform:rotate(16deg)}}
@keyframes rs-rk-lick-q{0%,3%,17%,100%{transform:rotate(0)}8%,11%{transform:rotate(-22deg)}}
@keyframes rs-rk-lick-to{0%,28%,74%,100%{transform:scaleY(0)}33%,70%{transform:scaleY(1)}}
`;

const LEG = (
  <g className="rs-rk-r">
    <path
      className="rs-rk-lg"
      d="M55.5 85.8L65 87.2Q67.4 87.8 67.4 89.4Q67.4 91 65.4 91H56A2.6 2.6 0 0 1 55.5 85.8Z"
    />
    <path
      className="rs-rk-dk"
      d="M62 86.8L66 87.4Q69.8 88.2 71 90.4Q71 91 70 91H60.6Q59.6 88 62 86.8Z"
    />
    <g className="rs-rk-m">
      <path className="rs-rk-ln rs-rk-ed" d="M44 91.6H50" />
      <path
        className="rs-rk-lg"
        d="M43 83.4L56.4 85.9A2.6 2.6 0 0 1 56 91H42.4C38 91 38.4 83 43 83.4Z"
      />
      <g className="rs-rk-s">
        <path
          className="rs-rk-lg"
          d="M39.4 85.4C42 80 45.6 75.4 51 68.9A4.4 4.4 0 0 1 57.9 74.4C54 78 48.6 82.6 45.8 87.4A3.4 3.4 0 0 1 39.4 85.4Z"
        />
        <g className="rs-rk-h">
          <path
            className="rs-rk-f rs-rk-th"
            d="M58.6 69.2A4.6 4.6 0 0 1 54.4 76.2C49 76.6 43 77.4 38 75C31 71.6 29.6 63 32 57.4C35 51 43 49 48.6 53C53 56.4 55 63 58.6 69.2Z"
          />
          <path className="rs-rk-ln" d="M46 53.4C51.4 56 53.4 62.6 57 68.8" />
        </g>
      </g>
    </g>
  </g>
);

const ARM = (
  <g className="rs-rk-u">
    <path className="rs-rk-f" d="M56.6 42A3.9 3.9 0 0 1 64 43.6L60.4 53A2.9 2.9 0 0 1 54.8 51.2Z" />
    <g className="rs-rk-e">
      <path
        className="rs-rk-f"
        d="M59.2 49.8L66.6 58.4L63.6 61.4L55.8 54.4A2.9 2.9 0 0 1 59.2 49.8Z"
      />
      <path
        className="rs-rk-dk rs-rk-w"
        d="M66.6 58.2C69 59.2 71 60.8 71.6 62.8L69.8 62.6L70.9 65.4L68.9 64.4L69.2 67.2L67.4 65.4L66.7 67.8L65.5 65.6L64.2 66.6C63.3 65 63 63 63.6 61.2Z"
      />
    </g>
  </g>
);

const ART = (
  <>
    <g transform="translate(4.4 9.5) scale(.89)">
      <path className="rs-rk-gr" d="M-3 94.3H105" />
      <g className="rs-rk-z">
        <g className="rs-rk-far" transform="translate(4.4 -1.2)">
          {LEG}
        </g>
        <g className="rs-rk-b">
          <g className="rs-rk-k">
            <g className="rs-rk-far" transform="translate(2.6 1)">
              {ARM}
            </g>
            <g className="rs-rk-f" transform="translate(39 69)">
              <g className="rs-rk-t0">
                <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                <g className="rs-rk-ta">
                  <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                  <g className="rs-rk-ta">
                    <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                    <g className="rs-rk-ta">
                      <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                      <g className="rs-rk-tb">
                        <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                        <g className="rs-rk-tb">
                          <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                          <g className="rs-rk-tc">
                            <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                            <g className="rs-rk-tc">
                              <path d="M0 -7L8.5 -6A6 6 0 0 1 8.5 6L0 7A7 7 0 0 1 0 -7Z" />
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <path
              className="rs-rk-f"
              d="M50 35.6C42 40 32.4 47 30.6 58C29.4 64 30.4 71 34 73.6C36 75 38.6 75.4 41 75.4C49 75.6 56.6 70 60.6 60C62.8 53 68 47 66.6 40C64 33.4 56 32 50 35.6Z"
            />
            <path
              className="rs-rk-be"
              d="M66.6 40C68 47 62.8 53 60.6 60C58.4 65.4 55 70 51 72.6C52 68 53.8 62 55.4 56C57 50 60 46 61 40Z"
            />
            <g className="rs-rk-n">
              <path
                className="rs-rk-f"
                d="M49.4 38C53.4 33.6 56.6 29 57.6 23L68.6 30.6C67.4 34 66.8 37.6 66.6 41.4A8.8 8.4 0 0 1 49.4 38Z"
              />
              <path
                className="rs-rk-be"
                d="M68.6 30.6C67.4 34 66.8 37.6 66.8 41.4C66.8 45 65 48 63 48C60.4 46 60 36 63 30Z"
              />
              <g className="rs-rk-d">
                <path
                  className="rs-rk-f"
                  d="M63.6 19C61.6 14 61.6 8 63.8 4.4Q65 3 66.4 4.6C69.4 8.4 70 14 68.6 19Z"
                />
                <g className="rs-rk-q">
                  <path
                    className="rs-rk-f"
                    d="M57.6 21.4C53.6 16.6 52 10.6 53 6Q53.6 4 55.6 5C60 8 63.4 13 64.4 18.6Z"
                  />
                  <path
                    className="rs-rk-ea"
                    d="M58.8 18.6C56.4 15.4 55.2 12 55.4 8.6C58.4 11.2 60.8 14.6 61.8 18Z"
                  />
                </g>
                <path
                  className="rs-rk-to"
                  d="M79 29.4L82.6 28L83.4 31.6A1.9 1.9 0 0 1 79.8 32.6Z"
                />
                <path
                  className="rs-rk-f"
                  d="M56.6 24C56.6 17.8 62 14.6 67.6 16.2C73 17.8 76.6 20.4 80.6 21.6C84.4 22.8 84.6 29 80.6 30.6C76.6 32 72 33.4 67 34C61 34.4 56.6 30 56.6 24Z"
                />
                <path
                  className="rs-rk-st"
                  d="M73.6 28.2L61.4 20.2Q59.4 19.8 59.4 22.2C61.4 25.8 66.6 29.4 72.6 30.6A1.3 1.3 0 0 0 73.6 28.2Z"
                />
                <path className="rs-rk-ln rs-rk-mo" d="M81.6 29.6C79.6 30.8 76.8 31 74.2 30.4" />
                <path
                  className="rs-rk-dk"
                  d="M78.2 20.9L80.6 21.6C83.8 22.6 84.6 26.4 83.4 28.6C81 28.8 77.6 28 75.6 26.4C75.2 24.4 76.2 22 78.2 20.9Z"
                />
                <circle className="rs-rk-ey" cx="70.2" cy="21.2" r="2.2" />
              </g>
            </g>
            <g className="rs-rk-near">{ARM}</g>
          </g>
        </g>
        {LEG}
      </g>
    </g>
  </>
);

/**
 * Red kangaroo spinner. You can pick a behavior (hop / tail walk / forearm lick) and a morph (red /
 * blue-grey).
 */
export function RedKangarooSpinner(
  props: AnimalSpinnerProps<RedKangarooMorph, RedKangarooBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="red-kangaroo"
      prefix="rk"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
