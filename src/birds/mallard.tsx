import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Mallard (Anas platyrhynchos). Spec: specs/098-mallard/spec.md
//
// Seen from the side at the surface of the water, the part below it drawn through the water: so the bird that stands on
// its head is a whole duck, and the feet of the swimming one are seen.
// Behaviors: dabble (tips forward, feeds upside down with paddling feet, rights itself, shakes) / swim (feet in turn, a wag of the tail).
// Morphs: drake, female and the white of domestic ducks. The outline is the same but for the curl, which the female lacks.
//
// The duck is drawn three times: as a rim and in its colors above the water, and once more, paler, below it.

/** Species metadata. */
export const MALLARD_INFO = {
  id: "mallard",
  group: "birds",
  nameJa: "マガモ",
  nameEn: "Mallard",
  scientificName: "Anas platyrhynchos",
  behaviors: [
    {
      id: "dabble",
      nameJa: "逆立ち採食",
      nameEn: "Dabbling",
      descriptionJa:
        "尾が真上を向くまで前に傾き、足で水をかきながら、水の中で食べ物をとる。体を戻すと、頭と尾を振る。",
      descriptionEn:
        "Tips forward until its tail points straight up and feeds under water, its feet paddling. Back upright, it shakes its head and wags its tail.",
      cycleSeconds: 5,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swimming",
      descriptionJa: "水かきのある足で左右交互に水をかいて泳ぐ。ときどき尾を振る。",
      descriptionEn: "Swims, its webbed feet stroking in turn, and now and then wags its tail.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "drake", nameJa: "オス", nameEn: "Male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
    { id: "white", nameJa: "白（アヒル）", nameEn: "White (domestic)" },
  ],
  spec: "098-mallard",
} as const satisfies SpeciesInfo;

export type MallardMorph = (typeof MALLARD_INFO)["morphs"][number]["id"];
export type MallardBehavior = (typeof MALLARD_INFO)["behaviors"][number]["id"];

const MORPHS = ["drake", "female", "white"] as const;
const BEHAVIORS = ["dabble", "swim"] as const;

const PALETTE: Palette<
  | "body"
  | "head"
  | "ring"
  | "breast"
  | "wing"
  | "rump"
  | "tail"
  | "bill"
  | "saddle"
  | "mark"
  | "leg"
  | "far"
  | "speculum"
  | "dark"
  | "edge"
  | "water"
  | "foam"
> = {
  color: {
    body: "#c3bdb3",
    head: "#1f7f55",
    ring: "#fdfcf7",
    breast: "#7b412c",
    wing: "#94867a",
    rump: "#33313a",
    tail: "#fbf9f3",
    bill: "#f2c230",
    saddle: "var(--rs-bill)",
    mark: "#aaa397",
    leg: "#f07c22",
    far: "#c95f16",
    speculum: "#3557c9",
    dark: "#1c1b20",
    edge: "#8a8177",
    water: "#7fbcd6",
    foam: "#e4f4fb",
  },
  mono: {
    body: "ink",
    head: "ink",
    ring: "paper",
    breast: "ink",
    wing: "ink",
    rump: "ink",
    tail: "paper",
    bill: "ink",
    saddle: "ink",
    mark: "ink",
    leg: "ink",
    far: "ink",
    speculum: "paper",
    dark: "paper",
    edge: "ink",
    water: "ink",
    foam: "paper",
  },
  primary: "body",
  secondary: "head",
  morphs: {
    female: {
      color: {
        body: "#b98f60",
        head: "#c29c6c",
        breast: "var(--rs-body)",
        wing: "#83603f",
        rump: "#a67c50",
        tail: "#ead9b8",
        bill: "#ec8a2c",
        saddle: "#6b4a34",
        mark: "#5f412b",
      },
      mono: { mark: "paper" },
    },
    white: {
      color: {
        body: "#f5f2ea",
        head: "var(--rs-body)",
        ring: "var(--rs-body)",
        breast: "var(--rs-body)",
        wing: "#e3ddd0",
        rump: "var(--rs-body)",
        tail: "var(--rs-body)",
        bill: "#f59a2c",
        mark: "#e3ddd0",
        speculum: "var(--rs-wing)",
      },
      mono: { speculum: "ink" },
    },
  },
};

const CSS = `
.rs-md-d{stroke-linecap:round;stroke-linejoin:round}
.rs-md-bo{fill:var(--rs-body)}
.rs-md-he{fill:var(--rs-head)}
.rs-md-ri{fill:none;stroke:var(--rs-ring);stroke-width:3.2}
[data-variant=color] .rs-md-ri{stroke-width:2.6}
.rs-md-br{fill:var(--rs-breast)}
.rs-md-wi{fill:var(--rs-wing)}
.rs-md-ru{fill:var(--rs-rump)}
.rs-md-ta{fill:var(--rs-tail)}
.rs-md-cu{fill:none;stroke:var(--rs-rump);stroke-width:2}
.rs-md-bi{fill:var(--rs-bill)}
.rs-md-sa{fill:var(--rs-saddle)}
.rs-md-mk{fill:none;stroke:var(--rs-mark);stroke-width:1.5}
.rs-md-mo{stroke-width:1.3}
.rs-md-st{fill:none;stroke:var(--rs-saddle);stroke-width:1.8}
.rs-md-sp{fill:var(--rs-speculum);stroke:var(--rs-ring);stroke-width:1.1}
.rs-md-dk{fill:var(--rs-dark)}
.rs-md-gl{fill:var(--rs-foam)}
.rs-md-le{fill:var(--rs-leg);stroke:var(--rs-leg);stroke-width:2.4}
.rs-md-fa{--rs-leg:var(--rs-far)}
.rs-md-rim path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:1.7}
.rs-md-rim .rs-md-cu{fill:none;stroke-width:3.4}
.rs-md-rim .rs-md-le{stroke-width:3.6}
.rs-md-m-female .rs-md-cu,.rs-md-m-female .rs-md-ba,.rs-md-m-female .rs-md-ri,.rs-md-m-white .rs-md-ba,.rs-md-m-white .rs-md-ri,.rs-md-mo,.rs-md-rim .rs-md-mk,.rs-md-rim .rs-md-ri{display:none}
.rs-md-m-female .rs-md-up .rs-md-mo,.rs-md-m-female .rs-md-under .rs-md-mo{display:inline}
.rs-md-na{fill:var(--rs-edge)}
.rs-md-dr,.rs-md-dp{fill:var(--rs-water);opacity:0}
.rs-md-wv{fill:none;stroke:var(--rs-water);stroke-width:1.3;opacity:.7}
.rs-md-b-dabble .rs-md-wv{display:none}
.rs-md-wa{fill:none}
[data-variant=color] .rs-md-wa{fill:var(--rs-water)}
.rs-md-fo{stroke:var(--rs-water);stroke-width:1.6}
[data-variant=color] .rs-md-fo,[data-variant=color] .rs-md-wv{stroke:var(--rs-foam)}
.rs-md-rp{transform-origin:50px 48px}
.rs-md-r{transform:translate(-18px)}
.rs-md-under{opacity:.45}
[data-variant=color] .rs-md-under{opacity:.76}
.rs-md-q{transform-origin:45px 46px}
.rs-md-n{transform-origin:69px 38px}
.rs-md-n2{transform-origin:70px 30px}
.rs-md-h{transform-origin:71px 21px}
.rs-md-x{transform-origin:76px 19px}
.rs-md-t{transform-origin:24px 36px}
.rs-md-f{transform-origin:60px 36px}
.rs-md-dr{transform-origin:73px 18px}
.rs-md-l1{transform-origin:42px 52px}
.rs-md-l2{transform-origin:42px 60px}
.rs-md-b-dabble .rs-md-q{transform:translate(4px,-6px) rotate(86deg);animation:rs-md-q calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-n{transform:rotate(40deg);animation:rs-md-n calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-h{transform:rotate(-36deg);animation:rs-md-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-rp{animation:rs-md-rp calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-r,.rs-md-r1{animation:rs-md-r calc(1s / var(--rs-speed)) linear infinite}
.rs-md-b-dabble .rs-md-x{animation:rs-md-x calc(5s / var(--rs-speed)) linear infinite}
.rs-md-b-dabble .rs-md-dr{animation:rs-md-dr calc(5s / var(--rs-speed)) ease-out infinite}
.rs-md-b-dabble .rs-md-dp{animation:rs-md-dp calc(5s / var(--rs-speed)) ease-in infinite}
.rs-md-b-dabble .rs-md-f{transform:rotate(13deg);animation:rs-md-f calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-t{transform:rotate(-28deg);animation:rs-md-t calc(5s / var(--rs-speed)) linear infinite}
.rs-md-b-dabble .rs-md-l1{animation:rs-md-k1 calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-l2{animation:rs-md-k2 calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-dabble .rs-md-fa .rs-md-l1,.rs-md-b-dabble .rs-md-fa .rs-md-l2{transform:rotate(-40deg);animation-delay:calc(-.25s / var(--rs-speed))}
.rs-md-b-swim .rs-md-q{animation:rs-md-g calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-swim .rs-md-wv{animation:rs-md-v calc(1s / var(--rs-speed)) linear infinite}
.rs-md-b-swim .rs-md-t{animation:rs-md-w calc(4s / var(--rs-speed)) linear infinite}
.rs-md-b-swim .rs-md-l1{transform:rotate(36deg);animation:rs-md-p1 calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-md-b-swim .rs-md-l2{animation:rs-md-p2 calc(1s / var(--rs-speed)) linear infinite}
.rs-md-b-swim .rs-md-fa .rs-md-l1{transform:rotate(-18deg)}
.rs-md-b-swim .rs-md-fa .rs-md-l1,.rs-md-b-swim .rs-md-fa .rs-md-l2{animation-delay:calc(-.5s / var(--rs-speed))}
@keyframes rs-md-q{0%,13%{transform:none}18%{transform:translate(-4px,0) rotate(7deg)}21%{transform:translate(-3px,0) rotate(14deg)}31%{transform:translate(4px,-6px) rotate(92deg)}36%{transform:translate(4px,-6px) rotate(84deg)}48%{transform:translate(4px,-5px) rotate(90deg)}61%{transform:translate(4px,-6px) rotate(85deg)}69%{transform:translate(-4px,-1px) rotate(6deg)}74%{transform:translate(-2px,0) rotate(-5deg)}80%,100%{transform:none}}
@keyframes rs-md-n{0%,10%,77%,100%{transform:none}22%,68%{transform:rotate(60deg)}31%,60%{transform:rotate(42deg)}}
@keyframes rs-md-h{0%,8%{transform:none}13%{transform:rotate(26deg)}20%{transform:rotate(-30deg)}32%{transform:rotate(-44deg)}38%{transform:rotate(-24deg)}44%{transform:rotate(-44deg)}50%{transform:rotate(-24deg)}56%{transform:rotate(-44deg)}66%{transform:rotate(-40deg)}72%{transform:rotate(18deg)}77%,88%{transform:rotate(-8deg)}91%,100%{transform:none}}
@keyframes rs-md-t{0%,22%{transform:none}30%,62%{transform:rotate(-28deg)}70%,86%{transform:none}87.5%{transform:rotate(-22deg) scaleX(.6)}89%{transform:rotate(6deg)}90.5%{transform:rotate(-22deg) scaleX(.6)}92%{transform:rotate(6deg)}93.5%{transform:rotate(-22deg) scaleX(.6)}95%{transform:rotate(4deg)}96.5%{transform:rotate(-14deg) scaleX(.75)}98%,100%{transform:none}}
@keyframes rs-md-f{0%,22%,70%,100%{transform:none}30%,62%{transform:rotate(13deg)}}
@keyframes rs-md-x{0%,76%,88%,100%{transform:none}77.5%,80.5%,83.5%,86.5%{transform:scaleX(.4)}79%,82%,85%{transform:none}}
@keyframes rs-md-dr{0%,76%{transform:scale(.7);opacity:0}78%,84%{opacity:1}89%,100%{transform:translate(0,6px) scale(1.25);opacity:0}}
@keyframes rs-md-dp{0%,73.8%{transform:none;opacity:0}74%{opacity:1}78%{transform:translate(0,12.5px);opacity:1}78.5%,100%{transform:translate(0,14px);opacity:0}}
@keyframes rs-md-rp{0%,18%,92%,100%{transform:scaleY(.35)}26%,34%,68%,76%{transform:none}46%,58%{transform:scaleY(.6)}}
@keyframes rs-md-r{0%{transform:none;opacity:0}15%,60%{opacity:1}100%{transform:translate(-22px);opacity:0}}
@keyframes rs-md-v{to{stroke-dashoffset:23}}
@keyframes rs-md-k1{0%,100%{transform:rotate(-46deg)}50%{transform:rotate(2deg)}}
@keyframes rs-md-k2{0%,100%{transform:rotate(-30deg)}30%{transform:rotate(-50deg)}75%{transform:rotate(12deg)}}
@keyframes rs-md-g{0%,50%,100%{transform:none}30%,80%{transform:translate(1.8px)}}
@keyframes rs-md-w{0%,52%,76%,100%{transform:none}55%{transform:rotate(-22deg) scaleX(.6)}58%{transform:rotate(6deg)}61%{transform:rotate(-22deg) scaleX(.6)}64%{transform:rotate(6deg)}67%{transform:rotate(-22deg) scaleX(.6)}70%{transform:rotate(6deg)}73%{transform:rotate(-14deg) scaleX(.75)}}
@keyframes rs-md-p1{0%,100%{transform:rotate(-34deg)}48%{transform:rotate(52deg)}}
@keyframes rs-md-p2{0%,100%{transform:rotate(-22deg)}40%{transform:rotate(-4deg)}52%{transform:rotate(38deg) scaleX(.55)}82%{transform:rotate(30deg) scaleX(.45)}}
`;

const LEG = (
  <g className="rs-md-l1">
    <path className="rs-md-le" d="M42 52V60" />
    <path className="rs-md-le rs-md-l2" d="M42 60L46.4 67L43.8 68L42 67.2L40.2 68L37.6 67Z" />
  </g>
);

const DUCK = (
  <g className="rs-md-q">
    <g className="rs-md-fa" transform="translate(5 -.5)">
      {LEG}
    </g>
    {LEG}
    <g className="rs-md-t">
      <path className="rs-md-cu" d="M27 29.6C20 30 14.2 27.2 15 22.6C16 19 21.2 19.4 20.8 23" />
      <path
        className="rs-md-ta"
        d="M27 30L10.6 27.6C9 27.4 8.4 29 9.2 30.2C12.4 35.4 17 38.6 24 41Z"
      />
    </g>
    <path className="rs-md-ru" d="M34 27C24 28 18.4 33 17 37.6C18 47 26 53 36 55Z" />
    <path
      className="rs-md-bo"
      d="M66 30C54 22 40 22.6 30 27.6C27 36 27.6 46 33 54C40 57.4 54 57.8 63 55.4C72.6 52.4 77.4 47.6 77.4 41C77.4 36 73 33 66 30Z"
    />
    <path
      className="rs-md-ta rs-md-ba"
      d="M28.2 36C27.7 43 29 49 33 54L36.4 55C31.6 49 30 42 30.2 35Z"
    />
    <path
      className="rs-md-mk"
      d="M37 48.6C41 51 44.4 51 47.4 49.4M50.4 50C54 51.6 57 50.6 59.4 48.4M42 45.4C45.6 46.6 49 46.6 52 45"
    />
    <path
      className="rs-md-br"
      d="M62 30.6C68 29 76.4 32 77.6 40C78.4 48 71.6 54 61.4 55.8C66 48 66.6 38 62 30.6Z"
    />
    <g className="rs-md-f">
      <path
        className="rs-md-wi"
        d="M62.4 31C54 23.4 40 23 30 26.6L12.4 30C19 33.6 27 35.6 33 39C42 43.6 54 43.4 60 39C63.6 36.4 65 33.6 62.4 31Z"
      />
      <path className="rs-md-sp" d="M29 34L43 36.4L47 41.2C40.6 41 34.4 39 29 34Z" />
      <path
        className="rs-md-mk rs-md-mo"
        d="M30 29.6q3 2.4 6 .4M39 28.6q3 2.4 6 .4M48 28.6q3 2.4 6 .4M45 33q3 2.4 6 .4M54 33.4q3 2.4 6 .4"
      />
    </g>
    <path
      className="rs-md-mk rs-md-mo"
      d="M58 47q2 2.4 4 0M27 41q1.8 2.4 3.8 .4M31 45.4q2 2.4 4 0M36 42.6q2 2.4 4 0M53 43.4q2 2.4 4 0"
    />
    <g className="rs-md-n">
      <path
        className="rs-md-br"
        d="M61.4 38A8 8 0 0 0 77.4 38.6L75.6 29.6A5.6 5.6 0 0 0 64.4 29.6Z"
      />
      <path
        className="rs-md-mk rs-md-mo"
        d="M63.6 38.6q2 2.4 4 0M70 40.6q2 2.4 4 0M67 43.8q2 2.4 4 0"
      />
      <g className="rs-md-n rs-md-n2">
        <path className="rs-md-he" d="M64.2 30A5.8 5.8 0 0 0 75.8 30L77 21A6 6 0 0 0 65 21Z" />
        <path className="rs-md-ri" d="M65.4 31.7Q70 34.8 74.8 31.7" />
        <g className="rs-md-h">
          <g className="rs-md-x">
            <path
              className="rs-md-bi"
              d="M76 13.6C81 14 84 17.2 89 17.6C92.8 18 93.2 22 90 22.6C85 23.6 80 23.8 76 22.6Z"
            />
            <path className="rs-md-sa" d="M78 14.6C83 16 86 18 88 18.6C86 21 82 20.8 78 20.4Z" />
            <path
              className="rs-md-na"
              d="M90.4 17.8C92.8 18.4 93 20.6 92 21.6C90.6 21 90 19 90.4 17.8Z"
            />
          </g>
          <path
            className="rs-md-he"
            d="M63.6 18.6C63.4 12.4 67 9 71.8 9C76.4 9 79 11.8 80 15C80.6 18 79.6 21 77.6 22.8C74 26.4 63.8 26 63.6 18.6Z"
          />
          <path
            className="rs-md-mo rs-md-st"
            d="M66 16.6L78.6 17.4M66.4 13C68 10.4 73.6 9.8 77 12.4"
          />
          <circle className="rs-md-dk" cx="75" cy="15.8" r="1.8" />
          <circle className="rs-md-gl" cx="75.6" cy="15.2" r=".6" />
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <g className="rs-md-d">
    <path className="rs-md-wa" d="M4 48H96V87Q96 96 87 96H13Q4 96 4 87Z" />
    <g className="rs-md-rp">
      <path className="rs-md-wa rs-md-fo rs-md-r rs-md-r1" d="M26 48c5 0 5 -4 9 -4s4 4 9 4" />
      <g transform="matrix(-1 0 0 1 100 0)">
        <path className="rs-md-wa rs-md-fo rs-md-r" d="M26 48c5 0 5 -4 9 -4s4 4 9 4" />
      </g>
    </g>
    {/* The inner svg elements cut the duck at the water line: a clipPath needs an id, which two spinners on a page would share. */}
    <svg width="100" height="48">
      <g transform="matrix(.96 0 0 .96 2 2.9)">
        <g className="rs-md-rim">{DUCK}</g>
        <g className="rs-md-up">{DUCK}</g>
      </g>
    </svg>
    <svg y="48" width="100" height="52" viewBox="0 48 100 52">
      <g className="rs-md-under" transform="matrix(.96 0 0 .96 2 2.9)">
        {DUCK}
      </g>
    </svg>
    <path className="rs-md-wv" d="M6 62H28M52 74H94M12 85H60" strokeDasharray="7 16" />
    <path className="rs-md-fo" d="M4 48H96" />
    <path
      className="rs-md-dr"
      d="M56 11a2 2 0 1 0 .1 0M62 4a1.6 1.6 0 1 0 .1 0M83 5a1.8 1.8 0 1 0 .1 0M90 11a1.6 1.6 0 1 0 .1 0M88 27a2 2 0 1 0 .1 0M52 17a1.6 1.6 0 1 0 .1 0"
    />
    <path className="rs-md-dp" d="M90 33.5a2 2 0 1 0 .1 0" />
  </g>
);

export function MallardSpinner(props: AnimalSpinnerProps<MallardMorph, MallardBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="mallard"
      prefix="md"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
