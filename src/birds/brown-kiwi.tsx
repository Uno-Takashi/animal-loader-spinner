import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// North Island brown kiwi (Apteryx mantelli). Spec: specs/121-brown-kiwi/spec.md
//
// Seen from the side, facing right; while it walks the view follows it and the ground passes below.
// Behaviors: probe (four steps, tapping the ground with the tip of its bill, then the bill goes into the soil, is levered
// back and forth, drawn partly out, levered again and pushed in up to the face) / sniff (upright, the raised bill drawn
// up and back again and again).
// Morphs: brown, and the rare white form.

/** Species metadata. */
export const BROWN_KIWI_INFO = {
  id: "brown-kiwi",
  group: "birds",
  nameJa: "キタキーウィ",
  nameEn: "North Island brown kiwi",
  scientificName: "Apteryx mantelli",
  behaviors: [
    {
      id: "probe",
      nameJa: "くちばしで土を探る",
      nameEn: "Probe the soil",
      descriptionJa:
        "くちばしの先で地面を軽くたたきながら歩く。そしてくちばしを土に差し込み（ときには顔が地面につくほど深く）、頭と首を前後に動かしてこじり、獲物を探り当てようとする。",
      descriptionEn:
        "Walks along tapping the ground with the tip of its bill. Then it pushes the bill into the soil, at times up to the face, and levers it back and forth with head and neck to get at its prey.",
      cycleSeconds: 6,
    },
    {
      id: "sniff",
      nameJa: "においをかぐ",
      nameEn: "Sniff",
      descriptionJa:
        "体を起こし、頭とくちばしを何度も後ろ上へ引きながら、音を立ててにおいをかぐ。人やほかのキーウィのいる方へ向けてすることがある。",
      descriptionEn:
        "Stands upright and draws its head and bill up and back again and again, sniffing audibly. It does this, for example, toward people and other kiwi.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "white", nameJa: "白色", nameEn: "White" },
  ],
  spec: "121-brown-kiwi",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BrownKiwiMorph = (typeof BROWN_KIWI_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BrownKiwiBehavior = (typeof BROWN_KIWI_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "white"] as const;
const BEHAVIORS = ["probe", "sniff"] as const;

const PALETTE: Palette<
  | "body"
  | "streak"
  | "light"
  | "head"
  | "bill"
  | "leg"
  | "far"
  | "eye"
  | "glint"
  | "rim"
  | "soil"
  | "edge"
> = {
  color: {
    body: "#875537",
    streak: "#422b1d",
    light: "#b9824f",
    head: "#7d6857",
    bill: "#dcae88",
    leg: "#958172",
    far: "#6f5e53",
    eye: "#1f1512",
    glint: "#ffffff",
    rim: "#5a3722",
    soil: "#a98452",
    edge: "#5a3722",
  },
  mono: {
    body: "ink",
    streak: "paper",
    light: "ink",
    head: "ink",
    bill: "ink",
    leg: "ink",
    far: "ink",
    eye: "paper",
    glint: "ink",
    rim: "ink",
    soil: "ink",
    edge: "paper",
  },
  primary: "body",
  secondary: "bill",
  morphs: {
    white: {
      color: {
        body: "#f4ecdd",
        streak: "#d8c9b0",
        light: "#ffffff",
        head: "#fbf6ea",
        rim: "#94826a",
        bill: "#d98d77",
        leg: "#d9a090",
        far: "#b27f73",
      },
      mono: {
        body: "paper",
        streak: "ink",
        head: "paper",
        eye: "ink",
        glint: "paper",
        light: "paper",
      },
    },
  },
};

const CSS = `
.rs-kw-bo{fill:var(--rs-body)}
.rs-kw-hd,.rs-kw-mi{fill:var(--rs-head)}
.rs-kw-mi{opacity:.5}
.rs-kw-bi{fill:var(--rs-bill)}
.rs-kw-ey{fill:var(--rs-eye)}
.rs-kw-gl{fill:var(--rs-glint)}
.rs-kw-ln{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-kw-ft{stroke:var(--rs-leg);stroke-width:2.4}
.rs-kw-ta{stroke-width:4.6}
.rs-kw-cl{stroke:var(--rs-far);stroke-width:1.1}
.rs-kw-far .rs-kw-ft{stroke:var(--rs-far)}
.rs-kw-th{fill:var(--rs-body);stroke:var(--rs-rim);stroke-width:2}
.rs-kw-far .rs-kw-th{fill:var(--rs-rim)}
.rs-kw-up .rs-kw-th{stroke:none}
.rs-kw-st{stroke:var(--rs-streak);stroke-width:1.9}
.rs-kw-li{stroke:var(--rs-light);stroke-width:1.1}
.rs-kw-wh{stroke:var(--rs-rim);stroke-width:.7}
.rs-kw-hem .rs-kw-bo,.rs-kw-hem .rs-kw-hd{stroke:var(--rs-rim);stroke-width:2;stroke-linejoin:round}
.rs-kw-hem .rs-kw-bi{stroke:var(--rs-rim);stroke-width:.9}
.rs-kw-m-white .rs-kw-hem .rs-kw-bo,.rs-kw-m-white .rs-kw-hem .rs-kw-hd,.rs-kw-m-white .rs-kw-th{stroke-width:3.8}
.rs-kw-gr{stroke:var(--rs-soil);stroke-width:1.8;stroke-dasharray:37 5 9 5 34 6}
.rs-kw-so{fill:var(--rs-soil);stroke:var(--rs-edge);stroke-width:1}
.rs-kw-k{transform-origin:34px 60px;transform:translate(0px,1px) rotate(13deg)}
.rs-kw-n{transform-origin:48px 45px;transform:rotate(-13.9deg)}
.rs-kw-n .rs-kw-n{transform-origin:58.2px 48.6px}
.rs-kw-na{transform:translate(-6px,8px)}
.rs-kw-b-sniff .rs-kw-na{transform:none}
.rs-kw-h{transform-origin:68.5px 52px;transform:translateX(-1.3px) rotate(45.1deg)}
.rs-kw-f{transform:translateX(-12px)}
.rs-kw-to,.rs-kw-a{transform-origin:34px 86.6px}
.rs-kw-a{transform:rotate(33deg)}
.rs-kw-s{transform-origin:26px 75.4px;transform:rotate(-13deg)}
.rs-kw-far .rs-kw-f{transform:translateX(12px)}
.rs-kw-far .rs-kw-a{transform:rotate(-18deg)}
.rs-kw-b-sniff .rs-kw-k{transform:rotate(-24deg)}
.rs-kw-b-sniff .rs-kw-n{transform:rotate(-32deg)}
.rs-kw-b-sniff .rs-kw-h{transform:translateX(6px) rotate(36deg)}
.rs-kw-b-probe .rs-kw-k{animation:rs-kw-probe-k calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-probe .rs-kw-n{animation:rs-kw-probe-n calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-probe .rs-kw-h{animation:rs-kw-probe-h calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-probe .rs-kw-gr{animation:rs-kw-ground calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-w{animation:rs-kw-hole calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-new{animation:rs-kw-new calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-probe .rs-kw-f{animation:rs-kw-foot calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-to{animation:rs-kw-toes calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-a{animation:rs-kw-heel calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-s{animation:rs-kw-shank calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-far .rs-kw-f{animation:rs-kw-far-foot calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-far .rs-kw-to{animation:rs-kw-far-toes calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-far .rs-kw-a{animation:rs-kw-far-heel calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-probe .rs-kw-far .rs-kw-s{animation:rs-kw-far-shank calc(6s / var(--rs-speed)) linear infinite}
.rs-kw-b-sniff .rs-kw-k{animation:rs-kw-sniff-k calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-sniff .rs-kw-n{animation:rs-kw-sniff-n calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-kw-b-sniff .rs-kw-h{animation:rs-kw-sniff-h calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-kw-new{0%,45%{transform:translateY(8px)}50%,73%{transform:translateY(2px)}79%,100%{transform:none}}
@keyframes rs-kw-ground{0%{stroke-dashoffset:0}3%{stroke-dashoffset:3.3}34%{stroke-dashoffset:81.4}38%{stroke-dashoffset:89.6}43%,100%{stroke-dashoffset:96}}
@keyframes rs-kw-hole{0%{transform:translateX(0px)}3%{transform:translateX(-3.3px)}34%{transform:translateX(-81.4px)}38%{transform:translateX(-89.6px)}43%,100%{transform:translateX(-96px)}}
@keyframes rs-kw-probe-k{0%,19%,100%{transform:translate(0px,1px) rotate(0deg)}7%,25%,36%{transform:translate(0px,0px) rotate(-1deg)}12%,13%,30%,31%{transform:translate(0px,1px) rotate(9deg)}43%,45%{transform:translate(0px,1px) rotate(13deg)}49%{transform:translate(1px,2px) rotate(29deg)}53%{transform:translate(3px,2px) rotate(36deg)}58%{transform:translate(-1px,2px) rotate(25deg)}63%{transform:translate(0px,1.5px) rotate(17deg)}67%{transform:translate(2px,2px) rotate(32deg)}71%{transform:translate(4px,2px) rotate(39deg)}76%{transform:translate(-1px,2px) rotate(26deg)}80%,86%{transform:translate(4px,3px) rotate(47deg)}91%{transform:translate(0px,1px) rotate(1deg)}95%{transform:translate(0px,0px) rotate(-9deg)}}
@keyframes rs-kw-probe-n{0%,19%,100%{transform:rotate(-4deg)}7%,25%,36%{transform:rotate(0deg)}12%,30%{transform:rotate(-3.5deg)}13%,31%{transform:rotate(-3.3deg)}43%,45%{transform:rotate(-13.9deg)}49%{transform:rotate(-11.5deg)}53%{transform:rotate(-21.3deg)}58%{transform:rotate(-.9deg)}63%{transform:rotate(-11.3deg)}67%{transform:rotate(-10.4deg)}71%{transform:rotate(-20.1deg)}76%{transform:rotate(.7deg)}80%,86%{transform:rotate(-14.5deg)}91%{transform:rotate(.6deg)}95%{transform:rotate(-14deg)}}
@keyframes rs-kw-probe-h{0%,19%,100%{transform:translateX(-1px) rotate(6deg)}7%,25%,36%{transform:translateX(-2px) rotate(3deg)}12%,30%{transform:translateX(-3.8px) rotate(16deg)}13%,31%{transform:translateX(-5.8px) rotate(15.5deg)}43%,45%{transform:translateX(-1.3px) rotate(45.1deg)}49%{transform:translateX(.9px) rotate(25.7deg)}53%{transform:translateX(3.5px) rotate(53.2deg)}58%{transform:translateX(.2px) rotate(-6.7deg)}63%{transform:translateX(-2.3px) rotate(32.8deg)}67%{transform:translateX(1.9px) rotate(22.3deg)}71%{transform:translateX(3.6px) rotate(49.7deg)}76%{transform:translateX(2.9px) rotate(-10deg)}80%,86%{transform:translateX(4.1px) rotate(17deg)}91%{transform:translateX(-3.5px) rotate(19.7deg)}95%{transform:translateX(-3px) rotate(21deg)}}
@keyframes rs-kw-foot{0%,43%,100%{transform:translate(-12px,0px)}2%{transform:translate(-14.2px,0px)}3%{transform:translate(-13.2px,-3.5px)}4.5%{transform:translate(-9.5px,-6.5px)}6.5%{transform:translate(-.1px,-7.4px)}9%{transform:translate(11px,-4.3px)}11%{transform:translate(12.5px,0px)}22%{transform:translate(-15.2px,0px)}24%{transform:translate(-13.6px,-5.8px)}26%{transform:translate(-5.1px,-7.5px)}29%{transform:translate(8.6px,-4.3px)}31%{transform:translate(10.1px,0px)}34%{transform:translate(2.6px,0px)}38%{transform:translate(-5.6px,0px)}}
@keyframes rs-kw-toes{0%,2%,11%,22%,31%,100%{transform:rotate(0deg)}4%,24%{transform:rotate(43deg)}5%,25%{transform:rotate(51deg)}9%,29%{transform:rotate(-7deg)}}
@keyframes rs-kw-heel{0%,43%,90.5%,100%{transform:rotate(33deg)}2%,80%,86.5%{transform:rotate(43deg)}6.5%{transform:rotate(-25deg)}8%{transform:rotate(-37deg)}9.5%{transform:rotate(-31deg)}11%{transform:rotate(-17deg)}13.5%{transform:rotate(-15deg)}16.5%{transform:rotate(-1deg)}20%,24%,58.5%,76%{transform:rotate(26deg)}22%{transform:rotate(50deg)}27%{transform:rotate(-26deg)}28.5%{transform:rotate(-36deg)}31%{transform:rotate(-18deg)}49.5%{transform:rotate(34deg)}53%{transform:rotate(42deg)}71%{transform:rotate(47deg)}95%{transform:rotate(37deg)}}
@keyframes rs-kw-shank{0%,43%,91%,100%{transform:rotate(-13deg)}2%{transform:rotate(-25deg)}3%,14%{transform:rotate(4deg)}4.5%,25%{transform:rotate(28deg)}6.5%,27%{transform:rotate(42deg)}8%,28.5%{transform:rotate(29deg)}11%{transform:rotate(-16deg)}17%{transform:rotate(6deg)}20%,31%{transform:rotate(-7deg)}22%{transform:rotate(-35deg)}23%{transform:rotate(-8deg)}34%{transform:rotate(1deg)}49.5%{transform:rotate(-10deg)}53%{transform:rotate(-18deg)}58.5%,76%{transform:rotate(-3deg)}71%{transform:rotate(-24deg)}80%{transform:rotate(-15deg)}95%{transform:rotate(-22deg)}}
@keyframes rs-kw-far-foot{0%,43%,100%{transform:translate(12px,0px)}3%{transform:translate(8.7px,0px)}12%{transform:translate(-14px,0px)}14%{transform:translate(-12.4px,-5.8px)}16%{transform:translate(-3.9px,-7.5px)}19%{transform:translate(9.8px,-4.3px)}21%{transform:translate(11.3px,0px)}32%{transform:translate(-16.4px,0px)}34%{transform:translate(-14.8px,-5.8px)}36%{transform:translate(-5.3px,-7.5px)}38%{transform:translate(5.6px,-5.9px)}39.5%{transform:translate(12.4px,-3.3px)}41%{transform:translate(14.6px,0px)}}
@keyframes rs-kw-far-toes{0%,12%,21%,32%,41%,100%{transform:rotate(0deg)}14%,34%{transform:rotate(43deg)}15%,35%{transform:rotate(51deg)}19%,39%{transform:rotate(-7deg)}}
@keyframes rs-kw-far-heel{0%,100%{transform:rotate(-18deg)}3%{transform:rotate(-15deg)}5.5%{transform:rotate(-5deg)}9.5%{transform:rotate(19deg)}12%{transform:rotate(41deg)}14%{transform:rotate(20deg)}17%,39.5%{transform:rotate(-31deg)}18.5%{transform:rotate(-38deg)}21%{transform:rotate(-16deg)}28%{transform:rotate(14deg)}30.5%{transform:rotate(35deg)}32%{transform:rotate(55deg)}34%{transform:rotate(31deg)}37%,79%,87%{transform:rotate(-25deg)}38.5%{transform:rotate(-35deg)}41%{transform:rotate(-14deg)}48.5%{transform:rotate(-22deg)}95%{transform:rotate(-12deg)}}
@keyframes rs-kw-far-shank{0%,21%,43%,100%{transform:rotate(-13deg)}7%{transform:rotate(0deg)}10%{transform:rotate(-6deg)}12%,32.5%,94.5%{transform:rotate(-22deg)}14.5%{transform:rotate(28deg)}16.5%{transform:rotate(46deg)}18%{transform:rotate(35deg)}24%{transform:rotate(-2deg)}28%{transform:rotate(-1deg)}30.5%{transform:rotate(-16deg)}32%{transform:rotate(-39deg)}34.5%{transform:rotate(19deg)}36.5%{transform:rotate(41deg)}38%{transform:rotate(32deg)}41%{transform:rotate(-27deg)}52%{transform:rotate(2deg)}57.5%,63%,76%{transform:rotate(-9deg)}71.5%{transform:rotate(5deg)}80%,86.5%{transform:rotate(11deg)}90%{transform:rotate(-11deg)}}
@keyframes rs-kw-sniff-k{0%,16%,100%{transform:rotate(-17deg)}6%,22%{transform:rotate(-21deg)}32%,48%,64%{transform:rotate(-18deg)}38%,54%,70%{transform:rotate(-24deg)}83%,90%{transform:rotate(-14deg)}}
@keyframes rs-kw-sniff-n{0%,16%,83%,90%,100%{transform:rotate(-25deg)}6%,22%{transform:rotate(-33deg)}32%,48%,64%{transform:rotate(-27deg)}38%,54%,70%{transform:rotate(-32deg)}}
@keyframes rs-kw-sniff-h{0%,16%,32%,48%,64%,100%{transform:translateX(3px) rotate(40deg)}6%,22%{transform:translateX(5px) rotate(40deg)}38%,54%,70%{transform:translateX(6px) rotate(36deg)}83%,90%{transform:translateX(1px) rotate(48deg)}}
`;

const LEG = (
  <g className="rs-kw-f">
    <g className="rs-kw-to">
      <path
        className="rs-kw-ln rs-kw-ft"
        d="M34 86.2L43.6 82.8M34 86.6L45.4 86M34 86.8L42.6 88.7M31.4 83.4L28.4 86.2"
      />
      <path
        className="rs-kw-ln rs-kw-cl"
        d="M44.6 82.6L46.6 83.2M46.4 86L48.6 86.8M43.6 88.8L45.6 89.2M27.8 86.8L27 87.8"
      />
    </g>
    <g className="rs-kw-a">
      <path className="rs-kw-ln rs-kw-ft rs-kw-ta" d="M34 86.4L26 75.4" />
      <g className="rs-kw-s">
        <path
          className="rs-kw-th"
          d="M23.5 76.8C23 71 23.8 62 27.6 57.4A7 7 0 0 1 40.4 62C38.4 68.6 32.4 73.6 28.2 77.2A2.8 2.8 0 0 1 23.5 76.8Z"
        />
      </g>
    </g>
  </g>
);

// Trunk, the neck in two parts and the head, each turning in the one before.
const BIRD = (
  <g className="rs-kw-k">
    <path
      className="rs-kw-bo"
      d="M58.7 35.3C50.6 27.4 41 23.6 31.5 24C16 24.8 6.6 36 6 48C5.8 60 14 70.6 28 71.8C43 73 65 58.6 69.5 47.1C70.8 43.4 67 40.6 58.7 35.3Z"
    />
    <g className="rs-kw-n">
      <path className="rs-kw-bo rs-kw-na" d="M49 26Q57.4 34.9 65.2 38.3L62 46L50 36Z" />
      <path className="rs-kw-bo" d="M51 31L66.5 40.6A11.5 11.5 0 0 1 58.6 60.1L47 59Z" />
      <g className="rs-kw-n">
        <path
          className="rs-kw-bo"
          d="M66.5 40.6L73.2 44.8A8.6 8.6 0 0 1 68.7 60.6L58.6 60.1A11.5 11.5 0 0 1 66.5 40.6Z"
        />
        <path
          className="rs-kw-mi"
          d="M66.5 40.6L73.2 44.8A8.6 8.6 0 0 1 68.7 60.6L58.6 60.1A11.5 11.5 0 0 1 66.5 40.6Z"
        />
        {/* The end of the neck is gray, too: the head slides along it */}
        <circle className="rs-kw-hd" cx="68.5" cy="52" r="8.6" />
        <path
          className="rs-kw-ln rs-kw-li"
          d="M62.4 44.4Q58 42.4 53.4 42.6M60.4 49.6Q56 48.4 51.6 49.6M61.4 55.4Q57.6 54.6 53.6 56"
        />
        <g className="rs-kw-h">
          <g transform="translate(68.5 52) rotate(40)">
            <path
              className="rs-kw-ln rs-kw-wh"
              d="M9 -2.6Q15 -5.6 21.6 -4.6M9.6 -1.8Q16.4 -3.6 23 -2.2M9 2.8Q13.6 5.6 18.4 6"
            />
            <path
              className="rs-kw-bi"
              d="M8 -1.8C17 -1.5 28 .2 36.6 2.6A.8 .8 0 0 1 36.2 4.2C27 2.4 17 2 8 3Z"
            />
            <path className="rs-kw-ln rs-kw-wh" d="M33.4 2.5L35 2.9" />
            <path
              className="rs-kw-hd"
              d="M3 -8C7.6 -6.8 11 -3.6 11.8 -.8Q12 .8 11.6 2.2C10 5 7 7.5 3 8A8.6 8.6 0 1 1 3 -8Z"
            />
            <circle className="rs-kw-ey" cx="4.2" cy="-2" r="1.9" />
            <circle className="rs-kw-gl" cx="4.9" cy="-2.7" r=".7" />
          </g>
        </g>
      </g>
    </g>
    <path
      className="rs-kw-ln rs-kw-li"
      d="M42 31.4Q37 30.4 32 31.8M25.4 32.4Q20.8 35 17.6 39.6M44.6 38Q40 36.8 35.4 37.6M26.4 39.8Q22.8 42.2 20.4 46.4M36 45Q31.8 46 28.4 49.2M42 52.6Q37 53 33 56.2M41 59.8Q36.4 61.2 33.4 65"
    />
    <path
      className="rs-kw-ln rs-kw-st"
      d="M46 29.6Q41 27.4 36 27.6M31.6 28.2Q25 29 20.6 33.4M47.6 35Q43 33.6 39 33.6M34.4 34.2Q27.6 35.2 23.4 40M17.6 36.6Q13 41 12 46.6M45 41.8Q40 40.4 35.4 41.6M30.8 42Q24.6 44 21.4 49.6M16.4 47Q14 51 14.2 56M41.4 49Q36.6 48.6 32.4 51.4M27.8 50.6Q23.4 53.4 21.8 58.6M46.4 55.8Q41.2 56 37.6 59.6M33 58Q29.4 60.6 28 65M41.6 63Q38.8 64.4 37.6 67.4"
    />
  </g>
);

// The soil thrown up on both sides of a hole.
const HOLE =
  "M64 91C65.4 87.8 68.4 88 70 87C73 85.2 76.4 86.4 80 89.2C82.6 86.2 85.6 84.8 88 86.8C90.4 87.6 92.4 88.4 93 91Z";

const ART = (
  <>
    <path className="rs-kw-ln rs-kw-gr" d="M-13 90.9H113" />
    {/* What is in the soil is not seen: this frame ends at the ground */}
    <svg width="100" height="90" viewBox="0 0 100 90">
      <g className="rs-kw-w">
        <path className="rs-kw-so" d={HOLE} />
      </g>
      <g className="rs-kw-far">{LEG}</g>
      <g className="rs-kw-near">{LEG}</g>
      <g className="rs-kw-hem">{BIRD}</g>
      {/* The feathers of the near leg run into the trunk without a line */}
      <g className="rs-kw-near rs-kw-up">{LEG}</g>
      {BIRD}
      <g className="rs-kw-w">
        <g transform="translate(96)">
          <path className="rs-kw-so rs-kw-new" d={HOLE} />
        </g>
      </g>
    </svg>
  </>
);

/** North Island brown kiwi spinner. */
export function BrownKiwiSpinner(props: AnimalSpinnerProps<BrownKiwiMorph, BrownKiwiBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="brown-kiwi"
      prefix="kw"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
