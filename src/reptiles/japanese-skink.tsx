import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { Palette, AnimalSpinnerProps, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese five-lined skink (Plestiodon japonicus). Spec: specs/017-japanese-skink/spec.md
//
// Seen from directly above (head up). A cylindrical trunk with short limbs, a head no wider than
// the trunk (no distinct neck) and an evenly tapering tail about as long as the head and body.
// The scales are smooth and glossy: small highlights on the snout and along the tail, and no keels
// anywhere (unlike the matte, keeled Japanese grass lizard, whose tail is also far longer).
// The toes are thin lines (no adhesive toe pads).
// Behaviors: dart (runs round and round a circle without a stop, body and tail winding, diagonal
// limb pairs, the blue tail trailing along the curve) / tail autotomy (runs in from the edge of
// the frame, stops, the tail breaks off near the base, the lizard darts out, the shed tail
// thrashes, twitches once more and lies still; it fades while the next pass is already coming
// in from the edge) / bask (the head turns, the tail curls slowly). The trunk breathes in all
// of them.
// Every behavior is a seamless loop: the figure as a whole never fades out, the frame is never
// empty and nothing restarts.
// Morphs: life stages and sexes of the wild animal, not breeds. Expressed only as palette
// overrides (the adult male hides the five lines by pointing them at the body token).

/** Species metadata. */
export const JAPANESE_SKINK_INFO = {
  id: "japanese-skink",
  group: "reptiles",
  nameJa: "ニホントカゲ",
  nameEn: "Japanese five-lined skink",
  scientificName: "Plestiodon japonicus",
  behaviors: [
    {
      id: "dart",
      nameJa: "すばやく走る",
      nameEn: "Dart for cover",
      descriptionJa:
        "驚くと、体と尾を左右にくねらせながらすばやく走って物陰へ逃げ込む。動きはとても敏捷で、幼体では青い尾がよく目立つ。",
      descriptionEn:
        "When startled it dashes for cover, quick and agile, with its body and tail winding from side to side. In the young the bright blue tail trails behind.",
      cycleSeconds: 3,
    },
    {
      id: "tail-autotomy",
      nameJa: "尾を自切する",
      nameEn: "Tail autotomy",
      descriptionJa:
        "敵に襲われると尾を自分で切り離して逃げる。切れた尾はしばらく跳ねるように動き続け、敵の注意を引きつける。",
      descriptionEn:
        "When attacked it sheds its tail and darts away. The shed tail keeps thrashing for a while and holds the predator's attention.",
      cycleSeconds: 6,
    },
    {
      id: "bask",
      nameJa: "日光浴をする",
      nameEn: "Bask",
      descriptionJa:
        "晴れた日に石垣や開けた地面に出て、じっとして体を温める。あたりをうかがい、驚くとすぐに物陰へ逃げ込む。",
      descriptionEn:
        "Comes out onto stone walls and open ground on sunny days and lies still to warm up, watching its surroundings, ready to bolt for cover.",
      cycleSeconds: 6,
    },
  ],
  // Life stages and sexes of the wild animal, not bred varieties.
  morphs: [
    { id: "juvenile", nameJa: "幼体", nameEn: "Juvenile" },
    { id: "adult-female", nameJa: "成体（メス）", nameEn: "Adult female" },
    { id: "adult-male", nameJa: "成体（オス）", nameEn: "Adult male" },
  ],
  spec: "017-japanese-skink",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages and sexes). */
export type JapaneseSkinkMorph = (typeof JAPANESE_SKINK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type JapaneseSkinkBehavior = (typeof JAPANESE_SKINK_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["juvenile", "adult-female", "adult-male"] as const;
const BEHAVIORS = ["dart", "tail-autotomy", "bask"] as const;

const PALETTE: Palette<"body" | "stripe" | "tail" | "side" | "eye" | "shine"> = {
  // Juvenile: dark brown-black (not too close to black, so that the outline survives on a dark
  // background) with golden lines and a blue tail. The flanks are the body color: the token points
  // at the body token (not its hex again), so no band appears when the `color` prop replaces the
  // body.
  color: {
    body: "#54433a",
    stripe: "#ecc65c",
    tail: "#2c8fe8",
    side: "var(--rs-body)",
    eye: "#17110d",
    shine: "#f1f7fb",
  },
  mono: { body: "ink", stripe: "paper", tail: "ink", side: "ink", eye: "paper", shine: "paper" },
  primary: "body",
  secondary: "stripe",
  morphs: {
    // Brown, keeps the lines of the young. Dark flank bands. The blue of the tail has faded.
    "adult-female": {
      color: {
        body: "#a47650",
        stripe: "#e3c88f",
        tail: "#8a7566",
        side: "#5f4230",
        eye: "#1c130d",
        shine: "#f6ead6",
      },
    },
    // Brown with no lines (they point at the body token, so they stay hidden under `color` too).
    // Dark flank bands, brown tail.
    "adult-male": {
      color: {
        body: "#a9774b",
        stripe: "var(--rs-body)",
        tail: "#946a48",
        side: "#5f4230",
        eye: "#1c130d",
        shine: "#f6ead6",
      },
      mono: { stripe: "ink" },
    },
  },
};

// Swings that share keyframes take their amplitude from --rs-js-a, set on each part.
// Dart: the whole figure, at two thirds of its size and mirrored so that the resting curve of the
//   tail bends toward the center, goes once round a circle of radius 30 in 3 s (rs-js-lap). A
//   winding of 0.2 s travels from the head to the tail tip (each part 0.025 s later), with the
//   fore and hind limbs swinging in opposite directions (diagonal pairs together). The stride is
//   matched to the travel so that the feet do not slide: one lap is 2π × 30 = 188, so each of the
//   15 strides covers 12.6, and a foot sweeps 2 × 7.25 × sin 26° = 6.4 (half of that) per step.
//   The tail swings less, and about a deeper curve (rs-js-sway), so that it trails along the
//   circle.
// Tail autotomy: one pass of the scene per cycle (rs-js-pass). The figure, at three quarters of
//   its size, waits in the frame, darts out through the top (54 up on screen = 72 in its own
//   coordinates), jumps below the frame while it is out of sight (a step, never an interpolation)
//   and runs back in. The shed tail (nested in the figure) moves the other way at the same time,
//   so it stays where it was: 72 while the figure leaves, and from -125.33 (= -94 / .75) while
//   the next pass comes up from below. Its three segments thrash only after the separation, die
//   down, twitch once more and lie still. Only the shed tail fades (rs-js-fade, on a group inside
//   it), and it does so while the head of the next pass is already in the frame, so the frame is
//   never empty. It is put back on the figure while it is invisible and the figure's own tail is
//   still below the frame, so it is never seen reattaching.
// Bask: the head turns to each side once and the tail slowly straightens and curls (the swing is
//   lopsided because it is added to the resting curve of the tail).
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-js-body{fill:var(--rs-body)}
.rs-js-tail{fill:var(--rs-tail)}
.rs-js-side{fill:var(--rs-side)}
.rs-js-eye{fill:var(--rs-eye)}
.rs-js-stripe{fill:none;stroke:var(--rs-stripe);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.rs-js-shine{fill:none;stroke:var(--rs-shine);stroke-width:1.2;stroke-linecap:round}
.rs-js-limb{fill:none;stroke:var(--rs-body);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.rs-js-toe{fill:none;stroke:var(--rs-body);stroke-width:1.2;stroke-linecap:round}
.rs-js-all{transform-origin:50px 50px}
.rs-js-bod{transform-origin:50px 40px;--rs-js-a:8deg}
.rs-js-head{transform-origin:50px 24px;--rs-js-a:12deg}
.rs-js-fl{transform-origin:44.5px 28px;--rs-js-a:52deg}
.rs-js-fr{transform-origin:55.5px 28px;--rs-js-a:52deg}
.rs-js-hl{transform-origin:45px 49.5px;--rs-js-a:-52deg}
.rs-js-hr{transform-origin:55px 49.5px;--rs-js-a:-52deg}
.rs-js-s1{transform-origin:50px 52px;--rs-js-a:8deg}
.rs-js-s2{transform-origin:50px 61px;--rs-js-a:24deg}
.rs-js-s3{transform-origin:50px 72px;--rs-js-a:38deg}
.rs-js-s4{transform-origin:50px 83px;--rs-js-a:44deg}
.rs-js-shed{transform-origin:50px 77px}
.rs-js-torso{transform-origin:50px 38px;animation:rs-js-breathe calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-js-b-dart .rs-js-all{animation:rs-js-lap calc(3s / var(--rs-speed)) linear infinite}
.rs-js-b-dart .rs-js-head,.rs-js-b-dart .rs-js-bod,.rs-js-b-dart .rs-js-leg{animation:rs-js-wig calc(.2s / var(--rs-speed)) ease-in-out infinite}
.rs-js-b-dart .rs-js-s1,.rs-js-b-dart .rs-js-seg{animation:rs-js-sway calc(.2s / var(--rs-speed)) ease-in-out infinite}
.rs-js-b-dart .rs-js-bod,.rs-js-b-dart .rs-js-leg{animation-delay:calc(-.175s / var(--rs-speed))}
.rs-js-b-dart .rs-js-s1{animation-delay:calc(-.15s / var(--rs-speed))}
.rs-js-b-dart .rs-js-s2{animation-delay:calc(-.125s / var(--rs-speed))}
.rs-js-b-dart .rs-js-s3{animation-delay:calc(-.1s / var(--rs-speed))}
.rs-js-b-dart .rs-js-s4{animation-delay:calc(-.075s / var(--rs-speed))}
.rs-js-b-tail-autotomy .rs-js-all{animation:rs-js-pass calc(6s / var(--rs-speed)) linear infinite}
.rs-js-b-tail-autotomy .rs-js-head,.rs-js-b-tail-autotomy .rs-js-leg{animation:rs-js-scurry calc(6s / var(--rs-speed)) linear infinite}
.rs-js-b-tail-autotomy .rs-js-shed{animation:rs-js-shed calc(6s / var(--rs-speed)) linear infinite}
.rs-js-b-tail-autotomy .rs-js-fade{animation:rs-js-fade calc(6s / var(--rs-speed)) linear infinite}
.rs-js-b-tail-autotomy .rs-js-seg{animation:rs-js-thrash calc(6s / var(--rs-speed)) linear infinite}
.rs-js-b-tail-autotomy .rs-js-s3{animation-delay:calc(-5.97s / var(--rs-speed))}
.rs-js-b-tail-autotomy .rs-js-s4{animation-delay:calc(-5.94s / var(--rs-speed))}
.rs-js-b-bask .rs-js-head{animation:rs-js-look calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-js-b-bask .rs-js-s1,.rs-js-b-bask .rs-js-seg{animation:rs-js-curl calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-js-b-bask .rs-js-s2{animation-delay:calc(-5.6s / var(--rs-speed))}
.rs-js-b-bask .rs-js-s3{animation-delay:calc(-5.2s / var(--rs-speed))}
.rs-js-b-bask .rs-js-s4{animation-delay:calc(-4.8s / var(--rs-speed))}
@keyframes rs-js-lap{0%{transform:rotate(0deg) translateX(-30px) rotate(10deg) scale(-.66,.66)}100%{transform:rotate(360deg) translateX(-30px) rotate(10deg) scale(-.66,.66)}}
@keyframes rs-js-wig{0%,100%{transform:rotate(calc(var(--rs-js-a) * .5))}50%{transform:rotate(calc(var(--rs-js-a) * -.5))}}
@keyframes rs-js-sway{0%,100%{transform:rotate(calc(var(--rs-js-a) * .4))}50%{transform:rotate(0deg)}}
@keyframes rs-js-pass{0%,14%,93%,100%{transform:translateY(-12px) scale(.75)}20%{transform:translateY(-66px) scale(.75);animation-timing-function:steps(1)}81%{transform:translateY(82px) scale(.75)}}
@keyframes rs-js-scurry{0%,14%,20%,81%,93%,100%{transform:rotate(0deg)}15%,17%,19%,82%,84%,86%,88%,90%,92%{transform:rotate(calc(var(--rs-js-a) * .5))}16%,18%,83%,85%,87%,89%,91%{transform:rotate(calc(var(--rs-js-a) * -.5))}}
@keyframes rs-js-shed{0%,14%,84.5%,100%{transform:translate(0,0) rotate(0deg)}20%{transform:translate(0,72px) rotate(-12deg)}28%{transform:translate(4px,70px) rotate(16deg)}36%{transform:translate(-3px,73px) rotate(-18deg)}44%{transform:translate(3px,71px) rotate(12deg)}52%{transform:translate(0,72px) rotate(-8deg)}60%{transform:translate(0,72px) rotate(-3deg);animation-timing-function:steps(1)}81%{transform:translate(0,-125.33px) rotate(-3deg)}84%{transform:translate(0,-94px) rotate(-3deg);animation-timing-function:steps(1)}}
@keyframes rs-js-fade{0%,78%,85%,100%{opacity:1}84%{opacity:0;animation-timing-function:steps(1)}}
@keyframes rs-js-thrash{0%,14%,62%,66%,72%,85%,93%,100%{transform:rotate(0deg)}17%,23%,29%,35%,41%,47%{transform:rotate(var(--rs-js-a))}20%,26%,32%,38%,44%,50%{transform:rotate(calc(var(--rs-js-a) * -1))}53%{transform:rotate(calc(var(--rs-js-a) * .6))}56%{transform:rotate(calc(var(--rs-js-a) * -.4))}59%{transform:rotate(calc(var(--rs-js-a) * .2))}69%{transform:rotate(calc(var(--rs-js-a) * .3))}87%,91%{transform:rotate(calc(var(--rs-js-a) * .15))}89%{transform:rotate(calc(var(--rs-js-a) * -.15))}}
@keyframes rs-js-look{0%,15%,85%,100%{transform:rotate(0deg)}30%,45%{transform:rotate(-14deg)}60%,72%{transform:rotate(12deg)}}
@keyframes rs-js-curl{0%,100%{transform:rotate(calc(var(--rs-js-a) * -.35))}50%{transform:rotate(calc(var(--rs-js-a) * .2))}}
@keyframes rs-js-breathe{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.04)}}
`;

const ART = (
  <g className="rs-js-all">
    {/* The winding of the whole body is applied here; the group above carries the travel */}
    <g className="rs-js-bod">
      {/* Limbs: short, with thin toes (no adhesive toe pads). Each can swing about its joint */}
      <g className="rs-js-leg rs-js-fl">
        <path className="rs-js-limb" d="M44.5 28L37 27.5L35 22.5" />
        <path
          className="rs-js-toe"
          d="M35 22.5L31.6 21.8M35 22.5L32.3 19.6M35 22.5L34.2 18.6M35 22.5L36.2 18.9M35 22.5L37.6 20.4"
        />
      </g>
      <g className="rs-js-leg rs-js-fr">
        <path className="rs-js-limb" d="M55.5 28L63 27.5L65 22.5" />
        <path
          className="rs-js-toe"
          d="M65 22.5L68.4 21.8M65 22.5L67.7 19.6M65 22.5L65.8 18.6M65 22.5L63.8 18.9M65 22.5L62.4 20.4"
        />
      </g>
      <g className="rs-js-leg rs-js-hl">
        <path className="rs-js-limb" d="M45 49.5L36.5 50.5L34 56" />
        <path
          className="rs-js-toe"
          d="M34 56L30.4 55.2M34 56L30 57.6M34 56L31.2 60M34 56L33.4 60.6M34 56L35.6 59.6"
        />
      </g>
      <g className="rs-js-leg rs-js-hr">
        <path className="rs-js-limb" d="M55 49.5L63.5 50.5L66 56" />
        <path
          className="rs-js-toe"
          d="M66 56L69.6 55.2M66 56L70 57.6M66 56L68.8 60M66 56L66.6 60.6M66 56L64.4 59.6"
        />
      </g>

      {/* Tail: a stump that stays on the body and the part that is shed (three nested segments,
          thick at the base and tapering evenly). The plain groups between the segments give the
          tail its resting curve; the segments swing about that curve */}
      <g className="rs-js-s1">
        <path
          className="rs-js-tail"
          d="M43.75 52L44.4 61A5.6 2.2 0 0 0 55.6 61L56.25 52A6.25 6.25 0 0 0 43.75 52Z"
        />
        <g className="rs-js-shed">
          {/* The only group that ever fades (tail autotomy, once the shed tail lies still) */}
          <g className="rs-js-fade" transform="rotate(5 50 61)">
            <g className="rs-js-seg rs-js-s2">
              <path
                className="rs-js-tail"
                d="M44.4 61L45.6 72A4.4 4.4 0 0 0 54.4 72L55.6 61A5.6 2.2 0 0 0 44.4 61Z"
              />
              <path className="rs-js-shine" d="M47 63.5L47.4 69.5" />
              <g transform="rotate(9 50 72)">
                <g className="rs-js-seg rs-js-s3">
                  <path
                    className="rs-js-tail"
                    d="M45.6 72L47.1 83A2.9 2.9 0 0 0 52.9 83L54.4 72A4.4 4.4 0 0 0 45.6 72Z"
                  />
                  <path className="rs-js-shine" d="M48.2 74L48.6 80" />
                  <g transform="rotate(12 50 83)">
                    <g className="rs-js-seg rs-js-s4">
                      <path
                        className="rs-js-tail"
                        d="M47.1 83L49.1 94A.9 .9 0 0 0 50.9 94L52.9 83A2.9 2.9 0 0 0 47.1 83Z"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Head: no wider than the trunk. Drawn under the front of the trunk so that it can turn
          without a gap. The two inner lines continue onto it; a highlight on the snout */}
      <g className="rs-js-head">
        <path
          className="rs-js-body"
          d="M50 10C53.4 10 55.8 13.2 56.5 17C57 19.5 56.9 22 56 24.5A6 6 0 0 1 44 24.5C43.1 22 43 19.5 43.5 17C44.2 13.2 46.6 10 50 10Z"
        />
        <path className="rs-js-stripe" d="M46.6 22L47.8 14.5M53.4 22L52.2 14.5" />
        <path className="rs-js-shine" d="M49.2 12.6L50.8 12.6" />
        <circle className="rs-js-eye" cx="45.2" cy="17.2" r="1.2" />
        <circle className="rs-js-eye" cx="54.8" cy="17.2" r="1.2" />
      </g>

      {/* Trunk: a cylinder. Flank bands (the body color in the juvenile) and the five lines */}
      <g className="rs-js-torso">
        <path
          className="rs-js-body"
          d="M43.3 22C42 24.5 41.5 27.5 41.5 31L41.5 45C41.5 48.5 42.8 51 43.75 53.5A6.25 6.25 0 0 0 56.25 53.5C57.2 51 58.5 48.5 58.5 45L58.5 31C58.5 27.5 58 24.5 56.7 22Z"
        />
        <path
          className="rs-js-side"
          d="M43.3 22C42 24.5 41.5 27.5 41.5 31L41.5 45C41.5 48.5 42.8 51 43.75 53.5L45.6 50L45.6 22ZM56.7 22C58 24.5 58.5 27.5 58.5 31L58.5 45C58.5 48.5 57.2 51 56.25 53.5L54.4 50L54.4 22Z"
        />
        <path
          className="rs-js-stripe"
          d="M50 23L50 55M46.2 23L46.2 46L47 54M53.8 23L53.8 46L53 54M43.1 27.5L43.1 47.5M56.9 27.5L56.9 47.5"
        />
      </g>
    </g>
  </g>
);

/**
 * Japanese five-lined skink spinner. You can pick a behavior (dart / tail autotomy / bask) and a
 * life stage (juvenile / adult female / adult male).
 */
export function JapaneseSkinkSpinner(
  props: AnimalSpinnerProps<JapaneseSkinkMorph, JapaneseSkinkBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="japanese-skink"
      prefix="js"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
