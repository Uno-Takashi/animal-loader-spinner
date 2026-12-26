import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Brown-throated sloth (Bradypus variegatus). Spec: specs/074-three-toed-sloth/spec.md
//
// Seen from the side, hanging belly up under a branch, the head to the right and the right way up.
// Behaviors: travel (limb by limb along the branch, which passes to the left) / look-around (hanging still,
// the head turns from ahead to back over the body).
// Morphs: normal, algae (green fur) and male (the patch on the back). The outline is the same for all.

/** Species metadata. */
export const THREE_TOED_SLOTH_INFO = {
  id: "three-toed-sloth",
  group: "mammals",
  nameJa: "ノドチャミユビナマケモノ",
  nameEn: "Brown-throated sloth",
  scientificName: "Bradypus variegatus",
  behaviors: [
    {
      id: "travel",
      nameJa: "枝にぶら下がって進む",
      nameEn: "Travel under a branch",
      descriptionJa:
        "枝の下に仰向けにぶら下がり、かぎ爪で枝をつかみながら、手足を一本ずつ運んでゆっくり進む。",
      descriptionEn:
        "Hangs belly up under a branch and moves along it slowly, one limb after the other, holding on with its hooked claws.",
      cycleSeconds: 6,
    },
    {
      id: "look-around",
      nameJa: "首を回して見まわす",
      nameEn: "Look around",
      descriptionJa:
        "ぶら下がったまま首を回す。首がよく回るので、体が仰向けでも顔を正しい向きに保てる。",
      descriptionEn:
        "Turns its head while it hangs. The neck turns so far that the face stays the right way up although the body is upside down.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "algae", nameJa: "藻で緑色になった毛", nameEn: "Green with algae" },
    { id: "male", nameJa: "オス（背中の模様）", nameEn: "Male (back patch)" },
  ],
  spec: "074-three-toed-sloth",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ThreeToedSlothMorph = (typeof THREE_TOED_SLOTH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ThreeToedSlothBehavior = (typeof THREE_TOED_SLOTH_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "algae", "male"] as const;
const BEHAVIORS = ["travel", "look-around"] as const;

// far: the limbs of the far side. line: the edge of the near limbs and the strands of fur. hood: crown and throat.
// edge: parts the near limbs from the far ones in mono; in color the far ones are darker. mask: the stripe through the
// eye. rim: what parts a claw from the branch. patch and mark: the back of the male; the others have it in the color of
// the body.
const PALETTE: Palette<
  | "body"
  | "far"
  | "line"
  | "edge"
  | "hood"
  | "face"
  | "mask"
  | "eye"
  | "glint"
  | "claw"
  | "rim"
  | "patch"
  | "mark"
  | "branch"
  | "bark"
> = {
  color: {
    body: "#a8937a",
    far: "#7f6b57",
    line: "#7a6552",
    edge: "transparent",
    hood: "#6f5745",
    face: "#ead9b8",
    mask: "#54402f",
    eye: "#1e1512",
    glint: "#ffffff",
    claw: "#ecdcb6",
    rim: "#5b4633",
    patch: "var(--rs-body)",
    mark: "var(--rs-body)",
    branch: "#7d6040",
    bark: "#5c442c",
  },
  mono: {
    body: "ink",
    far: "ink",
    line: "paper",
    edge: "paper",
    hood: "ink",
    face: "paper",
    mask: "ink",
    eye: "ink",
    glint: "paper",
    claw: "ink",
    rim: "paper",
    patch: "ink",
    mark: "ink",
    branch: "ink",
    bark: "paper",
  },
  primary: "body",
  secondary: "face",
  morphs: {
    algae: {
      color: { body: "#8f9a62", far: "#66713f", line: "#626d3d", hood: "#6a5a3f" },
    },
    male: {
      color: {
        body: "#b39c83",
        far: "#86715d",
        line: "#7d6855",
        patch: "#ec9b3b",
        mark: "#4f3828",
      },
      mono: { patch: "paper" },
    },
  },
};

// A limb is built from the branch down: the paw (h) is placed, then the forearm (w) and the upper arm (e) turn on
// it. A paw that holds on therefore keeps exactly the speed of the branch, and what is rounded in the angles ends
// inside the trunk. The claws are drawn once more in front of the branch, with the motion of their paw.
const CSS = `
.rs-sl-f{fill:var(--rs-body)}
.rs-sl-fa .rs-sl-f{fill:var(--rs-far)}
.rs-sl-ln,.rs-sl-cl,.rs-sl-ri,.rs-sl-br,.rs-sl-ba,.rs-sl-li{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-sl-ln{stroke:var(--rs-line);stroke-width:1.4}
.rs-sl-ou .rs-sl-f{fill:none;stroke:var(--rs-edge);stroke-width:2.8}
.rs-sl-h .rs-sl-ln{display:none}
.rs-sl-ou .rs-sl-ln{display:inline;stroke-width:2.8}
.rs-sl-ho{fill:var(--rs-hood)}
.rs-sl-fc{fill:var(--rs-face)}
.rs-sl-ma{fill:var(--rs-mask)}
.rs-sl-ey{fill:var(--rs-eye)}
.rs-sl-gl{fill:var(--rs-glint)}
.rs-sl-sm{fill:none;stroke:var(--rs-mask);stroke-width:1.3;stroke-linecap:round}
.rs-sl-li{stroke:var(--rs-face);stroke-width:1.1;opacity:0}
.rs-sl-cl{stroke:var(--rs-claw);stroke-width:1.5}
.rs-sl-ri{stroke:var(--rs-rim);stroke-width:3.2}
.rs-sl-ed{fill:none;stroke:var(--rs-rim);stroke-width:1.2;stroke-linecap:round}
.rs-sl-pa{fill:var(--rs-patch)}
.rs-sl-mk{fill:var(--rs-mark)}
.rs-sl-br{stroke:var(--rs-branch);stroke-width:7}
.rs-sl-kn{stroke-width:9.4;stroke-dasharray:3 27}
.rs-sl-ba{stroke:var(--rs-bark);stroke-width:1.1;stroke-dasharray:7 9 3 11}
.rs-sl-e{transform-origin:0px 24.5px}
.rs-sl-le .rs-sl-e{transform-origin:0px 20px}
.rs-sl-sw{transform-origin:50px 20px}
.rs-sl-bo{transform-origin:42px 60px}
.rs-sl-hd{transform-origin:68px 64px}
.rs-sl-tu{transform:translateX(4px) scaleX(.92)}
.rs-sl-no{transform:translateX(1.5px)}
.rs-sl-ar .rs-sl-h{transform:translate(68px,22px)}
.rs-sl-ar .rs-sl-w{transform:rotate(43.4deg)}
.rs-sl-ar .rs-sl-e{transform:rotate(-62.1deg)}
.rs-sl-fa.rs-sl-ar .rs-sl-h{transform:translate(51px,22px)}
.rs-sl-fa.rs-sl-ar .rs-sl-w{transform:rotate(20.5deg)}
.rs-sl-fa.rs-sl-ar .rs-sl-e{transform:rotate(-63deg)}
.rs-sl-le .rs-sl-h{transform:translate(18px,22px)}
.rs-sl-le .rs-sl-w{transform:rotate(-41.4deg)}
.rs-sl-le .rs-sl-e{transform:rotate(59.6deg)}
.rs-sl-fa.rs-sl-le .rs-sl-h{transform:translate(32px,22px)}
.rs-sl-fa.rs-sl-le .rs-sl-w{transform:rotate(-18.2deg)}
.rs-sl-fa.rs-sl-le .rs-sl-e{transform:rotate(59.6deg)}
.rs-sl-b-travel .rs-sl-ar .rs-sl-h{animation:rs-sl-arm-h calc(6s / var(--rs-speed)) linear infinite;animation-delay:calc(-3.9s / var(--rs-speed))}
.rs-sl-b-travel .rs-sl-ar .rs-sl-w{animation:rs-sl-arm-w calc(6s / var(--rs-speed)) linear infinite;animation-delay:calc(-3.9s / var(--rs-speed))}
.rs-sl-b-travel .rs-sl-ar .rs-sl-e{animation:rs-sl-arm-e calc(6s / var(--rs-speed)) linear infinite;animation-delay:calc(-3.9s / var(--rs-speed))}
.rs-sl-b-travel .rs-sl-le .rs-sl-h{animation:rs-sl-leg-h calc(6s / var(--rs-speed)) linear infinite}
.rs-sl-b-travel .rs-sl-le .rs-sl-w{animation:rs-sl-leg-w calc(6s / var(--rs-speed)) linear infinite}
.rs-sl-b-travel .rs-sl-le .rs-sl-e{animation:rs-sl-leg-e calc(6s / var(--rs-speed)) linear infinite}
.rs-sl-b-travel .rs-sl-fa.rs-sl-ar g{animation-delay:calc(-.9s / var(--rs-speed))}
.rs-sl-b-travel .rs-sl-fa.rs-sl-le g{animation-delay:calc(-3s / var(--rs-speed))}
.rs-sl-b-travel .rs-sl-bo{animation:rs-sl-body calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-travel .rs-sl-hd{animation:rs-sl-nod calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-travel .rs-sl-tu{animation:rs-sl-heed calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-travel .rs-sl-kn,.rs-sl-b-travel .rs-sl-ba{animation:rs-sl-pass calc(6s / var(--rs-speed)) linear infinite}
.rs-sl-b-look-around .rs-sl-sw{animation:rs-sl-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-look-around .rs-sl-hd{animation:rs-sl-neck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-look-around .rs-sl-tu{animation:rs-sl-turn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-b-look-around .rs-sl-no{animation:rs-sl-nose calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sl-op{animation:rs-sl-open calc(6s / var(--rs-speed)) linear infinite}
.rs-sl-li{animation:rs-sl-lid calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-sl-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:30}}
@keyframes rs-sl-body{0%,100%{transform:translate(-.68px,.83px) rotate(.9deg)}25%{transform:translate(.99px,.56px) rotate(1.32deg)}50%{transform:translate(.68px,-.83px) rotate(-.9deg)}75%{transform:translate(-.99px,-.56px) rotate(-1.32deg)}}
@keyframes rs-sl-nod{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}
@keyframes rs-sl-heed{0%,12%,100%{transform:translateX(2.4px) scaleX(.97)}30%,78%{transform:translateX(5.6px) scaleX(.8)}}
@keyframes rs-sl-sway{0%,100%{transform:skewX(-1.6deg)}50%{transform:skewX(1.6deg)}}
@keyframes rs-sl-neck{0%,16%,100%{transform:translate(1px,0) rotate(3deg)}50%,70%{transform:translate(-3px,-1px) rotate(-9deg)}}
@keyframes rs-sl-turn{0%,16%,100%{transform:translateX(6px) scaleX(.74)}33%{transform:translateX(0) scaleX(1)}50%,70%{transform:translateX(-4.8px) scaleX(.74)}85%{transform:translateX(0) scaleX(1)}}
@keyframes rs-sl-nose{0%,16%,100%{transform:translateX(2.4px)}50%,70%{transform:translateX(-2.4px)}}
@keyframes rs-sl-open{0%,56%,65%,100%{opacity:1}58%,63%{opacity:0}}
@keyframes rs-sl-lid{0%,56%,65%,100%{opacity:0}58%,63%{opacity:1}}
@keyframes rs-sl-arm-h{0%,100%{transform:translate(76px,22px)}80%{transform:translate(52px,22px)}83%{transform:translate(52.1px,17.4px)}86%{transform:translate(55.4px,15.1px)}90%{transform:translate(64px,14px)}94%{transform:translate(72.6px,15.1px)}97%{transform:translate(75.9px,17.4px)}}
@keyframes rs-sl-arm-w{0%,100%{transform:rotate(51.4deg)}13%{transform:rotate(44.4deg)}27%{transform:rotate(40deg)}40%{transform:rotate(41.1deg)}53%{transform:rotate(37.9deg)}67%{transform:rotate(26.6deg)}80%{transform:rotate(19.2deg)}83%{transform:rotate(8.9deg)}86%{transform:rotate(7.9deg)}90%{transform:rotate(16.1deg)}94%{transform:rotate(25.3deg)}97%{transform:rotate(36deg)}}
@keyframes rs-sl-arm-e{0%,100%{transform:rotate(-54.8deg)}13%{transform:rotate(-51.6deg)}27%{transform:rotate(-58.4deg)}40%{transform:rotate(-70deg)}53%{transform:rotate(-69.9deg)}67%{transform:rotate(-60.3deg)}80%{transform:rotate(-60.4deg)}83%{transform:rotate(-37.9deg)}86%{transform:rotate(-27.2deg)}90%{transform:rotate(-22deg)}94%{transform:rotate(-18.3deg)}97%{transform:rotate(-29.6deg)}}
@keyframes rs-sl-leg-h{0%,100%{transform:translate(35px,22px)}80%{transform:translate(11px,22px)}83%{transform:translate(11.1px,18.3px)}86%{transform:translate(14.4px,16.4px)}90%{transform:translate(23px,15.5px)}94%{transform:translate(31.6px,16.4px)}97%{transform:translate(34.9px,18.3px)}}
@keyframes rs-sl-leg-w{0%,100%{transform:rotate(-8.3deg)}13%{transform:rotate(-22.1deg)}27%{transform:rotate(-30.6deg)}40%{transform:rotate(-33.1deg)}53%{transform:rotate(-38.2deg)}67%{transform:rotate(-45.3deg)}80%{transform:rotate(-47.7deg)}83%{transform:rotate(-27.7deg)}86%{transform:rotate(-17.4deg)}90%{transform:rotate(-4.7deg)}94%{transform:rotate(7.4deg)}97%{transform:rotate(9deg)}}
@keyframes rs-sl-leg-e{0%,100%{transform:rotate(50.7deg)}13%{transform:rotate(60.8deg)}27%{transform:rotate(66.5deg)}40%{transform:rotate(63.5deg)}53%{transform:rotate(57.6deg)}67%{transform:rotate(53.6deg)}80%{transform:rotate(50.3deg)}83%{transform:rotate(16.2deg)}86%,90%,94%{transform:rotate(7.2deg)}97%{transform:rotate(13.8deg)}}
`;

const ARM = (
  <g className="rs-sl-h">
    <path className="rs-sl-f" d="M-4.6 0V-5.4A4.6 3.2 0 0 1 4.6 -5.4V0A4.6 4.6 0 0 1 -4.6 0Z" />
    <g className="rs-sl-w">
      <g className="rs-sl-e">
        <path
          className="rs-sl-f"
          d="M-5.8 24.5A5.8 5.8 0 0 1 5.8 24.5C5.8 34 7.6 40 7.6 49A7.6 7.6 0 0 1 -7.6 49C-7.6 40 -5.8 34 -5.8 24.5Z"
        />
        <path className="rs-sl-ln" d="M-7.2 42L-7.6 49A7.6 7.6 0 0 0 3.4 55.8" />
      </g>
      <path
        className="rs-sl-f"
        d="M-4.2 0A4.2 4.2 0 0 1 4.2 0C4.2 9 5.8 16 5.8 24.5A5.8 5.8 0 0 1 -5.8 24.5C-5.8 16 -4.2 9 -4.2 0Z"
      />
    </g>
  </g>
);

const LEG = (
  <g className="rs-sl-h">
    <path className="rs-sl-f" d="M-4.6 0V-5.4A4.6 3.2 0 0 1 4.6 -5.4V0A4.6 4.6 0 0 1 -4.6 0Z" />
    <g className="rs-sl-w">
      <g className="rs-sl-e">
        <path
          className="rs-sl-f"
          d="M-6.2 20A6.2 6.2 0 0 1 6.2 20C6.2 28 8.4 32 8.4 40A8.4 8.4 0 0 1 -8.4 40C-8.4 32 -6.2 28 -6.2 20Z"
        />
        <path className="rs-sl-ln" d="M-5.9 46A8.4 8.4 0 0 0 8.4 40L8 35" />
      </g>
      <path
        className="rs-sl-f"
        d="M-4.2 0A4.2 4.2 0 0 1 4.2 0C4.2 8 6.2 13 6.2 20A6.2 6.2 0 0 1 -6.2 20C-6.2 13 -4.2 8 -4.2 0Z"
      />
    </g>
  </g>
);

const CLAWS = (
  <g className="rs-sl-h">
    <path
      className="rs-sl-ri"
      d="M-2.9 -5.6Q-1.9 -2 -3.3 1.4M0 -5.6Q1 -2 -.4 1.8M2.9 -5.6Q3.9 -2 2.5 1.4"
    />
    <path
      className="rs-sl-cl"
      d="M-2.9 -5.6Q-1.9 -2 -3.3 1.4M0 -5.6Q1 -2 -.4 1.8M2.9 -5.6Q3.9 -2 2.5 1.4"
    />
  </g>
);

const EYE = (
  <>
    <path
      className="rs-sl-ma"
      d="M2.4 .8C2.6 -2.4 5.4 -3.4 8 -1.8C10.4 -.2 11.6 2.8 11.4 5.6C8.6 5 3 4.6 2.4 .8Z"
    />
    <g className="rs-sl-op">
      <circle className="rs-sl-ey" cx="5.4" cy=".6" r="2" />
      <circle className="rs-sl-gl" cx="6" cy="-.1" r=".75" />
    </g>
    <path className="rs-sl-li" d="M3.6 .8Q5.4 2.2 7.2 .8" />
  </>
);

const ART = (
  <g transform="translate(0 5)">
    <g className="rs-sl-sw">
      <g transform="translate(4 0)">
        <g className="rs-sl-fa rs-sl-le">{LEG}</g>
        <g className="rs-sl-fa rs-sl-ar">{ARM}</g>
      </g>
      <g className="rs-sl-bo">
        <path
          className="rs-sl-f rs-sl-tr"
          d="M17 55C19 46 28 44 38 44.4C46 44.8 52 45.6 58 50.6C64 55.6 74 66 70 75Q68.6 79 65 81.2Q64.6 80.2 63.4 80.4Q61 83 57.2 84Q56.8 83 55.4 83.2Q52.4 85.2 48.4 85.4Q48 84.4 46.6 84.4Q42.6 87 37 87.2Q38 82.8 35.6 80.8Q32 83.6 28 83.2Q29.6 79.6 26 77Q18.6 74.6 16.6 69Q13 70.6 9.6 68.6Q8 64.6 11 62.6Q15 61 17 55Z"
        />
        <path
          className="rs-sl-pa"
          d="M37.6 82C36 72 45 66 56 67.4C64 68.4 68.6 71.4 70 75Q56 82 37.6 82Z"
        />
        <path
          className="rs-sl-mk"
          d="M37.8 81.4Q56 81.4 70.2 74.6Q68.6 79 65 81.2Q64.6 80.2 63.4 80.4Q61 83 57.2 84Q56.8 83 55.4 83.2Q52.4 85.2 48.4 85.4Q48 84.4 46.6 84.4Q42.6 87 37 87.2Q38 84 37.8 81.4Z"
        />
        <path
          className="rs-sl-ln"
          d="M27 72Q28 74 27.4 76M36 68Q37 71.4 35.6 74.4M44 63Q45 66.4 43.6 69.4"
        />
      </g>
      <g className="rs-sl-le">
        <g className="rs-sl-ou">{LEG}</g>
        {LEG}
      </g>
      <g className="rs-sl-ar">
        <g className="rs-sl-ou">{ARM}</g>
        {ARM}
      </g>
      <g className="rs-sl-bo">
        <g className="rs-sl-hd">
          <path
            className="rs-sl-ho"
            d="M78 45C87.6 45 94 51.6 94 60C94 69 87 75 78 75C68.6 75 62 69 62 60C62 51.6 68.4 45 78 45Z"
          />
          <path className="rs-sl-ed" d="M66.4 50.6Q59.6 59.6 65 68.8" />
          <g transform="translate(78 60)">
            <g className="rs-sl-tu">
              <path
                className="rs-sl-fc"
                d="M-11.4 1C-11.4 -7.4 -4.6 -9.6 0 -6.6C4.6 -9.6 11.4 -7.4 11.4 1C11.4 8 6.4 12 0 12C-6.4 12 -11.4 8 -11.4 1Z"
              />
              {EYE}
              <g transform="scale(-1 1)">{EYE}</g>
              <g className="rs-sl-no">
                <ellipse className="rs-sl-ey" cx="0" cy="3.6" rx="2.9" ry="2" />
                <path className="rs-sl-sm" d="M-4.6 6.8Q0 10.8 4.6 6.8" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
    <path className="rs-sl-br" d="M-4 20.5H104" />
    <path className="rs-sl-br rs-sl-kn" d="M-34 20.5H136" />
    <path className="rs-sl-ba" d="M-34 21.6H136" />
    <g transform="translate(4 0)">
      <g className="rs-sl-fa rs-sl-le">{CLAWS}</g>
      <g className="rs-sl-fa rs-sl-ar">{CLAWS}</g>
    </g>
    <g className="rs-sl-le">{CLAWS}</g>
    <g className="rs-sl-ar">{CLAWS}</g>
  </g>
);

/**
 * Brown-throated sloth spinner. You can pick a behavior (travel / look-around) and a morph (normal / algae /
 * male).
 */
export function ThreeToedSlothSpinner(
  props: AnimalSpinnerProps<ThreeToedSlothMorph, ThreeToedSlothBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="three-toed-sloth"
      prefix="sl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
