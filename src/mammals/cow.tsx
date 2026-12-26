import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Cow (Bos taurus), a Holstein Friesian. Spec: specs/092-cow/spec.md
//
// Lying on its chest as cows do when they chew the cud, the face to the viewer, the body running back to the right.
// Behaviors: chew the cud (the lower jaw goes round sideways; a swallow, a pause, the next cud) / lick the nose
// (the tongue lies up the side of the muzzle into one nostril, then into the other) / shoo flies (head, ears and tail).
// Morphs: the two colors of the breed. The outline is the same for both.

/** Species metadata. */
export const COW_INFO = {
  id: "cow",
  group: "mammals",
  nameJa: "ウシ（ホルスタイン）",
  nameEn: "Cow (Holstein Friesian)",
  scientificName: "Bos taurus",
  behaviors: [
    {
      id: "chew-cud",
      nameJa: "反すう",
      nameEn: "Chewing the cud",
      descriptionJa:
        "一度のみ込んだ草を口に戻し、下あごを横に動かしてかみ直す。のみ込むと、数秒後に次のひと口が戻ってくる。",
      descriptionEn:
        "Brings grass that it has swallowed back into its mouth and chews it again, moving the lower jaw sideways. A few seconds after it swallows, the next mouthful comes up.",
      cycleSeconds: 6,
    },
    {
      id: "lick-nose",
      nameJa: "鼻をなめる",
      nameEn: "Licking its nose",
      descriptionJa: "舌で鼻をなめる。健康なウシはよくこうする。",
      descriptionEn: "Licks its nose with its tongue. A healthy cow often does this.",
      cycleSeconds: 4,
    },
    {
      id: "shoo-flies",
      nameJa: "ハエを追い払う",
      nameEn: "Shooing flies",
      descriptionJa: "頭を振り、耳をぱたぱたと動かし、しっぽを振ってハエを追い払う。",
      descriptionEn: "Shakes its head, beats its ears and flicks its tail to drive flies away.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "black-and-white", nameJa: "白黒斑", nameEn: "Black and white" },
    { id: "red-and-white", nameJa: "赤白斑", nameEn: "Red and white" },
  ],
  spec: "092-cow",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CowMorph = (typeof COW_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CowBehavior = (typeof COW_INFO)["behaviors"][number]["id"];

const MORPHS = ["black-and-white", "red-and-white"] as const;
const BEHAVIORS = ["chew-cud", "lick-nose", "shoo-flies"] as const;

// edge: a rim around the whole animal, because half of it is close to the color of a light page and half to a dark
// one. hem: the line that parts head, tail and tongue from what lies behind them. tuft: the switch of the tail, cream so
// that it shows on the white flank.
const PALETTE: Palette<
  | "body"
  | "white"
  | "edge"
  | "hem"
  | "nose"
  | "dark"
  | "iris"
  | "mouth"
  | "tongue"
  | "hoof"
  | "tuft"
> = {
  color: {
    body: "#35333c",
    white: "#f8f5ef",
    edge: "#948e98",
    hem: "#6a6570",
    nose: "#efa9a3",
    dark: "#1d191f",
    iris: "#7a5a4c",
    mouth: "#8c3f4a",
    tongue: "#e2697c",
    hoof: "#4b4650",
    tuft: "#d4c7b6",
  },
  mono: {
    body: "ink",
    white: "paper",
    edge: "ink",
    hem: "paper",
    nose: "paper",
    dark: "ink",
    iris: "paper",
    mouth: "ink",
    tongue: "ink",
    hoof: "ink",
    tuft: "ink",
  },
  primary: "body",
  secondary: "white",
  morphs: {
    "red-and-white": {
      color: { body: "#a34f2c", edge: "#a08c84", hem: "#c98f73", iris: "#5a2f20" },
    },
  },
};

// Eyes, ears and patches of the face are drawn for the right side and mirrored for the left. The jaw is two groups, so
// that it can drop and slide on its own beats: together they carry it round. The lid is a disc in the color of the patch
// that unrolls from the top of the eye; rolled up it is hidden, because Chromium draws a line of a stroke that is scaled
// to nothing. The tongue is a line whose dash is pushed out along it; a group flattens the round pen to an oval one, so
// that the line is broad up the cheek and slim toward the nostril.
const CSS = `
.rs-cw-body{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:.8}
.rs-cw-white{fill:var(--rs-white)}
.rs-cw-pink{fill:var(--rs-nose)}
.rs-cw-dark{fill:var(--rs-dark)}
.rs-cw-iris{fill:var(--rs-iris)}
.rs-cw-chin{fill:var(--rs-white);stroke:var(--rs-hem);stroke-width:1}
.rs-cw-mouth{fill:var(--rs-mouth)}
.rs-cw-hoof{fill:var(--rs-hoof)}
.rs-cw-tuft{fill:var(--rs-tuft)}
.rs-cw-edge{stroke:var(--rs-edge);stroke-width:1.2;stroke-linejoin:round;stroke-linecap:round}
.rs-cw-rim path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.4;stroke-linejoin:round}
.rs-cw-line,.rs-cw-rim .rs-cw-tail{fill:none;stroke-linecap:round}
.rs-cw-hem{stroke:var(--rs-hem);stroke-width:2.8}
.rs-cw-lash{stroke:var(--rs-hem);stroke-width:1.4}
.rs-cw-lip{stroke:var(--rs-dark);stroke-width:1.3}
.rs-cw-tail{stroke:var(--rs-body);stroke-width:2.8}
.rs-cw-rim .rs-cw-swish path{stroke:var(--rs-hem);stroke-width:5.2}
.rs-cw-rim .rs-cw-swish .rs-cw-tuft{fill:var(--rs-hem);stroke-width:2.4}
.rs-cw-lick path{stroke-dasharray:36 70;stroke-dashoffset:44}
.rs-cw-tongue{stroke:var(--rs-tongue);stroke-width:10}
.rs-cw-lick .rs-cw-fold{stroke:var(--rs-mouth);stroke-width:1.2;stroke-dasharray:28 78}
.rs-cw-groove{stroke:var(--rs-hem);stroke-width:12.6}
.rs-cw-head{transform-origin:40px 44px}
.rs-cw-ear{transform-origin:55px 26px}
.rs-cw-trunk{transform-origin:60px 92px}
.rs-cw-swish{transform-origin:85.5px 58px}
.rs-cw-mid{transform-origin:93.4px 66.5px}
.rs-cw-tip{transform-origin:94.4px 73px}
.rs-cw-lick{transform-origin:40px 60px}
.rs-cw-lid{opacity:0;transform-origin:50px 32px;transform:scaleY(0)}
.rs-cw-b-chew-cud .rs-cw-drop{transform:translateY(3px);animation:rs-cw-drop calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-slide{transform:translateX(-4px);animation:rs-cw-slide calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-nose{animation:rs-cw-nudge calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-head{animation:rs-cw-gulp calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-trunk{animation:rs-cw-breathe calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-lid{animation:rs-cw-shut calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-chew-cud .rs-cw-ear{animation:rs-cw-flick calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-lick-nose .rs-cw-drop{transform:translateY(5px);animation:rs-cw-gape calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-lick-nose .rs-cw-lick path{stroke-dashoffset:0;animation:rs-cw-reach calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-lick-nose .rs-cw-lick{animation:rs-cw-turn calc(4s / var(--rs-speed)) linear infinite}
.rs-cw-b-lick-nose .rs-cw-head{animation:rs-cw-tilt calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-lick-nose .rs-cw-trunk{animation:rs-cw-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-shoo-flies .rs-cw-head{transform:rotate(-6deg);animation:rs-cw-shake calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-shoo-flies .rs-cw-ear{animation:rs-cw-beat calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-shoo-flies .rs-cw-swish{transform:rotate(60deg);animation:rs-cw-swish calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-shoo-flies .rs-cw-mid,.rs-cw-b-shoo-flies .rs-cw-tip{transform:rotate(9deg);animation:rs-cw-whip calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cw-b-shoo-flies .rs-cw-lid{animation:rs-cw-squeeze calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cw-drop{0%,11%,14.5%,25%,28.5%,39%,42.5%,53%,56.5%,67%,92%,97%,100%{transform:translateY(0px)}4.5%,18.5%,32.5%,46.5%,60.5%{transform:translateY(4.6px)}94.5%{transform:translateY(1.6px)}}
@keyframes rs-cw-slide{0%,72%,100%{transform:translateX(0px)}3.5%,17.5%,31.5%,45.5%,59.5%{transform:translateX(2px)}8.5%,22.5%,36.5%,50.5%,64.5%{transform:translateX(-5px)}}
@keyframes rs-cw-nudge{0%,72%,100%{transform:translateX(0px)}3.5%,17.5%,31.5%,45.5%,59.5%{transform:translateX(.4px)}8.5%,22.5%,36.5%,50.5%,64.5%{transform:translateX(-1px)}}
@keyframes rs-cw-gulp{0%,68%,88%,100%{transform:translateY(0px)}75%,79%{transform:translateY(-2px)}94%{transform:translateY(1.2px)}}
@keyframes rs-cw-breathe{0%,100%{transform:scaleY(1)}45%{transform:scaleY(1.02)}}
@keyframes rs-cw-shut{0%,71%,81%,100%{opacity:0;transform:scaleY(0)}71.01%,80.99%{opacity:1;transform:scaleY(0)}74%,77%{opacity:1;transform:scaleY(1)}}
@keyframes rs-cw-flick{0%,82%,93%,100%{transform:rotate(0deg)}84%{transform:rotate(-16deg)}86.5%{transform:rotate(10deg)}89%{transform:rotate(-9deg)}}
@keyframes rs-cw-gape{0%,14%,76%,100%{transform:translateY(0px)}30%,60%{transform:translateY(5px)}}
@keyframes rs-cw-reach{0%,22%,72%,100%{stroke-dashoffset:44}44%,52%{stroke-dashoffset:0}}
@keyframes rs-cw-turn{0%,49.99%,90%,100%{transform:scaleX(1)}50%,89.99%{transform:scaleX(-1)}}
@keyframes rs-cw-tilt{0%,50%,100%{transform:rotate(0deg)}23%{transform:rotate(3deg)}73%{transform:rotate(-3deg)}}
@keyframes rs-cw-shake{0%,18%,82%,100%{transform:rotate(0deg)}26%,58%{transform:rotate(-8deg)}42%,72%{transform:rotate(6deg)}}
@keyframes rs-cw-beat{0%,12%,92%,100%{transform:rotate(0deg)}22%,54%{transform:rotate(-20deg)}38%,70%{transform:rotate(18deg)}84%{transform:rotate(-8deg)}}
@keyframes rs-cw-swish{0%,36%,84%,100%{transform:rotate(0deg)}56%{transform:rotate(66deg)}63%{transform:rotate(60deg)}}
@keyframes rs-cw-whip{0%,39%,92%,100%{transform:rotate(0deg)}48%{transform:rotate(-14deg)}61%{transform:rotate(12deg)}76%{transform:rotate(13deg)}}
@keyframes rs-cw-squeeze{0%,15%,84%,100%{opacity:0;transform:scaleY(0)}15.01%,83.99%{opacity:1;transform:scaleY(0)}20%,79%{opacity:1;transform:scaleY(1)}}
`;

const HEAD = (
  <path
    className="rs-cw-white"
    d="M40 12.5C43 12.5 46 13 48 14C51 15.5 53 17.5 54 20C56.5 25 57 30 56 35C55.2 40 53 44 52.6 48C53.4 52 56 54 56 59C56 66 49 69.5 40 69.5C31 69.5 24 66 24 59C24 54 26.6 52 27.4 48C27 44 24.8 40 24 35C23 30 23.5 25 26 20C27 17.5 29 15.5 32 14C34 13 37 12.5 40 12.5Z"
  />
);

const FORELOCK = (
  <path
    className="rs-cw-body"
    d="M31 16C30 10.5 34 7.5 37.5 8.5C39 6.5 43 6.8 44 8.8C47.5 8.5 50 11.5 49 16C47 17.5 46 19 45.5 21.5C44 20 43.2 19 42.5 17.5C42 20.5 41 22.5 39.5 24.5C38.8 22 38 20 37.5 17.5C36.5 19.5 35.5 20.5 34 22C34 19 33 17.5 31 16Z"
  />
);

const LIP = <path className="rs-cw-line rs-cw-lip" d="M29.4 66.4C35 70.3 45 70.3 50.6 66.4" />;

const TRUNK = (
  <path
    className="rs-cw-white"
    d="M28 48C20 53 15 64 14.5 78C14.3 86 16 92 24 92H84C90 91.5 92 84 91.5 74C91 62 88 52 80 46.5C74 42.5 67 41 60 41C52 41 44 42 40 44Z"
  />
);

const TAIL = (
  <g className="rs-cw-swish">
    <path className="rs-cw-line rs-cw-tail" d="M85.5 58Q92 59.5 93.4 66.5" />
    <g className="rs-cw-mid">
      <path className="rs-cw-line rs-cw-tail" d="M93.4 66.5L94.4 73" />
      <g className="rs-cw-tip">
        <path className="rs-cw-line rs-cw-tail" d="M94.4 73V76" />
        <path
          className="rs-cw-tuft"
          d="M93 74.5C91 78 90 81 91 85.4L93 84.4L94 88.4L95.8 85.6L97.4 86.4C98.8 82 98 78 96 74.5Z"
        />
      </g>
    </g>
  </g>
);

const EAR = (
  <g className="rs-cw-ear">
    <path className="rs-cw-body" d="M54 20.5C60 15.5 69 16 76 21.5C75 30 66 35 55.5 31Z" />
    <path className="rs-cw-pink" d="M57 23.5C62 20 67.5 20 72.5 23C70 28.5 64 30.5 57.5 28.5Z" />
  </g>
);

const EARS = (
  <>
    {EAR}
    <g transform="matrix(-1 0 0 1 80 0)">{EAR}</g>
  </>
);

/** One half of the face: the patch around the eye, the eye and its lid. */
const SIDE = (
  <>
    <path
      className="rs-cw-body"
      d="M48 14C51 15.5 53 17.5 54 20C56.5 25 57 30 56 35C55.2 40 53 44 52.6 48C49 50.5 46.2 46.5 45.8 41C45.3 35 42.8 32 43.4 26C43.7 21 47.5 18 48 14Z"
    />
    <circle className="rs-cw-iris" cx="50" cy="36.5" r="4" />
    <circle className="rs-cw-dark" cx="50" cy="36.5" r="3" />
    <circle className="rs-cw-white" cx="50.6" cy="35.3" r="1.1" />
    <g className="rs-cw-lid">
      <circle className="rs-cw-body" cx="50" cy="36.5" r="4.4" />
      <path className="rs-cw-line rs-cw-lash" d="M46.6 37.3Q50 40.6 53.4 37.3" />
    </g>
  </>
);

const ART = (
  <>
    <g className="rs-cw-rim">
      <g className="rs-cw-trunk">{TRUNK}</g>
      <g className="rs-cw-head">
        {EARS}
        {HEAD}
        {FORELOCK}
      </g>
    </g>
    <g className="rs-cw-trunk">
      {TRUNK}
      <path
        className="rs-cw-body"
        d="M28 48C20 53 15 64 14.5 78C14.3 86 16 92 24 92H52C60 90 66 82 65 72C64.5 62 70 58 69 50C68.5 47 67 44 67.5 41.8C65 41.2 62.5 41 60 41C52 41 44 42 40 44ZM80 46.5C88 52 91 62 91.5 74C86 75 80 73 79 66C78.5 60 74 55 76 50C76.8 48 78 47 80 46.5Z"
      />
    </g>
    <path className="rs-cw-line rs-cw-edge" d="M73.3 84C70.8 76 73.4 69 78.8 67.5" />
    <path
      className="rs-cw-white rs-cw-edge"
      d="M12 86.5C12 80.5 17 78 22 78C28 78 31.5 81 31.5 86.5C31.5 91 29 92.6 25 92.6H18C14 92.6 12 91 12 86.5ZM45 86.5C45 80.5 49.5 78 54.5 78C61 78 64 82 71 84C76 85.5 76 92.6 71 92.6H51C47 92.6 45 91 45 86.5Z"
    />
    <path
      className="rs-cw-hoof"
      d="M69.5 83.4L76.5 85C79 87.4 78.5 90 77.4 92H69.5C72 90 72 86.4 69.5 83.4Z"
    />
    <path className="rs-cw-line rs-cw-lash" d="M73.4 88.4L77 88.8" />
    <g className="rs-cw-rim">{TAIL}</g>
    {TAIL}
    <circle className="rs-cw-body" cx="85.5" cy="58" r="2.8" />
    <g className="rs-cw-head">
      {EARS}
      <path
        className="rs-cw-line rs-cw-hem"
        d="M55.4 37.9C54.4 41.6 52.9 44.8 52.6 48C53.4 52 56 54 56 59C56 66 49 69.5 40 69.5C31 69.5 24 66 24 59C24 54 26.6 52 27.4 48C27.3 47 27.1 46 26.8 45"
      />
      <g className="rs-cw-drop">
        <g className="rs-cw-slide">
          <ellipse className="rs-cw-chin" cx="40" cy="67.6" rx="11.8" ry="9" />
          <ellipse className="rs-cw-mouth" cx="40" cy="64.6" rx="8.8" ry="4.6" />
        </g>
      </g>
      {HEAD}
      {SIDE}
      <g transform="matrix(-1 0 0 1 80 0)">{SIDE}</g>
      <g className="rs-cw-nose">
        <path
          className="rs-cw-pink"
          d="M27.5 58.5C27.5 53.5 33 51.5 40 51.5C47 51.5 52.5 53.5 52.5 58.5C52.5 63.5 47 65 40 65C33 65 27.5 63.5 27.5 58.5Z"
        />
        <path
          className="rs-cw-dark"
          d="M31 58.5C30.6 56 33 54.8 34.7 56.2C36.2 57.5 35.8 60.5 33.8 60.8C32 61 31.3 60 31 58.5ZM49 58.5C49.4 56 47 54.8 45.3 56.2C43.8 57.5 44.2 60.5 46.2 60.8C48 61 48.7 60 49 58.5Z"
        />
        <g className="rs-cw-lick">
          <g transform="matrix(.8 .224 .224 .75 0 0)">
            <path
              className="rs-cw-line rs-cw-groove"
              d="M29.4 85C34.5 86.6 44.9 84.3 47.9 75.4C49.7 70.1 45.3 68.8 41.6 65.9"
            />
            <path
              className="rs-cw-line rs-cw-tongue"
              d="M29.4 85C34.5 86.6 44.9 84.3 47.9 75.4C49.7 70.1 45.3 68.8 41.6 65.9"
            />
            <path
              className="rs-cw-line rs-cw-fold"
              d="M29.4 85C34.5 86.6 44.9 84.3 47.9 75.4C49.7 70.1 45.3 68.8 41.6 65.9"
            />
          </g>
        </g>
        <path className="rs-cw-white" d="M30 65H50V67C45 70 35 70 30 67Z" />
        {LIP}
      </g>
      {FORELOCK}
    </g>
  </>
);

/**
 * Cow spinner. You can pick a behavior (chewing the cud / licking its nose / shooing flies) and a morph (black and
 * white / red and white).
 */
export function CowSpinner(props: AnimalSpinnerProps<CowMorph, CowBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="cow"
      prefix="cw"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
