import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// White rhinoceros (Ceratotherium simum). Spec: specs/125-white-rhinoceros/spec.md
// Seen from the side, facing right, with dried mud on belly, legs and jaw, not on the neck, which turns over the
// trunk: the edge of the mud would break there. In `rub` a worn stump stands on the far side of the head: the far
// cheek lies on it and slides up and down, no horn comes near the wood. In `oxpecker` the head is down in the grass
// and a red-billed oxpecker hops along the back to the ear.
// One morph: no color form of this species was found.

/** Species metadata. */
export const WHITE_RHINOCEROS_INFO = {
  id: "white-rhinoceros",
  group: "mammals",
  nameJa: "シロサイ",
  nameEn: "White rhinoceros",
  scientificName: "Ceratotherium simum",
  behaviors: [
    {
      id: "rub",
      nameJa: "切り株に顔をこすりつける",
      nameEn: "Rubbing its face on a stump",
      descriptionJa:
        "泥浴びのあと、切り株に顔をこすりつける。乾いた泥がぱらぱらと落ちる。サイたちは同じ切り株を何年も使うので、木はつるつるになる。",
      descriptionEn:
        "After a mud bath it rubs its face against a stump, and crumbs of dried mud fall. Rhinos use the same stumps for years, until the wood is smooth.",
      cycleSeconds: 5,
    },
    {
      id: "oxpecker",
      nameJa: "背中のウシツツキ",
      nameEn: "Oxpecker on its back",
      descriptionJa:
        "頭を低くして草を食べる。その背中をアカハシウシツツキがはねて進み、耳をつつく。この鳥はサイの体の上を、耳の中まで動きまわり、ダニや虫をついばむ。",
      descriptionEn:
        "Grazes with its head low while a red-billed oxpecker hops along its back and pecks at its ear. The bird climbs over rhinos, even into their ears, and picks off ticks and insects.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "125-white-rhinoceros",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type WhiteRhinocerosMorph = (typeof WHITE_RHINOCEROS_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type WhiteRhinocerosBehavior = (typeof WHITE_RHINOCEROS_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["rub", "oxpecker"] as const;

const PALETTE: Palette<
  | "body"
  | "far"
  | "fold"
  | "horn"
  | "mud"
  | "shade"
  | "eye"
  | "glint"
  | "nail"
  | "bark"
  | "worn"
  | "line"
  | "grass"
  | "bird"
  | "wing"
  | "bill"
> = {
  color: {
    body: "#9b9690",
    far: "#726d6b",
    fold: "#625c5a",
    horn: "#b8a07a",
    mud: "#8c725e",
    shade: "#66503f",
    eye: "#2b2524",
    glint: "#ffffff",
    nail: "#cfc8bd",
    bark: "#ad8558",
    worn: "#e0c69c",
    line: "#7f5f40",
    grass: "#7f9a4b",
    bird: "#86623f",
    wing: "#5d4330",
    bill: "#dc4530",
  },
  mono: {
    body: "ink",
    far: "ink",
    fold: "paper",
    horn: "ink",
    mud: "ink",
    shade: "ink",
    eye: "paper",
    glint: "ink",
    nail: "paper",
    bark: "ink",
    worn: "paper",
    line: "ink",
    grass: "ink",
    bird: "ink",
    wing: "ink",
    bill: "ink",
  },
  primary: "body",
  secondary: "horn",
};

// Rub: neck and head slide down three times; trunk (t) and legs (lg) follow 0.12 s later, crumbs (cr) start at
// the turns. Oxpecker: the bird's way (bp), the side it faces (bf), its lean (pk), its wings (op, cl, fl). It turns
// round at the top of a hop, and the wings change where the beating one lies like the closed one.
const CSS = `
.rs-rh-f{fill:var(--rs-body)}
.rs-rh-fa{fill:var(--rs-far)}
.rs-rh-ho{fill:var(--rs-horn)}
.rs-rh-mu{fill:var(--rs-mud)}
.rs-rh-mf{fill:var(--rs-shade)}
.rs-rh-ey{fill:var(--rs-eye)}
.rs-rh-gl{fill:var(--rs-glint)}
.rs-rh-na{fill:var(--rs-nail)}
.rs-rh-in{fill:var(--rs-fold)}
.rs-rh-ln,.rs-rh-lid,.rs-rh-ta,.rs-rh-wl,.rs-rh-gr,.rs-rh-hair,.rs-rh-le{fill:none;stroke:var(--rs-fold);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.rs-rh-lid{stroke:var(--rs-eye)}
.rs-rh-ta{stroke:var(--rs-far);stroke-width:2}
.rs-rh-wl{stroke:var(--rs-line)}
.rs-rh-st .rs-rh-wl{stroke-width:2.2}
[data-variant=color] .rs-rh-wl{stroke-width:1.5}
.rs-rh-gr{stroke:var(--rs-grass);stroke-width:1.8}
.rs-rh-hair{stroke:var(--rs-far);stroke-width:1.6}
.rs-rh-le{stroke:var(--rs-wing);stroke-width:1.1}
.rs-rh-ba,.rs-rh-wo{fill:none}
[data-variant=color] .rs-rh-ba{fill:var(--rs-bark)}
[data-variant=color] .rs-rh-wo{fill:var(--rs-worn)}
.rs-rh-bi{fill:var(--rs-bird)}
.rs-rh-wi{fill:var(--rs-wing)}
.rs-rh-bl{fill:var(--rs-bill)}
.rs-rh-be{fill:var(--rs-worn)}
.rs-rh-b-rub .rs-rh-ox,.rs-rh-b-oxpecker .rs-rh-st,.rs-rh-b-rub .rs-rh-oe,.rs-rh-b-oxpecker .rs-rh-lid,.rs-rh-cr,.rs-rh-op{opacity:0}
.rs-rh-l1{transform-origin:14px 86px}
.rs-rh-l2{transform-origin:22px 86px}
.rs-rh-l3{transform-origin:50px 86px}
.rs-rh-l4{transform-origin:40px 86px}
.rs-rh-n{transform-origin:50px 46px}
.rs-rh-h{transform-origin:61px 49px}
.rs-rh-e{transform-origin:59px 41px}
.rs-rh-e2{transform-origin:67px 41px}
.rs-rh-ta2{transform-origin:8px 37px}
.rs-rh-b-oxpecker .rs-rh-n{transform:rotate(7deg)}
.rs-rh-b-oxpecker .rs-rh-h{transform:translate(-.6px,-1.2px) rotate(8deg)}
.rs-rh-b-oxpecker .rs-rh-e2{transform:rotate(24deg)}
.rs-rh-bp{transform:translate(20px,32px)}
.rs-rh-fl{transform-origin:0px -9px}
.rs-rh-b-rub .rs-rh-t{animation:rs-rh-t calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-4.88s / var(--rs-speed))}
.rs-rh-b-rub .rs-rh-lg{animation:rs-rh-lg calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-4.88s / var(--rs-speed))}
.rs-rh-b-rub .rs-rh-n{animation:rs-rh-n calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-rub .rs-rh-h{animation:rs-rh-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-rub .rs-rh-e{animation:rs-rh-e calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-rub .rs-rh-oe{animation:rs-rh-open calc(5s / var(--rs-speed)) linear infinite}
.rs-rh-b-rub .rs-rh-lid{animation:rs-rh-shut calc(5s / var(--rs-speed)) linear infinite}
.rs-rh-b-rub .rs-rh-cr{animation:rs-rh-cr calc(5s / var(--rs-speed)) linear infinite}
.rs-rh-b-rub .rs-rh-c1{animation-delay:calc(-4.35s / var(--rs-speed))}
.rs-rh-b-rub .rs-rh-c2{animation-delay:calc(-2.95s / var(--rs-speed))}
.rs-rh-b-rub .rs-rh-c3{animation-delay:calc(-1.55s / var(--rs-speed))}
.rs-rh-b-rub .rs-rh-ta2{animation:rs-rh-ta calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-ta2{animation:rs-rh-ta calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-t{animation:rs-rh-t calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-lg{animation:rs-rh-lg calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-h{animation:rs-rh-graze calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-e{animation:rs-rh-turn calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-bp{animation:rs-rh-bp calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-bf{animation:rs-rh-bf calc(6s / var(--rs-speed)) linear infinite}
.rs-rh-b-oxpecker .rs-rh-pk{animation:rs-rh-pk calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-rh-b-oxpecker .rs-rh-op{animation:rs-rh-op calc(6s / var(--rs-speed)) linear infinite}
.rs-rh-b-oxpecker .rs-rh-cl{animation:rs-rh-cl calc(6s / var(--rs-speed)) linear infinite}
.rs-rh-b-oxpecker .rs-rh-fl{animation:rs-rh-fl calc(.25s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rh-t{0%,28%,56%,84%,100%{transform:none}14%,42%,70%{transform:translate(2.6px,1px)}}
@keyframes rs-rh-lg{0%,28%,56%,84%,100%{transform:none}14%,42%,70%{transform:skewX(-6deg)}}
@keyframes rs-rh-n{0%,28%,56%,84%,100%{transform:rotate(-7deg)}14%,70%{transform:rotate(4deg)}42%{transform:rotate(2deg)}}
@keyframes rs-rh-h{0%,28%,56%,84%,100%{transform:rotate(-7deg)}14%,70%{transform:rotate(5deg)}42%{transform:rotate(2deg)}}
@keyframes rs-rh-e{0%,28%,56%,84%,100%{transform:rotate(9deg)}14%,42%,70%{transform:rotate(-7deg)}88%{transform:rotate(-12deg)}91%{transform:rotate(26deg)}94%{transform:rotate(-6deg)}97%{transform:rotate(20deg)}}
@keyframes rs-rh-open{0%,6%,82.01%,100%{opacity:1}6.01%,82%{opacity:0}}
@keyframes rs-rh-shut{0%,6%,82.01%,100%{opacity:0}6.01%,82%{opacity:1}}
@keyframes rs-rh-cr{0%{transform:none;opacity:1;animation-timing-function:ease-in}9%{transform:translate(1px,12px)}30%{transform:translate(1px,12px);opacity:1}36%,99%{transform:translate(1px,12px);opacity:0}99.01%{transform:none;opacity:0}100%{transform:none;opacity:1}}
@keyframes rs-rh-ta{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-rh-graze{0%,24%,45%,58%,81%,100%{transform:translate(-.6px,-1.2px) rotate(8deg)}12%,35%,70%,91%{transform:translate(-2px,-2px) rotate(2deg)}}
@keyframes rs-rh-turn{0%,40%,82%,100%{transform:none}45%,56%{transform:rotate(-8deg)}61%,69%{transform:rotate(36deg)}65%,74%{transform:rotate(8deg)}}
@keyframes rs-rh-bp{0%,8%,100%{transform:translate(20px,32px);animation-timing-function:ease-out}10.5%{transform:translate(25px,28px);animation-timing-function:ease-in}13%,22%{transform:translate(30px,31.8px);animation-timing-function:ease-out}24.5%{transform:translate(35px,26px);animation-timing-function:ease-in}27%,36%{transform:translate(40px,30px);animation-timing-function:ease-out}38.5%{transform:translate(43px,21px);animation-timing-function:ease-in}41%,61%{transform:translate(46.6px,26.4px)}63%{transform:translate(46.6px,22.4px)}68%{transform:translate(43px,22.4px)}76%{transform:translate(29px,23px)}84%,88%,92%{transform:translate(20px,32px)}90%{transform:translate(20px,28px)}}
@keyframes rs-rh-bf{0%,63%{transform:scale(1)}63.01%,90%{transform:scale(-1,1)}90.01%,100%{transform:scale(1)}}
@keyframes rs-rh-pk{0%,15%,20%,29%,34%,43%,63%,86%,100%{transform:rotate(0deg)}17.5%,31.5%{transform:rotate(36deg)}46%,51%,56%{transform:rotate(55deg)}48.5%,53.5%{transform:rotate(26deg)}67%,80%{transform:rotate(38deg)}}
@keyframes rs-rh-op{0%,64.58%,85.42%,100%{opacity:0}64.59%,85.41%{opacity:1}}
@keyframes rs-rh-cl{0%,64.58%,85.42%,100%{opacity:1}64.59%,85.41%{opacity:0}}
@keyframes rs-rh-fl{0%,100%{transform:scale(1,1)}50%{transform:scale(1,-.5)}}
`;

// The three hooves of a foot.
const HOOVES = (
  <path
    className="rs-rh-na"
    d="M46.6 86Q46.8 83 48.6 83Q50.2 83 50.2 86ZM51 86Q51.2 82.6 53.2 82.6Q55 82.6 55 86ZM55.8 86Q55.8 83 57.2 83.2Q58.4 83.4 58.4 86Z"
  />
);

const CRUMBS = (
  <path
    className="rs-rh-mu"
    d="M74 71L76.8 70L78.2 72.4L75.4 74ZM79.4 72.4L81.4 72.6L81 74.4L79.2 74.2ZM60 70L62.4 69.4L62.8 71.6L60.4 72.2Z"
  />
);

// From back to front: the ground, the stump and its crumbs, the far legs, the trunk with neck and head, the
// bird, the near ear once more in a neck and head of its own (the bird stands behind it), the near legs.
const ART = (
  <>
    <path className="rs-rh-wl" d="M3 86.7H97" />
    <g className="rs-rh-st">
      <path
        className="rs-rh-ba"
        d="M64.4 62C66 59.8 75 59.4 78.6 62C78 66 77.8 72 78.4 77C79 82 81 84.8 84 86.6H61.6Q64.8 84.6 65.4 80C66.2 74 65.8 68 64.4 62Z"
      />
      <path
        className="rs-rh-wl"
        d="M68.8 63V74M68.6 77.6L67.8 83.6M72.2 62V68M72.2 71.6L72.4 82.4M75.6 63L75.4 77.6M75.8 81L76.6 84"
      />
      <path
        className="rs-rh-wo"
        d="M64.4 62C66 59.8 75 59.4 78.6 62C78.4 65 78 69 78 72C76 74 74 71.4 72 73C69.6 75 68 72.4 65.8 73.6C65.8 69 65.4 66 64.4 62Z"
      />
      <path
        className="rs-rh-wl"
        d="M61.6 86.6Q64.8 84.6 65.4 80C66.2 74 65.8 68 64.4 62C66 59.8 75 59.4 78.6 62C78 66 77.8 72 78.4 77C79 82 81 84.8 84 86.6"
      />
      <g className="rs-rh-cr rs-rh-c1">{CRUMBS}</g>
      <g transform="translate(1.4 0)">
        <g className="rs-rh-cr rs-rh-c2">{CRUMBS}</g>
      </g>
      <g className="rs-rh-cr rs-rh-c3">{CRUMBS}</g>
    </g>
    <path
      className="rs-rh-ox rs-rh-gr"
      d="M87 86Q87 82.6 85.4 80.6M90 86Q90.4 81 92.8 78.6M93.4 86Q93.8 83.8 95.6 82.8"
    />
    <path
      className="rs-rh-mf rs-rh-lg rs-rh-l4"
      d="M33 58C33 70 35 73 35 79C34 82 34 83 34 86H45C45 83 44 81 44 78C44 71 47 67 47 58Z"
    />
    <path
      className="rs-rh-mf rs-rh-lg rs-rh-l2"
      d="M14 60C15 68 17 71 17 77C17 81 16 83 16 86H27C27 83 26 81 27 77C28 70 31 67 32 60Z"
    />
    <g className="rs-rh-t">
      <g className="rs-rh-ta2">
        <path className="rs-rh-ta" d="M8 37C4 42 3.4 50 3.8 58" />
        <path className="rs-rh-fa" d="M3.8 55.6C2.2 58.6 2.4 62 4 64.6C5.8 62 5.8 58.6 3.8 55.6Z" />
      </g>
      <path
        className="rs-rh-f"
        d="M5 52C4 40 9 34 17 32.2C24 30.8 29 31.2 34 32C41 32.8 43 26 50 26C57 26 62 32 64 40L62 60H6Z"
      />
      <path
        className="rs-rh-mu"
        d="M5 57C7 54 10 52 14 52.6C18.6 53.6 18.6 57.2 22.4 57.4C25 57.4 25.4 55 28 55C31 55.2 31 58.4 34.6 58.4C38.6 58.2 39 53.4 42.4 53.2C45.4 53.4 45.6 57 48 60L56 65C52 69 47 69 42 70C34 73 24 72 17 68C10 66 6 62 5 57ZM31 51.6Q33.6 49.2 34.6 52Q32.8 54.6 31 51.6ZM19.6 52.4Q21 51.2 21.6 52.8Q20.6 54 19.6 52.4Z"
      />
      <g className="rs-rh-n">
        <path className="rs-rh-f" d="M48 32C52 25 60.6 27.6 66 37L70 59Q62 66 49 64Z" />
        <path className="rs-rh-ln" d="M51.4 35C49.2 40 48.4 45 48.6 49.6" />
        <g className="rs-rh-h">
          <path
            className="rs-rh-fa rs-rh-e2"
            d="M65.4 40.2C64.2 34.8 66.4 30.4 70.4 29C72.8 32.4 72.2 37.4 69.6 41.4Z"
          />
          <path
            className="rs-rh-ho"
            d="M70.6 46.4C75 45.6 77.6 42.6 78.6 37.6C81.4 43.6 80.6 49.8 76.8 54Z"
          />
          <path
            className="rs-rh-f"
            d="M56 38C60 34.4 66 36 68.8 40.6C71 44.8 72.6 47.4 75.6 50.4C78.6 53 84 55 87 60.4C89.2 64 90.6 69 90.8 74C91 78.2 88.8 79.6 85 79.6C81.6 79.6 78.6 78.6 75.6 76.4L58 62.6C54 57.6 51.2 53 51.6 48C52 43 53.6 40.2 56 38Z"
          />
          <path
            className="rs-rh-mu"
            d="M66 70.4C62 68 59.4 65 60 62.6C62 61.4 64.4 63.6 66.6 63.6C69.4 63.6 70 61.8 72 62.8C74.8 64.4 73.4 68 76.2 69.4C78.6 70.8 78.4 74.4 80.4 78.4C75 77 70 73.6 66 70.4Z"
          />
          <path
            className="rs-rh-ho"
            d="M78.4 54C84.6 53 90 48 91.8 38.6C96.4 47.6 95 60 88 66C85.4 64 79 57.6 78.4 54Z"
          />
          <g className="rs-rh-oe">
            <circle className="rs-rh-ey" cx="71.6" cy="54.8" r="1.9" />
            <circle className="rs-rh-gl" cx="72.2" cy="54.2" r=".7" />
          </g>
          <path className="rs-rh-lid" d="M69.4 54.6Q71.4 57 74 55.4" />
          <ellipse className="rs-rh-ey" cx="87" cy="68.6" rx="1.5" ry="2" />
          <path className="rs-rh-ln" d="M90.4 75C87.4 74.6 84 74.6 81.2 75.4" />
        </g>
      </g>
      <g className="rs-rh-ox rs-rh-bp">
        <g className="rs-rh-bf">
          <g className="rs-rh-pk">
            <g className="rs-rh-op">
              <path
                className="rs-rh-wi rs-rh-fl"
                d="M2 -9C3 -14 0 -19.6 -4 -22C-6 -16 -5 -10 -3 -7Z"
              />
            </g>
            <path className="rs-rh-bl" d="M5.6 -14.8L10.6 -12.6L6 -11.4Z" />
            <path
              className="rs-rh-bi"
              d="M-12.6 -2.6C-9 -5.6 -7.4 -7.4 -5 -9.4C-2.6 -11.4 0 -11.6 1 -13.6C2 -16.4 6 -16.8 7.2 -14C8 -11.6 6.4 -10.4 6 -8.4C5.4 -5 2.6 -2.6 -1 -2.6C-3 -2.6 -4.6 -3.4 -6 -4.6L-11.4 -1Z"
            />
            <path
              className="rs-rh-be"
              d="M6.6 -8.4C6 -4.6 2.8 -2.1 -1.4 -2.2C2 -5 3 -7.4 6.8 -10Z"
            />
            <path className="rs-rh-le" d="M-.8 -3.4L-1.4 .6M1.8 -5.8L1.4 .6" />
            <path
              className="rs-rh-cl rs-rh-wi"
              d="M-9.6 -4C-6 -9 -2 -11 2.4 -10C1 -6 -4 -4.4 -9.6 -4Z"
            />
            <circle className="rs-rh-ey" cx="4.8" cy="-13.6" r=".9" />
            <g className="rs-rh-op">
              <path
                className="rs-rh-wi rs-rh-fl"
                d="M2.6 -9.6C1 -15 -5 -19.6 -10.6 -20.6C-9 -13 -5 -8 0 -6.6Z"
              />
            </g>
          </g>
        </g>
      </g>
      <g className="rs-rh-n">
        <g className="rs-rh-h">
          <g className="rs-rh-e">
            <path
              className="rs-rh-f"
              d="M57.4 41.4C57.2 38.6 53.8 35.4 55 30.8Q55.8 27.8 58 26.8C61.6 29 63.6 34.8 61.4 38.6L61.6 41Z"
            />
            <path className="rs-rh-hair" d="M55.2 31Q56 28 58 27C59.6 28 60.6 29.8 61.4 31.6" />
            <path
              className="rs-rh-in"
              d="M58.2 38.2C56.2 35.4 56.2 31.6 58 29.2C60.4 31.2 61 35.4 59.8 38.4Z"
            />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-rh-lg rs-rh-l1">
      <path
        className="rs-rh-mu"
        d="M5.2 59L26.6 60C25 65 20 69 20 75C20 79 21 82 21 86H8C8 82 9 76 8 72C8 68 6 64 5.2 59Z"
      />
      <g transform="translate(-37.6 0)">{HOOVES}</g>
      <path className="rs-rh-ln" d="M27.4 49C29 60 21 65 20 73" />
    </g>
    <g className="rs-rh-lg rs-rh-l3">
      <path
        className="rs-rh-mu"
        d="M43 60C46 60.6 47.6 57.6 50.6 57.4C54 57.4 54 60 56.4 60.8C58.8 61.6 60 63 60 66C59.8 70 57 72 57 78C58 81 59 83 59 86H45C45 83 45 81 46 78C46 71 43 67 43 57Z"
      />
      {HOOVES}
      <path className="rs-rh-ln" d="M43 54C42.4 63 45.4 69 45.6 76" />
    </g>
  </>
);

/** White rhinoceros spinner. */
export function WhiteRhinocerosSpinner(
  props: AnimalSpinnerProps<WhiteRhinocerosMorph, WhiteRhinocerosBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="white-rhinoceros"
      prefix="rh"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
