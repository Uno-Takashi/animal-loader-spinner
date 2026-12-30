import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Great white pelican (Pelecanus onocrotalus). Spec: specs/130-great-white-pelican/spec.md
// From the side, afloat, looking to the right. The bird is drawn three times: a rim behind it, the bird above
// the water line, and a paler one below it. The neck is a chain: a base (n1), then five equal pieces that turn alike
// (n), with the head (h) at the end. The patch on the breast lies between the two and stays on the trunk. The lower bill
// (j) hangs from the head, and the pouch (p) from the lower bill.
// Without a behavior's animation the parts are in the pose of reduced motion.

/** Species metadata. */
export const GREAT_WHITE_PELICAN_INFO = {
  id: "great-white-pelican",
  group: "birds",
  nameJa: "モモイロペリカン",
  nameEn: "Great white pelican",
  scientificName: "Pelecanus onocrotalus",
  behaviors: [
    {
      id: "scoop",
      nameJa: "のど袋ですくう",
      nameEn: "Scooping",
      descriptionJa:
        "魚をとる動き。首をのばしてくちばしを水に入れると、下のくちばしについた袋が網のようにふくらむ。頭を上げると袋は縮んで水が流れ出し、最後にくちばしを上げて、残った魚を飲みこむ。",
      descriptionEn:
        "Fishes with its pouch: stretches its neck and dips its bill into the water, where the pouch under the lower bill swells like a net. As the head comes up, the pouch shrinks and the water runs out; then the bill tips up to swallow the fish.",
      cycleSeconds: 5,
    },
    {
      id: "yawn",
      nameJa: "あくび",
      nameEn: "Yawn",
      descriptionJa:
        "頭を背中まで引いて大きく口を開け、のど袋を裏返してピンク色の内側を見せる。続けて首をのばし、袋を垂らしたまま、もう一度くちばしを開ける。",
      descriptionEn:
        "Draws its head onto its back, opens its bill wide and turns the pouch inside out, showing the pink side. Then it stretches its neck and opens the bill once more, the pouch hanging down.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "成鳥", nameEn: "Adult" },
    { id: "breeding", nameJa: "繁殖期の成鳥", nameEn: "Breeding adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
  ],
  spec: "130-great-white-pelican",
} as const satisfies SpeciesInfo;

export type GreatWhitePelicanMorph = (typeof GREAT_WHITE_PELICAN_INFO)["morphs"][number]["id"];
export type GreatWhitePelicanBehavior =
  (typeof GREAT_WHITE_PELICAN_INFO)["behaviors"][number]["id"];

const MORPHS = ["adult", "breeding", "juvenile"] as const;
const BEHAVIORS = ["scoop", "yawn"] as const;

const PALETTE: Palette<
  | "body"
  | "wing"
  | "breast"
  | "belly"
  | "edge"
  | "line"
  | "dark"
  | "lid"
  | "lip"
  | "skin"
  | "inside"
  | "wet"
  | "pouch"
  | "fold"
  | "leg"
  | "far"
  | "water"
  | "foam"
> = {
  color: {
    body: "#fdf5ef",
    wing: "#eedfd5",
    breast: "var(--rs-body)",
    belly: "var(--rs-body)",
    edge: "#a08f87",
    line: "#c4aea2",
    dark: "#352b29",
    lid: "#9aadba",
    lip: "#d8554b",
    skin: "#f4a9ae",
    inside: "#ea9ca6",
    wet: "#5f7585",
    pouch: "#f8bd2c",
    fold: "#df9713",
    leg: "#f0936c",
    far: "#cf7350",
    water: "#7fbcd6",
    foam: "#e4f4fb",
  },
  mono: {
    body: "ink",
    wing: "ink",
    breast: "ink",
    belly: "ink",
    edge: "ink",
    line: "paper",
    dark: "ink",
    lid: "ink",
    lip: "paper",
    skin: "paper",
    inside: "paper",
    wet: "ink",
    pouch: "paper",
    fold: "ink",
    leg: "ink",
    far: "ink",
    water: "ink",
    foam: "paper",
  },
  primary: "body",
  secondary: "pouch",
  morphs: {
    breeding: {
      color: {
        body: "#fbd9cd",
        wing: "#f3c3b4",
        line: "#d59a88",
        breast: "#f4cd72",
        edge: "#a87c70",
        skin: "#f28a2e",
        pouch: "#fbae17",
        leg: "#f08a3c",
      },
    },
    juvenile: {
      color: {
        body: "#ab917a",
        wing: "#7d6552",
        breast: "var(--rs-belly)",
        belly: "#f0e7dc",
        edge: "#5f4c3f",
        line: "#a08a76",
        skin: "#a39a98",
        lid: "#7d8187",
        lip: "#9b8f8c",
        pouch: "#b5aea6",
        fold: "#8b847d",
        leg: "#97908c",
        far: "#7a7370",
      },
    },
  },
};

const CSS = `
.rs-pl-d{stroke-linecap:round;stroke-linejoin:round}
.rs-pl-bo{fill:var(--rs-body)}
.rs-pl-nk{stroke:var(--rs-body);stroke-width:9.2}
.rs-pl-wi{fill:var(--rs-wing)}
.rs-pl-br{fill:var(--rs-breast)}
.rs-pl-be{fill:var(--rs-belly)}
.rs-pl-dk{fill:var(--rs-dark)}
.rs-pl-li,.rs-pl-na{fill:var(--rs-lid)}
[data-variant=color] .rs-pl-na{fill:var(--rs-lip)}
.rs-pl-gr{fill:none;stroke:var(--rs-lip);stroke-width:1.1}
.rs-pl-under .rs-pl-gr{stroke:none}
[data-variant=color] .rs-pl-gr{stroke:var(--rs-lip)}
.rs-pl-under .rs-pl-li{fill:var(--rs-wet)}
.rs-pl-sk{fill:var(--rs-skin)}
.rs-pl-under .rs-pl-sk{fill:var(--rs-wet)}
[data-variant=color] .rs-pl-sk{fill:var(--rs-skin)}
.rs-pl-in{fill:var(--rs-inside)}
.rs-pl-ig{transform-origin:70px 21px;transform:scaleY(0)}
.rs-pl-ey{fill:var(--rs-dark)}
.rs-pl-gl{fill:var(--rs-foam)}
.rs-pl-po{fill:var(--rs-pouch)}
.rs-pl-po,.rs-pl-in{stroke:var(--rs-edge);stroke-width:2.4}
[data-variant=color] .rs-pl-po,[data-variant=color] .rs-pl-in{stroke:none}
.rs-pl-fo{fill:none;stroke:var(--rs-fold);stroke-width:1}
.rs-pl-fe{fill:none;stroke:var(--rs-line);stroke-width:1.2}
.rs-pl-le{fill:var(--rs-leg);stroke:var(--rs-leg);stroke-width:2.2}
.rs-pl-fa{--rs-leg:var(--rs-far)}
.rs-pl-d .rs-pl-rim path{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:1.9}
.rs-pl-d .rs-pl-rim .rs-pl-nk{stroke-width:11.1}
.rs-pl-rim .rs-pl-fo,.rs-pl-rim .rs-pl-fe,.rs-pl-rim .rs-pl-gr{display:none}
.rs-pl-wa{fill:none}
[data-variant=color] .rs-pl-wa{fill:var(--rs-water)}
.rs-pl-su{fill:none;stroke:var(--rs-water);stroke-width:1.6}
[data-variant=color] .rs-pl-su{stroke:var(--rs-foam)}
.rs-pl-st{fill:none;stroke:var(--rs-water);stroke-width:1.8;stroke-dashoffset:2px}
.rs-pl-rg{fill:none;stroke:var(--rs-water);stroke-width:1.2;transform-origin:72px 58px;transform:scale(.6)}
[data-variant=color] .rs-pl-rg{stroke:var(--rs-foam)}
.rs-pl-dr{fill:var(--rs-water);transform-origin:88px 56px;opacity:0}
.rs-pl-b-yawn .rs-pl-dn{display:none}
.rs-pl-under{opacity:.8}
[data-variant=color] .rs-pl-under{opacity:.85}
.rs-pl-q{transform-origin:34px 54px;transform:translate(0,-2.6px) rotate(-5deg)}
.rs-pl-cg{transform-origin:49px 16px;transform:rotate(-18deg)}
.rs-pl-b-yawn .rs-pl-cg{transform:rotate(16deg);animation:rs-pl-yc calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-cr{transform-origin:48px 19px}
.rs-pl-m-breeding .rs-pl-cr{transform:scaleX(1.4)}
.rs-pl-m-juvenile .rs-pl-cr{transform:scaleX(.6)}
.rs-pl-f{transform-origin:50px 42px}
.rs-pl-n1{transform-origin:52px 50px;transform:rotate(-8deg)}
.rs-pl-n{transform-origin:52px 41px;transform:rotate(5deg)}
.rs-pl-h{transform-origin:52px 18px;transform:rotate(40deg)}
.rs-pl-j{transform-origin:59px 20px}
.rs-pl-p{transform-origin:60px 22px;transform:scaleY(.75)}
.rs-pl-l1{transform-origin:33px 60px;animation:rs-pl-k1 calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-l2{transform-origin:33px 67px;animation:rs-pl-k2 calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-fa .rs-pl-l1,.rs-pl-fa .rs-pl-l2{animation-delay:calc(-.5s / var(--rs-speed))}
.rs-pl-b-scoop .rs-pl-q{animation:rs-pl-q calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-f{animation:rs-pl-f calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-n1{animation:rs-pl-n1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-n{animation:rs-pl-n calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-h{animation:rs-pl-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-j{animation:rs-pl-j calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-p{animation:rs-pl-p calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-q{transform:translate(1px,2px) rotate(-8deg);animation:rs-pl-yq calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-n1{transform:rotate(-80deg);animation:rs-pl-y1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-n{transform:rotate(15deg);animation:rs-pl-yn calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-h{transform:rotate(-24deg);animation:rs-pl-yh calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-j{transform:rotate(50deg);animation:rs-pl-yj calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-p{transform:scaleY(.2);animation:rs-pl-yp calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-yawn .rs-pl-ig{transform:none;animation:rs-pl-yi calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-pl-b-scoop .rs-pl-dn{animation:rs-pl-dn calc(5s / var(--rs-speed)) linear infinite}
.rs-pl-b-scoop .rs-pl-st{animation:rs-pl-st calc(.5s / var(--rs-speed)) linear infinite}
.rs-pl-b-scoop .rs-pl-rg{animation:rs-pl-rg calc(1s / var(--rs-speed)) linear infinite}
.rs-pl-b-scoop .rs-pl-dr{animation:rs-pl-dr calc(5s / var(--rs-speed)) ease-out infinite}
@keyframes rs-pl-q{0%,8%,94%,100%{transform:none}26%,38%{transform:translate(-2px,-1px) rotate(9deg)}50%,68%{transform:translate(0,-2.6px) rotate(-5deg)}80%{transform:rotate(-4deg)}}
@keyframes rs-pl-f{0%,10%,56%,100%{transform:none}28%,40%{transform:rotate(9deg)}}
@keyframes rs-pl-n1{0%,96%,100%{transform:rotate(-20deg)}8%{transform:rotate(-26deg)}28%{transform:rotate(33deg)}39%{transform:rotate(35deg)}50%,68%{transform:rotate(-8deg)}80%{transform:rotate(-12deg)}}
@keyframes rs-pl-n{0%,97%,100%{transform:rotate(10.4deg)}9%{transform:rotate(12deg)}27%,38%{transform:rotate(18deg)}51%,68%{transform:rotate(5deg)}81%{transform:rotate(3deg)}}
@keyframes rs-pl-h{0%,96%,100%{transform:rotate(22deg)}8%{transform:rotate(18deg)}28%{transform:rotate(-65deg)}37%{transform:rotate(-61deg)}50%{transform:rotate(41deg)}68%{transform:rotate(39deg)}79%{transform:rotate(-13deg)}84%{transform:rotate(-17deg)}}
@keyframes rs-pl-j{0%,14%,37%,100%{transform:none}23%,28%{transform:rotate(34deg)}}
@keyframes rs-pl-p{0%,24%,96%,100%{transform:scaleY(.5) skewX(-10deg)}37%,50%{transform:none}69%{transform:scaleY(.4)}80%{transform:scaleY(.5)}89%{transform:scaleY(.4)}}
@keyframes rs-pl-dn{0%,51%,70%,100%{opacity:0}53%,67%{opacity:1}}
@keyframes rs-pl-st{0%{stroke-dashoffset:5.6}100%{stroke-dashoffset:0}}
@keyframes rs-pl-rg{0%{transform:scale(.2);opacity:1}100%{transform:none;opacity:0}}
@keyframes rs-pl-dr{0%,19%{transform:scale(0);opacity:0}19.5%{opacity:1}28%{transform:none;animation-timing-function:ease-in}37%{transform:scale(1.1,.1);opacity:1}37.5%,100%{transform:scale(1.1,0);opacity:0}}
@keyframes rs-pl-k1{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(34deg)}}
@keyframes rs-pl-k2{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(26deg)}75%{transform:rotate(40deg) scaleX(.5)}}
@keyframes rs-pl-yq{0%,8%,94%,100%{transform:none}24%,42%{transform:translate(1px,2px) rotate(-8deg)}60%{transform:rotate(1deg)}76%{transform:rotate(-2deg)}}
@keyframes rs-pl-y1{0%,96%,100%{transform:rotate(-20deg)}24%,44%{transform:rotate(-80deg)}62%,80%{transform:rotate(-12deg)}}
@keyframes rs-pl-yn{0%,96%,100%{transform:rotate(10.4deg)}24%,44%{transform:rotate(15deg)}62%,80%{transform:rotate(4deg)}}
@keyframes rs-pl-yh{0%,96%,100%{transform:rotate(22deg)}24%{transform:rotate(-21deg)}38%{transform:rotate(-26deg)}47%{transform:rotate(10deg)}60%{transform:rotate(22deg)}70%{transform:rotate(-20deg)}78%{transform:rotate(-24deg)}88%{transform:rotate(26deg)}}
@keyframes rs-pl-yj{0%,6%,48%,60%,88%,100%{transform:none}18%{transform:rotate(56deg)}28%{transform:rotate(52deg)}38%{transform:rotate(48deg)}70%,78%{transform:rotate(52deg)}}
@keyframes rs-pl-yp{0%,96%,100%{transform:scaleY(.5) skewX(-10deg)}26%,42%{transform:scaleY(.2)}68%,82%{transform:scaleY(.9) skewX(-8deg)}}
@keyframes rs-pl-yc{0%,52%,100%{transform:rotate(-18deg)}22%,42%{transform:rotate(16deg)}}
@keyframes rs-pl-yi{0%,8%,46%,100%{transform:scaleY(0)}26%,38%{transform:none}}
`;

const NECK = <path className="rs-pl-nk" d="M52 41V36.4" />;

const LEG = (
  <g className="rs-pl-l1">
    <path className="rs-pl-le" d="M33 60V67" />
    <path className="rs-pl-le rs-pl-l2" d="M33 67L38 73L35 74L33 73L31 74L28 73Z" />
  </g>
);

const BIRD = (
  <g className="rs-pl-q">
    <g className="rs-pl-fa" transform="translate(5 -.5)">
      {LEG}
    </g>
    {LEG}
    <path className="rs-pl-bo rs-pl-ta" d="M16 43L4.6 44.4C3.4 46.4 3.4 49 4.6 51L16 53Z" />
    <path className="rs-pl-dk" d="M26 50L7.4 46.6C8.4 50 12 53 18 54.4L28 55Z" />
    <path
      className="rs-pl-bo rs-pl-tr"
      d="M54 40C46 32.6 32 31.6 22 37C15 41 12 48 16 54C21 62.4 34 66.4 46 65C55.6 63.6 61 57.4 60.6 50C60.2 45 57.6 42 54 40Z"
    />
    <path
      className="rs-pl-be"
      d="M14.6 50C18 62 34 66.4 46 65C55.6 63.6 61 57.4 60.6 50C50 54 28 55 14.6 50Z"
    />
    <g className="rs-pl-f">
      <path
        className="rs-pl-wi"
        d="M31 33.4C27 33.4 24 35.2 20 37.6L6.6 45.4C13 50.4 22 53 32 54C38 54.6 42 54 42.6 49C41 43.4 36 36.6 31 33.4Z"
      />
      <path
        className="rs-pl-fe"
        d="M37.6 43.6C32 47.2 24 48.2 15 45.6M40 48.6C35 51.2 29 52 22 50.4"
      />
    </g>
    <g className="rs-pl-n1">
      <path className="rs-pl-bo" d="M47.4 41A4.6 4.6 0 0 1 56.6 41L59 50A7 5 0 0 1 45 50Z" />
    </g>
    <path className="rs-pl-br" d="M57 42.6C60 46 61 51 60 55.6C55.6 55.6 53.4 50 57 42.6Z" />
    <g className="rs-pl-n1">
      <g className="rs-pl-n">
        {NECK}
        <g transform="translate(0 -4.6)">
          <g className="rs-pl-n">
            {NECK}
            <g transform="translate(0 -4.6)">
              <g className="rs-pl-n">
                {NECK}
                <g transform="translate(0 -4.6)">
                  <g className="rs-pl-n">
                    {NECK}
                    <g transform="translate(0 -4.6)">
                      <g className="rs-pl-n">
                        {NECK}
                        <g transform="translate(0 18.4)">
                          <g className="rs-pl-h">
                            <g className="rs-pl-cg">
                              <path
                                className="rs-pl-bo rs-pl-cr"
                                d="M51 12Q43 11.4 39.4 14.6L43.4 15Q40 16.6 38.8 20Q41 19.4 44.6 20.4L50 21Z"
                              />
                            </g>
                            <g className="rs-pl-j">
                              <g className="rs-pl-ig">
                                <path
                                  className="rs-pl-in"
                                  d="M60 21C64 12 72 8 79 9.4C85 10.8 87 15 87 21Z"
                                />
                                <path
                                  className="rs-pl-gr"
                                  d="M68 14.4Q75 11.4 82 14.4M71 18.6Q72 15.6 75 13"
                                />
                              </g>
                              <g className="rs-pl-p">
                                <path
                                  className="rs-pl-po"
                                  d="M55 21H96C93 30 84 39.6 73 40.6C60 41.6 53 33 55 21Z"
                                />
                                <path
                                  className="rs-pl-fo"
                                  d="M60 27C68 34 80 34 90 26M58 24C68 29 82 29 92 24"
                                />
                              </g>
                              <path
                                className="rs-pl-li"
                                d="M59 20.6L96 21L95.6 22.6C84 23.4 70 24 59 24Z"
                              />
                            </g>
                            <path
                              className="rs-pl-li"
                              d="M57 15.4C62 15.4 67 17.4 73 17.8L94 18.4C97.4 18.6 98.8 20.4 98 23C96.8 21.8 95.6 21.4 94 21.4L60 21.8Z"
                            />
                            <path className="rs-pl-gr" d="M66 19.7L92 20.1" />
                            <path
                              className="rs-pl-na"
                              d="M94 18.4C97.4 18.6 98.8 20.4 98 23C96.8 21.8 95.6 21.4 94 21.4Z"
                            />
                            <path
                              className="rs-pl-bo"
                              d="M46.4 17C46.4 11.6 50 9.2 54.6 9.2C58.6 9.2 61.6 11.6 64.6 15.2C60.6 17 62 21.6 59.6 24.4C54 26.6 46.8 23.6 46.4 17Z"
                            />
                            <path
                              className="rs-pl-sk"
                              d="M55.6 12.6C59.4 11 64 14 67.4 17L62.4 21C57.8 21.4 53.4 15.8 55.6 12.6Z"
                            />
                            <circle className="rs-pl-ey" cx="59.4" cy="15.8" r="1.9" />
                            <circle className="rs-pl-gl" cx="60.1" cy="15.1" r=".6" />
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <g className="rs-pl-d">
    <path className="rs-pl-wa" d="M4 56H96V87Q96 96 87 96H13Q4 96 4 87Z" />
    <path
      className="rs-pl-dr"
      d="M92 38a1.8 1.8 0 1 0 .1 0M93.4 45a1.5 1.5 0 1 0 .1 0M89 32a1.3 1.3 0 1 0 .1 0"
    />
    <g className="rs-pl-dn">
      <path className="rs-pl-rg" d="M63 58.6Q72 62 81 58.6" />
      <path className="rs-pl-st" d="M74.4 50V55M69.4 48V55M64.4 45V55" strokeDasharray="3 2.6" />
    </g>
    {/* The inner svg elements cut the bird at the water line: a clipPath needs an id, which two spinners on a page would share. */}
    <svg width="100" height="56">
      <g className="rs-pl-rim">{BIRD}</g>
      {BIRD}
    </svg>
    <svg y="56" width="100" height="44" viewBox="0 56 100 44">
      <g className="rs-pl-under">{BIRD}</g>
    </svg>
    <path className="rs-pl-su" d="M4 56H96" />
  </g>
);

/** Great white pelican spinner. */
export function GreatWhitePelicanSpinner(
  props: AnimalSpinnerProps<GreatWhitePelicanMorph, GreatWhitePelicanBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="great-white-pelican"
      prefix="pl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
