import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Indian flying fox (Pteropus medius). Spec: specs/099-indian-flying-fox/spec.md
//
// Seen from the front, belly to the viewer, hanging by both feet from a branch, the face upside down.
// Behaviors: wing-spread (both wings open, beat twice, wrap the body and open again) / fan (one wing lies across the
// belly, its hand sweeps up and down) / rest (wrapped in both wings; it looks aside and yawns).

/** Species metadata. */
export const INDIAN_FLYING_FOX_INFO = {
  id: "indian-flying-fox",
  group: "mammals",
  nameJa: "インドオオコウモリ",
  nameEn: "Indian flying fox",
  scientificName: "Pteropus medius",
  behaviors: [
    {
      id: "wing-spread",
      nameJa: "翼を広げる",
      nameEn: "Spread the wings",
      descriptionJa:
        "枝に逆さにぶら下がり、両方の翼を広げて体をあおぐ。翼で体を包んで目を閉じ、また広げる。",
      descriptionEn:
        "Hangs upside down from a branch, opens both wings and fans itself with them. It wraps them around its body, shuts its eyes, and spreads them again.",
      cycleSeconds: 5,
    },
    {
      id: "fan",
      nameJa: "片方の翼であおぐ",
      nameEn: "Fan with one wing",
      descriptionJa:
        "片方の翼はたたんだまま、もう片方をおなかの前に広げ、先を上下に振って体をあおぐ。暑い午後に体を冷やす。",
      descriptionEn:
        "Keeps one wing folded and fans itself with the other, held across its belly, the tip sweeping up and down. This cools it on hot afternoons.",
      cycleSeconds: 4,
    },
    {
      id: "rest",
      nameJa: "翼にくるまって休む",
      nameEn: "Rest wrapped in the wings",
      descriptionJa:
        "両方の翼で体を包み、顔だけを出してぶら下がる。横を見て耳を動かし、目を閉じてあくびをする。",
      descriptionEn:
        "Hangs wrapped in both wings, only the face out. It looks aside, twitches its ears, and yawns with its eyes shut.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "099-indian-flying-fox",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type IndianFlyingFoxMorph = (typeof INDIAN_FLYING_FOX_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type IndianFlyingFoxBehavior = (typeof INDIAN_FLYING_FOX_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["wing-spread", "fan", "rest"] as const;

// line: the bones, and what parts wings, body, toes and muzzle from each other. back: over the outer face of a wing.
// dark: ears, muzzle and second finger. nose: the nose and the line of a closed eye.
const PALETTE: Palette<
  | "body"
  | "mantle"
  | "wing"
  | "back"
  | "line"
  | "face"
  | "dark"
  | "nose"
  | "eye"
  | "pupil"
  | "glint"
  | "mouth"
  | "branch"
> = {
  color: {
    body: "#c4742f",
    mantle: "#e6ac4e",
    wing: "#7d5d5c",
    back: "#6b7a86",
    line: "#4f3c42",
    face: "#8a5236",
    dark: "#573831",
    nose: "#1f1416",
    eye: "#c98548",
    pupil: "#1f1416",
    glint: "#ffffff",
    mouth: "#dd7b80",
    branch: "#8a6a48",
  },
  mono: {
    body: "ink",
    mantle: "paper",
    wing: "ink",
    back: "ink",
    line: "paper",
    face: "ink",
    dark: "ink",
    nose: "paper",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    mouth: "paper",
    branch: "ink",
  },
  primary: "wing",
  secondary: "mantle",
};

const CSS = `
.rs-ff-bd{fill:var(--rs-body)}
.rs-ff-ma{fill:var(--rs-mantle)}
.rs-ff-wg{fill:var(--rs-wing)}
.rs-ff-ba{fill:var(--rs-back);opacity:.5}
.rs-ff-bn,.rs-ff-br,.rs-ff-ii,.rs-ff-to{fill:none;stroke:var(--rs-line);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.rs-ff-am{stroke-width:2.8}
.rs-ff-br{stroke:var(--rs-branch);stroke-width:4}
.rs-ff-to{stroke:var(--rs-wing);stroke-width:1}
.rs-ff-ed{stroke:var(--rs-line);stroke-width:2.2;stroke-linejoin:round;paint-order:stroke}
.rs-ff-ii{stroke:var(--rs-dark);stroke-width:1.6}
.rs-ff-th{stroke:var(--rs-wing)}
.rs-ff-fa{fill:var(--rs-face)}
.rs-ff-dk{fill:var(--rs-dark)}
.rs-ff-er{stroke:var(--rs-face);stroke-width:1.8;stroke-linejoin:round;transform-origin:9px -7px}
.rs-ff-ey{fill:var(--rs-eye)}
.rs-ff-no{fill:var(--rs-nose)}
.rs-ff-pu{fill:var(--rs-pupil)}
.rs-ff-gl{fill:var(--rs-glint)}
.rs-ff-li{fill:none;stroke:var(--rs-nose);stroke-width:1.4;stroke-linecap:round;opacity:0}
.rs-ff-mo{fill:var(--rs-mouth)}
.rs-ff-h{transform:translate(35px,68px) rotate(-20.3deg)}
.rs-ff-sw{transform-origin:50px 9px}
.rs-ff-hd{transform-origin:0px 64px}
.rs-ff-jw{transform:translateY(-9px)}
.rs-ff-ov{transform-origin:7px 10px}
.rs-ff-ov,.rs-ff-b-wing-spread .rs-ff-ba{opacity:0}
.rs-ff-b-fan .rs-ff-a,.rs-ff-b-rest .rs-ff-a{transform:scaleX(.42)}
.rs-ff-b-fan .rs-ff-h,.rs-ff-b-rest .rs-ff-h{transform:translate(21.9px,69.7px) rotate(-12.9deg)}
.rs-ff-b-rest .rs-ff-b{transform:scaleX(-.85)}
.rs-ff-b-fan .rs-ff-b{transform:scaleX(-.2)}
.rs-ff-b-fan .rs-ff-ov{opacity:1;transform:scaleY(.95)}
.rs-ff-b-fan .rs-ff-mv .rs-ff-a{opacity:0}
.rs-ff-b-fan .rs-ff-mv .rs-ff-h{transform:translate(23px,61.3px) rotate(-36.5deg) scaleX(.9)}
.rs-ff-b-fan .rs-ff-mv .rs-ff-b{transform:scale(-1.1,1.1)}
.rs-ff-b-wing-spread .rs-ff-a{animation:rs-ff-arm calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-wing-spread .rs-ff-h{animation:rs-ff-carry calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-wing-spread .rs-ff-b{animation:rs-ff-hand calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-wing-spread .rs-ff-ba{animation:rs-ff-flip calc(5s / var(--rs-speed)) linear infinite}
.rs-ff-b-wing-spread .rs-ff-sw{animation:rs-ff-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-wing-spread .rs-ff-hd{animation:rs-ff-nod calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-wing-spread .rs-ff-ev{animation:rs-ff-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-ff-b-wing-spread .rs-ff-li{animation:rs-ff-lid calc(5s / var(--rs-speed)) linear infinite}
.rs-ff-b-fan .rs-ff-mv .rs-ff-h{animation:rs-ff-wave calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-fan .rs-ff-ov{animation:rs-ff-lift calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-fan .rs-ff-hd{animation:rs-ff-give calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-fan .rs-ff-sw{animation:rs-ff-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-fan .rs-ff-ev{animation:rs-ff-shut calc(4s / var(--rs-speed)) linear infinite}
.rs-ff-b-fan .rs-ff-li{animation:rs-ff-lid calc(4s / var(--rs-speed)) linear infinite}
.rs-ff-b-rest .rs-ff-sw{animation:rs-ff-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-hd{animation:rs-ff-look calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-fc{animation:rs-ff-turn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-mz{animation:rs-ff-point calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-er{animation:rs-ff-ear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-jw{animation:rs-ff-yawn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ff-b-rest .rs-ff-ev{animation:rs-ff-shut calc(6s / var(--rs-speed)) linear infinite}
.rs-ff-b-rest .rs-ff-li{animation:rs-ff-lid calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-ff-arm{0%,18%,43%,86%,100%{transform:scaleX(1)}9%,27%{transform:scaleX(.86)}57%,68%{transform:scaleX(.42)}80%{transform:scaleX(1.01)}}
@keyframes rs-ff-carry{0%,18%,43%,86%,100%{transform:translate(35px,68px) rotate(-20.3deg)}9%,27%{transform:translate(31.8px,68.4px) rotate(-18.6deg)}57%,68%{transform:translate(21.9px,69.7px) rotate(-12.9deg)}80%{transform:translate(35.2px,68px) rotate(-20.4deg)}}
@keyframes rs-ff-hand{0%,100%{transform:scaleX(.96)}3%,21%,36%,92%{transform:scaleX(1)}12%,30%{transform:scaleX(.5)}50%,70%{transform:scaleX(-.85)}84%{transform:scaleX(1.02)}}
@keyframes rs-ff-flip{0%,43.3%,76.61%,100%{opacity:0}43.31%,76.6%{opacity:.5}}
@keyframes rs-ff-hang{0%,18%,43%,100%{transform:rotate(-.6deg) scaleY(1)}9%,27%{transform:rotate(-.6deg) scaleY(.99)}58%{transform:rotate(.8deg) scaleY(.98)}84%{transform:rotate(-.2deg) scaleY(1.02)}}
@keyframes rs-ff-nod{0%,36%,100%{transform:rotate(0)}18%{transform:rotate(3deg)}56%,70%{transform:translateY(-2px) rotate(-3deg)}}
@keyframes rs-ff-shut{0%,56%{opacity:1}56.01%,72%{opacity:0}72.01%,100%{opacity:1}}
@keyframes rs-ff-lid{0%,56%{opacity:0}56.01%,72%{opacity:1}72.01%,100%{opacity:0}}
@keyframes rs-ff-wave{0%,100%{transform:translate(23px,64px) rotate(-44deg) scaleX(1)}50%{transform:translate(23px,58.6px) rotate(-29deg) scaleX(.8)}}
@keyframes rs-ff-lift{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.9)}}
@keyframes rs-ff-give{0%,100%{transform:translateY(1px) rotate(-1.5deg)}50%{transform:translateY(-1px) rotate(1.5deg)}}
@keyframes rs-ff-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes rs-ff-look{0%,8%,48%,100%{transform:rotate(0)}18%,38%{transform:rotate(-6deg)}58%,70%{transform:translateY(-1px) rotate(2deg)}}
@keyframes rs-ff-turn{0%,8%,48%,100%{transform:translateX(0)}18%,38%{transform:translateX(2.4px)}}
@keyframes rs-ff-point{0%,8%,48%,100%{transform:translateX(0)}18%,38%{transform:translateX(5px)}}
@keyframes rs-ff-ear{0%,22%,32%,50%,80%,100%{transform:rotate(0)}26%{transform:rotate(18deg)}59%,70%{transform:rotate(-14deg)}}
@keyframes rs-ff-yawn{0%,50%,78%,100%{transform:translateY(-9px)}59%,69%{transform:translateY(0)}}
`;

// Groups: sw what swings, st the wing that is still in fan, mv the one that fans, hd the head, mz the muzzle, fc the eyes.
//
// A wing is two panels, each narrowed by scaleX as if it turned about a hinge. ARM (a) reaches from the flank, its hinge,
// to the wrist and the tip of the fifth finger. HAND (b) is carried by the wrist (h), turned so that the fifth finger is
// its hinge; past 0 it lies folded over the belly and shows its outer face. The keyframes of h are where the wrist is for
// each width of ARM. Drawn for the wing on the right; the other one is its mirror image.
const ARM = (
  <g transform="translate(11 60) rotate(-7.43)">
    <g className="rs-ff-a">
      <g transform="rotate(7.43) translate(-11 -60)">
        <path className="rs-ff-wg rs-ff-ed" d="M5 10Q11 27 17.5 20.7L35 68Q26 60 8 63Z" />
        <path className="rs-ff-bn rs-ff-am" d="M9 58L21 43L35 68" />
      </g>
    </g>
  </g>
);

const HAND_SKIN = "M0 0V-50.4Q4.6 -39.9 15.2 -48.2Q19.5 -35.4 30.2 -44.3L17.8 -20Q12 -6.6 0 0Z";

/** The fingers: the fifth on the hinge, the fourth, the third along the edge, the second with its claw, and the thumb. */
const HAND = (
  <g className="rs-ff-h">
    <g className="rs-ff-b">
      <path className="rs-ff-wg rs-ff-ed" d={HAND_SKIN} />
      <path className="rs-ff-ba" d={HAND_SKIN} />
      <path className="rs-ff-bn" d="M0 0Q10 -23 14.6 -45.5M0 0Q13 -25 28.4 -42" />
      <path className="rs-ff-ii" d="M0 0Q11 -9 16.6 -20L18.4 -22.4" />
    </g>
    <path className="rs-ff-bn" d="M0 0V-48" />
    <path className="rs-ff-ii rs-ff-th" d="M-1 -3L0 0Q4 2 4 6" />
  </g>
);

/** The skin of the fanning wing from the ankle to the wrist; the hand slides out from under it. */
const FAN_SKIN = "M7 10L10.5 20L23 64L-18 23.5Q-12 18 -8 10Z";

const EYE = (
  <>
    <g className="rs-ff-ev">
      <circle className="rs-ff-ey" cx="6.4" cy="-.6" r="4" />
      <circle className="rs-ff-pu" cx="6.3" cy="-.4" r="2.6" />
    </g>
    <path className="rs-ff-li" d="M3.2 -.6Q6.4 2.4 9.6 -.6" />
  </>
);

const EAR = <path className="rs-ff-dk rs-ff-er" d="M4.6 -10Q8 -18.6 15 -21Q17 -11.6 12.8 -4Z" />;

const TOES =
  "M-3.4 10V5.6L-3 5M-1.7 10V5L-1.3 4.4M0 10V4.8L.4 4.2M1.7 10V5L2.1 4.4M3.4 10V5.6L3.8 5";

/** Five toes, in front of the branch. */
const FOOT = (
  <>
    <path className="rs-ff-to rs-ff-ed" d={TOES} />
    <path className="rs-ff-to" d={TOES} />
  </>
);

const ART = (
  <>
    <g className="rs-ff-sw">
      <g transform="translate(50 0)">
        <g className="rs-ff-st">{ARM}</g>
        <g className="rs-ff-mv" transform="scale(-1 1)">
          {ARM}
        </g>
        <path className="rs-ff-wg" d="M-7 9H-3Q-2 22 0 26Q2 22 3 9H7L10.4 38H-10.4Z" />
        <path
          className="rs-ff-bd rs-ff-ed"
          d="M0 28C7 28 9.4 35 11 43C12.4 51 14 56 14 62H-14C-14 56 -12.4 51 -11 43C-9.4 35 -7 28 0 28Z"
        />
        <path
          className="rs-ff-ma"
          d="M-14.6 62Q-15.6 55 -10 55.6Q-8.4 51.4 -4 53.4Q0 50 4 53.4Q8.4 51.4 10 55.6Q15.6 55 14.6 62Q18 66 15 70.6Q15.6 76 10 78H-10Q-15.6 76 -15 70.6Q-18 66 -14.6 62Z"
        />
        <g className="rs-ff-st">{HAND}</g>
        <g className="rs-ff-mv" transform="scale(-1 1)">
          {HAND}
          <g className="rs-ff-ov">
            <path className="rs-ff-wg rs-ff-ed" d={FAN_SKIN} />
            <path className="rs-ff-ba" d={FAN_SKIN} />
          </g>
        </g>
        <g className="rs-ff-hd">
          <g transform="translate(0 75) rotate(180)">
            {EAR}
            <g transform="scale(-1 1)">{EAR}</g>
            <g className="rs-ff-mz">
              <g className="rs-ff-jw">
                <path className="rs-ff-dk rs-ff-ed" d="M-4.8 14Q-6 26.4 0 26.4Q6 26.4 4.8 14Z" />
                <path className="rs-ff-mo" d="M-3.4 14Q-4.2 24 0 24Q4.2 24 3.4 14Z" />
              </g>
              <path className="rs-ff-fa rs-ff-ed" d="M-8 4Q-6.6 8 -6 13Q0 24.6 6 13Q6.6 8 8 4Z" />
            </g>
            <ellipse className="rs-ff-fa" cy="-1.6" rx="14" ry="12" />
            <g className="rs-ff-mz">
              <path
                className="rs-ff-dk"
                d="M0 4.6C3.4 4.6 4 9 5.4 13Q3.6 18.6 0 18.6Q-3.6 18.6 -5.4 13C-4 9 -3.4 4.6 0 4.6Z"
              />
              <path
                className="rs-ff-no"
                d="M0 12.4Q1.4 11.2 2.8 12.2Q4 14.2 0 15.8Q-4 14.2 -2.8 12.2Q-1.4 11.2 0 12.4Z"
              />
            </g>
            <g className="rs-ff-fc">
              {EYE}
              <g transform="scale(-1 1)">{EYE}</g>
              <path
                className="rs-ff-gl rs-ff-ev"
                d="M6.4 .8A1 1 0 0 1 8.4 .8A1 1 0 0 1 6.4 .8ZM-6.2 .8A1 1 0 0 1 -4.2 .8A1 1 0 0 1 -6.2 .8Z"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
    <path className="rs-ff-br" d="M4 7.4H96" />
    <g transform="translate(45 0)">{FOOT}</g>
    <g transform="translate(55 0)">{FOOT}</g>
  </>
);

/** Indian flying fox spinner. You can pick a behavior (wing-spread / fan / rest). */
export function IndianFlyingFoxSpinner(
  props: AnimalSpinnerProps<IndianFlyingFoxMorph, IndianFlyingFoxBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="indian-flying-fox"
      prefix="ff"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
