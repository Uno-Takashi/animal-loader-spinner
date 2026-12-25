import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Savannah monitor (Varanus exanthematicus). Spec: specs/024-savannah-monitor/spec.md
//
// Seen from directly above (head up). Stocky for a monitor: a wide head with a short blunt snout,
// a short thick neck, a thick trunk, sturdy limbs with short toes, and a tail no longer than the
// head and trunk. The outline is smooth (no crest, frill or dewlap). Rows of pale spots across
// the back and pale rings on the tail.
// Behaviors: walk (the trunk bends from side to side, diagonal limbs step together, the forked
// tongue flicks) / tail lash (feet planted, the tail whips from side to side) / dig (the forelimbs
// scrape in turn and throw soil back). Nothing swells: inflation as a threat could not be
// confirmed for this species.
// Morphs: the wild type only.

/** Species metadata. */
export const SAVANNAH_MONITOR_INFO = {
  id: "savannah-monitor",
  group: "reptiles",
  nameJa: "サバンナモニター",
  nameEn: "Savannah monitor",
  scientificName: "Varanus exanthematicus",
  behaviors: [
    {
      id: "walk",
      nameJa: "舌を出し入れしながら歩く",
      nameEn: "Tongue-flicking walk",
      descriptionJa:
        "胴を左右にくねらせ、対角の肢をそろえて踏み出しながら歩く。ヘビのように二股に分かれた青みがかった舌を出し入れして、においを確かめる。",
      descriptionEn:
        "Walks with its trunk bending from side to side and its diagonal limbs stepping together, flicking a forked, snake-like bluish tongue to sample scents.",
      cycleSeconds: 4,
    },
    {
      id: "tail-lash",
      nameJa: "尾を振り回して威嚇する",
      nameEn: "Defensive tail lash",
      descriptionJa:
        "追い詰められると逃げずにその場で踏みとどまり、シューッと大きな音を立てながら、尾を左右に激しく振り回して相手を打とうとする。",
      descriptionEn:
        "When cornered it stands its ground, hisses loudly and thrashes its tail from side to side, ready to strike.",
      cycleSeconds: 3,
    },
    {
      id: "dig",
      nameJa: "穴を掘る",
      nameEn: "Digging",
      descriptionJa:
        "短くがっしりした前肢で、土を左右交互にかき出して穴を掘る。日中の暑い時間は巣穴に隠れて過ごし、メスは卵を産む穴も自分で掘る。",
      descriptionEn:
        "Scrapes soil away with its short, powerful forelimbs, one after the other. It shelters in burrows through the hottest hours, and females dig their own nest holes.",
      cycleSeconds: 2,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "024-savannah-monitor",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SavannahMonitorMorph = (typeof SAVANNAH_MONITOR_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SavannahMonitorBehavior = (typeof SAVANNAH_MONITOR_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["walk", "tail-lash", "dig"] as const;

// spot: the pale spots on the back and the pale rings on the tail. soil: the crumbs thrown up
// while digging.
const PALETTE: Palette<"body" | "spot" | "eye" | "tongue" | "soil"> = {
  color: { body: "#8f8068", spot: "#e6d49a", eye: "#1e1a14", tongue: "#4f7fd6", soil: "#b98a58" },
  mono: { body: "ink", spot: "paper", eye: "paper", tongue: "ink", soil: "ink" },
  primary: "body",
  secondary: "spot",
};

// Every part that swings carries its angle in --rs-sm-a (for a limb, the direction that swings it
// forward: clockwise on the left side, counterclockwise on the right), and the keyframes multiply
// it.
// Body: the front half (chest, forelimbs, neck, head) and the rear half (hips, hind limbs, tail)
// both turn about the middle of the trunk, where they overlap. In the walk they turn in opposite
// directions, so the body bends, and the head turns back to keep pointing forward.
// Limbs (walk): left fore + right hind swing together; right fore + left hind are half a stride
// later.
// Tail: nested segments; the same motion is delayed more toward the tip, so a wave (walk, dig) or
// a whip (tail lash) travels to the tip. The `animation` shorthand resets `animation-delay`, so
// each delay is written under the behavior class, after the rule that starts the motion (in a
// segment's base rule it would never apply).
// Tongue and soil: hidden by default (the artwork without animation = the rest pose). The tongue
// comes out only in the walk, the soil only in the dig.
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-sm-body{fill:var(--rs-body)}
.rs-sm-spot{fill:var(--rs-spot)}
.rs-sm-eye{fill:var(--rs-eye)}
.rs-sm-limb{fill:none;stroke:var(--rs-body);stroke-width:5.8;stroke-linecap:round;stroke-linejoin:round}
.rs-sm-toe{fill:none;stroke:var(--rs-body);stroke-width:1.7;stroke-linecap:round}
.rs-sm-tongue{fill:none;stroke:var(--rs-tongue);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transform-origin:50px 9px;transform:scaleY(0)}
.rs-sm-soil{fill:var(--rs-soil);opacity:0}
.rs-sm-sl{--rs-sm-x:-6px}
.rs-sm-sr{--rs-sm-x:6px}
.rs-sm-front{transform-origin:50px 43px;--rs-sm-a:4deg}
.rs-sm-rear{transform-origin:50px 43px;--rs-sm-a:-4deg}
.rs-sm-head{transform-origin:50px 27px;--rs-sm-a:-3deg}
.rs-sm-lf{transform-origin:42px 34px;--rs-sm-a:20deg}
.rs-sm-rf{transform-origin:58px 34px;--rs-sm-a:-20deg}
.rs-sm-lh{transform-origin:43px 53.5px;--rs-sm-a:20deg}
.rs-sm-rh{transform-origin:57px 53.5px;--rs-sm-a:-20deg}
.rs-sm-s1{transform-origin:50px 57.5px;--rs-sm-a:5deg}
.rs-sm-s2{transform-origin:50px 64.5px;--rs-sm-a:6deg}
.rs-sm-s3{transform-origin:50px 72px;--rs-sm-a:7deg}
.rs-sm-s4{transform-origin:50px 79.5px;--rs-sm-a:7deg}
.rs-sm-s5{transform-origin:50px 86.5px;--rs-sm-a:7deg}
.rs-sm-b-walk .rs-sm-sw{animation:rs-sm-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-walk .rs-sm-rf,.rs-sm-b-walk .rs-sm-lh{animation-delay:calc(-1s / var(--rs-speed))}
.rs-sm-b-walk .rs-sm-tongue{animation:rs-sm-flick calc(4s / var(--rs-speed)) linear infinite}
.rs-sm-b-tail-lash .rs-sm-seg,.rs-sm-b-tail-lash .rs-sm-head{animation:rs-sm-lash calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-tail-lash .rs-sm-s2{animation-delay:calc(-2.955s / var(--rs-speed))}
.rs-sm-b-tail-lash .rs-sm-s3{animation-delay:calc(-2.91s / var(--rs-speed))}
.rs-sm-b-tail-lash .rs-sm-s4{animation-delay:calc(-2.865s / var(--rs-speed))}
.rs-sm-b-tail-lash .rs-sm-s5{animation-delay:calc(-2.82s / var(--rs-speed))}
.rs-sm-b-dig .rs-sm-arm{animation:rs-sm-scratch calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-dig .rs-sm-soil{animation:rs-sm-fling calc(.5s / var(--rs-speed)) linear infinite}
.rs-sm-b-dig .rs-sm-rf,.rs-sm-b-dig .rs-sm-sr{animation-delay:calc(-.25s / var(--rs-speed))}
.rs-sm-b-dig .rs-sm-front{--rs-sm-a:-2deg;animation:rs-sm-sway calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-dig .rs-sm-head{animation:rs-sm-nod calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-dig .rs-sm-seg{animation:rs-sm-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-sm-b-walk .rs-sm-s2,.rs-sm-b-dig .rs-sm-s2{animation-delay:calc(-1.75s / var(--rs-speed))}
.rs-sm-b-walk .rs-sm-s3,.rs-sm-b-dig .rs-sm-s3{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-sm-b-walk .rs-sm-s4,.rs-sm-b-dig .rs-sm-s4{animation-delay:calc(-1.25s / var(--rs-speed))}
.rs-sm-b-walk .rs-sm-s5,.rs-sm-b-dig .rs-sm-s5{animation-delay:calc(-1s / var(--rs-speed))}
@keyframes rs-sm-sway{0%,100%{transform:rotate(calc(var(--rs-sm-a) * -1))}50%{transform:rotate(var(--rs-sm-a))}}
@keyframes rs-sm-flick{0%,8%,24%,58%,74%,100%{transform:scaleY(0)}12%,20%,62%,70%{transform:scaleY(1)}16%,66%{transform:scaleY(.6)}}
@keyframes rs-sm-lash{0%,100%{transform:rotate(calc(var(--rs-sm-a) * -2))}42%{transform:rotate(calc(var(--rs-sm-a) * -2.6))}50%{transform:rotate(calc(var(--rs-sm-a) * 2))}92%{transform:rotate(calc(var(--rs-sm-a) * 2.6))}}
@keyframes rs-sm-scratch{0%,100%{transform:rotate(calc(var(--rs-sm-a) * 1.5))}50%{transform:rotate(calc(var(--rs-sm-a) * -.6))}}
@keyframes rs-sm-fling{0%,30%{opacity:0;transform:translate(0,0)}45%{opacity:1}100%{opacity:0;transform:translate(var(--rs-sm-x),12px)}}
@keyframes rs-sm-nod{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}
`;

const ART = (
  <>
    {/* Rear half: hind limbs, tail, hips. Turns about the middle of the trunk */}
    <g className="rs-sm-sw rs-sm-rear">
      <g className="rs-sm-sw rs-sm-lh">
        <path className="rs-sm-limb" d="M43 53.5L32 53L28.5 60.5" />
        <path
          className="rs-sm-toe"
          d="M28.5 60.5L24.7 60.6M28.5 60.5L25.4 63.4M28.5 60.5L27.4 64.6M28.5 60.5L30.2 64.3"
        />
      </g>
      <g className="rs-sm-sw rs-sm-rh">
        <path className="rs-sm-limb" d="M57 53.5L68 53L71.5 60.5" />
        <path
          className="rs-sm-toe"
          d="M71.5 60.5L75.3 60.6M71.5 60.5L74.6 63.4M71.5 60.5L72.6 64.6M71.5 60.5L69.8 64.3"
        />
      </g>

      {/* Tail. Thick at the base, tapering to a point. Each segment ends in a half circle around
          the next segment's pivot, so the outline stays smooth when it bends. A pale ring on each
          segment, drawn over the joint */}
      <g className="rs-sm-sw rs-sm-seg rs-sm-s1">
        <path
          className="rs-sm-body"
          d="M43.8 57.5L44.7 64.5A5.3 5.3 0 0 0 55.3 64.5L56.2 57.5A6.2 6.2 0 0 0 43.8 57.5Z"
        />
        <g className="rs-sm-sw rs-sm-seg rs-sm-s2">
          <path
            className="rs-sm-body"
            d="M44.7 64.5L45.6 72A4.4 4.4 0 0 0 54.4 72L55.3 64.5A5.3 5.3 0 0 0 44.7 64.5Z"
          />
          <g className="rs-sm-sw rs-sm-seg rs-sm-s3">
            <path
              className="rs-sm-body"
              d="M45.6 72L46.5 79.5A3.5 3.5 0 0 0 53.5 79.5L54.4 72A4.4 4.4 0 0 0 45.6 72Z"
            />
            <g className="rs-sm-sw rs-sm-seg rs-sm-s4">
              <path
                className="rs-sm-body"
                d="M46.5 79.5L47.4 86.5A2.6 2.6 0 0 0 52.6 86.5L53.5 79.5A3.5 3.5 0 0 0 46.5 79.5Z"
              />
              <g className="rs-sm-sw rs-sm-seg rs-sm-s5">
                <path
                  className="rs-sm-body"
                  d="M47.4 86.5Q48.4 93 50 97Q51.6 93 52.6 86.5A2.6 2.6 0 0 0 47.4 86.5Z"
                />
                <ellipse className="rs-sm-spot" cx="50" cy="90.2" rx="1.3" ry="1" />
              </g>
              <ellipse className="rs-sm-spot" cx="50" cy="83" rx="2.3" ry="1.1" />
            </g>
            <ellipse className="rs-sm-spot" cx="50" cy="75.8" rx="3.2" ry="1.2" />
          </g>
          <ellipse className="rs-sm-spot" cx="50" cy="68.2" rx="4" ry="1.2" />
        </g>
        <ellipse className="rs-sm-spot" cx="50" cy="61.6" rx="4.8" ry="1.2" />
      </g>

      <path
        className="rs-sm-body"
        d="M37 43C37 35.5 63 35.5 63 43C63 48.5 60.5 53 57.6 57.5C55.8 60.5 44.2 60.5 42.4 57.5C39.5 53 37 48.5 37 43Z"
      />
      <circle className="rs-sm-spot" cx="43.5" cy="50.6" r="1.5" />
      <circle className="rs-sm-spot" cx="50" cy="50.6" r="1.5" />
      <circle className="rs-sm-spot" cx="56.5" cy="50.6" r="1.5" />
      <circle className="rs-sm-spot" cx="46.5" cy="55.6" r="1.4" />
      <circle className="rs-sm-spot" cx="53.5" cy="55.6" r="1.4" />
    </g>

    {/* Front half: soil crumbs (shown only while digging), forelimbs, chest and neck, head */}
    <g className="rs-sm-sw rs-sm-front">
      <circle className="rs-sm-soil rs-sm-sl" cx="24.5" cy="31.5" r="1.8" />
      <circle className="rs-sm-soil rs-sm-sl" cx="28" cy="35" r="1.4" />
      <circle className="rs-sm-soil rs-sm-sl" cx="23.5" cy="36" r="1.1" />
      <circle className="rs-sm-soil rs-sm-sr" cx="75.5" cy="31.5" r="1.8" />
      <circle className="rs-sm-soil rs-sm-sr" cx="72" cy="35" r="1.4" />
      <circle className="rs-sm-soil rs-sm-sr" cx="76.5" cy="36" r="1.1" />

      {/* Limbs. Short toes drawn as thin lines (claws; no toe pads) */}
      <g className="rs-sm-sw rs-sm-arm rs-sm-lf">
        <path className="rs-sm-limb" d="M42 34L31.5 35L28 27.5" />
        <path
          className="rs-sm-toe"
          d="M28 27.5L24.4 26.1M28 27.5L25.6 24M28 27.5L28 23.3M28 27.5L30.4 24.1"
        />
      </g>
      <g className="rs-sm-sw rs-sm-arm rs-sm-rf">
        <path className="rs-sm-limb" d="M58 34L68.5 35L72 27.5" />
        <path
          className="rs-sm-toe"
          d="M72 27.5L75.6 26.1M72 27.5L74.4 24M72 27.5L72 23.3M72 27.5L69.6 24.1"
        />
      </g>

      {/* Chest and neck. The neck is only a little narrower than the head */}
      <path
        className="rs-sm-body"
        d="M43.2 23C43.2 27 41.5 30 39.5 33C37.8 35.8 37 39 37 43C37 50.5 63 50.5 63 43C63 39 62.2 35.8 60.5 33C58.5 30 56.8 27 56.8 23Z"
      />
      <circle className="rs-sm-spot" cx="47.5" cy="29" r="1.2" />
      <circle className="rs-sm-spot" cx="52.5" cy="29" r="1.2" />
      <circle className="rs-sm-spot" cx="45" cy="33.8" r="1.4" />
      <circle className="rs-sm-spot" cx="50" cy="33.8" r="1.4" />
      <circle className="rs-sm-spot" cx="55" cy="33.8" r="1.4" />
      <circle className="rs-sm-spot" cx="42.5" cy="38.8" r="1.5" />
      <circle className="rs-sm-spot" cx="47.5" cy="38.8" r="1.5" />
      <circle className="rs-sm-spot" cx="52.5" cy="38.8" r="1.5" />
      <circle className="rs-sm-spot" cx="57.5" cy="38.8" r="1.5" />
      <circle className="rs-sm-spot" cx="41.6" cy="44.2" r="1.5" />
      <circle className="rs-sm-spot" cx="47.2" cy="44.2" r="1.5" />
      <circle className="rs-sm-spot" cx="52.8" cy="44.2" r="1.5" />
      <circle className="rs-sm-spot" cx="58.4" cy="44.2" r="1.5" />

      {/* Head. Wide, with a short blunt snout. The forked tongue is kept retracted under the snout */}
      <g className="rs-sm-sw rs-sm-head">
        <path className="rs-sm-tongue" d="M50 9V5.2L47 1.9M50 5.2L53 1.9" />
        <path
          className="rs-sm-body"
          d="M50 8C53 8 55 9.4 55.8 12.4L57.8 19.6C58.5 22.4 58.1 25 56.4 26.7C54.8 28.2 45.2 28.2 43.6 26.7C41.9 25 41.5 22.4 42.2 19.6L44.2 12.4C45 9.4 47 8 50 8Z"
        />
        <circle className="rs-sm-eye" cx="45.2" cy="17.6" r="1.4" />
        <circle className="rs-sm-eye" cx="54.8" cy="17.6" r="1.4" />
      </g>
    </g>
  </>
);

/** Savannah monitor spinner. You can pick a behavior (walk / tail lash / dig). */
export function SavannahMonitorSpinner(
  props: AnimalSpinnerProps<SavannahMonitorMorph, SavannahMonitorBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="savannah-monitor"
      prefix="sm"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
