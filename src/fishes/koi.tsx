import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Koi, nishikigoi (Cyprinus rubrofuscus, in most papers Cyprinus carpio koi). Spec: specs/126-koi/spec.md
//
// Seen from straight above, in the pond.
// Behaviors: swim-round (a few tail beats, a glide with the fins spread, a bend into a C, the tail flips back; two halves
// make a round) / hover (it stays where it is, both pectoral fins open and turn edge-on together, the tail sways).
// Morphs: varieties. kohaku / sanke / showa, on a black ground / tancho / ogon / asagi.

/** Species metadata. */
export const KOI_INFO = {
  id: "koi",
  group: "fishes",
  nameJa: "ニシキゴイ",
  nameEn: "Koi",
  scientificName: "Cyprinus rubrofuscus",
  behaviors: [
    {
      id: "swim-round",
      nameJa: "泳いで回る",
      nameEn: "Swim in circles",
      descriptionJa:
        "尾を数回振って進み、体をまっすぐにして胸びれを広げたまま滑るように泳ぐ。体をC字に曲げて向きを変え、尾を振り戻して、また泳ぎだす。",
      descriptionEn:
        "It beats its tail a few times, then glides with its body straight and its pectoral fins spread. To turn, it bends into a C and flips its tail back, and it swims on.",
      cycleSeconds: 6,
    },
    {
      id: "hover",
      nameJa: "ホバリング",
      nameEn: "Hover",
      descriptionJa:
        "ほとんど進まずにその場にとどまる。左右の丸い胸びれを同時に広げ、同時に縦に立てて動かし、尾をゆっくり揺らす。",
      descriptionEn:
        "It stays where it is and hardly moves forward. Its two round pectoral fins open and turn edge-on, both together, while its tail sways slowly.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [
    { id: "kohaku", nameJa: "紅白", nameEn: "Kohaku" },
    { id: "sanke", nameJa: "大正三色", nameEn: "Sanke (Taisho Sanshoku)" },
    { id: "showa", nameJa: "昭和三色", nameEn: "Showa (Showa Sanshoku)" },
    { id: "tancho", nameJa: "丹頂", nameEn: "Tancho" },
    { id: "ogon", nameJa: "黄金", nameEn: "Ogon" },
    { id: "asagi", nameJa: "浅黄", nameEn: "Asagi" },
  ],
  spec: "126-koi",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type KoiMorph = (typeof KOI_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type KoiBehavior = (typeof KOI_INFO)["behaviors"][number]["id"];

const MORPHS = ["kohaku", "sanke", "showa", "tancho", "ogon", "asagi"] as const;
const BEHAVIORS = ["swim-round", "hover"] as const;

// hi: the red. mark: the black of sanke, the white of showa, the net of asagi.
const PALETTE: Palette<"body" | "hi" | "mark" | "fin" | "edge" | "water" | "iris" | "pupil"> = {
  color: {
    body: "#fbf4ec",
    hi: "#e23a1e",
    mark: "#23212b",
    fin: "#f6dbcc",
    edge: "#b57560",
    water: "#7db3cc",
    iris: "#f2c14e",
    pupil: "#1d1a22",
  },
  mono: {
    body: "ink",
    hi: "paper",
    mark: "ink",
    fin: "ink",
    edge: "ink",
    water: "ink",
    iris: "paper",
    pupil: "ink",
  },
  primary: "body",
  secondary: "hi",
  morphs: {
    showa: {
      color: { body: "#2b2932", mark: "#fbf4ec", edge: "#8d8590" },
    },
    ogon: {
      color: { body: "#efb02a", fin: "#f9d673", edge: "#b77c14", hi: "#ffe08c" },
      mono: { hi: "ink" },
    },
    asagi: {
      color: { body: "#7596bd", mark: "#dbe5ee", fin: "#f4efee", edge: "#58779c" },
      mono: { hi: "ink", mark: "paper" },
    },
  },
};

// In mono one short patch is left, or two in showa: more of them hollow the fish out at 32 px.
const CSS = `
.rs-ki-body{fill:var(--rs-body)}
.rs-ki-rim{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2.2;stroke-linejoin:round}
.rs-ki-hi,.rs-ki-disc{fill:var(--rs-hi)}
.rs-ki-fin{fill:var(--rs-fin);stroke:var(--rs-edge);stroke-width:1;stroke-linejoin:round}
.rs-ki-ray{fill:none;stroke:var(--rs-edge);stroke-width:.8;stroke-linecap:round}
.rs-ki-pale{fill:var(--rs-fin)}
.rs-ki-sumi,.rs-ki-shiro{fill:var(--rs-mark)}
.rs-ki-net{fill:none;stroke:var(--rs-mark);stroke-width:.9;stroke-linecap:round;stroke-linejoin:round}
.rs-ki-base{fill:var(--rs-body)}
.rs-ki-m-asagi .rs-ki-base{fill:var(--rs-hi)}
.rs-ki-m-ogon .rs-ki-net{stroke:var(--rs-hi)}
.rs-ki-hi path,.rs-ki-dorsal,.rs-ki-disc,.rs-ki-pale,.rs-ki-sumi,.rs-ki-shiro,.rs-ki-net,.rs-ki-base,.rs-ki-m-tancho .rs-ki-hi,.rs-ki-m-ogon .rs-ki-hi,.rs-ki-m-asagi .rs-ki-hi{display:none}
.rs-ki-hi .rs-ki-spot,.rs-ki-m-showa .rs-ki-spot2,.rs-ki-m-tancho .rs-ki-disc,.rs-ki-m-showa .rs-ki-base,.rs-ki-m-asagi .rs-ki-base,.rs-ki-m-asagi .rs-ki-pale,.rs-ki-m-asagi .rs-ki-net,.rs-ki-m-ogon .rs-ki-net{display:inline}
.rs-ki-dorsal{fill:none;stroke:var(--rs-fin);stroke-width:1.5;stroke-linecap:round}
.rs-ki-iris{fill:var(--rs-iris)}
.rs-ki-pupil{fill:var(--rs-pupil)}
.rs-ki-disc{transform-origin:50px 31.4px;transform:scale(.6)}
[data-variant=color] .rs-ki-disc{transform:none}
[data-variant=color] .rs-ki-hi path,[data-variant=color] .rs-ki-dorsal,[data-variant=color] .rs-ki-m-sanke .rs-ki-sumi,[data-variant=color] .rs-ki-m-showa .rs-ki-shiro{display:inline}
[data-variant=color] .rs-ki-hi .rs-ki-spot,[data-variant=color] .rs-ki-hi .rs-ki-spot2{display:none}
.rs-ki-tail{fill:var(--rs-fin);transform-origin:50px 84px;transform:scaleX(.74)}
.rs-ki-ring{fill:none;stroke:var(--rs-water);stroke-width:1.2;opacity:0;transform-origin:80px 79px}
.rs-ki-b-swim-round .rs-ki-ring{animation:rs-ki-ring calc(6s / var(--rs-speed)) ease-out infinite}
.rs-ki-b-swim-round .rs-ki-late .rs-ki-ring{animation-delay:calc(-3s / var(--rs-speed))}
@keyframes rs-ki-ring{0%,24%{opacity:0;transform:scale(.2)}27%,42%{opacity:1}58%,100%{opacity:0;transform:none}}
.rs-ki-round{transform-origin:50px 50px;transform:rotate(45deg) scale(.925)}
.rs-ki-across{transform:translateX(2.7px)}
.rs-ki-along{transform:translateY(-5.9px)}
.rs-ki-b-hover .rs-ki-round{transform:rotate(-42deg) scale(1.05)}
.rs-ki-b-hover .rs-ki-across{transform:none}
.rs-ki-b-hover .rs-ki-along{transform:translateY(-9px)}
.rs-ki-turn{transform-origin:50px 48px}
.rs-ki-n1{transform-origin:50px 47px}
.rs-ki-n2{transform-origin:50px 54px}
.rs-ki-n3{transform-origin:50px 60.5px}
.rs-ki-n4{transform-origin:50px 66.5px}
.rs-ki-n5{transform-origin:50px 72px}
.rs-ki-n6{transform-origin:50px 77px}
.rs-ki-n7{transform-origin:50px 81.4px}
.rs-ki-n8{transform-origin:50px 85.4px}
.rs-ki-pec{transform-origin:43px 42px}
.rs-ki-b-swim-round .rs-ki-across{animation:rs-ki-across calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-swim-round .rs-ki-along{animation:rs-ki-along calc(6s / var(--rs-speed)) cubic-bezier(.23,0,.75,1) infinite;animation-delay:calc(-1.8s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-turn{animation:rs-ki-turn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-swim-round .rs-ki-n{animation:rs-ki-bend calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-swim-round .rs-ki-w{animation:rs-ki-whip calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-swim-round .rs-ki-n2{animation-delay:calc(-2.95s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-n3{animation-delay:calc(-2.9s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-n4{animation-delay:calc(-2.85s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-n6{animation-delay:calc(-2.93s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-n7{animation-delay:calc(-2.86s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-n8{animation-delay:calc(-2.79s / var(--rs-speed))}
.rs-ki-b-swim-round .rs-ki-pec{animation:rs-ki-pec calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-hover .rs-ki-along{animation:rs-ki-drift calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-hover .rs-ki-turn{animation:rs-ki-yaw calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-hover .rs-ki-n,.rs-ki-b-hover .rs-ki-w{animation:rs-ki-sway calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-ki-b-hover .rs-ki-n2{animation-delay:calc(-2.25s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n3{animation-delay:calc(-2.1s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n4{animation-delay:calc(-1.95s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n5{animation-delay:calc(-1.8s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n6{animation-delay:calc(-1.65s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n7{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-n8{animation-delay:calc(-1.35s / var(--rs-speed))}
.rs-ki-b-hover .rs-ki-pec{animation:rs-ki-scull calc(1.2s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ki-drift{0%,100%{transform:translateY(-10.5px)}50%{transform:translateY(-7.5px)}}
@keyframes rs-ki-yaw{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes rs-ki-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-ki-scull{0%,100%{transform:rotate(20deg)}38%{transform:rotate(-24deg)}58%{transform:rotate(-20deg) scaleY(.3)}82%{transform:rotate(16deg) scaleY(.35)}}
.rs-ki-b-swim-round .rs-ki-tail{animation:rs-ki-fan calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ki-fan{0%,24%,100%{transform:scaleX(.74)}46%,68%,90%{transform:scaleX(1.03)}56%,79%{transform:scaleX(.74)}}
@keyframes rs-ki-across{0%,10.5%,79.7%,100%{transform:translateX(2.7px)}29.7%,60.5%{transform:translateX(-2.7px)}}
@keyframes rs-ki-along{0%,100%{transform:translateY(17px)}50%{transform:translateY(-13px)}}
@keyframes rs-ki-turn{0%,8%{transform:rotate(0)}31.3%,58%{transform:rotate(-180deg)}81.3%,100%{transform:rotate(-360deg)}}
@keyframes rs-ki-bend{0%,20%,100%{transform:rotate(0)}43.6%{transform:rotate(13deg)}65%{transform:rotate(-2deg)}86%{transform:rotate(1.5deg)}}
@keyframes rs-ki-whip{0%,24%,100%{transform:rotate(0)}50.6%{transform:rotate(18deg)}72%{transform:rotate(-6deg)}84%{transform:rotate(5deg)}94%{transform:rotate(-3deg)}}
@keyframes rs-ki-pec{0%,60%,100%{transform:rotate(0)}30%{transform:rotate(8deg)}}
`;

// The trunk and the tail as a chain, each piece with a full circle at its joint. Painted twice: once with the edge and
// once without, so that no line parts the pieces.
const CHAIN = (
  <>
    <path d="M50 20.4C46 20.4 43.9 23.6 43.1 27.6C41.9 32 41.2 39 41.2 47A8.8 8.8 0 0 0 58.8 47C58.8 39 58.1 32 56.9 27.6C56.1 23.6 54 20.4 50 20.4Z" />
    <g className="rs-ki-n rs-ki-n1">
      <path d="M41.2 47a8.8 8.8 0 0 1 17.6 0Q58.75 50.5 58.5 54H41.5Q41.25 50.5 41.2 47Z" />
      <g className="rs-ki-n rs-ki-n2">
        <path d="M41.5 54a8.5 8.5 0 0 1 17 0Q58.2 57.2 57.6 60.5H42.4Q41.8 57.2 41.5 54Z" />
        <g className="rs-ki-n rs-ki-n3">
          <path d="M42.4 60.5a7.6 7.6 0 0 1 15.2 0Q57.15 63.5 56.4 66.5H43.6Q42.85 63.5 42.4 60.5Z" />
          <g className="rs-ki-n rs-ki-n4">
            <path d="M43.6 66.5a6.4 6.4 0 0 1 12.8 0Q55.95 69.2 55.1 72H44.9Q44.05 69.2 43.6 66.5Z" />
            <g className="rs-ki-w rs-ki-n5">
              <path d="M44.9 72a5.1 5.1 0 0 1 10.2 0Q54.7 74.5 54 77H46Q45.3 74.5 44.9 72Z" />
              <g className="rs-ki-w rs-ki-n6">
                <path d="M46 77a4 4 0 0 1 8 0Q53.65 79.2 53.1 81.4H46.9Q46.35 79.2 46 77Z" />
                <g className="rs-ki-w rs-ki-n7">
                  <path d="M46.9 81.4a3.1 3.1 0 0 1 6.2 0Q53 83.4 52.4 85.4a2.4 2.4 0 0 1 -4.8 0Q47 83.4 46.9 81.4Z" />
                  <g className="rs-ki-w rs-ki-n8">
                    <path
                      className="rs-ki-tail"
                      d="M47.2 83.4C47 88 44.8 94 45.2 98.8C47.6 98.8 49.2 96.4 50 93.8C50.8 96.4 52.4 98.8 54.8 98.8C55.2 94 53 88 52.8 83.4Q50 88.8 47.2 83.4Z"
                    />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </>
);

const PEC = (
  <g className="rs-ki-pec">
    <path
      className="rs-ki-fin"
      d="M43.4 38.4C39.6 36.8 32.6 37.4 29.6 41.4C27.8 44.4 29.8 48.6 33.4 49.6C37.6 50.6 41.8 48 43.8 44.4Z"
    />
    <path
      className="rs-ki-base"
      d="M44 39C40.4 37.8 37.4 38.6 36.6 41C36.2 43.8 38.6 46.4 43 46Z"
    />
    <path className="rs-ki-ray" d="M39.6 40.6L33 41.8M39.8 42.6L33.8 45.8" />
  </g>
);

const RING = (
  <g className="rs-ki-ring">
    <circle cx="80" cy="79" r="15" />
    <circle cx="80" cy="79" r="8" />
  </g>
);

const ART = (
  <>
    {RING}
    <g className="rs-ki-late" transform="rotate(180 50 50)">
      {RING}
    </g>
    <g className="rs-ki-round">
      <g className="rs-ki-across">
        <g className="rs-ki-along">
          <g className="rs-ki-turn">
            {PEC}
            <g className="rs-ki-right" transform="matrix(-1 0 0 1 100 0)">
              {PEC}
            </g>
            <path
              className="rs-ki-ray rs-ki-barbel"
              d="M47 21.4q-1 -1.8 -3 -2.8M53 21.4q1 -1.8 3 -2.8M44.8 23.8q-2 -1 -5 -.6M55.2 23.8q2 -1 5 -.6"
            />
            <g className="rs-ki-rim">{CHAIN}</g>
            <g className="rs-ki-body">{CHAIN}</g>
            <path
              className="rs-ki-pale"
              d="M50 20.4C46 20.4 43.9 23.6 43.1 27.6C42.2 31 41.6 36 41.4 40.4C44 42.4 46.4 40 50 40C53.6 40 56 42.4 58.6 40.4C58.4 36 57.8 31 56.9 27.6C56.1 23.6 54 20.4 50 20.4Z"
            />
            <g className="rs-ki-hi">
              <path d="M50 24.6C46.8 25 46.4 28.6 45 31C44 33 45 35 44 37C43 39.8 43.8 42.8 46.4 43.6C49 44.2 50.4 42.4 52.6 43.4C55 44.2 57 42 56.8 39C56.8 36.6 55.4 35 55.6 32C55.4 28.6 53.4 24.6 50 24.6Z" />
              <g className="rs-ki-n rs-ki-n1">
                <path d="M43.2 54C42.8 51.8 44.4 50.4 46.6 50.8C48.6 51 49.6 49 52 49.6C54.6 50.2 55.8 52 55.2 54Z" />
                <g className="rs-ki-n rs-ki-n2">
                  <path
                    className="rs-ki-spot"
                    d="M46.2 54.8C46.8 52.4 50.6 52 52.6 53.4C54.6 55 53 56.6 53.8 58.4C54.6 60.8 51.4 62 49.6 60.8C48 59.8 48.4 58.4 47 57.6C45.6 56.8 45.8 55.8 46.2 54.8Z"
                  />
                  <path d="M43.2 54a6 6 0 0 1 12 0C55.4 56 57 57.4 56.6 60.5H46.4C46.2 58.4 43.4 57 43.2 54Z" />
                  <g className="rs-ki-n rs-ki-n3">
                    <path d="M46.4 60.5a5.1 5.1 0 0 1 10.2 0C56.4 62.4 54.6 62.4 54 64C52.8 66.4 49.6 65.4 48.6 63.4C48 62.2 46.6 62.2 46.4 60.5Z" />
                    <g className="rs-ki-n rs-ki-n4">
                      <path
                        className="rs-ki-spot2"
                        d="M47.8 68.4C48.8 67 51.6 67.2 52.2 69C52.8 71 50.8 71.8 49.4 71C48.2 70.6 47.2 69.6 47.8 68.4Z"
                      />
                      <g className="rs-ki-w rs-ki-n5">
                        <path d="M46.6 77C45.8 75 46.6 73 48.8 73.4C50.6 72.2 53.2 73.6 52.8 77Z" />
                        <g className="rs-ki-w rs-ki-n6">
                          <path d="M46.6 77a3.1 3.1 0 0 1 6.2 0C53 78.6 51.4 78.8 50.8 80.2C49.6 81.2 47.2 79.6 46.6 77Z" />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <circle className="rs-ki-disc" cx="50" cy="31.4" r="5.4" />
            <path
              className="rs-ki-net"
              d="M43.2 42.2q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0M44.9 45.3q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0"
            />
            <g className="rs-ki-n rs-ki-n1">
              <path
                className="rs-ki-net"
                d="M43.2 48.4q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0M44.9 51.5q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0"
              />
              <path
                className="rs-ki-sumi"
                d="M53.6 47.6C55 46.4 57 47.6 56.6 49.4C56.4 51 54.6 50.6 53.8 51.4C52.6 51 52.4 48.8 53.6 47.6Z"
              />
              <path
                className="rs-ki-shiro"
                d="M42.4 50.4C42 47.6 44 45.4 46.6 46C48.6 46.6 48.4 48.8 46.6 49.6C45 50.4 44.6 52.4 43.4 52.4C42.6 52.2 42.4 51.4 42.4 50.4Z"
              />
              <path className="rs-ki-dorsal" d="M50 50V54" />
              <g className="rs-ki-n rs-ki-n2">
                <path
                  className="rs-ki-net"
                  d="M43.2 54.6q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0M44.9 57.7q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0"
                />
                <path
                  className="rs-ki-sumi"
                  d="M46.4 56.4C48 54.6 51.6 55.4 51.4 57.6C51 59 49 58.2 48 59.6C46 60 45.4 57.6 46.4 56.4Z"
                />
                <path className="rs-ki-dorsal" d="M50 54V60.5" />
                <g className="rs-ki-n rs-ki-n3">
                  <path
                    className="rs-ki-net"
                    d="M46.6 60.8q1.7 2.6 3.4 0q1.7 2.6 3.4 0M44.9 63.9q1.7 2.6 3.4 0q1.7 2.6 3.4 0q1.7 2.6 3.4 0"
                  />
                  <path
                    className="rs-ki-sumi"
                    d="M53.4 62.6C54.6 61.6 56.4 62.6 55.8 64.2C55 65.6 52.6 64.4 53.4 62.6Z"
                  />
                  <path className="rs-ki-dorsal" d="M50 60.5V66.5" />
                  <g className="rs-ki-n rs-ki-n4">
                    <path
                      className="rs-ki-net"
                      d="M46.6 67q1.7 2.6 3.4 0q1.7 2.6 3.4 0M48.3 70.1q1.7 2.6 3.4 0"
                    />
                    <path
                      className="rs-ki-sumi"
                      d="M46.4 68.2C47.8 67 49.2 68.6 48.6 70C48 71.4 45.6 70.2 46.4 68.2Z"
                    />
                    <path
                      className="rs-ki-shiro"
                      d="M44.4 67.4C45.6 65.6 48 67.4 50 66.4C52.4 65.4 55.4 66.2 55.6 68C55.6 69.8 54.6 71.6 53.2 71.6C51.4 71.6 50.4 70.4 48.8 71.6C46.6 72.6 43.6 69.6 44.4 67.4Z"
                    />
                    <path className="rs-ki-dorsal" d="M50 66.5V70" />
                    <g className="rs-ki-w rs-ki-n5">
                      <path
                        className="rs-ki-net"
                        d="M46.6 73.2q1.7 2.6 3.4 0q1.7 2.6 3.4 0M48.3 76.3q1.7 2.6 3.4 0"
                      />
                      <g className="rs-ki-w rs-ki-n6">
                        <path className="rs-ki-net" d="M48.3 79.4q1.7 2.6 3.4 0" />
                        <path
                          className="rs-ki-sumi"
                          d="M50.6 79.4C51.8 78.8 52.6 80 52 81C51.2 81.6 49.8 80.4 50.6 79.4Z"
                        />
                        <g className="rs-ki-w rs-ki-n7">
                          <path className="rs-ki-net" d="M48.3 82.5q1.7 2.6 3.4 0" />
                          <path
                            className="rs-ki-shiro"
                            d="M47.4 81.8C49 81 51.2 81 52.6 81.8C52.8 83.4 52.2 85 51.2 86.3H48.8C47.8 85 47.2 83.4 47.4 81.8Z"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <circle className="rs-ki-iris" cx="44.6" cy="28.4" r="1.8" />
            <circle className="rs-ki-iris" cx="55.4" cy="28.4" r="1.8" />
            <circle className="rs-ki-pupil" cx="44.3" cy="28.3" r="1.15" />
            <circle className="rs-ki-pupil" cx="55.7" cy="28.3" r="1.15" />
          </g>
        </g>
      </g>
    </g>
  </>
);

/** Koi spinner. */
export function KoiSpinner(props: AnimalSpinnerProps<KoiMorph, KoiBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="koi"
      prefix="ki"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
