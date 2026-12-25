import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Hercules beetle (Dynastes hercules). Spec: specs/049-hercules-beetle/spec.md
//
// A major male in profile, head to the right, on a level log. The long horn of the thorax curves down to
// one tip, has a tooth and rusty fur on its underside and never moves by itself; the shorter horn of the
// head curves up under it. Behaviors: pincer (the head opens and shuts the two horns like tongs) /
// rear-up (horns shut, it rises onto the hind feet and the tip of the abdomen, and comes down) / bow (the
// front of the body jigs up and down on the front legs). Morphs: olive as in dry air, black as in humid air.

/** Species metadata. */
export const HERCULES_BEETLE_INFO = {
  id: "hercules-beetle",
  group: "insects",
  nameJa: "ヘラクレスオオカブト",
  nameEn: "Hercules beetle",
  scientificName: "Dynastes hercules",
  behaviors: [
    {
      id: "pincer",
      nameJa: "角ではさむ",
      nameEn: "Pincer",
      descriptionJa:
        "オスどうしの争いの動き。頭と胸の2本の角を大きく開き、やっとこのように閉じて相手をはさむ。",
      descriptionEn:
        "The move of a fight between males: the two horns spread wide and close like tongs, to get a grip on the rival.",
      cycleSeconds: 2.8,
    },
    {
      id: "rear-up",
      nameJa: "立ち上がる",
      nameEn: "Rear up",
      descriptionJa:
        "相手をはさんだオスは、後ろあしと腹の先だけで体を支えて高く立ち上がり、残りの4本のあしを宙に伸ばす。",
      descriptionEn:
        "With a firm grip on the rival, the male rises high on its hind feet and the tip of its abdomen, the other four legs stretched out in the air.",
      cycleSeconds: 6,
    },
    {
      id: "bow",
      nameJa: "体を上下にゆする",
      nameEn: "Bow",
      descriptionJa:
        "前あしを曲げ伸ばしして、体の前のほうを上下にゆする。争いの前にも見られるが、勝ったオスが争いのあとに行うことが多い。",
      descriptionEn:
        "Bends and stretches the front legs so that the front of the body jigs up and down. Seen before a fight, and more often from the winner after it.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "黄褐色（乾いているとき）", nameEn: "Olive (dry air)" },
    { id: "dark", nameJa: "黒色（湿っているとき）", nameEn: "Black (humid air)" },
  ],
  spec: "049-hercules-beetle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HerculesBeetleMorph = (typeof HERCULES_BEETLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HerculesBeetleBehavior = (typeof HERCULES_BEETLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "dark"] as const;
const BEHAVIORS = ["pincer", "rear-up", "bow"] as const;

// body: the wing cases. horn: everything that is glossy black. line: the spots, the seams and the eye.
// edge: a thin rim around the whole animal, which keeps the black parts visible on a dark page.
const PALETTE: Palette<"body" | "horn" | "edge" | "shine" | "gloss" | "line" | "fur" | "bark"> = {
  color: {
    body: "#b89b3a",
    horn: "#36333b",
    edge: "#837e8a",
    shine: "#807b88",
    gloss: "#dcc878",
    line: "#17151a",
    fur: "#c96a2e",
    bark: "#9a8068",
  },
  mono: {
    body: "ink",
    horn: "ink",
    edge: "ink",
    shine: "ink",
    gloss: "ink",
    line: "paper",
    fur: "ink",
    bark: "ink",
  },
  primary: "body",
  secondary: "horn",
  morphs: {
    dark: { color: { body: "#463c2f", gloss: "#857850" } },
  },
};

// Everything of the body turns about one point, the hip of the hind legs (rs-hb-trunk). So the hind legs
// stand still in every behavior, and when the body rises 60 degrees the tip of the abdomen comes down on
// the log behind them. The front and middle legs hang on the body: thigh (a), shin (b), foot (c), each
// turning about its joint. Their angles are the solution that keeps the foot in its place for a pose of
// the body: --rs-hb-d the front is down, -u it is up, -l higher up, where only the middle feet still
// touch; -r and -s are the two ends of the paddling in the air. So the keyframes of the legs have the same
// times and easing as those of the body, and a change of a body pose needs new angles.
// Without animation (reduced motion) "rear-up" keeps the raised pose, by static rules.
const CSS = `
.rs-hb-edge{--rs-body:var(--rs-edge);--rs-horn:var(--rs-edge);--rs-fur:var(--rs-edge);--rs-hb-w:1.3px;stroke-linejoin:round}
.rs-hb-case{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:var(--rs-hb-w,0px)}
.rs-hb-dark{fill:var(--rs-horn);stroke:var(--rs-horn);stroke-width:var(--rs-hb-w,0px)}
.rs-hb-bark{fill:var(--rs-bark)}
.rs-hb-spot{fill:var(--rs-line)}
.rs-hb-eye{fill:var(--rs-line);stroke:var(--rs-shine);stroke-width:.9}
.rs-hb-glint{fill:var(--rs-gloss)}
.rs-hb-fem,.rs-hb-tib,.rs-hb-tar,.rs-hb-fur,.rs-hb-tuft,.rs-hb-shine,.rs-hb-gloss,.rs-hb-seam{fill:none;stroke:var(--rs-horn);stroke-linecap:round;stroke-linejoin:round}
.rs-hb-fem{stroke-width:calc(3.3px + var(--rs-hb-w,0px))}
.rs-hb-tib{stroke-width:calc(2.2px + var(--rs-hb-w,0px))}
.rs-hb-tar{stroke-width:calc(1.4px + var(--rs-hb-w,0px))}
.rs-hb-fur{stroke:var(--rs-fur);stroke-width:4}
.rs-hb-tuft{stroke:var(--rs-fur);stroke-width:calc(3px + var(--rs-hb-w,0px))}
.rs-hb-shine{stroke:var(--rs-shine);stroke-width:1.5}
.rs-hb-gloss{stroke:var(--rs-gloss);stroke-width:1.8}
.rs-hb-seam{stroke:var(--rs-line);stroke-width:1.2}
.rs-hb-trunk{transform-origin:31px 58px}
.rs-hb-head{transform-origin:50px 52px;transform:rotate(11deg)}
.rs-hb-n1a{transform-origin:49px 57px;--rs-hb-d:-26.3deg;--rs-hb-u:17.1deg;--rs-hb-l:19deg;--rs-hb-r:-22deg;--rs-hb-s:-30deg}
.rs-hb-n1b{transform-origin:58px 65px;--rs-hb-d:25.3deg;--rs-hb-u:-22.5deg;--rs-hb-l:-37.9deg;--rs-hb-r:-10deg;--rs-hb-s:34deg}
.rs-hb-n1c{transform-origin:60.5px 78.6px;--rs-hb-d:-8deg;--rs-hb-u:9.3deg;--rs-hb-l:27deg;--rs-hb-r:20deg;--rs-hb-s:20deg}
.rs-hb-n2a{transform-origin:40px 58px;--rs-hb-d:-15.3deg;--rs-hb-u:6.9deg;--rs-hb-l:13.9deg;--rs-hb-r:-26deg;--rs-hb-s:-44deg}
.rs-hb-n2b{transform-origin:47px 67.5px;--rs-hb-d:11.1deg;--rs-hb-u:-5.5deg;--rs-hb-l:-11.5deg;--rs-hb-r:-8deg;--rs-hb-s:58deg}
.rs-hb-n2c{transform-origin:40.5px 78.6px;--rs-hb-d:-4.7deg;--rs-hb-u:2.6deg;--rs-hb-l:5.6deg;--rs-hb-r:-40deg;--rs-hb-s:34deg}
.rs-hb-f1a{transform-origin:46px 56px;--rs-hb-d:-19.6deg;--rs-hb-u:10.8deg;--rs-hb-l:18deg;--rs-hb-r:-20deg;--rs-hb-s:-34deg}
.rs-hb-f1b{transform-origin:62px 63.5px;--rs-hb-d:15.3deg;--rs-hb-u:-11.6deg;--rs-hb-l:-33deg;--rs-hb-r:-8deg;--rs-hb-s:30deg}
.rs-hb-f1c{transform-origin:71px 78px;--rs-hb-d:-4.8deg;--rs-hb-u:4.8deg;--rs-hb-l:23.1deg;--rs-hb-r:10deg;--rs-hb-s:10deg}
.rs-hb-f2a{transform-origin:38px 58px;--rs-hb-d:-0.2deg;--rs-hb-u:-2.9deg;--rs-hb-l:-4.7deg;--rs-hb-r:-62deg;--rs-hb-s:-66deg}
.rs-hb-f2b{transform-origin:32px 68.5px;--rs-hb-d:-18.6deg;--rs-hb-u:14.7deg;--rs-hb-l:26.7deg;--rs-hb-r:16deg;--rs-hb-s:72deg}
.rs-hb-f2c{transform-origin:31.5px 78px;--rs-hb-d:9.8deg;--rs-hb-u:-7.8deg;--rs-hb-l:-14deg;--rs-hb-r:-40deg;--rs-hb-s:40deg}
.rs-hb-b-rear-up .rs-hb-scene{transform:translate(4px,13px) scale(.93)}
.rs-hb-b-rear-up .rs-hb-trunk{transform:rotate(-60deg)}
.rs-hb-b-rear-up .rs-hb-j{transform:rotate(var(--rs-hb-r))}
.rs-hb-b-rear-up .rs-hb-head{transform:rotate(2deg)}
.rs-hb-b-pincer .rs-hb-trunk{animation:rs-hb-lean calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-pincer .rs-hb-j{animation:rs-hb-brace calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-pincer .rs-hb-head{animation:rs-hb-snap calc(2.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-rear-up .rs-hb-trunk{animation:rs-hb-rear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-rear-up .rs-hb-j{animation:rs-hb-step calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-rear-up .rs-hb-head{animation:rs-hb-grip calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-bow .rs-hb-trunk{animation:rs-hb-dip calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-hb-b-bow .rs-hb-j{animation:rs-hb-flex calc(2.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hb-snap{0%,100%{transform:rotate(11deg)}25%,33%{transform:rotate(27deg)}45%{transform:rotate(1.5deg)}49%,60%{transform:rotate(3deg)}71%{transform:rotate(16deg)}81%,86%{transform:rotate(2deg)}}
@keyframes rs-hb-lean{0%,100%{transform:rotate(0deg)}25%,33%{transform:rotate(-4deg)}45%,60%{transform:rotate(3.6deg)}71%{transform:rotate(-1deg)}81%,86%{transform:rotate(1.8deg)}}
@keyframes rs-hb-brace{0%,100%{transform:rotate(0deg)}25%,33%{transform:rotate(calc(var(--rs-hb-u)*.8))}45%,60%{transform:rotate(calc(var(--rs-hb-d)*.4))}71%{transform:rotate(calc(var(--rs-hb-u)*.2))}81%,86%{transform:rotate(calc(var(--rs-hb-d)*.2))}}
@keyframes rs-hb-grip{0%,98%,100%{transform:rotate(11deg)}5%,89%{transform:rotate(2deg)}}
@keyframes rs-hb-rear{0%,5%,100%{transform:rotate(0deg)}10%{transform:rotate(4deg);animation-timing-function:ease-in}16%{transform:rotate(-4deg);animation-timing-function:linear}18%{transform:rotate(-8deg);animation-timing-function:linear}25%{transform:rotate(-32deg);animation-timing-function:ease-out}36%,70%{transform:rotate(-60deg)}53%{transform:rotate(-57deg)}70%{animation-timing-function:ease-in}78.5%{transform:rotate(-32deg);animation-timing-function:linear}83%{transform:rotate(-8deg);animation-timing-function:linear}84%{transform:rotate(-4deg);animation-timing-function:ease-out}89%{transform:rotate(4deg)}96%{transform:rotate(0deg)}}
@keyframes rs-hb-step{0%,5%,100%{transform:rotate(0deg)}10%{transform:rotate(calc(var(--rs-hb-d)*.44));animation-timing-function:ease-in}16%{transform:rotate(var(--rs-hb-u));animation-timing-function:linear}18%{transform:rotate(var(--rs-hb-l));animation-timing-function:linear}25%{transform:rotate(var(--rs-hb-s));animation-timing-function:ease-out}36%,70%{transform:rotate(var(--rs-hb-r))}53%{transform:rotate(calc(var(--rs-hb-r)*.6 + var(--rs-hb-s)*.4))}70%{animation-timing-function:ease-in}78.5%{transform:rotate(var(--rs-hb-s));animation-timing-function:linear}83%{transform:rotate(var(--rs-hb-l));animation-timing-function:linear}84%{transform:rotate(var(--rs-hb-u));animation-timing-function:ease-out}89%{transform:rotate(calc(var(--rs-hb-d)*.44))}96%{transform:rotate(0deg)}}
@keyframes rs-hb-dip{0%,78%,100%{transform:rotate(0deg)}13%,39%,65%{transform:rotate(9deg)}26%,52%{transform:rotate(-4deg)}}
@keyframes rs-hb-flex{0%,78%,100%{transform:rotate(0deg)}13%,39%,65%{transform:rotate(var(--rs-hb-d))}26%,52%{transform:rotate(var(--rs-hb-u))}}
`;

// The parts that form the outline. Each is drawn twice: in the rim, and in its own color.
const FAR_HIND = (
  <>
    <path className="rs-hb-fem" d="M29 58L26 68.5" />
    <path className="rs-hb-tib" d="M26 68.5L22 78" />
    <path className="rs-hb-tar" d="M22 78L15.5 78.8l-1.8 -1.3M15.5 78.8l-2 1" />
  </>
);
const NEAR_HIND = (
  <>
    <path className="rs-hb-fem" d="M31 58L19.5 65" />
    <path className="rs-hb-tib" d="M19.5 65L14 78.6" />
    <path className="rs-hb-tar" d="M17.2 70.7l-2.5 1M15.7 74.5l-2.5 1" />
    <path className="rs-hb-tar" d="M14 78.6L7.5 79.4l-1.8 -1.3M7.5 79.4l-2 1" />
  </>
);
const FAR_LEGS = (
  <>
    <g className="rs-hb-j rs-hb-f2a">
      <path className="rs-hb-fem" d="M38 58L32 68.5" />
      <g className="rs-hb-j rs-hb-f2b">
        <path className="rs-hb-tib" d="M32 68.5L31.5 78" />
        <g className="rs-hb-j rs-hb-f2c">
          <path className="rs-hb-tar" d="M31.5 78L25 78.8l-1.8 -1.3M25 78.8l-2 1" />
        </g>
      </g>
    </g>
    <g className="rs-hb-j rs-hb-f1a">
      <path className="rs-hb-fem" d="M46 56L62 63.5" />
      <g className="rs-hb-j rs-hb-f1b">
        <path className="rs-hb-tib" d="M62 63.5L71 78" />
        <g className="rs-hb-j rs-hb-f1c">
          <path className="rs-hb-tar" d="M71 78L77.5 78.8l1.8 -1.3M77.5 78.8l2 1" />
        </g>
      </g>
    </g>
  </>
);
const NEAR_LEGS = (
  <>
    <g className="rs-hb-j rs-hb-n2a">
      <path className="rs-hb-fem" d="M40 58L47 67.5" />
      <g className="rs-hb-j rs-hb-n2b">
        <path className="rs-hb-tib" d="M47 67.5L40.5 78.6" />
        <path className="rs-hb-tar" d="M44.3 72.2l-2.5 1M42.5 75.3l-2.5 1" />
        <g className="rs-hb-j rs-hb-n2c">
          <path className="rs-hb-tar" d="M40.5 78.6L34 79.4l-1.8 -1.3M34 79.4l-2 1" />
        </g>
      </g>
    </g>
    <g className="rs-hb-j rs-hb-n1a">
      <path className="rs-hb-fem" d="M49 57L58 65" />
      <g className="rs-hb-j rs-hb-n1b">
        <path className="rs-hb-tib" d="M58 65L60.5 78.6" />
        <path className="rs-hb-tar" d="M59 70.7l2.5 1M59.8 74.5l2.5 1" />
        <g className="rs-hb-j rs-hb-n1c">
          <path className="rs-hb-tar" d="M60.5 78.6L67 79.4l1.8 -1.3M67 79.4l2 1" />
        </g>
      </g>
    </g>
  </>
);

const ABDOMEN = (
  <>
    <path className="rs-hb-tuft" d="M7.5 56.5L10 58.5M36 34.5L37.5 41" />
    <path className="rs-hb-dark" d="M8 52C8 58 16 61.5 27 62.5C37 63.5 46 62.5 50 59L36 40Z" />
  </>
);

const CASE = (
  <path
    className="rs-hb-case"
    d="M35 34C27 30.5 15.5 33 9.5 41.5C5.5 47 4.5 53.5 7 56.5C13 60 25 60 33.5 57C37.5 50 38 40.5 35 34Z"
  />
);

// The head with its horn, drawn with the horns shut.
const HEAD = (
  <path
    className="rs-hb-dark"
    d="M47 48C50 45 56 45.5 59.5 49C61.5 51 64 52 66 52L67.3 48.6L69.8 52.8C75 55 80.5 54.6 84 52.6L84.9 49.9L87 51.2C88.4 49.8 88.6 48 88.4 46C90.8 47.4 91.4 51 89.2 54.2C83 61.5 68 62.5 58.5 59.5C54.5 63 48.5 62 47 57Z"
  />
);

const FUR = <path className="rs-hb-fur" d="M63 37C74 37.4 84.5 42 92 50.2" />;

const PRONOTUM = (
  <path
    className="rs-hb-dark"
    d="M35.5 34C39.5 28.6 47 27 55 28.6C71 29.6 87.5 36.5 95.6 51.2C95.9 52.6 94.6 53 93.8 52C85 42 74 37.2 64 37.2L61.6 42L58.4 38.4C56.6 41.5 56 46 55.4 50C54.5 55.5 51.5 59.5 46 60.8C40.5 60.6 37 58 35 54C38 47 38.4 40 35.5 34Z"
  />
);

const ART = (
  <g transform="translate(0 -6)">
    <g className="rs-hb-scene">
      {/* The log */}
      <rect className="rs-hb-bark" x="1" y="80" width="98" height="8" rx="4" />
      {/* The rim: the outline of every part, wider, behind the whole animal */}
      <g className="rs-hb-edge">
        {FAR_HIND}
        {NEAR_HIND}
        <g className="rs-hb-trunk">
          {FAR_LEGS}
          {NEAR_LEGS}
          <g transform="rotate(-6 31 58)">
            {ABDOMEN}
            {CASE}
            <g className="rs-hb-head">{HEAD}</g>
            {PRONOTUM}
          </g>
        </g>
      </g>
      {FAR_HIND}
      <g className="rs-hb-trunk">
        {FAR_LEGS}
        <g transform="rotate(-6 31 58)">{ABDOMEN}</g>
      </g>
      <g className="rs-hb-trunk">
        {NEAR_LEGS}
        <g transform="rotate(-6 31 58)">
          {CASE}
          <path className="rs-hb-gloss" d="M14.5 42.5C18.5 38 24 36.4 29.5 37" />
          <path
            className="rs-hb-spot"
            d="M20 45.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M27.5 42.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M12.5 50a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0M26 51a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M31.2 47.6a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0"
          />
          <g className="rs-hb-head">
            {HEAD}
            <circle className="rs-hb-eye" cx="58.5" cy="53.6" r="2.3" />
            <circle className="rs-hb-glint" cx="59.1" cy="52.9" r=".7" />
            <path className="rs-hb-shine" d="M67 57.6C73 59 79 58.4 83.4 56" />
          </g>
          {FUR}
          <path className="rs-hb-tuft" d="M55.6 44C55.8 49 54.6 54.5 51 58.5" />
          {PRONOTUM}
          <path className="rs-hb-seam" d="M35.6 37C37.4 43 37 49 34.6 54.6" />
          <path
            className="rs-hb-shine"
            d="M43 33.4C47 31.4 53 31.4 58 32C67 32.8 75 35.4 81.5 39.4"
          />
        </g>
      </g>
      {/* The near hind leg stands in front of the wing case, which turns down behind it */}
      {NEAR_HIND}
    </g>
  </g>
);

/**
 * Hercules beetle spinner. You can pick a behavior (pincer / rear up / bow) and a morph (olive as in dry
 * air / black as in humid air).
 */
export function HerculesBeetleSpinner(
  props: AnimalSpinnerProps<HerculesBeetleMorph, HerculesBeetleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="hercules-beetle"
      prefix="hb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
