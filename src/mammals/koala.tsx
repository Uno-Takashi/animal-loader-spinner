import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Koala (Phascolarctos cinereus). Spec: specs/069-koala/spec.md
//
// Seen from the side, facing left, with the face turned to the viewer: it sits in the fork of a eucalypt and
// hugs the upright stem.
// Behaviors: sleeping, the head sinking onto the forearm / eating eucalyptus leaves out of its hand.
// Morphs: the gray northern and the brown southern koala, and the albino.

/** Species metadata. */
export const KOALA_INFO = {
  id: "koala",
  group: "mammals",
  nameJa: "コアラ",
  nameEn: "Koala",
  scientificName: "Phascolarctos cinereus",
  behaviors: [
    {
      id: "sleep",
      nameJa: "眠る",
      nameEn: "Sleeping",
      descriptionJa:
        "木の股にお尻をはめ、幹に抱きついて眠る。1日に19〜20時間を、座ったり眠ったりして過ごす。",
      descriptionEn:
        "Sleeps wedged in the fork of a tree, hugging the trunk. It spends 19 to 20 hours a day sitting or sleeping.",
      cycleSeconds: 6,
    },
    {
      id: "eat",
      nameJa: "ユーカリを食べる",
      nameEn: "Eating eucalyptus",
      descriptionJa: "ユーカリの葉を前歯でかみ取り、奥歯ですりつぶして食べる。",
      descriptionEn:
        "Bites off a eucalyptus leaf with its front teeth and grinds it with its cheek teeth.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [
    { id: "northern", nameJa: "北方系（灰色）", nameEn: "Northern (gray)" },
    { id: "southern", nameJa: "南方系（褐色）", nameEn: "Southern (brown)" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
  ],
  spec: "069-koala",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type KoalaMorph = (typeof KOALA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type KoalaBehavior = (typeof KOALA_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["northern", "southern", "albino"] as const;
const BEHAVIORS = ["sleep", "eat"] as const;

// edge: the line around every part of the animal. fluff: the fringe of the ears, the chest and the spots of the
// rump. chin: the same for the chin and the glint of the eye, which are ink in mono: there the nose stands alone and
// the glint is the pupil. lid: the closed eyes and the lips.
const PALETTE: Palette<
  | "body"
  | "edge"
  | "fluff"
  | "chin"
  | "nose"
  | "claw"
  | "eye"
  | "lid"
  | "mouth"
  | "wood"
  | "bark"
  | "leaf"
  | "vein"
  | "stem"
> = {
  color: {
    body: "#a3a9b2",
    edge: "#747b87",
    fluff: "#f3f0ec",
    chin: "var(--rs-fluff)",
    nose: "#363540",
    claw: "#363540",
    eye: "#2c2320",
    lid: "#3f3e48",
    mouth: "#a94b55",
    wood: "#bd9f85",
    bark: "#94755c",
    leaf: "#6f9f58",
    vein: "#4f7c40",
    stem: "#4f7c40",
  },
  mono: {
    body: "ink",
    edge: "paper",
    fluff: "paper",
    chin: "ink",
    nose: "paper",
    claw: "ink",
    eye: "paper",
    lid: "paper",
    mouth: "paper",
    wood: "ink",
    bark: "paper",
    leaf: "ink",
    vein: "paper",
    stem: "ink",
  },
  primary: "body",
  secondary: "fluff",
  morphs: {
    southern: {
      color: { body: "#94775f", edge: "#6a5241", fluff: "#efe6da" },
    },
    albino: {
      color: {
        body: "#ede4dc",
        edge: "#b7a59b",
        fluff: "#fffaf5",
        nose: "#e79a9c",
        claw: "#c9958f",
        eye: "#b4525c",
        lid: "#a5807b",
      },
    },
  },
};

// Drawn from the back: the far arm, the tree, the torso, the leg, the head, and the arm that lies over the chin.
// The arm turns at the shoulder (a1) and at the elbow (a2). The twig is drawn where it is when its first leaf
// touches the mouth; the leaf that stays in the mouth (bite) lies exactly under it, appears while it is covered,
// and then shrinks towards the lips with the chewing. The leaf of the twig (held) goes in that moment, and the next one
// comes up from under the fist.
const CSS = `
.rs-ko-f{fill:var(--rs-body);stroke:var(--rs-edge);stroke-width:1.4;stroke-linejoin:round}
.rs-ko-w{fill:var(--rs-fluff)}
.rs-ko-chin{fill:var(--rs-chin)}
.rs-ko-nose{fill:var(--rs-nose)}
.rs-ko-claw,.rs-ko-limb,.rs-ko-hem,.rs-ko-bark,.rs-ko-lid,.rs-ko-stem{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ko-limb{stroke:var(--rs-body);stroke-width:12}
.rs-ko-hem{stroke:var(--rs-edge);stroke-width:14.8}
.rs-ko-toe{stroke-width:4}
.rs-ko-toe.rs-ko-hem{stroke-width:6.8}
.rs-ko-claw{stroke:var(--rs-claw);stroke-width:1.7}
.rs-ko-wood{fill:var(--rs-wood)}
.rs-ko-bark{stroke:var(--rs-bark);stroke-width:1.3}
.rs-ko-lid{stroke:var(--rs-lid);stroke-width:1.5}
.rs-ko-eye{fill:var(--rs-eye)}
.rs-ko-glint{fill:var(--rs-chin)}
.rs-ko-mouth{fill:var(--rs-mouth);transform-origin:40px 48.6px;transform:scaleY(0)}
.rs-ko-leaf{fill:var(--rs-leaf);stroke:var(--rs-vein);stroke-width:.9;stroke-linejoin:round}
.rs-ko-stem{stroke:var(--rs-stem);stroke-width:1.5}
.rs-ko-torso{transform-origin:66px 90px}
.rs-ko-head{transform-origin:58px 50px;transform:translate(-2px,5px) rotate(-13deg)}
.rs-ko-ear{transform-origin:63px 25px}
.rs-ko-a1{transform-origin:67px 55px}
.rs-ko-a2{transform-origin:44px 67px}
.rs-ko-bite{transform-origin:39px 48px;transform:scale(0)}
.rs-ko-held{transform-origin:27px 59px}
.rs-ko-b-sleep .rs-ko-food,.rs-ko-b-sleep .rs-ko-open{display:none}
.rs-ko-b-eat .rs-ko-shut{opacity:0}
.rs-ko-b-eat .rs-ko-head{transform:rotate(0deg)}
.rs-ko-b-eat .rs-ko-a1{transform:rotate(-21.1deg)}
.rs-ko-b-eat .rs-ko-a2{transform:rotate(44deg)}
.rs-ko-b-sleep .rs-ko-torso{animation:rs-ko-breath calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-sleep .rs-ko-head{animation:rs-ko-doze calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-sleep .rs-ko-ear{animation:rs-ko-twitch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-head{animation:rs-ko-reach calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-a1{animation:rs-ko-upper calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-a2{animation:rs-ko-fore calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-jaw{animation:rs-ko-chew calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-chin{animation:rs-ko-drop calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-mouth{animation:rs-ko-gape calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-bite{animation:rs-ko-eaten calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-held{animation:rs-ko-next calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ko-b-eat .rs-ko-open{animation:rs-ko-look calc(4.8s / var(--rs-speed)) linear infinite}
.rs-ko-b-eat .rs-ko-shut{animation:rs-ko-blink calc(4.8s / var(--rs-speed)) linear infinite}
@keyframes rs-ko-breath{0%,100%{transform:scale(1)}45%{transform:scale(1.06,1.045)}}
@keyframes rs-ko-doze{0%,100%{transform:rotate(-2deg)}40%{transform:translate(-2px,5.6px) rotate(-14deg)}48%,76%{transform:translate(-2px,5px) rotate(-13deg)}}
@keyframes rs-ko-twitch{0%,56%,60%,68%,100%{transform:rotate(0deg)}58%,63%{transform:rotate(14deg)}}
@keyframes rs-ko-reach{0%,5%,94%,100%{transform:rotate(0deg)}16%,76%{transform:translate(1px,-2px) rotate(6deg)}}
@keyframes rs-ko-upper{0%,5%,93%,100%{transform:rotate(-21.1deg)}20%,76%{transform:rotate(-32.1deg)}}
@keyframes rs-ko-fore{0%,5%,93%,100%{transform:rotate(44deg)}20%,76%{transform:rotate(33.1deg)}}
@keyframes rs-ko-chew{0%,14%,22%,30%,38%,46%,54%,62%,70%,100%{transform:translate(0,0)}16%,32%,48%,64%{transform:translate(1.7px,2px)}24%,40%,56%{transform:translate(-1.7px,2px)}}
@keyframes rs-ko-drop{0%,86%,100%{transform:translateY(0)}93%{transform:translateY(2px)}}
@keyframes rs-ko-gape{0%,86%,100%{transform:scaleY(0)}93%{transform:scaleY(1)}}
@keyframes rs-ko-eaten{0%{transform:scale(0);animation-timing-function:steps(1)}4%,18%{transform:scale(1)}22%,26%{transform:scale(.84)}30%,34%{transform:scale(.68)}38%,42%{transform:scale(.5)}46%,50%{transform:scale(.34)}54%,58%{transform:scale(.2)}62%,100%{transform:scale(0)}}
@keyframes rs-ko-next{0%{transform:translate(0,0);animation-timing-function:steps(1)}4%,63%{transform:translate(4.5px,7.7px) scale(.58)}77%,100%{transform:translate(0,0)}}
@keyframes rs-ko-look{0%,59.9%,63.1%,100%{opacity:1}60%,63%{opacity:0}}
@keyframes rs-ko-blink{0%,59.9%,63.1%,100%{opacity:0}60%,63%{opacity:1}}
`;

// A sickle-shaped leaf, hanging from its stalk.
const LEAF = "M0 0C3.6 2.4 5.6 9 1.6 17.4C-2.4 12.6 -2.8 5 0 0Z";

// Three fingers, and the two that are opposed to them.
const HAND = "M20 59L14.8 55.8M20 61L13.4 60M20 62L14 64.2M22 62L18.4 68M25 63L23.6 69.2";
const FOOT = "M28 80L23 77.6M28 82L22 82M28 84L23 86.4";

const ARM = (
  <>
    <path className="rs-ko-hem" d="M67 55L44 67" />
    <g className="rs-ko-a2">
      <path className="rs-ko-toe rs-ko-hem" d={HAND} />
      <path className="rs-ko-hem" d="M44 67L21 61" />
    </g>
    <path className="rs-ko-limb" d="M67 55L44 67" />
  </>
);

const FAR_ARM = (
  <>
    <path className="rs-ko-hem" d="M52 56L24 48" />
    <path className="rs-ko-limb" d="M52 56L24 48" />
  </>
);

// In mono the tree is a thin line: filled, it would swallow the outline of the animal.
const WOOD = (
  <>
    <path
      className="rs-ko-wood"
      d="M9 6C9 .4 19 .4 19.4 6C20 32 22 58 27 80C29 86 34 87 42 86.6C62 86 80 80 87.6 62C89.4 57.4 97 59.4 96 64.6C91 84 74 94.4 50 95.6C40 96.2 34 97 33 98.4Q32.2 99.4 31 99.4H18Q15.6 99.4 15.4 97C13 66 9.4 40 9 6Z"
    />
    <path className="rs-ko-bark" d="M13.6 13L14 22M20 88L21 95M56 93Q66 91.6 73 88" />
  </>
);
const OUTLINE = (
  <path
    className="rs-ko-stem"
    d="M22.6 50Q20 28 19.4 6C19 .8 9 .8 9 6C9.4 40 13 66 15.4 95Q15.6 98 18 98H31Q32.4 98 33 97.4C36 96.6 40 97.4 50 97C75 96 92.6 86 97 64.6C98 59.4 89.4 57.4 87.6 62"
  />
);

const ART = (
  <>
    <path className="rs-ko-stem" d="M91 62Q92.4 54 89.4 47" />
    <path className="rs-ko-leaf" transform="translate(89.6 48) rotate(-172) scale(.8)" d={LEAF} />
    <path className="rs-ko-leaf" transform="translate(91 52) rotate(-128) scale(.6)" d={LEAF} />
    <path className="rs-ko-leaf" transform="translate(91.4 57) rotate(-75) scale(.45)" d={LEAF} />
    <g className="rs-ko-torso">
      <path
        className="rs-ko-f"
        d="M58 34C75 34 86 48 87.6 64C89 80 80 91 65 91C46 91 27 90 26 76C25 60 40 40 58 34Z"
      />
      <path
        className="rs-ko-w rs-ko-chest"
        d="M35.4 55.4C46 50 56 54 62 60L50 74L28.6 78C27.6 68 30.4 60 35.4 55.4Z"
      />
      <path
        className="rs-ko-w rs-ko-spots"
        d="M83.4 70a1.5 2.3 0 1 0 .1 0ZM83.6 76a1.2 1.6 0 1 0 .1 0ZM83.4 60a1.2 1.8 0 1 0 .1 0ZM79.4 66a1 1.5 0 1 0 .1 0Z"
      />
    </g>
    <path className="rs-ko-toe rs-ko-hem" d={FOOT} />
    <path
      className="rs-ko-f"
      d="M80 80C81 68 70 61 58 64C48 67 40 74 29 76C24 77 23 87 29 88C38 89 44 86 50 85C54 91 78 92 80 80Z"
    />
    <path className="rs-ko-toe rs-ko-limb" d={FOOT} />
    <path
      className="rs-ko-claw rs-ko-foot"
      d="M22.4 77.4L19.4 76M21.4 82L18 82M22.4 86.6L19.6 88"
    />
    <g className="rs-ko-head">
      <g className="rs-ko-far">
        <path
          className="rs-ko-f"
          d="M35 25C38 14 33 8.4 25.6 9Q20.8 8.2 20.4 11.4Q16.2 12 17.2 15.4Q13.4 17.4 15.6 20.6Q13.6 24 17 25.4Q17.4 29 21.4 28.6L27 31Z"
        />
        <path
          className="rs-ko-w"
          d="M33 25C33 16 29.6 12.2 25 12.8L20.8 15.6L23.8 16.8L18.8 20L22.8 20.6L19.8 24.6L23.8 23.8L24 27.6Z"
        />
      </g>
      <g className="rs-ko-ear">
        <path
          className="rs-ko-f"
          d="M60 25C57 13 64 6 74 7Q80 6.4 80.4 10Q85.4 10.6 84.2 14.4Q88.4 16.4 86 20Q88.8 23.6 85 25.6Q85.4 30 80.8 29.8Q78.8 33.6 75 31.6Q71 34 66 32Z"
        />
        <path
          className="rs-ko-w"
          d="M63 25C62 16 67 11 74.6 11.2L80 14.6L76.4 16L82.6 19.8L77.6 20.4L81.6 25.4L76.4 24.4L77 29.4L73 26.6L70 30Z"
        />
      </g>
      <path
        className="rs-ko-f rs-ko-skull"
        d="M48 14C61 14 69 22 69 34C69 46 60 54 46 54C32 54 25 46 25 36C25 23 34 14 48 14Z"
      />
      <g className="rs-ko-jaw">
        <ellipse className="rs-ko-chin" cx="40" cy="47" rx="8.8" ry="5" />
        <path
          className="rs-ko-mouth"
          d="M35.4 48Q38 50 39.8 48Q42 50.4 45.4 47.6C45.4 52.4 43.2 53.8 40 53.8C37 53.8 35.4 52 35.4 48Z"
        />
        <path className="rs-ko-lid" d="M35.4 48Q38 50 39.8 48Q42 50.4 45.4 47.6" />
        <g className="rs-ko-bite">
          <path className="rs-ko-leaf" transform="translate(27 59) rotate(-137)" d={LEAF} />
        </g>
      </g>
      <path
        className="rs-ko-nose"
        d="M39 27C43 27 45.2 33 45.2 38C45.2 43 42.6 45.6 39.4 45.6C36 45.6 33.8 43 33.8 38C33.8 33 35.4 27 39 27Z"
      />
      <g className="rs-ko-open">
        <circle className="rs-ko-eye" cx="29.6" cy="32" r="2.4" />
        <circle className="rs-ko-eye" cx="52" cy="32" r="2.6" />
        <circle className="rs-ko-glint" cx="30" cy="31.5" r="1.15" />
        <circle className="rs-ko-glint" cx="52.5" cy="31.5" r="1.15" />
      </g>
      <path
        className="rs-ko-lid rs-ko-shut"
        d="M27.2 32Q29.8 34.8 32.2 32.6M48.8 32.6Q51.8 35.4 55.2 32.4"
      />
    </g>
    <g className="rs-ko-a1">
      {ARM}
      <g className="rs-ko-a2">
        <g className="rs-ko-food" transform="rotate(-44 44 67) rotate(21.1 67 55)">
          <path className="rs-ko-stem" d="M31 64L27 59L19 47" />
          <g className="rs-ko-held">
            <path className="rs-ko-leaf" transform="translate(27 59) rotate(-137)" d={LEAF} />
          </g>
          <path className="rs-ko-leaf" transform="translate(24 54) rotate(75) scale(.8)" d={LEAF} />
          <path
            className="rs-ko-leaf"
            transform="translate(19 47) rotate(150) scale(.8)"
            d={LEAF}
          />
          <path
            className="rs-ko-leaf"
            transform="translate(21.4 50.6) rotate(-165) scale(.8)"
            d={LEAF}
          />
        </g>
        <path className="rs-ko-limb" d="M44 67L21 61" />
        <path className="rs-ko-toe rs-ko-limb rs-ko-finger" d={HAND} />
        <path
          className="rs-ko-claw rs-ko-hand"
          d="M14.2 55.4L11.4 53.4M12.8 59.8L9.4 59.6M13.4 64.4L10.4 65.8M18 68.6L16.4 71.4M23.4 69.8L22.8 73"
        />
      </g>
    </g>
  </>
);

/**
 * Koala spinner. You can pick a behavior (sleeping / eating eucalyptus) and a morph (northern / southern /
 * albino).
 */
export function KoalaSpinner(props: AnimalSpinnerProps<KoalaMorph, KoalaBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="koala"
      prefix="ko"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {FAR_ARM}
      {props.variant === "mono" ? OUTLINE : WOOD}
      {ART}
    </SpinnerFrame>
  );
}
