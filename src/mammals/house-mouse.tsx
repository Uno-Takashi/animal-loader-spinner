import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// House mouse (Mus musculus). Spec: specs/127-house-mouse/spec.md
//
// Seen from the front, sitting upright, with the tail curved over the ground to one side.
// Behaviors: wash (both forepaws circle around the nose, each paw strokes up to its eye, both go up the sides of the
// face and forward over the ears, which fold; then it licks them) / sniff (rears up on its hind legs and sniffs).
// Morphs: the wild brown, and three bred forms: albino, black and the spotted panda mouse.

/** Species metadata. */
export const HOUSE_MOUSE_INFO = {
  id: "house-mouse",
  group: "mammals",
  nameJa: "ハツカネズミ",
  nameEn: "House mouse",
  scientificName: "Mus musculus",
  behaviors: [
    {
      id: "wash",
      nameJa: "顔を洗う",
      nameEn: "Wash its face",
      descriptionJa:
        "決まった順番で顔を洗う。両方の前足で鼻のまわりをくるくるとこすり、片方の前足で目のあたりまでなで上げ、それから両方の前足を顔の横から上げて、耳の上を前へ通す。前足をなめて終えることも多い。",
      descriptionEn:
        "Washes its face in a fixed order: both forepaws circle around the nose, one paw strokes up to the eye, then both go up the sides of the face and pass forward over the ears. Often it ends by licking its paws.",
      cycleSeconds: 5,
    },
    {
      id: "sniff",
      nameJa: "立ち上がってにおいをかぐ",
      nameEn: "Rear up and sniff",
      descriptionJa:
        "体重を後ろ足にかけ、前足を地面から離して、頭を上へ伸ばす。目はあまりよく見えず、立ち上がっているあいだはたいてい、まわりのにおいをかぐ。",
      descriptionEn:
        "Puts its weight on its hind legs, lifts its forelegs off the ground and stretches its head up. It sees poorly, and usually sniffs around while it stands.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "black", nameJa: "ブラック", nameEn: "Black" },
    { id: "panda", nameJa: "パンダマウス", nameEn: "Panda" },
  ],
  spec: "127-house-mouse",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HouseMouseMorph = (typeof HOUSE_MOUSE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HouseMouseBehavior = (typeof HOUSE_MOUSE_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "albino", "black", "panda"] as const;
const BEHAVIORS = ["wash", "sniff"] as const;

// skin: paws and feet; ring: the rings of scales on the tail. line: around arms, haunches and jaw and in the ring of the
// eye; in mono the gap between them. gap: between the digits, paper in mono in every morph. mark: the patches of the
// panda mouse, the color of the body in the others. edge: a rim for the two white animals, which are outlined in mono.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "ear"
  | "inner"
  | "skin"
  | "gap"
  | "tail"
  | "ring"
  | "line"
  | "eye"
  | "glint"
  | "nose"
  | "tongue"
  | "mark"
  | "edge"
> = {
  color: {
    body: "#9a7f63",
    belly: "#efe3cf",
    ear: "#7d6552",
    inner: "#e0aa9a",
    skin: "#e8b0a2",
    gap: "var(--rs-line)",
    tail: "#8d786d",
    ring: "#5d4a42",
    line: "#5e4837",
    eye: "#1f1614",
    glint: "#ffffff",
    nose: "var(--rs-skin)",
    tongue: "#d8616b",
    mark: "var(--rs-body)",
    edge: "transparent",
  },
  mono: {
    body: "ink",
    belly: "paper",
    ear: "ink",
    inner: "paper",
    skin: "ink",
    gap: "paper",
    tail: "ink",
    ring: "ink",
    line: "paper",
    eye: "ink",
    glint: "paper",
    nose: "paper",
    tongue: "paper",
    mark: "ink",
    edge: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    albino: {
      color: {
        body: "#fbf6f0",
        belly: "#fffdfa",
        ear: "#f1c6bc",
        inner: "#f6aba3",
        skin: "#f3b7ad",
        tail: "var(--rs-skin)",
        ring: "#d98f85",
        line: "#9a877b",
        eye: "#d23c4e",
        edge: "#9a877b",
      },
      mono: { body: "paper", mark: "paper", line: "ink", nose: "ink" },
    },
    black: {
      color: {
        body: "#4d4746",
        belly: "#665e5c",
        ear: "#6f625e",
        inner: "#b98c82",
        skin: "#c79a90",
        tail: "var(--rs-skin)",
        ring: "#96695f",
        line: "#99908d",
      },
      mono: { belly: "ink" },
    },
    panda: {
      color: {
        body: "#fbf6f0",
        belly: "#fffdfa",
        ear: "#3b3434",
        inner: "#a87f77",
        skin: "#f3b7ad",
        tail: "var(--rs-skin)",
        ring: "#d98f85",
        line: "#a89a91",
        mark: "#3b3434",
        edge: "#a89a91",
      },
      mono: { body: "paper", line: "ink", nose: "ink" },
    },
  },
};

// An arm is an upper arm (u), which lies behind the head, and a forearm (e) in front of it, both turned about the same
// shoulder. The elbow follows a few angles; turn and length of the forearm were solved from them, so that the paw stays on
// its way over the face while the head bows. A shorter forearm points toward the viewer. A change to the elbow, the head
// (h) or the shoulders (ar) needs new keyframes for the forearm (er, el): the plan says what they were solved from.
const CSS = `
.rs-ms-ol{fill:none;stroke:var(--rs-edge);stroke-width:1.5}
.rs-ms-f{fill:var(--rs-body)}
.rs-ms-mk{fill:var(--rs-mark)}
.rs-ms-be{fill:var(--rs-belly)}
.rs-ms-er{fill:var(--rs-ear);stroke:var(--rs-edge);stroke-width:1.5}
.rs-ms-in{fill:var(--rs-inner)}
.rs-ms-tl{fill:var(--rs-tail)}
.rs-ms-no{fill:var(--rs-nose)}
.rs-ms-ln,.rs-ms-to,.rs-ms-hm,.rs-ms-wh,.rs-ms-ri,.rs-ms-pg{fill:none;stroke:var(--rs-line);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}
.rs-ms-hm{stroke-width:2}
.rs-ms-pg{stroke:var(--rs-gap);stroke-width:4.8}
.rs-ms-to{stroke:var(--rs-skin);stroke-width:2.4}
.rs-ms-wh{stroke:var(--rs-ear);stroke-width:.8;transform-origin:0px 54.6px}
.rs-ms-ri{stroke:var(--rs-ring);stroke-width:2.6;stroke-dasharray:.4 2;stroke-linecap:butt}
.rs-ms-ey{fill:var(--rs-eye);stroke:var(--rs-line);stroke-width:1}
.rs-ms-gl{fill:var(--rs-glint)}
.rs-ms-li{opacity:0}
.rs-ms-z{transform-origin:8px 95px}
.rs-ms-a{transform-origin:14px 30px}
.rs-ms-h{transform-origin:0px 62px}
.rs-ms-s{transform-origin:0px 32px}
.rs-ms-k,.rs-ms-ar{transform-origin:0px 92px}
.rs-ms-tg{fill:var(--rs-tongue);transform-origin:0px 63.4px;transform:scaleY(0)}
.rs-ms-u{transform-origin:13px 61px}
.rs-ms-e{transform-origin:21px 71px}
.rs-ms-b-wash .rs-ms-u{transform:rotate(-53deg)}
.rs-ms-b-wash .rs-ms-e{transform:rotate(75deg) scale(1.32,1)}
.rs-ms-b-wash .rs-ms-lf .rs-ms-u{transform:rotate(0deg)}
.rs-ms-b-wash .rs-ms-lf .rs-ms-e{transform:rotate(5deg) scale(0.92,1)}
.rs-ms-b-wash .rs-ms-h{transform:translateY(3.3px) rotate(5deg)}
.rs-ms-b-wash .rs-ms-o,.rs-ms-b-wash .rs-ms-lf .rs-ms-li{opacity:0}
.rs-ms-b-wash .rs-ms-li,.rs-ms-b-wash .rs-ms-lf .rs-ms-o{opacity:1}
.rs-ms-b-sniff .rs-ms-z{transform:scale(.84)}
.rs-ms-b-sniff .rs-ms-u{transform:rotate(6deg)}
.rs-ms-b-sniff .rs-ms-e{transform:rotate(-32deg) scale(0.82,1)}
.rs-ms-b-sniff .rs-ms-k{transform:translateY(-5px) rotate(2.5deg) scale(0.86,1.26)}
.rs-ms-b-sniff .rs-ms-ar{transform:translateY(-13.1px) rotate(2.5deg)}
.rs-ms-b-sniff .rs-ms-h{transform:translate(3.2px,-15.9px) rotate(5deg)}
.rs-ms-b-sniff .rs-ms-s{transform:translateY(-4px) skewX(9deg) scaleY(.92)}
.rs-ms-b-sniff .rs-ms-k{animation:rs-ms-up calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-sniff .rs-ms-ar{animation:rs-ms-arm calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-sniff .rs-ms-h{animation:rs-ms-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-sniff .rs-ms-s{animation:rs-ms-nose calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-sniff .rs-ms-wh{animation:rs-ms-whisk calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-sniff .rs-ms-no{animation:rs-ms-twitch calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-u{animation:rs-ms-ur calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-e{animation:rs-ms-er calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-lf .rs-ms-u{animation:rs-ms-ul calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-lf .rs-ms-e{animation:rs-ms-el calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-h{animation:rs-ms-hd calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-ar{animation:rs-ms-lift calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-a{animation:rs-ms-fold calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-k{animation:rs-ms-give calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ms-b-wash .rs-ms-o{animation:rs-ms-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-li{animation:rs-ms-lid calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-lf .rs-ms-o{animation:rs-ms-shutl calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-lf .rs-ms-li{animation:rs-ms-lidl calc(5s / var(--rs-speed)) linear infinite}
.rs-ms-b-wash .rs-ms-tg{animation:rs-ms-lick calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ms-er{0%,10%,30%,100%{transform:rotate(1deg) scale(1.08,1)}1%,21%{transform:rotate(-8deg) scale(0.96,1)}3%,23%{transform:rotate(-15deg) scale(0.71,1)}4.5%,24.5%{transform:rotate(1deg) scale(0.68,1)}6.5%,26.5%{transform:rotate(18deg) scale(0.98,1)}8%,28%{transform:rotate(15deg) scale(1.16,1)}13%{transform:rotate(-10deg) scale(0.81,1)}15%{transform:rotate(2deg) scale(0.8,1)}17.5%{transform:rotate(11deg) scale(1.06,1)}19.5%{transform:rotate(4deg) scale(1.11,1)}31%{transform:rotate(0deg) scale(0.89,1)}32.5%{transform:rotate(33deg) scale(0.87,1)}34.5%{transform:rotate(77deg) scale(1.06,1)}35.5%{transform:rotate(83deg) scale(1.24,1)}36.5%{transform:rotate(73deg) scale(1.32,1)}39.5%{transform:rotate(2deg) scale(1.07,1)}40.5%{transform:rotate(-5deg) scale(1.01,1)}43.5%{transform:rotate(-7deg) scale(0.8,1)}46.5%{transform:rotate(5deg) scale(0.93,1)}49.5%{transform:rotate(0deg) scale(1.05,1)}51%,67%{transform:rotate(-6deg) scale(0.86,1)}51.5%,67.5%{transform:rotate(-1deg) scale(0.82,1)}54%,70%{transform:rotate(44deg) scale(0.69,1)}55.5%,71.5%{transform:rotate(76deg) scale(0.79,1)}58.5%,74.5%{transform:rotate(104deg) scale(1.1,1)}60%,76%{transform:rotate(109deg) scale(1.24,1)}61%,77%{transform:rotate(103deg) scale(1.19,1)}62%,78%{transform:rotate(87deg) scale(1.18,1)}63.5%,79.5%{transform:rotate(46deg) scale(1.23,1)}65.5%,81.5%{transform:rotate(1deg) scale(1.06,1)}85%{transform:rotate(-15deg) scale(0.97,1)}93.5%{transform:rotate(-20deg) scale(0.96,1)}}
@keyframes rs-ms-ur{0%,30%,40%,50%,66%,82%,100%{transform:rotate(0deg)}35.8%{transform:rotate(-55deg)}55.5%,71.5%{transform:rotate(-40deg)}61%,77%{transform:rotate(-78deg)}}
@keyframes rs-ms-el{0%,100%{transform:rotate(1deg) scale(1.08,1)}3%{transform:rotate(-10deg) scale(0.81,1)}5%{transform:rotate(2deg) scale(0.8,1)}7.5%{transform:rotate(11deg) scale(1.06,1)}9.5%{transform:rotate(4deg) scale(1.11,1)}12%{transform:rotate(-15deg) scale(0.82,1)}13.5%{transform:rotate(-12deg) scale(0.67,1)}15%{transform:rotate(8deg) scale(0.73,1)}17%{transform:rotate(18deg) scale(1.06,1)}18.5%{transform:rotate(13deg) scale(1.17,1)}22%{transform:rotate(-9deg) scale(0.9,1)}24%{transform:rotate(-6deg) scale(0.77,1)}26.5%{transform:rotate(10deg) scale(0.95,1)}28.5%{transform:rotate(8deg) scale(1.12,1)}32%{transform:rotate(-6deg) scale(0.92,1)}34.5%{transform:rotate(-2deg) scale(0.8,1)}37.5%{transform:rotate(5deg) scale(1.01,1)}40%{transform:rotate(-3deg) scale(1.04,1)}41%{transform:rotate(-5deg) scale(0.85,1)}42.5%{transform:rotate(31deg) scale(0.84,1)}44.5%{transform:rotate(76deg) scale(1.05,1)}45.5%{transform:rotate(83deg) scale(1.24,1)}46.5%{transform:rotate(73deg) scale(1.32,1)}49.5%{transform:rotate(2deg) scale(1.07,1)}51%,67%{transform:rotate(-6deg) scale(0.86,1)}51.5%,67.5%{transform:rotate(-1deg) scale(0.82,1)}54%,70%{transform:rotate(44deg) scale(0.69,1)}55.5%,71.5%{transform:rotate(76deg) scale(0.79,1)}58.5%,74.5%{transform:rotate(104deg) scale(1.1,1)}60%,76%{transform:rotate(109deg) scale(1.24,1)}61%,77%{transform:rotate(103deg) scale(1.19,1)}62%,78%{transform:rotate(87deg) scale(1.18,1)}63.5%,79.5%{transform:rotate(46deg) scale(1.23,1)}65.5%,81.5%{transform:rotate(1deg) scale(1.06,1)}85%{transform:rotate(-15deg) scale(0.97,1)}93.5%{transform:rotate(-20deg) scale(0.96,1)}}
@keyframes rs-ms-ul{0%,30%,40%,50%,66%,82%,100%{transform:rotate(0deg)}45.8%{transform:rotate(-55deg)}55.5%,71.5%{transform:rotate(-40deg)}61%,77%{transform:rotate(-78deg)}}
@keyframes rs-ms-hd{0%,10%,20%,30%,100%{transform:translateY(0px) rotate(0deg)}5%,25%{transform:translateY(2.4px) rotate(-1.5deg)}15%{transform:translateY(2.4px) rotate(1.5deg)}35.5%{transform:translateY(3.5px) rotate(5deg)}40%,50%,66%,82%{transform:translateY(1.5px) rotate(0deg)}45.5%{transform:translateY(3.5px) rotate(-5deg)}58%,74%{transform:translateY(11.5px) rotate(0deg)}85%,94%{transform:translateY(3.5px) rotate(0deg)}}
@keyframes rs-ms-lift{0%,50%,66%,82%,88%,93%,100%{transform:translateY(0px)}58%,74%{transform:translateY(-3px)}85.5%,90.5%,95.5%{transform:translateY(-2.4px)}}
@keyframes rs-ms-fold{0%,55%,68%,71%,84%,100%{transform:scaleY(1)}58.5%,61%,74.5%,77%{transform:scaleY(0.55)}63.5%,79.5%{transform:scaleY(1.08)}66%,82%{transform:scaleY(0.97)}}
@keyframes rs-ms-shut{0%,33.4%,38.2%,56%,65%,72%,81%,100%{opacity:1}33.41%,38.19%,56.01%,64.99%,72.01%,80.99%{opacity:0}}
@keyframes rs-ms-shutl{0%,43.4%,48.2%,56%,65%,72%,81%,100%{opacity:1}43.41%,48.19%,56.01%,64.99%,72.01%,80.99%{opacity:0}}
@keyframes rs-ms-lid{0%,33.4%,38.2%,56%,65%,72%,81%,100%{opacity:0}33.41%,38.19%,56.01%,64.99%,72.01%,80.99%{opacity:1}}
@keyframes rs-ms-lidl{0%,43.4%,48.2%,56%,65%,72%,81%,100%{opacity:0}43.41%,48.19%,56.01%,64.99%,72.01%,80.99%{opacity:1}}
@keyframes rs-ms-lick{0%,83%,88%,93%,98%,100%{transform:scaleY(0)}85.5%,90.5%,95.5%{transform:scaleY(1)}}
@keyframes rs-ms-give{0%,10%,20%,30%,50%,66%,82%,100%{transform:scaleY(1)}5%,15%,25%,86%,94%{transform:scaleY(.98)}58%,74%{transform:scaleY(.95)}}
@keyframes rs-ms-up{0%,94%,100%{transform:translateY(0px) rotate(0deg) scale(1,1)}8%,87%{transform:translateY(0px) rotate(0deg) scale(1.1,0.84)}19%{transform:translateY(-6px) rotate(0deg) scale(0.82,1.31)}25%,76%{transform:translateY(-5px) rotate(0deg) scale(0.86,1.26)}37%,44%{transform:translateY(-5px) rotate(2.5deg) scale(0.86,1.26)}56%,66%{transform:translateY(-5px) rotate(-2.5deg) scale(0.86,1.26)}}
@keyframes rs-ms-arm{0%,94%,100%{transform:translateY(0px) rotate(0deg)}8%,87%{transform:translateY(5px) rotate(0deg)}19%{transform:translateY(-15.6px) rotate(0deg)}25%,76%{transform:translateY(-13.1px) rotate(0deg)}37%,44%{transform:translateY(-13.1px) rotate(2.5deg)}56%,66%{transform:translateY(-13.1px) rotate(-2.5deg)}}
@keyframes rs-ms-look{0%,94%,100%{transform:translate(0px,0px) rotate(0deg)}8%,87%{transform:translate(0px,7.8px) rotate(0deg)}19%{transform:translate(0px,-19px) rotate(0deg)}25%,76%{transform:translate(0px,-15.9px) rotate(0deg)}37%,44%{transform:translate(3.2px,-15.9px) rotate(5deg)}56%,66%{transform:translate(-3.2px,-15.9px) rotate(-5deg)}}
@keyframes rs-ms-nose{0%,8%,87%,94%,100%{transform:translateY(0px) skewX(0deg) scaleY(1)}19%,25%,76%{transform:translateY(-4px) skewX(0deg) scaleY(.92)}36%,45%{transform:translateY(-4px) skewX(9deg) scaleY(.92)}55%,67%{transform:translateY(-4px) skewX(-9deg) scaleY(.92)}}
@keyframes rs-ms-whisk{0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1.3)}}
@keyframes rs-ms-twitch{0%,100%{transform:translateY(0px)}50%{transform:translateY(-.9px)}}
`;

const EAR = (
  <g className="rs-ms-a">
    <path
      className="rs-ms-er"
      d="M9 27C5 17 8 7.5 17 6.5C26 5.5 31 13 29 21C27.4 28 22 33 16 33Z"
    />
    <path
      className="rs-ms-in"
      d="M13 27C10 19 12 11 18 10.4C24.4 9.8 27 15 25.6 20.6C24.2 26 20 29.6 16.4 30Z"
    />
  </g>
);

const LEG = (
  <>
    <path
      className="rs-ms-to"
      d="M17 88L13.6 93.6M18 89L17.4 95M19 89L21.4 95M20 88L25 94M20 87L28 91.8"
    />
    <path className="rs-ms-f rs-ms-ol" d="M13.4 78H20.6V88.6C20 91.4 15.4 91.4 14.4 88.6Z" />
  </>
);

const HAUNCH = (
  <>
    <path className="rs-ms-f" d="M25 74C20 70 11 74 10.6 82C10.4 87 12 91 15 91.4L22.4 87Z" />
    <path className="rs-ms-ln" d="M22 73C16 72 11 76 10.6 82C10.4 87 12 90.6 15 92" />
  </>
);

const UPPER = (
  <g className="rs-ms-u">
    <path className="rs-ms-hm" d="M18.6 60.8L24.3 68.4A4.2 4.2 0 0 1 17.7 73.6L12.6 67.6" />
    <path
      className="rs-ms-f"
      d="M16.8 58.4L24.3 68.4A4.2 4.2 0 0 1 17.7 73.6L11.6 66.4L13.4 59.4L16.8 58.4Z"
    />
  </g>
);

const FORE = (
  <g className="rs-ms-u">
    <g className="rs-ms-e">
      <path className="rs-ms-hm" d="M10.4 59.2L23.2 67.4A4.2 4.2 0 0 1 18.9 74.6L8.4 64.6" />
      <path
        className="rs-ms-pg"
        d="M8.6 60L5 58.2M7.6 61.4L4 60.8M7.6 62.6L4.4 63.6M8.6 63.4L6.8 65.8M9 61.6L9 62.6"
      />
      <path
        className="rs-ms-to"
        d="M8.6 60L5 58.2M7.6 61.4L4 60.8M7.6 62.6L4.4 63.6M8.6 63.4L6.8 65.8"
      />
      <path className="rs-ms-f" d="M23.2 67.4A4.2 4.2 0 0 1 18.9 74.6L7.8 64.4L10.6 59.6Z" />
    </g>
    <path className="rs-ms-f" d="M20.5 63.7L24.3 68.4A4.2 4.2 0 0 1 17.7 73.6L14 68.9Z" />
  </g>
);

const EYE = (
  <>
    <g className="rs-ms-o">
      <circle className="rs-ms-ey" cx="8.8" cy="40.6" r="3.3" />
      <circle className="rs-ms-gl" cx="9.8" cy="39.4" r="1" />
    </g>
    <path className="rs-ms-ln rs-ms-li" d="M5.6 41C7 43.4 10.8 43.4 12.2 41" />
  </>
);

const TRUNK =
  "M0 43C9 43 16 48 19.4 56C23 64 27 70 27 79C27 87 21 91 12 92.4C5 94 -5 94 -12 92.4C-21 91 -27 87 -27 79C-27 70 -23 64 -19.4 56C-16 48 -9 43 0 43Z";
const SKULL =
  "M0 21C9.8 21 17.2 26 18.2 35C18.8 41.6 16 46.6 12 50.4C9.2 53 7.6 56.6 5.4 59C4 60.8 2 61.6 0 61.6C-2 61.6 -4 60.8 -5.4 59C-7.6 56.6 -9.2 53 -12 50.4C-16 46.6 -18.8 41.6 -18.2 35C-17.2 26 -9.8 21 0 21Z";
const PATCH = (
  <path
    className="rs-ms-mk"
    d="M5 21.8C11.9 22.8 17.5 27.9 18.1 34.9C15 38.5 10 36 8.6 32C7.6 28 4 25 5 21.8Z"
  />
);

const ART = (
  <g transform="translate(38)">
    <g className="rs-ms-z">
      <path
        className="rs-ms-tl"
        d="M18 85C28 91 41 92 48.6 90.4C54.6 89 55 83.6 49.6 82C45.6 80.8 41.4 81.8 37.6 84.4C41.4 80.4 46.4 78.6 51 80C59 82.4 59 91.6 50 93.8C40 96 27 95.4 16 90Z"
      />
      <path
        className="rs-ms-ri"
        d="M29.8 92.3C35.8 93.5 42.8 93.5 49.3 92.1C55 90.7 56.6 87 54.3 84"
      />
      {LEG}
      <g transform="scale(-1 1)">{LEG}</g>
      <g className="rs-ms-k">
        <path className="rs-ms-f" d={TRUNK} />
        <path
          className="rs-ms-be"
          d="M0 47C7 47 11 53 12 60C13 67 17.3 67 17.3 74C17.3 84 11 91 0 91C-11 91 -17.3 84 -17.3 74C-17.3 67 -13 67 -12 60C-11 53 -7 47 0 47Z"
        />
        {HAUNCH}
        <g transform="scale(-1 1)">{HAUNCH}</g>
        <path
          className="rs-ms-mk"
          d="M25 69.8C27.2 75 27.4 81 25.2 85.4C21 87 17 83.6 17.4 79.4C18 75 21.6 75.4 22.4 72.6C22.8 71 24.2 68 25 69.8Z"
        />
        <path className="rs-ms-ol" d={TRUNK} />
      </g>
      <g className="rs-ms-ar">
        {UPPER}
        <g className="rs-ms-lf" transform="scale(-1 1)">
          {UPPER}
        </g>
      </g>
      <g className="rs-ms-h">
        {EAR}
        <g transform="scale(-1 1)">{EAR}</g>
        <g className="rs-ms-s">
          <path
            className="rs-ms-wh"
            d="M5 53.4L23 48.4M5.4 54.6H25M5 55.8L23 60.8M-5 53.4L-23 48.4M-5.4 54.6H-25M-5 55.8L-23 60.8"
          />
          <path
            className="rs-ms-hm"
            d="M14 49C10 53 8 57 5.4 60C4 61.8 2 62.4 0 62.4C-2 62.4 -4 61.8 -5.4 60C-8 57 -10 53 -14 49"
          />
          <path className="rs-ms-f" d={SKULL} />
          {PATCH}
          <g transform="scale(-1 1)">{PATCH}</g>
          <path className="rs-ms-ol" d={SKULL} />
          {EYE}
          <g className="rs-ms-lf" transform="scale(-1 1)">
            {EYE}
          </g>
          <path
            className="rs-ms-no"
            d="M-3 55C-2 53.8 2 53.8 3 55C3 57 1.4 58.4 0 58.4C-1.4 58.4 -3 57 -3 55Z"
          />
        </g>
      </g>
      <g className="rs-ms-ar">
        {FORE}
        <g className="rs-ms-lf" transform="scale(-1 1)">
          {FORE}
        </g>
      </g>
      <path className="rs-ms-tg" d="M-2 63.4H2V67.4C2 70.2 -2 70.2 -2 67.4Z" />
    </g>
  </g>
);

/** House mouse spinner. Behaviors: `wash`, `sniff`. Morphs: `normal`, `albino`, `black`, `panda`. */
export function HouseMouseSpinner(props: AnimalSpinnerProps<HouseMouseMorph, HouseMouseBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="house-mouse"
      prefix="ms"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
