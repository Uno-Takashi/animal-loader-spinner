import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Pacific cleaner shrimp (Lysmata amboinensis). Spec: specs/120-cleaner-shrimp/spec.md
//
// Seen from the right and a little from above, so that the white stripe runs between two red bands. The head is held
// high, and six long white whiskers stand out from it like a star.
// Behaviors: signal (on a rock, the whiskers wave one after another, the two white mouthparts rock together, and the
// body leans to and fro over feet that stay where they are) / clean (on the back of a moray eel, whose mouth opens
// and closes; the small claws pick in turn and go to the mouth, and one antenna feels the fish).
// Morph: normal only.

/** Species metadata. */
export const CLEANER_SHRIMP_INFO = {
  id: "cleaner-shrimp",
  group: "crustaceans",
  nameJa: "アカシマシラヒゲエビ",
  nameEn: "Pacific cleaner shrimp",
  scientificName: "Lysmata amboinensis",
  behaviors: [
    {
      id: "signal",
      nameJa: "魚に合図する",
      nameEn: "Signal to fish",
      descriptionJa:
        "長い白い触角を振り、白い前あしと体を揺らして、クリーニングステーション（掃除の場所）が開いていることを魚に知らせる。",
      descriptionEn:
        "Waves its long white antennae and rocks its white front legs and its body to let fish know that its cleaning station is open.",
      cycleSeconds: 4,
    },
    {
      id: "clean",
      nameJa: "魚を掃除する",
      nameEn: "Clean a fish",
      descriptionJa:
        "ウツボの体に乗り、寄生虫や死んだ皮膚を取って食べる。エビは餌を得て、魚は寄生虫から解放される。",
      descriptionEn:
        "Climbs onto a moray eel and eats its parasites and dead skin. The shrimp gets a meal, and the fish is rid of its parasites.",
      cycleSeconds: 4,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "120-cleaner-shrimp",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CleanerShrimpMorph = (typeof CLEANER_SHRIMP_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CleanerShrimpBehavior = (typeof CLEANER_SHRIMP_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["signal", "clean"] as const;

// `far` is the amber of the far side, `rim` the line around what is white, `seam` the dark red between the segments and
// in the mouth and the gill of the fish, `edge` the outline of the fish.
const PALETTE: Palette<
  | "body"
  | "stripe"
  | "belly"
  | "leg"
  | "far"
  | "white"
  | "rim"
  | "seam"
  | "eye"
  | "glint"
  | "rock"
  | "eel"
  | "spot"
  | "edge"
  | "iris"
> = {
  color: {
    body: "#d9222d",
    stripe: "#ffffff",
    belly: "#f5b041",
    leg: "#e9922b",
    far: "#b8701f",
    white: "#ffffff",
    rim: "#56769f",
    seam: "#9d1220",
    eye: "#241a26",
    glint: "#ffffff",
    rock: "#a08ca0",
    eel: "#b9b14b",
    spot: "#5b5226",
    edge: "#7f7a33",
    iris: "#ffffff",
  },
  mono: {
    body: "ink",
    stripe: "paper",
    belly: "ink",
    leg: "ink",
    far: "ink",
    white: "ink",
    rim: "ink",
    seam: "ink",
    eye: "paper",
    glint: "ink",
    rock: "ink",
    eel: "paper",
    spot: "ink",
    edge: "ink",
    iris: "paper",
  },
  primary: "body",
  secondary: "stripe",
};

const CSS = `
.rs-lp-body{fill:var(--rs-body)}
.rs-lp-belly{fill:var(--rs-belly)}
.rs-lp-eye{fill:var(--rs-eye)}
.rs-lp-peep{stroke:var(--rs-rim);stroke-width:.9}
.rs-lp-glint{fill:var(--rs-glint)}
.rs-lp-eel{fill:var(--rs-eel)}
.rs-lp-mouth{fill:var(--rs-seam)}
.rs-lp-iris{fill:var(--rs-iris);stroke:var(--rs-edge);stroke-width:1}
.rs-lp-pupil{fill:var(--rs-spot)}
.rs-lp-fin{fill:var(--rs-edge)}
.rs-lp-gill{fill:var(--rs-spot)}
.rs-lp-line{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-lp-edge{stroke:var(--rs-edge);stroke-width:1.5}
.rs-lp-spot{stroke:var(--rs-spot);stroke-width:3.6}
.rs-lp-dot{stroke-width:0}
.rs-lp-stripe{stroke:var(--rs-stripe);stroke-width:3}
.rs-lp-mark{stroke:var(--rs-stripe);stroke-width:2.4}
.rs-lp-bar{stroke-width:1.8}
.rs-lp-seam{stroke:var(--rs-seam);stroke-width:.8}
.rs-lp-leg{stroke:var(--rs-leg);stroke-width:1.7}
.rs-lp-far{stroke:var(--rs-far);stroke-width:1.4}
.rs-lp-swim{stroke:var(--rs-belly);stroke-width:2.2}
.rs-lp-claw{stroke-width:2.2}
.rs-lp-hem{stroke:var(--rs-stripe);stroke-width:4}
.rs-lp-rim{stroke:var(--rs-rim);stroke-width:2.7}
.rs-lp-core{stroke:var(--rs-white);stroke-width:1.4}
.rs-lp-long .rs-lp-rim{stroke-width:2.1}
.rs-lp-long .rs-lp-core{stroke-width:1.1}
.rs-lp-short .rs-lp-rim{stroke-width:3.2}
.rs-lp-short .rs-lp-core{stroke-width:1.7}
.rs-lp-rock{stroke:var(--rs-rock);stroke-width:2.2}
.rs-lp-front .rs-lp-rim{stroke:var(--rs-stripe);stroke-width:4.4}
.rs-lp-front .rs-lp-core{stroke-width:2}
[data-variant=color] .rs-lp-front .rs-lp-rim{stroke:var(--rs-rim);stroke-width:2.7}
[data-variant=color] .rs-lp-front .rs-lp-core{stroke-width:1.4}
[data-variant=color] .rs-lp-hem{stroke-width:0}
[data-variant=color] .rs-lp-dot{stroke-width:2.4}
.rs-lp-moray,.rs-lp-b-clean .rs-lp-reef{opacity:0}
.rs-lp-b-clean .rs-lp-moray{opacity:1}
.rs-lp-b-clean .rs-lp-near{transform:translate(64px,48.4px) rotate(41deg) scale(1.14)}
.rs-lp-all{transform:translate(1.2px,4.4px) scale(.95)}
.rs-lp-b-clean .rs-lp-all{transform:translate(7px,4.2px) scale(.74)}
.rs-lp-sway{transform-origin:40px 88px}
.rs-lp-front{transform-origin:59px 58px}
.rs-lp-arm{transform-origin:55.4px 64px}
.rs-lp-fore{transform-origin:65px 71px}
.rs-lp-b-signal .rs-lp-arm{transform:rotate(4deg)}
.rs-lp-b-signal .rs-lp-other .rs-lp-arm{transform:rotate(-6deg)}
.rs-lp-b-signal .rs-lp-fore{transform:rotate(-50deg)}
.rs-lp-b-clean .rs-lp-other .rs-lp-arm{transform:rotate(5deg)}
.rs-lp-b-clean .rs-lp-other .rs-lp-fore{transform:rotate(-182deg)}
.rs-lp-jaw{transform-origin:62px 87.4px;transform:rotate(4deg)}
.rs-lp-b-signal .rs-lp-sway{animation:rs-lp-sway calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-b-signal .rs-lp-front{animation:rs-lp-rock calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-wave{animation:rs-lp-wave calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-lag{animation:rs-lp-lag calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-w1,.rs-lp-w1 .rs-lp-lag{animation-delay:calc(-.7s / var(--rs-speed))}
.rs-lp-w2,.rs-lp-w2 .rs-lp-lag{animation-delay:calc(-1.35s / var(--rs-speed))}
.rs-lp-w3,.rs-lp-w3 .rs-lp-lag{animation-delay:calc(-2s / var(--rs-speed))}
.rs-lp-b-clean .rs-lp-sway{animation:rs-lp-dip calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-b-clean .rs-lp-arm{animation:rs-lp-arm calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-b-clean .rs-lp-fore{animation:rs-lp-fore calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-lp-b-clean .rs-lp-other .rs-lp-arm,.rs-lp-b-clean .rs-lp-other .rs-lp-fore{animation-delay:calc(-1s / var(--rs-speed))}
.rs-lp-b-clean .rs-lp-jaw{animation:rs-lp-jaw calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-lp-sway{0%,100%{transform:skewX(5deg)}50%{transform:skewX(-5deg)}}
@keyframes rs-lp-rock{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-14deg)}}
@keyframes rs-lp-wave{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
@keyframes rs-lp-lag{0%,100%{transform:rotate(0deg);animation-timing-function:ease-out}25%{transform:rotate(-4deg);animation-timing-function:ease-in}50%{transform:rotate(0deg);animation-timing-function:ease-out}75%{transform:rotate(4deg);animation-timing-function:ease-in}}
@keyframes rs-lp-dip{0%,100%{transform:skewX(-3deg)}50%{transform:skewX(2deg)}}
@keyframes rs-lp-arm{0%,20%,100%{transform:rotate(0deg)}11%{transform:rotate(-6deg)}42%,60%{transform:rotate(5deg)}}
@keyframes rs-lp-fore{0%,18%,100%{transform:rotate(0deg)}9%{transform:rotate(-12deg)}46%,64%{transform:rotate(-182deg)}}
@keyframes rs-lp-jaw{0%,100%{transform:rotate(0deg)}50%{transform:rotate(7deg)}}
`;

// A whisker: four equal pieces on one curve, each hinged at the end of the one before. The two at the back are mirrored
// and swing half a cycle off, so the delays w1 to w3 come out as one order from the front to the back.
const WHISKER = (
  <>
    <path className="rs-lp-line rs-lp-rim" d="M0 0Q6 0 11.9 .8" />
    <g transform="translate(11.9 .8) rotate(7)">
      <g className="rs-lp-lag">
        <path className="rs-lp-line rs-lp-rim" d="M0 0Q6 0 11.9 .8" />
        <g transform="translate(11.9 .8) rotate(7)">
          <g className="rs-lp-lag">
            <path className="rs-lp-line rs-lp-rim" d="M0 0Q6 0 11.9 .8" />
            <g transform="translate(11.9 .8) rotate(7)">
              <g className="rs-lp-lag">
                <path className="rs-lp-line rs-lp-rim" d="M0 0Q6 0 11.9 .8" />
                <path className="rs-lp-line rs-lp-core" d="M0 0Q6 0 11.9 .8" />
              </g>
            </g>
            <path className="rs-lp-line rs-lp-core" d="M0 0Q6 0 11.9 .8" />
          </g>
        </g>
        <path className="rs-lp-line rs-lp-core" d="M0 0Q6 0 11.9 .8" />
      </g>
    </g>
    <path className="rs-lp-line rs-lp-core" d="M0 0Q6 0 11.9 .8" />
  </>
);

// One blade of the tail fan.
const BLADE = (
  <path className="rs-lp-body" d="M-1 -1.6C4 -2.4 9 -3.2 12.6 -2Q15 0 12.6 2C9 3.2 4 2.4 -1 1.6Z" />
);

// One arm, from the body to the elbow and on to the two fingers.
const UPPER_ARM = "M55.4 64L65 71";
const FOREARM = "M65 71L68.6 85.4L71.6 86.8M68.6 85.4L68.2 88.6";

const ART = (
  <>
    <path
      className="rs-lp-line rs-lp-rock rs-lp-reef"
      d="M3 96.4C4 92 7 89.2 12 89.2H71C78.6 89.6 85 91.4 89.6 96.4M28 94.4H31M52 95.6H55M72 94L75 94.8"
    />
    <g className="rs-lp-moray">
      <path className="rs-lp-fin" d="M5.6 73C10 67.6 18 65.6 28 65.8L42 67.6L20 71Z" />
      <path className="rs-lp-mouth" d="M62 87.4L93 82Q89 85 90 88.6Z" />
      <g className="rs-lp-jaw">
        <path
          className="rs-lp-eel"
          d="M62 87.4C72 86.2 82 86 91.4 84.6Q95 86 92.4 89C84 92.6 74 93.8 62 93.7L55 88Z"
        />
        <path
          className="rs-lp-line rs-lp-edge"
          d="M62 87.4C72 86.2 82 86 91.4 84.6Q95 86 92.4 89C84 92.6 74 93.8 62 93.7"
        />
      </g>
      <path
        className="rs-lp-eel"
        d="M5.6 72.6C12 69.4 20 68 30 67.4C42 66.6 54 66.4 63 68.4C70 70 75 73.4 82 73.8C89 74 95 75.6 96 79.4Q96.4 82.6 93.4 83C84 84.2 73 84.6 62 87.4V93.7C42 93 20 93.6 5 95Z"
      />
      <path
        className="rs-lp-line rs-lp-edge"
        d="M5.6 72.6C12 69.4 20 68 30 67.4C42 66.6 54 66.4 63 68.4C70 70 75 73.4 82 73.8C89 74 95 75.6 96 79.4Q96.4 82.6 93.4 83C84 84.2 73 84.6 62 87.4Q60.4 87.8 59 89M62 93.7C42 93 20 93.6 5 95M93 76L94.4 73.6"
      />
      <path
        className="rs-lp-line rs-lp-spot"
        d="M12 77h.1M22 73h.1M19 84h.1M29 79h.1M35 87h.1M41 73.4h.1M26 90h.1M54 73.4h.1M48 79h.1"
      />
      <path
        className="rs-lp-line rs-lp-spot rs-lp-dot"
        d="M11 90h.1M32 73h.1M38 80h.1M60 78h.1M67 75h.1M69 81h.1M42 90h.1M12 83h.1M27 85h.1"
      />
      <ellipse className="rs-lp-gill" cx="51" cy="85.6" rx="2.8" ry="1.9" />
      <circle className="rs-lp-iris" cx="84.6" cy="78.2" r="2.5" />
      <circle className="rs-lp-pupil" cx="85.1" cy="78.2" r="1.35" />
      <path
        className="rs-lp-line rs-lp-rock"
        d="M2.4 64C5.4 66 3.4 68 5 71C7.4 76 2.4 79 4.6 84C6.4 88 3 91 5 95.4C16 98.4 34 95.6 44 97.4L51 98.8"
      />
    </g>
    <g className="rs-lp-all">
      <g className="rs-lp-sway">
        <path
          className="rs-lp-line rs-lp-far"
          d="M41 66L31.6 75L17 88M45 67L42 78L37.4 88M50 65L56.6 77L59 88"
        />
        <g className="rs-lp-other" transform="translate(1 -2.6)">
          <g className="rs-lp-arm">
            <path className="rs-lp-line rs-lp-far rs-lp-claw" d={UPPER_ARM} />
            <path className="rs-lp-line rs-lp-far rs-lp-claw rs-lp-fore" d={FOREARM} />
          </g>
        </g>
        <g className="rs-lp-long" transform="translate(57 44) rotate(-142) scale(1.12 -1.12)">
          <g className="rs-lp-wave rs-lp-w1">{WHISKER}</g>
        </g>
        <circle className="rs-lp-eye rs-lp-peep" cx="54.2" cy="41.2" r="2.5" />
        <g transform="translate(68 40.4) rotate(-110) scale(.8 -.8)">
          <g className="rs-lp-wave rs-lp-w2">{WHISKER}</g>
        </g>
        <g transform="translate(69 39.6) rotate(-76) scale(.76)">
          <g className="rs-lp-wave">{WHISKER}</g>
        </g>
        <path
          className="rs-lp-line rs-lp-swim"
          d="M22 66.6L19.4 72M25 66L22.6 72M29 66.4L26.9 72.4M33 66.8L31.2 72.8M37 67L35.5 73"
        />
        <g className="rs-lp-tail" transform="translate(14.2 70.6)">
          <g transform="rotate(154)">
            {BLADE}
            <path className="rs-lp-line rs-lp-mark" d="M4.6 1H5M10.8 -1V1" />
          </g>
          <g transform="rotate(88)">
            {BLADE}
            <path className="rs-lp-line rs-lp-mark" d="M4.6 -1H5M10.8 -1V1" />
          </g>
          <g transform="rotate(121)">
            {BLADE}
            <path className="rs-lp-line rs-lp-mark" d="M5.4 0H11.6" />
          </g>
        </g>
        <path
          className="rs-lp-body"
          d="M72.4 37.8C64 39 56.6 41.4 50 44.6C46 46.6 42.4 49 38.4 50.8C32.4 51 26 52.4 20.6 57C16.4 60.6 12.8 65 10.8 69.2L17.6 73C19 69.4 26 64 40 65C50 65 56 61 60 55C63 49.6 66 45.4 72.4 37.8Z"
        />
        <path
          className="rs-lp-belly"
          d="M60.7 53.6C54.6 55.4 47.4 58.6 40 61C34 60.6 28.4 61.2 23.6 64C20.4 66 18.8 69.4 17.6 73C19.2 70 21.6 68 25 67.6C29 67.6 33 68 38 68.4C46.4 69 54 65.4 57.8 59.4C58.9 57.4 59.8 55.6 60.7 53.6Z"
        />
        <path
          className="rs-lp-line rs-lp-seam"
          d="M39.4 56.6Q42.6 62 39.4 67.4M32.8 56.4Q35.6 61.4 32.8 67M26.6 58.6Q29 62.6 26.8 66.6M21 62.6Q23 65.4 21.6 67.8"
        />
        <path className="rs-lp-line rs-lp-mark rs-lp-bar" d="M13.4 68.2L17 70.2" />
        <path
          className="rs-lp-line rs-lp-stripe"
          d="M62.6 43.1C59 44 55 45.7 51.4 47.5C47.2 49.7 43.2 52.4 38.8 54.2C33 54.6 27.8 56 23 59.9C19.6 62.8 17.2 65.6 15.4 68.6"
        />
        <path
          className="rs-lp-line rs-lp-leg"
          d="M39.6 67L27 74.6L11 88M44.6 67.4L37 77.8L31.6 88M49 65.6L52.6 77.6L53.4 88M52.6 64L62.6 73.6L57 79"
        />
        {/* In mono a rim or a hem lies under the piece its line is hinged to, or it would cut the limb there. */}
        <g className="rs-lp-front">
          <path
            className="rs-lp-line rs-lp-rim"
            d="M64.4 60Q67.4 64 67.8 71M67.6 56.2Q71 60.4 71.6 68.4"
          />
          <path className="rs-lp-line rs-lp-leg" d="M55.4 60L64.4 60M57.4 56.8L67.6 56.2" />
          <path
            className="rs-lp-line rs-lp-core"
            d="M64.4 60Q67.4 64 67.8 71M67.6 56.2Q71 60.4 71.6 68.4"
          />
        </g>
        <g className="rs-lp-arm">
          <g className="rs-lp-fore">
            <path className="rs-lp-line rs-lp-hem" d={FOREARM} />
            <path className="rs-lp-line rs-lp-leg rs-lp-claw" d={FOREARM} />
          </g>
          <path className="rs-lp-line rs-lp-leg rs-lp-claw" d={UPPER_ARM} />
        </g>
        <g className="rs-lp-short" transform="translate(69.4 40.6) rotate(-40) scale(.58)">
          <g className="rs-lp-wave rs-lp-w1">{WHISKER}</g>
        </g>
        <g className="rs-lp-short" transform="translate(68 42.6) rotate(-8) scale(.58)">
          <g className="rs-lp-wave rs-lp-w2">{WHISKER}</g>
        </g>
        <g className="rs-lp-near rs-lp-long" transform="translate(64 48.4) rotate(22) scale(.86)">
          <g className="rs-lp-wave rs-lp-w3">{WHISKER}</g>
        </g>
        <circle className="rs-lp-eye" cx="56.9" cy="50.7" r="3.1" />
        <circle className="rs-lp-glint" cx="57.9" cy="49.6" r="1.1" />
      </g>
    </g>
  </>
);

/** Pacific cleaner shrimp spinner. You can pick a behavior (signal / clean). */
export function CleanerShrimpSpinner(
  props: AnimalSpinnerProps<CleanerShrimpMorph, CleanerShrimpBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="cleaner-shrimp"
      prefix="lp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
