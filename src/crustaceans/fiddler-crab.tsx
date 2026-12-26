import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ring-legged fiddler crab (Austruca annulipes), a male. Spec: specs/094-fiddler-crab/spec.md
//
// Seen from the front, standing on the sand. The giant claw is the one on the right of the picture; it is drawn
// pointing to the left from its wrist, and gets shorter (scale) while it is turned toward the viewer.
// Behaviors: wave (out to the side, up, and back over the eyes, twice with the body held up, then the crab sits
// down) / feed (the small claw carries sand to the mouth, the giant one hangs beside it, fingers down).
// Morphs: natural colorings of the shell, dark with white stripes, dark with blue ones, and pale.

/** Species metadata. */
export const FIDDLER_CRAB_INFO = {
  id: "fiddler-crab",
  group: "crustaceans",
  nameJa: "インドシオマネキ",
  nameEn: "Ring-legged fiddler crab",
  scientificName: "Austruca annulipes",
  behaviors: [
    {
      id: "wave",
      nameJa: "はさみを振る",
      nameEn: "Claw wave",
      descriptionJa:
        "オスは巨大なはさみを横へ振り出し、高く上げてから、顔の前に戻す。メスへの求愛で、応じたメスはオスのあとから巣穴に入る。",
      descriptionEn:
        "The male swings his giant claw out to the side, lifts it high and brings it back in front of his face. It is courtship: a female that accepts follows him into his burrow.",
      cycleSeconds: 4,
    },
    {
      id: "feed",
      nameJa: "食べる",
      nameEn: "Feed",
      descriptionJa:
        "小さいほうのはさみで泥や砂を少しずつつまみ、口へ運ぶ。巨大なはさみは食事には使わない。",
      descriptionEn:
        "Takes small amounts of mud and sand with its small claw and puts them into its mouth. The giant claw is not used for feeding.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "blue", nameJa: "青い縞", nameEn: "Blue-striped" },
    { id: "pale", nameJa: "淡色", nameEn: "Pale" },
  ],
  spec: "094-fiddler-crab",
} as const satisfies SpeciesInfo;

/** Available morphs (natural colorings). */
export type FiddlerCrabMorph = (typeof FIDDLER_CRAB_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type FiddlerCrabBehavior = (typeof FIDDLER_CRAB_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "blue", "pale"] as const;
const BEHAVIORS = ["wave", "feed"] as const;

// far: the hindmost legs. arm and finger: the arms and the fingers of both claws. edge: the line that parts
// overlapping parts. sand: the ground, the balls on it and what the small claw carries.
const PALETTE: Palette<
  | "body"
  | "band"
  | "face"
  | "mouth"
  | "leg"
  | "far"
  | "ring"
  | "arm"
  | "claw"
  | "finger"
  | "stalk"
  | "eye"
  | "glint"
  | "edge"
  | "sand"
> = {
  color: {
    body: "#43324c",
    band: "#f4f7f5",
    face: "#d9a79a",
    mouth: "#b5776c",
    leg: "#a93a34",
    far: "#7e2b35",
    ring: "#dd8a74",
    arm: "#f0813a",
    claw: "#f58d86",
    finger: "#fabcae",
    stalk: "#e3b744",
    eye: "#241a26",
    glint: "#ffffff",
    edge: "#6b2634",
    sand: "#b99b72",
  },
  mono: {
    body: "ink",
    band: "paper",
    face: "ink",
    mouth: "ink",
    leg: "ink",
    far: "ink",
    ring: "ink",
    arm: "ink",
    claw: "ink",
    finger: "ink",
    stalk: "ink",
    eye: "ink",
    glint: "paper",
    edge: "paper",
    sand: "ink",
  },
  primary: "body",
  secondary: "claw",
  morphs: {
    blue: { color: { body: "#3a2a38", band: "#8fd6ee" } },
    pale: { color: { body: "#d9cfbd", band: "#8f7f78", claw: "#f4dfd3", finger: "#fbf0e9" } },
  },
};

const CSS = `
.rs-fc-cap,.rs-fc-face,.rs-fc-arm,.rs-fc-palm,.rs-fc-finger{stroke:var(--rs-edge);stroke-width:1.2;stroke-linejoin:round}
.rs-fc-cap{fill:var(--rs-body)}
.rs-fc-face{fill:var(--rs-face)}
.rs-fc-mouth{fill:none;stroke:var(--rs-mouth);stroke-width:1.2;stroke-linejoin:round}
.rs-fc-arm{fill:var(--rs-arm)}
.rs-fc-palm{fill:var(--rs-claw)}
.rs-fc-finger{fill:var(--rs-finger)}
.rs-fc-band{fill:none;stroke:var(--rs-band);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.rs-fc-thigh,.rs-fc-shin,.rs-fc-ring,.rs-fc-stalk{fill:none;stroke:var(--rs-leg);stroke-width:5.6;stroke-linecap:round;stroke-linejoin:round}
.rs-fc-shin{stroke-width:4}
.rs-fc-far{stroke:var(--rs-far)}
.rs-fc-ring{stroke:var(--rs-ring);stroke-width:4;stroke-linecap:butt}
.rs-fc-stalk{stroke:var(--rs-stalk);stroke-width:3.2}
.rs-fc-ground,.rs-fc-ball{fill:none;stroke:var(--rs-sand);stroke-width:1.8;stroke-linecap:round}
.rs-fc-ball{stroke-width:4.6}
.rs-fc-food{fill:var(--rs-sand);stroke:var(--rs-edge);opacity:0}
.rs-fc-eye{fill:var(--rs-eye);stroke:var(--rs-stalk);stroke-width:1.5}
.rs-fc-glint{fill:var(--rs-glint)}
.rs-fc-legs{transform-origin:48px 92px}
.rs-fc-body{transform-origin:48px 76px}
.rs-fc-eyes{transform-origin:48px 58px}
.rs-fc-food{transform-origin:19px 0px}
.rs-fc-mouth{transform-origin:48px 76px}
.rs-fc-b-wave .rs-fc-big{transform:rotate(-44deg);animation:rs-fc-swing calc(2s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-claw{transform:rotate(141deg);animation:rs-fc-wave calc(2s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-root{transform:translate(34.5px,78px)}
.rs-fc-b-wave .rs-fc-small{transform:rotate(24deg);animation:rs-fc-lift calc(2s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-nips{transform:rotate(-128deg);animation:rs-fc-open calc(2s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-body{transform:translateY(-4.6px) rotate(-2deg);animation:rs-fc-rise calc(4s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-legs{transform:scaleY(1.271);animation:rs-fc-stretch calc(4s / var(--rs-speed)) linear infinite}
.rs-fc-b-wave .rs-fc-eyes{animation:rs-fc-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-fc-b-feed .rs-fc-big{transform:translate(1px,-9px) rotate(-32deg)}
.rs-fc-b-feed .rs-fc-big .rs-fc-arm{transform:scaleX(1.12)}
.rs-fc-b-feed .rs-fc-claw{transform:translate(5px) rotate(-32deg) scaleX(.74)}
.rs-fc-b-feed .rs-fc-small{transform:rotate(-97deg);animation:rs-fc-reach calc(1.5s / var(--rs-speed)) linear infinite}
.rs-fc-b-feed .rs-fc-nips{transform:rotate(48deg);animation:rs-fc-scoop calc(1.5s / var(--rs-speed)) linear infinite}
.rs-fc-b-feed .rs-fc-food{animation:rs-fc-food calc(1.5s / var(--rs-speed)) linear infinite}
.rs-fc-b-feed .rs-fc-body{animation:rs-fc-dip calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-fc-b-feed .rs-fc-mouth{animation:rs-fc-chew calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-fc-b-feed .rs-fc-eyes{animation:rs-fc-look calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-fc-look{0%,100%{transform:skewX(0deg)}30%{transform:skewX(3deg)}75%{transform:skewX(-3deg)}}
@keyframes rs-fc-food{0%,44%{opacity:0;transform:scale(1)}44.01%,86%{opacity:1;transform:scale(1)}96%{opacity:1;transform:scale(0)}96.01%,100%{opacity:0;transform:scale(1)}}
@keyframes rs-fc-dip{0%,10%,100%{transform:translateY(0) rotate(0deg)}45%{transform:translateY(1.6px) rotate(-3deg)}}
@keyframes rs-fc-chew{0%,16%,70%,100%{transform:scale(1)}8%,82%{transform:scale(1.12,.94)}}
@keyframes rs-fc-swing{0%,100%{transform:rotate(-44deg)}4%{transform:rotate(-47deg)}8%,16%{transform:rotate(-50deg)}12%{transform:rotate(-51deg)}20%{transform:rotate(-48deg)}24%{transform:rotate(-43deg)}28%{transform:rotate(-36deg)}33%{transform:rotate(-28deg)}38%{transform:rotate(-23deg)}44%{transform:rotate(-21deg)}50%,70%{transform:rotate(-22deg)}74%{transform:rotate(-15deg)}78%{transform:rotate(-7deg)}82%{transform:rotate(-6deg)}86%{transform:rotate(-16deg)}90%{transform:rotate(-30deg)}95%{transform:rotate(-41deg)}}
@keyframes rs-fc-wave{0%,100%{transform:rotate(141deg) scale(1)}4%{transform:rotate(139deg) scale(1)}8%{transform:rotate(130deg) scale(1)}12%{transform:rotate(113deg) scale(1)}16%{transform:rotate(92deg) scale(1)}20%{transform:rotate(72deg) scale(1)}24%{transform:rotate(54deg) scale(1)}28%{transform:rotate(39deg) scale(1)}33%{transform:rotate(25deg) scale(1)}38%,44%,50%,70%{transform:rotate(20deg) scale(1)}74%{transform:rotate(19deg) scale(.88,1.03)}78%{transform:rotate(27deg) scale(.68,1.07)}82%{transform:rotate(58deg) scale(.57,1.12)}86%{transform:rotate(96deg) scale(.58,1.12)}90%{transform:rotate(121deg) scale(.7,1.08)}95%{transform:rotate(136deg) scale(.9,1.02)}}
@keyframes rs-fc-rise{0%,50%,100%{transform:translateY(-4.6px) rotate(-2deg)}6%,56%{transform:translateY(-4.4px) rotate(-1.5deg)}12%{transform:translateY(-4.1px) rotate(-.8deg)}22%{transform:translateY(-3.4px) rotate(0deg)}35%{transform:translateY(-3.2px) rotate(0deg)}39%{transform:translateY(-2.4px) rotate(1deg)}42%{transform:translateY(-3px) rotate(.7deg)}46%{transform:translateY(-4px) rotate(-.4deg)}62%{transform:translateY(-3.8px) rotate(-.7deg)}66%{transform:translateY(-2.3px) rotate(-.1deg)}70%{transform:translateY(-.9px) rotate(0deg)}75%,84%{transform:translateY(.4px) rotate(0deg)}88%{transform:translateY(.8px) rotate(1deg)}91%{transform:translateY(-.8px) rotate(.7deg)}95%{transform:translateY(-3.1px) rotate(-.3deg)}}
@keyframes rs-fc-stretch{0%,50%,100%{transform:scaleY(1.271)}6%{transform:scaleY(1.26)}12%{transform:scaleY(1.24)}22%{transform:scaleY(1.2)}35%{transform:scaleY(1.188)}39%{transform:scaleY(1.141)}42%{transform:scaleY(1.179)}46%{transform:scaleY(1.237)}56%{transform:scaleY(1.262)}62%{transform:scaleY(1.225)}66%{transform:scaleY(1.136)}70%{transform:scaleY(1.053)}75%,84%{transform:scaleY(.976)}88%{transform:scaleY(.953)}91%{transform:scaleY(1.049)}95%{transform:scaleY(1.184)}}
@keyframes rs-fc-lift{0%,10%,94%,100%{transform:rotate(24deg)}16%,83%{transform:rotate(12deg)}22%{transform:rotate(-1deg)}28%{transform:rotate(-8deg)}34%,70%{transform:rotate(-12deg)}74%{transform:rotate(-9deg)}78%{transform:rotate(-2deg)}88%{transform:rotate(27deg)}}
@keyframes rs-fc-open{0%,10%,94%,100%{transform:rotate(-128deg)}16%{transform:rotate(-87deg)}22%{transform:rotate(-26deg)}28%{transform:rotate(12deg)}34%,70%{transform:rotate(32deg)}74%{transform:rotate(17deg)}78%{transform:rotate(-15deg)}83%{transform:rotate(-84deg)}88%{transform:rotate(-140deg)}}
@keyframes rs-fc-reach{0%,100%{transform:rotate(-97deg)}14%{transform:rotate(-98deg)}21%{transform:rotate(-52deg)}28%{transform:rotate(21deg)}34%{transform:rotate(28deg)}40%{transform:rotate(22deg)}46%{transform:rotate(17deg)}52%{transform:rotate(9deg)}58%{transform:rotate(16deg)}64%{transform:rotate(30deg)}72%{transform:rotate(-13deg)}80%{transform:rotate(-77deg)}90%{transform:rotate(-91deg)}}
@keyframes rs-fc-scoop{0%,100%{transform:rotate(48deg)}14%{transform:rotate(47deg)}21%,28%{transform:rotate(25deg)}34%{transform:rotate(49deg)}40%{transform:rotate(65deg)}46%{transform:rotate(58deg)}52%{transform:rotate(50deg)}58%{transform:rotate(41deg)}64%{transform:rotate(28deg)}72%{transform:rotate(17deg)}80%{transform:rotate(34deg)}90%{transform:rotate(43deg)}}
`;

const ART = (
  <g>
    <path className="rs-fc-ground" d="M4 95H96" />
    <path className="rs-fc-ball" d="M42 92.2h0M47.6 92.2h0M44.8 88.4h0" />
    <g className="rs-fc-legs">
      <path className="rs-fc-thigh rs-fc-far" d="M35 70L15.5 58.6M61 68L81 58.6" />
      <path className="rs-fc-shin rs-fc-far" d="M15.5 58.6L5.2 74L3.4 92M81 58.6L90.8 74L92.6 92" />
      <path
        className="rs-fc-thigh"
        d="M36 73L18 64M37 76L22.6 69.4M40 78L35.6 80.6M61 68L79.4 61.6M61 69L78 64.6M56 78L60.4 80.6"
      />
      <path
        className="rs-fc-shin"
        d="M18 64L11.4 77L10.4 92M22.6 69.4L18 80.5L17.6 92M35.6 80.6L33.6 86L33.2 92M79.4 61.6L85.2 77L86 92M78 64.6L79.4 80L79.2 92M60.4 80.6L62.4 86L62.8 92"
      />
      <path
        className="rs-fc-ring"
        d="M10.1 66.7L8.2 69.6M4.8 78.4L4.4 81.8M14.8 70.4L13.3 73.2M11.1 81.4L10.9 84.6M20.6 74.1L19.5 76.9M17.9 84.8L17.7 87.7M33.5 87.2L33.3 90.2M86.2 66.7L88 69.6M91.2 78.4L91.6 81.8M82.3 69.3L83.4 72.3M85.4 81.4L85.6 84.6M78.6 71.6L78.9 74.6M79.3 84.5L79.3 87.5M62.5 87.2L62.7 90.2"
      />
    </g>
    <g className="rs-fc-body">
      <g className="rs-fc-eyes">
        <path className="rs-fc-stalk" d="M44.4 56L40.6 34M51.6 56L55.4 34" />
        <ellipse
          className="rs-fc-eye"
          cx="39.8"
          cy="30.6"
          rx="4.5"
          ry="6"
          transform="rotate(-6 39.8 30.6)"
        />
        <ellipse
          className="rs-fc-eye"
          cx="56.2"
          cy="30.6"
          rx="4.5"
          ry="6"
          transform="rotate(6 56.2 30.6)"
        />
        <circle className="rs-fc-glint" cx="41.3" cy="28.2" r="1.6" />
        <circle className="rs-fc-glint" cx="57.7" cy="28.2" r="1.6" />
      </g>
      <path className="rs-fc-face" d="M28 60C30 72 33 80 38 83Q48 87 58 83C63 80 66 72 68 60Z" />
      <path
        className="rs-fc-mouth"
        d="M39 64C39 73 41.6 79.6 45.4 83.6H50.6C54.4 79.6 57 73 57 64M48 66V83.6M39.6 70.6L48 73.6L56.4 70.6"
      />
      <path
        className="rs-fc-cap"
        d="M22 56C29 55.6 30 49 35 47C41 45 55 45 61 47C66 49 67 55.6 74 56C69 64 60 65.4 53 63.6Q48 66.4 43 63.6C36 65.4 27 64 22 56Z"
      />
      <path
        className="rs-fc-band"
        d="M37 51.8Q42 49.4 46 51.2M51.4 50.8Q56 49.6 60 52.4M30 58.6Q35 55.8 40 58.2M45.4 57.8Q50.4 55.8 55.4 58.4M61 58.8Q64 57.6 66.6 59"
      />
      <g className="rs-fc-root" transform="translate(33 75)">
        <g className="rs-fc-small">
          <path
            className="rs-fc-arm"
            d="M0 -3.4C-5 -4 -11 -4 -15 -3.2C-19 -2 -19 2 -15 3.2C-11 4 -5 4 0 3.4C4 2.6 4 -2.6 0 -3.4Z"
          />
          <g transform="translate(-15)">
            <g className="rs-fc-nips">
              <circle className="rs-fc-food" cx="19" r="2.6" />
              <path
                className="rs-fc-finger"
                d="M0 -3.4C4 -4.4 13 -5.4 17.4 -.8C14 -1.8 11 -1.2 9.4 0C11 1.2 14 1.8 17.4 .8C13 5.4 4 4.4 0 3.4C-3.6 2 -3.6 -2 0 -3.4Z"
              />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(62 76)">
        <g className="rs-fc-big">
          <path
            className="rs-fc-arm"
            d="M0 -5C6 -7.6 14 -8 20 -5.4C25 -3 25 4 19 5.4C11 6.6 4 6 0 5C-6 3.6 -6 -3.6 0 -5Z"
          />
          <g transform="translate(19) scale(1.08)">
            <g className="rs-fc-claw">
              <path
                className="rs-fc-finger"
                d="M-21 0C-26 2.6 -30 3.6 -34 3.8L-35.6 1.6L-38 3.4C-41 3.8 -43 3.6 -45 2.6C-42 8.4 -34 11 -19 10.4Z"
              />
              <path
                className="rs-fc-finger"
                d="M-18 -11.6C-30 -17.6 -46 -13 -50.4 5C-43.6 -4.6 -33 -7.6 -22 -3Z"
              />
              <path
                className="rs-fc-palm"
                d="M1 -6C-4 -11.6 -12 -13 -20 -11.6C-22.6 -7 -22.6 -3 -21.8 0C-22.6 4 -22.4 8 -20 10.6C-11 11.6 -2 10.4 2.6 5C4.6 2 4 -3 1 -6Z"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Ring-legged fiddler crab spinner. You can pick a behavior (wave / feed) and a morph (white stripes / blue
 * stripes / pale).
 */
export function FiddlerCrabSpinner(
  props: AnimalSpinnerProps<FiddlerCrabMorph, FiddlerCrabBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="fiddler-crab"
      prefix="fc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
