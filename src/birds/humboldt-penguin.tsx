import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Humboldt penguin (Spheniscus humboldti). Spec: specs/035-humboldt-penguin/spec.md
//
// Seen from the front, standing upright, the head turned to the viewer's right so that the bill shows.
// Behaviors: waddle (the body tips over the foot that carries it, the other foot is lifted) / bray (the
// ecstatic display: bill to the sky, flippers out, calling) / jump (one hop with both feet).
// Morphs: life stages. The adult, and the juvenile, which has no breast band.

/** Species metadata. */
export const HUMBOLDT_PENGUIN_INFO = {
  id: "humboldt-penguin",
  group: "birds",
  nameJa: "フンボルトペンギン",
  nameEn: "Humboldt penguin",
  scientificName: "Spheniscus humboldti",
  behaviors: [
    {
      id: "waddle",
      nameJa: "よちよち歩き",
      nameEn: "Waddle",
      descriptionJa:
        "体を立てたまま左右に揺らし、片足に体重をのせている間に反対の足を上げて前へ出す。翼（フリッパー）を広げてバランスを取る。",
      descriptionEn:
        "Rocks its upright body from side to side: while one foot carries it, the other is lifted and brought forward. The flippers are held out for balance.",
      cycleSeconds: 2.5,
    },
    {
      id: "bray",
      nameJa: "上を向いて鳴く",
      nameEn: "Bray",
      descriptionJa:
        "首を伸ばしてくちばしを真上に向け、フリッパーを広げて、ロバのような大きな声で鳴く。繁殖期に相手を引きつけるためのディスプレイ。",
      descriptionEn:
        "Stretches its neck, points its bill at the sky, spreads its flippers and calls loudly, like a donkey. A display of the breeding season that attracts a mate.",
      cycleSeconds: 6,
    },
    {
      id: "jump",
      nameJa: "両足で跳ぶ",
      nameEn: "Jump",
      descriptionJa: "両足をそろえて踏み切り、フリッパーを動かさずに跳んで着地する。",
      descriptionEn:
        "Pushes off with both feet together, flies a short way without moving its flippers, and lands.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "若鳥", nameEn: "Juvenile" },
  ],
  spec: "035-humboldt-penguin",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type HumboldtPenguinMorph = (typeof HUMBOLDT_PENGUIN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HumboldtPenguinBehavior = (typeof HUMBOLDT_PENGUIN_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "juvenile"] as const;
const BEHAVIORS = ["waddle", "bray", "jump"] as const;

// collar: the white neck and the white border of the face. band: the breast band.
// skin: the bare skin at the base of the bill and around the eye, and the inside of the mouth.
// gape: the corner of the mouth. In mono it is ink, so that the open mouth stays apart from the skin.
const PALETTE: Palette<"body" | "belly" | "collar" | "band" | "skin" | "gape" | "eye" | "foot"> = {
  color: {
    body: "#434d60",
    belly: "#f7f5ee",
    collar: "#f7f5ee",
    band: "var(--rs-body)",
    skin: "#ee97a2",
    gape: "var(--rs-skin)",
    eye: "#2a1f22",
    foot: "#6d5f69",
  },
  mono: {
    body: "ink",
    belly: "paper",
    collar: "paper",
    band: "ink",
    skin: "paper",
    gape: "ink",
    eye: "ink",
    foot: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    juvenile: {
      color: {
        body: "#7a7269",
        collar: "#b5aea4",
        band: "var(--rs-belly)",
        skin: "#cfa9a4",
        foot: "#5f5658",
      },
      mono: { band: "paper" },
    },
  },
};

const CSS = `
.rs-hp-body,.rs-hp-flipper,.rs-hp-dot{fill:var(--rs-body)}
.rs-hp-belly{fill:var(--rs-belly)}
.rs-hp-neck{fill:var(--rs-collar)}
.rs-hp-border,.rs-hp-bar{fill:none;stroke-linecap:round}
.rs-hp-border{stroke:var(--rs-collar);stroke-width:2.3}
.rs-hp-bar{stroke:var(--rs-collar);stroke-width:1.2}
.rs-hp-band{fill:var(--rs-band)}
.rs-hp-skin,.rs-hp-mouth{fill:var(--rs-skin)}
.rs-hp-gape{fill:var(--rs-gape)}
.rs-hp-eye{fill:var(--rs-eye);transform-origin:53.4px 28.4px}
.rs-hp-foot{fill:var(--rs-foot);stroke:var(--rs-foot);stroke-width:1.4;stroke-linejoin:round}
.rs-hp-over-r{transform-origin:59px 91px}
.rs-hp-over-l{transform-origin:41px 91px}
.rs-hp-fl{transform-origin:38.6px 54px;transform:rotate(26deg)}
.rs-hp-fr{transform-origin:61.4px 54px;transform:rotate(-26deg)}
.rs-hp-throat{transform-origin:50px 54px}
.rs-hp-head{transform-origin:50px 32px}
.rs-hp-jaw{transform-origin:58px 31px}
.rs-hp-chest{transform-origin:50px 80px}
.rs-hp-left{transform-origin:41px 84px}
.rs-hp-right{transform-origin:59px 84px}
.rs-hp-b-waddle .rs-hp-over-r{animation:rs-hp-tip-r calc(1.25s / var(--rs-speed)) linear infinite}
.rs-hp-b-waddle .rs-hp-over-l{animation:rs-hp-tip-l calc(1.25s / var(--rs-speed)) linear infinite}
.rs-hp-b-waddle .rs-hp-left{animation:rs-hp-step-l calc(1.25s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-right{animation:rs-hp-step-r calc(1.25s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-head{animation:rs-hp-level calc(1.25s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3125s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-fl{animation:rs-hp-sway-l calc(1.25s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.25s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-fr{animation:rs-hp-sway-r calc(1.25s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.875s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-eye{animation:rs-hp-blink calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-throat{animation:rs-hp-stretch calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-head{animation:rs-hp-skyward calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-jaw{animation:rs-hp-call calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-chest{animation:rs-hp-heave calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-fl{animation:rs-hp-spread-l calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-fr{animation:rs-hp-spread-r calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-eye{animation:rs-hp-blink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-jump .rs-hp-bird{animation:rs-hp-fly calc(3s / var(--rs-speed)) linear infinite}
.rs-hp-b-jump .rs-hp-trunk{animation:rs-hp-crouch calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-jump .rs-hp-head{animation:rs-hp-look calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-jump .rs-hp-eye{animation:rs-hp-blink calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hp-tip-r{0%,50%,100%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.4,.63,.65,1)}25%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.35,0,.6,.37)}}
@keyframes rs-hp-tip-l{0%,50%,100%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.4,.63,.65,1)}75%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.35,0,.6,.37)}}
@keyframes rs-hp-step-l{0%,6%,48%,100%{transform:translateY(0) rotate(0deg) scale(1)}26%{transform:translateY(-6px) rotate(8deg) scale(1.08)}}
@keyframes rs-hp-step-r{0%,50%,56%,98%,100%{transform:translateY(0) rotate(0deg) scale(1)}76%{transform:translateY(-6px) rotate(-8deg) scale(1.08)}}
@keyframes rs-hp-level{0%,100%{transform:rotate(5deg)}50%{transform:rotate(-5deg)}}
@keyframes rs-hp-sway-l{0%,100%{transform:rotate(22deg)}50%{transform:rotate(33deg)}}
@keyframes rs-hp-sway-r{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(-33deg)}}
@keyframes rs-hp-blink{0%,90%,97%,100%{transform:scaleY(1)}93%,94%{transform:scaleY(.12)}}
@keyframes rs-hp-stretch{0%,8%,97%,100%{transform:scale(1)}27%,80%{transform:scale(.94,1.27)}}
@keyframes rs-hp-skyward{0%,8%,97%,100%{transform:translateY(0) rotate(0deg)}27%,80%{transform:translateY(-5.5px) rotate(-92deg)}}
@keyframes rs-hp-call{0%,33%,44%,46%,57%,59%,70%,100%{transform:rotate(0deg)}37%,41%,50%,54%,63%,67%{transform:rotate(20deg)}}
@keyframes rs-hp-heave{0%,33%,72%,100%{transform:scaleX(1)}39%,52%,65%{transform:scaleX(.95)}45%,58%{transform:scaleX(1.03)}}
@keyframes rs-hp-spread-l{0%,23%,84%,100%{transform:rotate(26deg)}33%,45%,58%,71%{transform:rotate(88deg)}39%,52%,65%{transform:rotate(68deg)}}
@keyframes rs-hp-spread-r{0%,23%,84%,100%{transform:rotate(-26deg)}33%,45%,58%,71%{transform:rotate(-88deg)}39%,52%,65%{transform:rotate(-68deg)}}
@keyframes rs-hp-fly{0%,49%,65%,100%{transform:translateY(0);animation-timing-function:cubic-bezier(.33,.67,.67,1)}57%{transform:translateY(-14px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}}
@keyframes rs-hp-crouch{0%,26%,90%,100%{transform:translateY(0)}40%,44%{transform:translateY(4.5px);animation-timing-function:cubic-bezier(.5,0,.85,.5)}49%,65%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.15,.5,.5,1)}71%{transform:translateY(4px)}}
@keyframes rs-hp-look{0%,10%,88%,100%{transform:translateY(0) rotate(0deg)}24%,42%{transform:translateY(1px) rotate(12deg)}52%{transform:translateY(0) rotate(0deg)}71%{transform:translateY(1.5px) rotate(8deg)}}
`;

const ART = (
  <g className="rs-hp-bird">
    {/* Feet: short legs, three webbed toes, turned out */}
    <path
      className="rs-hp-foot rs-hp-left"
      d="M38.6 80L43.4 80L43.4 87.4L46 91.6C46.6 93 45 93.6 43.8 92.6L42.4 91.8L41 93.8C40.2 95 38.8 94.8 38.4 93.6L37.8 91.8L35 93C33.6 93.4 32.8 92.2 33.8 91.2L38.6 87.4Z"
    />
    <path
      className="rs-hp-foot rs-hp-right"
      d="M61.4 80L56.6 80L56.6 87.4L54 91.6C53.4 93 55 93.6 56.2 92.6L57.6 91.8L59 93.8C59.8 95 61.2 94.8 61.6 93.6L62.2 91.8L65 93C66.4 93.4 67.2 92.2 66.2 91.2L61.4 87.4Z"
    />
    <g className="rs-hp-trunk">
      <g className="rs-hp-over-r">
        <g className="rs-hp-over-l">
          {/* Flippers: stiff, without an elbow, behind the body */}
          <path
            className="rs-hp-flipper rs-hp-fl"
            d="M35.6 54C36.4 50.6 41 50.6 41.6 54C42 62 41.4 73 37.4 81.6C36.4 83.6 34.8 83.2 34.6 81.2C33.6 73 33.8 62 35.6 54Z"
          />
          <path
            className="rs-hp-flipper rs-hp-fr"
            d="M64.4 54C63.6 50.6 59 50.6 58.4 54C58 62 58.6 73 62.6 81.6C63.6 83.6 65.2 83.2 65.4 81.2C66.4 73 66.2 62 64.4 54Z"
          />
          {/* The dark back all around, and the white front on it */}
          <path
            className="rs-hp-body rs-hp-chest"
            d="M50 43C60.5 43 64.5 49 66.6 57C69 66 69.2 74.5 66 80.5C63 85.5 56.5 87.5 50 87.5C43.5 87.5 37 85.5 34 80.5C30.8 74.5 31 66 33.4 57C35.5 49 39.5 43 50 43Z"
          />
          <path
            className="rs-hp-body rs-hp-throat"
            d="M42 31C41 34 40.6 36 40.6 39C40.6 46 36.4 48.4 34.2 54H65.8C63.6 48.4 59.4 46 59.4 39C59.4 36 59 34 58 31Z"
          />
          <path
            className="rs-hp-belly rs-hp-chest"
            d="M50 45.5C58.5 45.5 62.4 50.5 64.3 57.6C66.6 66 66.8 73.8 64 79.4C61.4 84 55.8 85.6 50 85.6C44.2 85.6 38.6 84 36 79.4C33.2 73.8 33.4 66 35.7 57.6C37.6 50.5 41.5 45.5 50 45.5Z"
          />
          <path
            className="rs-hp-neck rs-hp-throat"
            d="M42.8 34V39C42.8 46 39.6 48.4 37.8 52C42 53.8 58 53.8 62.2 52C60.4 48.4 57.2 46 57.2 39V34Z"
          />
          <g className="rs-hp-chest">
            <path
              className="rs-hp-band"
              d="M50 48.6C57 48.6 60.6 51 62.4 57C64.8 65 65 74 61.6 80.6C61 81.6 60 81.2 60.2 80C61.4 72 61 64.6 58.6 58.6C57 54.6 54.6 53.6 50 53.6C45.4 53.6 43 54.6 41.4 58.6C39 64.6 38.6 72 39.8 80C40 81.2 39 81.6 38.4 80.6C35 74 35.2 65 37.6 57C39.4 51 43 48.6 50 48.6Z"
            />
            <g className="rs-hp-dot">
              <circle cx="46" cy="60" r="0.9" />
              <circle cx="54" cy="62" r="0.9" />
              <circle cx="49" cy="66.5" r="0.8" />
              <circle cx="44.5" cy="71" r="0.9" />
              <circle cx="55.5" cy="71.5" r="0.8" />
              <circle cx="50" cy="75.5" r="0.9" />
              <circle cx="46" cy="80" r="0.8" />
            </g>
          </g>
          <g className="rs-hp-head">
            <g className="rs-hp-jaw">
              <path
                className="rs-hp-mouth"
                d="M57 31L63 28.4L67.6 27.1C64 29 63.8 31 69.4 32L66 33.4L58 34Z"
              />
              <path className="rs-hp-gape" d="M57 31L64 28.8C62.9 29.8 62.8 30.8 64 32L58 34Z" />
              <path
                className="rs-hp-body"
                d="M56 30.6C62 30.3 67 30.6 70.8 32C67 35 61.5 35.8 56 35Z"
              />
            </g>
            <path
              className="rs-hp-body"
              d="M49.5 19C56 19 60 23.5 60.6 28C61.2 34.5 57 41 49.5 41C43 41 39.3 36.5 39.3 30.5C39.3 24 43 19 49.5 19Z"
            />
            <path
              className="rs-hp-border"
              d="M57 23C51 21.4 43.4 24 43.4 31C43.4 34.6 43.8 36.6 45 38.7"
            />
            <path
              className="rs-hp-body"
              d="M57 25C63 24.6 70 26.4 73.6 31.4C74.4 33.2 73 34 71.6 32.8C68 30.8 62 31 57 31.4Z"
            />
            <path
              className="rs-hp-skin"
              d="M53 25C57 23.8 60.8 24.6 61.4 26.4C60.6 28 59.8 29.6 60 31.2C61.4 32 62.4 33 62 34.6C59.5 36 56.6 34 55.6 31.8C53 32.2 50 31.2 50 28.4C50 26.6 51.2 25.6 53 25Z"
            />
            <path className="rs-hp-bar" d="M68 28L67.2 31" />
            <circle className="rs-hp-eye" cx="53.4" cy="28.4" r="1.9" />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Humboldt penguin spinner. You can pick a behavior (waddle / bray / jump) and a life stage (adult /
 * juvenile).
 */
export function HumboldtPenguinSpinner(
  props: AnimalSpinnerProps<HumboldtPenguinMorph, HumboldtPenguinBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="humboldt-penguin"
      prefix="hp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
