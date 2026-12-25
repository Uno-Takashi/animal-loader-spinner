import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Cobalt blue tarantula, sold in Japan as an "earth tiger" (Melopoeus lividus, formerly Haplopelma
// lividum). Spec: specs/037-earth-tiger/spec.md
//
// Seen from directly above, head pointing down, at the entrance of its burrow: a hole with a rim of silk.
// Eight legs and two short palps, a gray carapace, an oval abdomen.
// Behaviors: emerge (it comes out of the burrow, waits and slips back) / dig (it pushes a ball of soil
// out of the burrow) / walk (it steps with four legs at a time; no burrow).
// Morphs: the blue female, and the mature male, which has lost the blue.

/** Species metadata. */
export const EARTH_TIGER_INFO = {
  id: "earth-tiger",
  group: "arachnids",
  nameJa: "アースタイガー（コバルトブルー）",
  nameEn: "Earth tiger tarantula (cobalt blue)",
  scientificName: "Melopoeus lividus",
  behaviors: [
    {
      id: "emerge",
      nameJa: "巣穴から出てくる",
      nameEn: "Emerge",
      descriptionJa:
        "自分で掘った巣穴でほとんどの時間を過ごす。獲物の気配がすると巣穴から出て、また中へ引き返す。",
      descriptionEn:
        "Spends most of its life in a burrow it has dug itself. It comes out when it senses prey nearby, and withdraws into the burrow again.",
      cycleSeconds: 6,
    },
    {
      id: "dig",
      nameJa: "土を運び出す",
      nameEn: "Dig",
      descriptionJa:
        "巣穴を掘るとき、土を団子状に丸めて外へ押し出す。巣穴の入り口には土の団子が転がっていることがある。",
      descriptionEn:
        "When it digs its burrow, it rolls the soil into balls and pushes them out. A few of them may lie around the entrance.",
      cycleSeconds: 5,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "活発になる夜には、巣穴の近くを歩き回って獲物を探すことがある。",
      descriptionEn:
        "At night, when it is active, it sometimes wanders near its burrow in search of prey.",
      cycleSeconds: 3.2,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル（メス）", nameEn: "Normal (female)" },
    { id: "mature-male", nameJa: "成熟オス", nameEn: "Mature male" },
  ],
  spec: "037-earth-tiger",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type EarthTigerMorph = (typeof EARTH_TIGER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EarthTigerBehavior = (typeof EARTH_TIGER_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "mature-male"] as const;
const BEHAVIORS = ["emerge", "dig", "walk"] as const;

// leg: from the knee to the foot. thigh: from the body to the knee. mark: eyes and dark lines.
// silk: the rim of the burrow. lip: its inner edge, left out in mono, where a thin ring stands apart from
// the thicker legs that lie on it. thread: the threads around the rim, left out in mono too.
const PALETTE: Palette<
  | "leg"
  | "thigh"
  | "body"
  | "abdomen"
  | "mark"
  | "joint"
  | "silk"
  | "thread"
  | "hole"
  | "soil"
  | "lip"
> = {
  color: {
    leg: "#2f62d9",
    thigh: "#33428a",
    body: "#a9a49c",
    abdomen: "#7b7d88",
    mark: "#2b2c36",
    joint: "#c8ceda",
    silk: "#cfc9b8",
    thread: "#cfc9b8",
    hole: "#2a1f19",
    soil: "#8a6a4b",
    lip: "#cfc9b8",
  },
  mono: {
    leg: "ink",
    thigh: "ink",
    body: "ink",
    abdomen: "ink",
    mark: "paper",
    joint: "ink",
    silk: "ink",
    thread: "paper",
    hole: "paper",
    soil: "ink",
    lip: "paper",
  },
  primary: "leg",
  secondary: "body",
  morphs: {
    "mature-male": {
      color: {
        leg: "#9a7b52",
        thigh: "#5f4c39",
        body: "#a58f6d",
        abdomen: "#7a6750",
        mark: "#33291f",
        joint: "#cdbd9c",
      },
    },
  },
};

// Every leg is drawn along the x axis from (0, 0), where it joins the body, to its foot, and turned and
// stretched to where the foot is. The keyframes of the legs are worked out from the path of the body, so
// that a foot on the ground stays in its place while the body moves over it.
const CSS = `
.rs-et-body{fill:var(--rs-body)}
.rs-et-abdomen{fill:var(--rs-abdomen)}
.rs-et-hole{fill:var(--rs-hole);stroke:var(--rs-lip);stroke-width:1.4}
.rs-et-hood{fill:var(--rs-silk)}
.rs-et-soil{fill:var(--rs-soil)}
.rs-et-thigh,.rs-et-shin,.rs-et-joint,.rs-et-line,.rs-et-groove,.rs-et-eye,.rs-et-jaw,.rs-et-thread{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-et-thigh{stroke:var(--rs-thigh);stroke-width:5}
.rs-et-shin{stroke:var(--rs-leg);stroke-width:4.4}
.rs-et-joint{stroke:var(--rs-joint);stroke-width:1.1;stroke-linecap:butt}
.rs-et-line{stroke:var(--rs-mark);stroke-width:1.2}
.rs-et-rim{fill:var(--rs-silk)}
.rs-et-jaw{stroke:var(--rs-abdomen);stroke-width:4.6}
.rs-et-eye{stroke:var(--rs-mark);stroke-width:2.8}
.rs-et-groove{stroke:var(--rs-abdomen);stroke-width:1.1}
.rs-et-thread{stroke:var(--rs-thread);stroke-width:1.5}
.rs-et-l1{transform:rotate(108.2deg) scaleX(1.01)}
.rs-et-l2{transform:rotate(146.5deg) scaleX(1)}
.rs-et-l3{transform:rotate(176.1deg) scaleX(.99)}
.rs-et-l4{transform:rotate(217deg) scaleX(1.01)}
.rs-et-lp{transform:rotate(97.7deg) scaleX(.98)}
.rs-et-b-walk .rs-et-l2{transform:rotate(141.2deg) scaleX(1)}
.rs-et-b-walk .rs-et-l3{transform:rotate(183.9deg) scaleX(.99)}
.rs-et-b-walk .rs-et-l4{transform:rotate(234.7deg) scaleX(1.08)}
.rs-et-crumb{transform:scale(0)}
.rs-et-dug{opacity:0}
.rs-et-b-dig .rs-et-dug{opacity:1}
.rs-et-b-walk .rs-et-burrow{opacity:0}
.rs-et-b-walk .rs-et-clip{overflow:visible}
.rs-et-b-emerge .rs-et-animal{animation:rs-et-out calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-lt .rs-et-l1{animation:rs-et-o1l calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-lt .rs-et-l2{animation:rs-et-o2l calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-lt .rs-et-l3{animation:rs-et-o3l calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-lt .rs-et-l4{animation:rs-et-o4l calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-lp{animation:rs-et-op calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-et-b-emerge .rs-et-rt .rs-et-l1{animation:rs-et-o1r calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-rt .rs-et-l2{animation:rs-et-o2r calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-rt .rs-et-l3{animation:rs-et-o3r calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-rt .rs-et-l4{animation:rs-et-o4r calc(6s / var(--rs-speed)) linear infinite}
.rs-et-b-emerge .rs-et-rt .rs-et-lp{animation-delay:calc(-5.76s / var(--rs-speed))}
.rs-et-b-dig .rs-et-animal{animation:rs-et-up calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-lt .rs-et-l1{animation:rs-et-d1l calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-l2{animation:rs-et-d2 calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-l3{animation:rs-et-d3 calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-rt .rs-et-l1{animation:rs-et-d1r calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-l4{animation:rs-et-d4 calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-lp{animation:rs-et-dp calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-et-b-dig .rs-et-roll{animation:rs-et-roll calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-dig .rs-et-lump{animation:rs-et-lump calc(5s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-l1{animation:rs-et-w1 calc(1.6s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-l2{animation:rs-et-w2 calc(1.6s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-l3{animation:rs-et-w3 calc(1.6s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-l4{animation:rs-et-w4 calc(1.6s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-lp{animation:rs-et-wp calc(1.6s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-lt .rs-et-l3{animation-delay:calc(-1.55s / var(--rs-speed))}
.rs-et-b-walk .rs-et-rt .rs-et-l2{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-et-b-walk .rs-et-lt .rs-et-l1{animation-delay:calc(-1.45s / var(--rs-speed))}
.rs-et-b-walk .rs-et-lt .rs-et-l4{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-et-b-walk .rs-et-rt .rs-et-l3{animation-delay:calc(-.75s / var(--rs-speed))}
.rs-et-b-walk .rs-et-lt .rs-et-l2{animation-delay:calc(-.7s / var(--rs-speed))}
.rs-et-b-walk .rs-et-rt .rs-et-l1{animation-delay:calc(-.65s / var(--rs-speed))}
.rs-et-b-walk .rs-et-rt .rs-et-lp{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-et-b-walk .rs-et-in{animation:rs-et-in calc(3.2s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-away{animation:rs-et-away calc(3.2s / var(--rs-speed)) linear infinite}
.rs-et-b-walk .rs-et-late{animation-delay:calc(-1.6s / var(--rs-speed))}
.rs-et-b-walk .rs-et-rear{animation:rs-et-wag calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-et-animal{transform-origin:50px 49px}
.rs-et-rear{transform-origin:50px 39px}
@keyframes rs-et-out{46%,54%{transform:translate(0px,-31px) scale(.9)}43%,57%{transform:translate(.2px,-30.2px) scale(.91)}37%,63%{transform:translate(0px,-26px) scale(.93)}32%,68%{transform:translate(-.8px,-19.8px) scale(.96)}24%,76%{transform:translate(.8px,-9.6px) scale(1)}20%,80%{transform:translate(.2px,-5.3px) scale(1)}14%,86%{transform:translate(-.3px,-1.2px) scale(1)}0%,10%,90%,100%{transform:translate(0px,0px) scale(1)}}
@keyframes rs-et-o1l{46%,54%{transform:rotate(100deg) scaleX(.77)}44%,56%{transform:rotate(101deg) scaleX(.75)}39%,61%{transform:rotate(103deg) scaleX(1.06)}37%,63%{transform:rotate(104deg) scaleX(1.02)}33%,67%{transform:rotate(104deg) scaleX(.85)}29%,71%{transform:rotate(105deg) scaleX(1.01)}28%,72%{transform:rotate(106deg) scaleX(1.01)}24%,76%{transform:rotate(109deg) scaleX(.87)}21%,79%{transform:rotate(110deg) scaleX(.78)}15%,16%,84%,85%{transform:rotate(107deg) scaleX(1.06)}0%,10%,90%,100%{transform:rotate(108deg) scaleX(1.01)}}
@keyframes rs-et-o2l{46%,54%{transform:rotate(126deg) scaleX(.87)}41%,59%{transform:rotate(128deg) scaleX(.82)}37%,63%{transform:rotate(127deg) scaleX(1.04)}36%,64%{transform:rotate(128deg) scaleX(1.02)}32%,68%{transform:rotate(132deg) scaleX(.88)}28%,72%{transform:rotate(139deg) scaleX(.78)}22%,78%{transform:rotate(139deg) scaleX(1.13)}21%,79%{transform:rotate(140deg) scaleX(1.1)}15%,85%{transform:rotate(144deg) scaleX(1.02)}0%,10%,90%,100%{transform:rotate(147deg) scaleX(1)}}
@keyframes rs-et-o3l{46%,54%{transform:rotate(146deg) scaleX(1.03)}43%,57%{transform:rotate(147deg) scaleX(1)}35%,65%{transform:rotate(158deg) scaleX(.86)}31%,69%{transform:rotate(158deg) scaleX(1.05)}23%,77%{transform:rotate(177deg) scaleX(.97)}21%,79%{transform:rotate(181deg) scaleX(.96)}16%,84%{transform:rotate(171deg) scaleX(.98)}14%,86%{transform:rotate(174deg) scaleX(.98)}0%,10%,90%,100%{transform:rotate(176deg) scaleX(.99)}}
@keyframes rs-et-o4l{24%,46%,54%,76%{transform:rotate(268deg) scaleX(.88)}23%,77%{transform:rotate(265deg) scaleX(.85)}19%,81%{transform:rotate(248deg) scaleX(.71)}17%,83%{transform:rotate(243deg) scaleX(.68)}16%,84%{transform:rotate(243deg) scaleX(.69)}15%,85%{transform:rotate(239deg) scaleX(.73)}13%,87%{transform:rotate(224deg) scaleX(.88)}12%,88%{transform:rotate(218deg) scaleX(.96)}11%,89%{transform:rotate(217deg) scaleX(1)}0%,10%,90%,100%{transform:rotate(217deg) scaleX(1.01)}}
@keyframes rs-et-o1r{46%,54%{transform:rotate(100deg) scaleX(.77)}42%,58%{transform:rotate(100deg) scaleX(.73)}38%,62%{transform:rotate(103deg) scaleX(1)}37%,63%{transform:rotate(104deg) scaleX(1.02)}32%,68%{transform:rotate(108deg) scaleX(.81)}27%,73%{transform:rotate(106deg) scaleX(.97)}25%,75%{transform:rotate(106deg) scaleX(.89)}20%,80%{transform:rotate(110deg) scaleX(.75)}18%,82%{transform:rotate(110deg) scaleX(.79)}15%,85%{transform:rotate(108deg) scaleX(1.02)}14%,86%{transform:rotate(108deg) scaleX(1.04)}0%,10%,90%,100%{transform:rotate(108deg) scaleX(1.01)}}
@keyframes rs-et-o2r{46%,54%{transform:rotate(126deg) scaleX(.87)}42%,58%{transform:rotate(127deg) scaleX(.82)}40%,60%{transform:rotate(129deg) scaleX(.78)}35%,65%{transform:rotate(130deg) scaleX(.99)}27%,73%{transform:rotate(141deg) scaleX(.74)}26%,74%{transform:rotate(142deg) scaleX(.74)}21%,79%{transform:rotate(139deg) scaleX(1.08)}16%,84%{transform:rotate(144deg) scaleX(1.04)}0%,10%,90%,100%{transform:rotate(147deg) scaleX(1)}}
@keyframes rs-et-o3r{46%,54%{transform:rotate(146deg) scaleX(1.03)}43%,57%{transform:rotate(147deg) scaleX(.99)}37%,63%{transform:rotate(154deg) scaleX(.9)}34%,66%{transform:rotate(162deg) scaleX(.85)}30%,70%{transform:rotate(161deg) scaleX(1.03)}29%,71%{transform:rotate(163deg) scaleX(1.03)}25%,75%{transform:rotate(172deg) scaleX(.94)}19%,81%{transform:rotate(185deg) scaleX(.94)}15%,85%{transform:rotate(173deg) scaleX(.97)}14%,86%{transform:rotate(174deg) scaleX(1)}0%,10%,90%,100%{transform:rotate(176deg) scaleX(.99)}}
@keyframes rs-et-o4r{24%,46%,54%,76%{transform:rotate(268deg) scaleX(.88)}23%,77%{transform:rotate(266deg) scaleX(.86)}18%,82%{transform:rotate(247deg) scaleX(.71)}16%,84%{transform:rotate(243deg) scaleX(.7)}15%,85%{transform:rotate(243deg) scaleX(.72)}14%,86%{transform:rotate(239deg) scaleX(.76)}13%,87%{transform:rotate(231deg) scaleX(.81)}12%,88%{transform:rotate(224deg) scaleX(.9)}11%,89%{transform:rotate(218deg) scaleX(.97)}0%,10%,90%,100%{transform:rotate(217deg) scaleX(1.01)}}
@keyframes rs-et-op{0%,9%,91%,100%{transform:rotate(97.7deg) scaleX(1)}5%,24%,76%,95%{transform:rotate(97.7deg) scaleX(.78)}}
@keyframes rs-et-up{40%,60%{transform:translateY(-31px) scale(.9)}39%,61%{transform:translateY(-30.8px) scale(.9)}37%,63%{transform:translateY(-29.5px) scale(.91)}26%,74%{transform:translateY(-18.5px) scale(.97)}21%,79%{transform:translateY(-15.7px) scale(.98)}0%,18%,82%,100%{transform:translateY(-15px) scale(.98)}}
@keyframes rs-et-d1l{40%,60%{transform:rotate(100deg) scaleX(.77)}37%,63%{transform:rotate(101deg) scaleX(.78)}30%,70%{transform:rotate(108deg) scaleX(1.11)}26%,74%{transform:rotate(110deg) scaleX(.98)}21%,79%{transform:rotate(111deg) scaleX(.9)}0%,18%,82%,100%{transform:rotate(112deg) scaleX(.88)}}
@keyframes rs-et-d2{40%,60%{transform:rotate(126deg) scaleX(.87)}39%,61%{transform:rotate(126deg) scaleX(.86)}35%,65%{transform:rotate(130deg) scaleX(.78)}28%,72%{transform:rotate(140deg) scaleX(.96)}26%,74%{transform:rotate(143deg) scaleX(.92)}20%,80%{transform:rotate(147deg) scaleX(.86)}0%,18%,82%,100%{transform:rotate(148deg) scaleX(.86)}}
@keyframes rs-et-d3{40%,60%{transform:rotate(146deg) scaleX(1.03)}38%,62%{transform:rotate(147deg) scaleX(1)}29%,71%{transform:rotate(163deg) scaleX(.82)}22%,78%{transform:rotate(166deg) scaleX(1.01)}0%,18%,82%,100%{transform:rotate(168deg) scaleX(1)}}
@keyframes rs-et-d1r{39%,40%,60%,61%{transform:rotate(100deg) scaleX(.77)}36%,64%{transform:rotate(101deg) scaleX(.71)}28%,72%{transform:rotate(109deg) scaleX(1.05)}26%,74%{transform:rotate(110deg) scaleX(.98)}21%,79%{transform:rotate(111deg) scaleX(.9)}0%,18%,82%,100%{transform:rotate(112deg) scaleX(.88)}}
@keyframes rs-et-d4{0%,100%{transform:rotate(268deg) scaleX(.88)}}
@keyframes rs-et-dp{12%,38%,46%,54%,61%,84%{transform:rotate(94deg) scaleX(.78)}42%,50%,58%{transform:rotate(86deg) scaleX(1)}0%,97%,100%{transform:rotate(89deg) scaleX(1.14)}}
@keyframes rs-et-roll{0%,100%{transform:translateY(-3.2px)}4%{transform:translateY(-.5px)}8%,35%{transform:translateY(.5px)}36%{transform:translateY(-37px)}61%{transform:translateY(-36.8px)}63%{transform:translateY(-35.2px)}74%{transform:translateY(-22.7px)}79%{transform:translateY(-19.7px)}86%{transform:translateY(-18.5px)}88%{transform:translateY(-17.2px)}}
@keyframes rs-et-w1{0%,100%{transform:rotate(106deg) scaleX(1.16)}60%{transform:rotate(111deg) scaleX(.86)}69%{transform:rotate(111deg) scaleX(.82)}79%{transform:rotate(108deg) scaleX(.87)}}
@keyframes rs-et-w2{0%,100%{transform:rotate(135deg) scaleX(1.11)}62%{transform:rotate(149deg) scaleX(.9)}75%{transform:rotate(144deg) scaleX(.85)}84%{transform:rotate(139deg) scaleX(.9)}}
@keyframes rs-et-w3{0%,100%{transform:rotate(172deg) scaleX(.99)}38%{transform:rotate(187deg) scaleX(.99)}60%{transform:rotate(195deg) scaleX(1.02)}70%{transform:rotate(192deg) scaleX(.91)}84%{transform:rotate(180deg) scaleX(.86)}}
@keyframes rs-et-w4{0%,100%{transform:rotate(228deg) scaleX(.93)}6%{transform:rotate(230deg) scaleX(.96)}60%{transform:rotate(240deg) scaleX(1.23)}78%{transform:rotate(236deg) scaleX(.96)}88%{transform:rotate(231deg) scaleX(.89)}}
@keyframes rs-et-wp{0%,100%{transform:rotate(97.7deg) scaleX(.98)}50%{transform:rotate(97.7deg) scaleX(.79)}}
@keyframes rs-et-wag{0%,100%{transform:rotate(2.5deg)}50%{transform:rotate(-2.5deg)}}
@keyframes rs-et-lump{0%,14%,56%,100%{transform:translate(0,0) scale(1)}34%,37%{transform:translate(5px,0) scale(0)}}
@keyframes rs-et-in{0%{transform:translateY(0) scale(0)}8%{transform:translateY(-3.2px) scale(1)}100%{transform:translateY(-40px) scale(1)}}
@keyframes rs-et-away{0%{transform:translateY(0) scale(1)}92%{transform:translateY(-36.8px) scale(1)}100%{transform:translateY(-40px) scale(0)}}
`;

const LEGS = (
  <>
    <g transform="translate(44.5 57.5)">
      <g className="rs-et-lp">
        <path className="rs-et-shin" d="M8 2L14 2L19 0" />
        <path className="rs-et-thigh" d="M0 0L8 2" />
        <path className="rs-et-joint" d="M8 .5v3" />
      </g>
    </g>
    <g transform="translate(43.5 42)">
      <g className="rs-et-l4">
        <path className="rs-et-shin" d="M13 -5L24 -4L33 0" />
        <path className="rs-et-thigh" d="M0 0L13 -5" />
        <path className="rs-et-joint" d="M13 -6.5v3M24 -5.5v3" />
      </g>
    </g>
    <g transform="translate(41.5 46)">
      <g className="rs-et-l3">
        <path className="rs-et-shin" d="M12 1L22 1L30 0" />
        <path className="rs-et-thigh" d="M0 0L12 1" />
        <path className="rs-et-joint" d="M12 -.5v3M22 -.5v3" />
      </g>
    </g>
    <g transform="translate(41.5 50.5)">
      <g className="rs-et-l2">
        <path className="rs-et-shin" d="M16 5L28 4L39 0" />
        <path className="rs-et-thigh" d="M0 0L16 5" />
        <path className="rs-et-joint" d="M16 3.5v3M28 2.5v3" />
      </g>
    </g>
    <g transform="translate(43 54.5)">
      <g className="rs-et-l1">
        <path className="rs-et-shin" d="M15 5L27 4L38 0" />
        <path className="rs-et-thigh" d="M0 0L15 5" />
        <path className="rs-et-joint" d="M15 3.5v3M27 2.5v3" />
      </g>
    </g>
  </>
);

const SPIDER = (
  <>
    <g className="rs-et-lt">{LEGS}</g>
    <g className="rs-et-rt" transform="matrix(-1 0 0 1 100 0)">
      {LEGS}
    </g>
    <g className="rs-et-rear">
      <path
        className="rs-et-abdomen"
        d="M48 41V39C43 38 41 32 41 26C41 19 45 14 50 14C55 14 59 19 59 26C59 32 57 38 52 39V41Z"
      />
      <path className="rs-et-line" d="M50 21V35M46 24L50 27L54 24M46 30L50 33L54 30" />
    </g>
    <path className="rs-et-jaw" d="M47.5 60V68M52.5 60V68" />
    <path
      className="rs-et-body"
      d="M50 38C56 38 60 42 60 49C60 54 58 58 55 61H45C42 58 40 54 40 49C40 42 44 38 50 38Z"
    />
    <path
      className="rs-et-groove"
      d="M50 46V48M46 44L45 43M54 44L55 43M46 48H44M54 48H56M47 52L45 54M53 52L55 54"
    />
    <path className="rs-et-eye" d="M48.2 57h0M51.8 57h0" />
  </>
);

const ART = (
  <>
    <g className="rs-et-burrow">
      <path
        className="rs-et-thread"
        d="M31 19L23 11M28 37L18 41M71 35L81 39M68 19L77 12M63 44L69 51M37 44L32 51"
      />
      <path
        className="rs-et-rim"
        d="M49 11C64 11 74 20 74 30C74 40 65 49 51 49C36 49 26 41 26 30C26 19 36 11 49 11Z"
      />
      <ellipse className="rs-et-hole" cx="50" cy="30" rx="20.7" ry="16.2" />
    </g>
    <path
      className="rs-et-dug rs-et-soil"
      d="M16 82L20 80L24 81L26 85L24 89L19 91L15 89L14 85ZM77 80L81 78L84 80L85 84L83 87L79 88L76 85Z"
    />
    <g className="rs-et-soil">
      <g transform="translate(5 95)">
        <path className="rs-et-crumb rs-et-in" d="M-2 0L0 -2L2 -1V1L0 2Z" />
      </g>
      <g transform="translate(5 55)">
        <path className="rs-et-crumb rs-et-away" d="M-2 0L0 -2L2 -1V1L0 2Z" />
      </g>
      <g transform="translate(95 95)">
        <path className="rs-et-crumb rs-et-in rs-et-late" d="M-2 0L0 -2L2 -1V1L0 2Z" />
      </g>
      <g transform="translate(95 55)">
        <path className="rs-et-crumb rs-et-away rs-et-late" d="M-2 0L0 -2L2 -1V1L0 2Z" />
      </g>
    </g>
    <svg className="rs-et-clip" y="17" width="100" height="83" viewBox="0 17 100 83">
      <g className="rs-et-dug rs-et-soil rs-et-roll">
        <g transform="translate(50 77)">
          <circle className="rs-et-lump" r="3" />
          <g transform="rotate(20) translate(3 0)">
            <circle className="rs-et-lump" r="3.4" />
          </g>
          <g transform="rotate(92) translate(3 0)">
            <circle className="rs-et-lump" r="3" />
          </g>
          <g transform="rotate(164) translate(3 0)">
            <circle className="rs-et-lump" r="3.4" />
          </g>
          <g transform="rotate(236) translate(3 0)">
            <circle className="rs-et-lump" r="3" />
          </g>
          <g transform="rotate(308) translate(3 0)">
            <circle className="rs-et-lump" r="3.4" />
          </g>
        </g>
      </g>
      <g className="rs-et-animal">{SPIDER}</g>
    </svg>
    <path
      className="rs-et-hood rs-et-burrow"
      d="M27 27C28 18 38 11 49 11C61 11 72 17 73 27C69 21 60 18 50 18C40 18 31 21 27 27Z"
    />
  </>
);

/**
 * Earth tiger (cobalt blue tarantula) spinner. You can pick a behavior (emerge / dig / walk) and a morph
 * (normal / mature male).
 */
export function EarthTigerSpinner(props: AnimalSpinnerProps<EarthTigerMorph, EarthTigerBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="earth-tiger"
      prefix="et"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
