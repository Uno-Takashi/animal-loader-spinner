import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Plumed basilisk (Basiliscus plumifrons). Spec: specs/022-green-basilisk/spec.md
//
// Seen from directly side-on (head on the right). The artwork is the rest pose: sitting on a branch
// over the water on all four legs, tail hanging. The adult male carries three separate crests,
// drawn as continuous fins: a plume on the head, a sail on the back and a sail on the tail.
// Behaviors: water run (rears up and runs across the water on its hind legs; each foot slaps down,
// strokes back and is pulled up and forward) / perching (stays motionless on the branch; only the
// breathing, a blink and the tail tip move). Fleeing and staying still are never mixed.
// Not drawn: head bobbing (not confirmed for this species), a dewlap, a row of separate spines.
// Morph options: the two sexes of the wild type (not breeds). The female has no sails and a small
// head crest; the colors are the same.

/** Species metadata. */
export const GREEN_BASILISK_INFO = {
  id: "green-basilisk",
  group: "reptiles",
  nameJa: "グリーンバシリスク",
  nameEn: "Plumed basilisk",
  scientificName: "Basiliscus plumifrons",
  behaviors: [
    {
      id: "water-run",
      nameJa: "水の上を走る",
      nameEn: "Water run",
      descriptionJa:
        "外敵から逃げるとき、上体を起こして後ろ足だけで水面を走る。足で水面をたたき、後ろへかき、沈む前に引き抜いて次の一歩を出す。数メートル走ると沈んで泳ぐ。",
      descriptionEn:
        "Fleeing a predator, it rears up and runs across the water on its hind legs: each foot slaps the surface, strokes back and is pulled out before it sinks. After a few meters it sinks and swims.",
      cycleSeconds: 2,
    },
    {
      id: "perch",
      nameJa: "枝の上でじっとする",
      nameEn: "Perching",
      descriptionJa:
        "水辺に張り出した枝の上で、動かずに過ごす。獲物が近づくのを待つ待ち伏せ型のトカゲで、危険を感じると下の水へ逃げる。",
      descriptionEn:
        "Stays motionless on a branch over the water. It is a sit-and-wait forager, and the water below is its escape route.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（オス成体）", nameEn: "Normal (adult male)" },
    { id: "female", nameJa: "メス成体", nameEn: "Adult female" },
  ],
  spec: "022-green-basilisk",
} as const satisfies SpeciesInfo;

/** Available morphs (the sexes of the wild type). */
export type GreenBasiliskMorph = (typeof GREEN_BASILISK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GreenBasiliskBehavior = (typeof GREEN_BASILISK_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle). Same order as INFO.
const MORPHS = ["normal", "female"] as const;
const BEHAVIORS = ["water-run", "perch"] as const;

// line: the rays of the crests, the mouth and the pupil.
const PALETTE: Palette<"body" | "line" | "spot" | "eye" | "branch" | "water"> = {
  color: {
    body: "#35b053",
    line: "#1d5a34",
    spot: "#bfe9ef",
    eye: "#f6c531",
    branch: "#8a623e",
    water: "#4a9bd6",
  },
  mono: { body: "ink", line: "paper", spot: "paper", eye: "paper", branch: "ink", water: "ink" },
  primary: "body",
  secondary: "spot",
};

// No expressions are embedded in the CSS (with a `${…}` the consumer's bundler cannot drop the CSS
// of unused species).
// Water run: the whole lizard is lowered until the hips are a leg's length above the water, the
// front of the body rotates up around the hips, the head is turned back level, and the branch is
// faded out. Each hind leg is three nested joints. One stride: recovery (0 %: knee forward, foot
// carried under the hip) → slap (30 %: foot flat on the water in front of the hip) → end of the
// stroke (60 %: leg stretched back, toes under the surface) → lift (80 %: foot pulled up behind
// the hip) → recovery. The far leg is half a stride later.
// Tail: nested tapering segments, each starting with a round joint. In the run each is held at
// its own angle (level at the base, curving up toward the tip) with a small wave that travels to
// the tip.
// Perching: the pose is the artwork itself; only the torso (breathing), the eyelid, the tail tip
// and the water move.
// Female: the sails are hidden and the head crest is scaled down.
const CSS = `
.rs-gb-body{fill:var(--rs-body)}
.rs-gb-spot{fill:var(--rs-spot)}
.rs-gb-eye{fill:var(--rs-eye)}
.rs-gb-pupil{fill:var(--rs-line)}
.rs-gb-branch{fill:var(--rs-branch)}
.rs-gb-limb{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-gb-line{fill:none;stroke:var(--rs-line);stroke-width:.7;stroke-linecap:round}
.rs-gb-water{fill:none;stroke:var(--rs-water);stroke-width:2;stroke-linecap:round;stroke-dasharray:9 7}
.rs-gb-splash{fill:var(--rs-water);transform-origin:61px 90px;transform:scale(0)}
.rs-gb-front{transform-origin:44px 55px}
.rs-gb-arms{transform-origin:66px 50px}
.rs-gb-head{transform-origin:67px 45px}
.rs-gb-plume{transform-origin:72px 36px}
.rs-gb-torso{transform-origin:55px 59px}
.rs-gb-lid{transform-origin:83px 37.2px;transform:scaleY(0)}
.rs-gb-thigh{transform-origin:45px 55px}
.rs-gb-shank{transform-origin:53px 52px}
.rs-gb-foot{transform-origin:46px 60px}
.rs-gb-t1{transform-origin:45px 56px;--rs-gb-a:9deg}
.rs-gb-t2{transform-origin:32px 59px;--rs-gb-a:16deg}
.rs-gb-t3{transform-origin:21px 64px;--rs-gb-a:28deg}
.rs-gb-t4{transform-origin:13px 72px;--rs-gb-a:27deg}
.rs-gb-t5{transform-origin:9px 80px;--rs-gb-a:31deg}
.rs-gb-m-female .rs-gb-sail{display:none}
.rs-gb-m-female .rs-gb-plume{transform:scale(.55)}
.rs-gb-b-water-run .rs-gb-all{animation:rs-gb-dash calc(0.25s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-water-run .rs-gb-front{animation:rs-gb-rear calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-water-run .rs-gb-head{animation:rs-gb-level calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-water-run .rs-gb-arms{animation:rs-gb-tuck calc(0.5s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-water-run .rs-gb-thigh{animation:rs-gb-hip calc(0.5s / var(--rs-speed)) linear infinite}
.rs-gb-b-water-run .rs-gb-shank{animation:rs-gb-knee calc(0.5s / var(--rs-speed)) linear infinite}
.rs-gb-b-water-run .rs-gb-foot{animation:rs-gb-ankle calc(0.5s / var(--rs-speed)) linear infinite}
.rs-gb-b-water-run .rs-gb-far .rs-gb-joint{animation-delay:calc(-0.25s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-seg{animation:rs-gb-trail calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-water-run .rs-gb-t2{animation-delay:calc(-0.85s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-t3{animation-delay:calc(-0.7s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-t4{animation-delay:calc(-0.55s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-t5{animation-delay:calc(-0.4s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-splash{animation:rs-gb-splash calc(0.5s / var(--rs-speed)) linear infinite}
.rs-gb-b-water-run .rs-gb-late{animation-delay:calc(-0.25s / var(--rs-speed))}
.rs-gb-b-water-run .rs-gb-water{animation:rs-gb-flow calc(0.5s / var(--rs-speed)) linear infinite}
.rs-gb-b-water-run .rs-gb-branch{animation:rs-gb-gone calc(2s / var(--rs-speed)) linear infinite}
.rs-gb-b-perch .rs-gb-torso{animation:rs-gb-breathe calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-perch .rs-gb-lid{animation:rs-gb-blink calc(6s / var(--rs-speed)) linear infinite}
.rs-gb-b-perch .rs-gb-tip{animation:rs-gb-hang calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gb-b-perch .rs-gb-t4{animation-delay:calc(-5.4s / var(--rs-speed))}
.rs-gb-b-perch .rs-gb-t5{animation-delay:calc(-4.8s / var(--rs-speed))}
.rs-gb-b-perch .rs-gb-water{animation:rs-gb-flow calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-gb-dash{0%,100%{transform:translate(9px,14px)}50%{transform:translate(9px,13px)}}
@keyframes rs-gb-rear{0%,100%{transform:rotate(-32deg)}50%{transform:rotate(-35deg)}}
@keyframes rs-gb-level{0%,100%{transform:rotate(26deg)}50%{transform:rotate(29deg)}}
@keyframes rs-gb-tuck{0%,100%{transform:rotate(14deg)}50%{transform:rotate(26deg)}}
@keyframes rs-gb-hip{0%,100%{transform:rotate(56deg)}30%{transform:rotate(81deg)}60%{transform:rotate(139deg)}80%{transform:rotate(116deg)}}
@keyframes rs-gb-knee{0%,100%{transform:rotate(-22deg)}30%{transform:rotate(-117deg)}60%{transform:rotate(-135deg)}80%{transform:rotate(-62deg)}}
@keyframes rs-gb-ankle{0%,100%{transform:rotate(113deg)}30%{transform:rotate(48deg)}60%{transform:rotate(103deg)}80%{transform:rotate(113deg)}}
@keyframes rs-gb-trail{0%,100%{transform:rotate(calc(var(--rs-gb-a) - 3deg))}50%{transform:rotate(calc(var(--rs-gb-a) + 3deg))}}
@keyframes rs-gb-splash{0%,28%{transform:translate(0,0) scale(0);opacity:1}42%{transform:translate(-1px,-1px) scale(1);opacity:1}62%{transform:translate(-5px,0) scale(1.1);opacity:1}90%,100%{transform:translate(-11px,1px) scale(1.2);opacity:0}}
@keyframes rs-gb-flow{0%{stroke-dashoffset:0}100%{stroke-dashoffset:16}}
@keyframes rs-gb-gone{0%,100%{opacity:0}}
@keyframes rs-gb-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.04)}}
@keyframes rs-gb-blink{0%,45%,53%,100%{transform:scaleY(0)}47%,51%{transform:scaleY(1)}}
@keyframes rs-gb-hang{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
`;

// Hind leg: thigh, shank and foot as three nested joints. Longer than the forelegs, ending in long
// thin toes (the scale fringes on the toes are too small to draw). Used twice (near and far).
const LEG = (
  <g className="rs-gb-joint rs-gb-thigh">
    <path className="rs-gb-limb" strokeWidth="5.4" d="M45 55L53 52" />
    <g className="rs-gb-joint rs-gb-shank">
      <path className="rs-gb-limb" strokeWidth="4" d="M53 52L46 60" />
      <g className="rs-gb-joint rs-gb-foot">
        <path className="rs-gb-limb" strokeWidth="2.6" d="M46 60L50.5 60.3" />
        <path
          className="rs-gb-limb rs-gb-toe"
          strokeWidth="1.6"
          d="M50 60.3L55.6 59.4M50 60.3L56.2 60.8M50 60.3L54.8 62"
        />
      </g>
    </g>
  </g>
);

// Drops thrown up at a footfall. Hidden at rest.
const DROPS = (
  <>
    <circle cx="56.5" cy="85" r="1.6" />
    <circle cx="61" cy="81.5" r="2.1" />
    <circle cx="66" cy="84.5" r="1.7" />
  </>
);

// The whole scene sits 3 higher than its coordinates, so that the perch and the run are both
// centered in the frame.
const ART = (
  <g transform="translate(0 -3)">
    {/* Water surface below the perch */}
    <path className="rs-gb-water" d="M4 90H96" />
    {/* Branch (faded out while it runs) */}
    <rect className="rs-gb-branch" x="4" y="60" width="92" height="5" rx="2.5" />

    <g className="rs-gb-all">
      {/* Far hind leg */}
      <g className="rs-gb-far" transform="translate(-2.5 -.2)">
        {LEG}
      </g>

      {/* Forelegs: shorter than the hind legs. They leave the branch with the front of the body */}
      <g className="rs-gb-front">
        <g className="rs-gb-arms">
          <path
            className="rs-gb-limb"
            strokeWidth="3"
            d="M65 50L67.5 55.5L66.5 60M68.5 49L71.5 55L71 60"
          />
          <path className="rs-gb-limb" strokeWidth="1.4" d="M66.5 60L70 60.5M71 60L74.5 60.5" />
        </g>
      </g>

      {/* Tail: tapering, hanging in front of the branch. The tail sail sits on the first segment */}
      <g className="rs-gb-seg rs-gb-t1">
        <g className="rs-gb-sail">
          <path
            className="rs-gb-body rs-gb-fin"
            d="M41 54.5C40 49 37 46.8 34.5 47.6C32.5 48.4 32 52.5 32.5 57.5Z"
          />
          <path className="rs-gb-line" d="M38.6 53.5L37.6 48.6M35.3 54.5L34.6 49.2" />
        </g>
        <path className="rs-gb-body" d="M44.3 52.8L31.4 56.3L32.6 61.7L45.7 59.2Z" />
        <circle className="rs-gb-body rs-gb-knot" cx="45" cy="56" r="3.3" />
        <g className="rs-gb-seg rs-gb-t2">
          <path className="rs-gb-body" d="M30.8 56.5L20 61.9L22 66.1L33.2 61.5Z" />
          <circle className="rs-gb-body rs-gb-knot" cx="32" cy="59" r="2.8" />
          <g className="rs-gb-seg rs-gb-tip rs-gb-t3">
            <path className="rs-gb-body" d="M19.4 62.4L11.7 70.7L14.3 73.3L22.6 65.6Z" />
            <circle className="rs-gb-body rs-gb-knot" cx="21" cy="64" r="2.3" />
            <g className="rs-gb-seg rs-gb-tip rs-gb-t4">
              <path className="rs-gb-body" d="M11.4 71.2L7.8 79.4L10.2 80.6L14.6 72.8Z" />
              <circle className="rs-gb-body rs-gb-knot" cx="13" cy="72" r="1.8" />
              <g className="rs-gb-seg rs-gb-tip rs-gb-t5">
                <path className="rs-gb-body" d="M7.7 79.8L7.6 85.4L9 85.6L10.3 80.2Z" />
                <circle className="rs-gb-body rs-gb-knot" cx="9" cy="80" r="1.3" />
                <circle className="rs-gb-body" cx="8.3" cy="85.5" r=".7" />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Front of the body: it rotates up around the hips in the run */}
      <g className="rs-gb-front">
        {/* Back sail: one continuous fin */}
        <g className="rs-gb-sail">
          <path
            className="rs-gb-body rs-gb-fin"
            d="M65.5 43C64.5 37 60 33.2 55.3 34C50.5 35 47 41 45.5 49.5Z"
          />
          <path
            className="rs-gb-line"
            d="M62.3 43L60.3 36.4M58 44.4L55.5 35M53.8 45.8L51.2 37M49.8 47.2L48 42.2"
          />
        </g>
        <path
          className="rs-gb-body rs-gb-torso"
          d="M40 55C40 51 46 48 53 46C58 44.5 63 42.5 67 41L71 49C68 54 60 58.5 52 59.5C46 60.2 40 59 40 55Z"
        />
        <circle className="rs-gb-spot" cx="57" cy="49.8" r="1.3" />
        <circle className="rs-gb-spot" cx="61.5" cy="47.6" r="1.2" />
        <circle className="rs-gb-spot" cx="59.5" cy="54" r="1.2" />
        <circle className="rs-gb-spot" cx="64" cy="51.5" r="1.1" />
        <circle className="rs-gb-spot" cx="55" cy="55.6" r="1.1" />

        {/* Neck and head. In the run they turn back so that the head stays level */}
        <g className="rs-gb-head">
          {/* Head crest: a tall fin on the back of the head and a small lobe in front of it */}
          <g className="rs-gb-plume">
            <path
              className="rs-gb-body rs-gb-fin"
              d="M76 33.2C75.5 27 73 21.8 68.8 21C65.6 20.6 64 23.6 64.3 27.6C64.6 32 65.6 37 67 41Z"
            />
            <path
              className="rs-gb-body"
              d="M82 33.8C81.5 30.6 80 28.8 78.4 28.8C77 28.9 76.5 30.8 76.6 33.2Z"
            />
            <path className="rs-gb-line" d="M73 32.5L70 24.5M69.8 36L66.6 27.5" />
          </g>
          <path
            className="rs-gb-body"
            d="M65.5 42C67 36.5 71.5 33 77 33C82.5 33 88 35.5 91.6 39.2C92.4 40.2 92 41.6 90.8 41.8L79 44.2C77.5 47.5 75 50.5 71.5 51.5Z"
          />
          <path className="rs-gb-line" d="M90.6 41.2L83.5 42.4" />
          <circle className="rs-gb-eye" cx="83" cy="37.2" r="2.1" />
          <circle className="rs-gb-pupil" cx="83" cy="37.2" r="1" />
          {/* Eyelid (it closes in a blink) */}
          <g className="rs-gb-lid">
            <circle className="rs-gb-body" cx="83" cy="37.2" r="2.5" />
            <path className="rs-gb-line" d="M80.9 37.4L85.1 37.4" />
          </g>
        </g>
      </g>

      {/* Near hind leg */}
      {LEG}
    </g>

    {/* Splashes at the footfalls of the near and the far leg */}
    <g className="rs-gb-splash">{DROPS}</g>
    <g transform="translate(-4 .4)">
      <g className="rs-gb-splash rs-gb-late">{DROPS}</g>
    </g>
  </g>
);

/**
 * Plumed basilisk spinner. You can pick a behavior (water run / perching) and the sex (adult male /
 * adult female).
 */
export function GreenBasiliskSpinner(
  props: AnimalSpinnerProps<GreenBasiliskMorph, GreenBasiliskBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="green-basilisk"
      prefix="gb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
