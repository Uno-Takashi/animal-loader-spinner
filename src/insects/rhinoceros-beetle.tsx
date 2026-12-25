import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Japanese rhinoceros beetle (Trypoxylus dichotomus). Spec: specs/034-rhinoceros-beetle/spec.md
//
// An adult male in profile, head to the right, climbing the trunk of a sap tree. The long horn of the
// head forks twice (four tips); the short horn of the thorax forks once and never moves by itself.
// Behaviors: horn pry (the horn dips to the bark, slides forward, and the head swings it up) / sap
// feeding (the head dips the orange brush of the mouth into a wound of the bark, a drop of sap runs
// down) / wing spread (the wing cases rise, the hindwings unfold; the cases close first and the wings
// are tucked in). Morphs: the natural range of color, dark brown, red and black.

/** Species metadata. */
export const RHINOCEROS_BEETLE_INFO = {
  id: "rhinoceros-beetle",
  group: "insects",
  nameJa: "カブトムシ",
  nameEn: "Japanese rhinoceros beetle",
  scientificName: "Trypoxylus dichotomus",
  behaviors: [
    {
      id: "horn-pry",
      nameJa: "角ですくい上げる",
      nameEn: "Horn pry",
      descriptionJa:
        "樹液をめぐるオスどうしの争いの動き。長い角の先を相手の体の下に差し込み、頭の付け根を支点に、てこのように跳ね上げる。",
      descriptionEn:
        "The move of a fight between males over sap: the tip of the long horn goes under the rival, and the head swings it up like a lever.",
      cycleSeconds: 3.2,
    },
    {
      id: "sap-feed",
      nameJa: "樹液をなめる",
      nameEn: "Sap feeding",
      descriptionJa:
        "木の傷口に頭をうずめ、ブラシのようなオレンジ色の口で、しみ出す樹液をなめ取る。",
      descriptionEn:
        "Buries its head in a wound of the tree and soaks up the sap with its brush-like orange mouthparts.",
      cycleSeconds: 2.4,
    },
    {
      id: "wing-spread",
      nameJa: "はねを広げる",
      nameEn: "Wing spread",
      descriptionJa:
        "硬い前ばねを先に持ち上げ、その下に折りたたんだ薄い後ろばねを広げる。閉じるときは前ばねが先で、後ろばねはその下にゆっくりたたみ込まれる。",
      descriptionEn:
        "Raises the hard wing cases first, then unfolds the thin hindwings from under them. The cases close first, and the hindwings are slowly tucked in beneath.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "黒褐色", nameEn: "Dark brown" },
    { id: "red", nameJa: "赤", nameEn: "Red" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "034-rhinoceros-beetle",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RhinocerosBeetleMorph = (typeof RHINOCEROS_BEETLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RhinocerosBeetleBehavior = (typeof RHINOCEROS_BEETLE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "red", "black"] as const;
const BEHAVIORS = ["horn-pry", "sap-feed", "wing-spread"] as const;

// body: wing cases and pronotum. horn: head, horn, legs and abdomen, a little darker. line: the seam
// between the two halves of the back, the eye and the segments of the abdomen. edge: a thin rim around
// the whole animal, which keeps the dark horn and legs visible on a dark page.
const PALETTE: Palette<
  "body" | "horn" | "edge" | "shine" | "line" | "brush" | "sap" | "wing" | "bark"
> = {
  color: {
    body: "#7f3f29",
    horn: "#6b3623",
    edge: "#b06a48",
    shine: "#b56c48",
    line: "#2a130c",
    brush: "#d9601a",
    sap: "#f2b544",
    wing: "#d9a766",
    bark: "#a08a6c",
  },
  mono: {
    body: "ink",
    horn: "ink",
    edge: "ink",
    shine: "ink",
    line: "paper",
    brush: "ink",
    sap: "paper",
    wing: "ink",
    bark: "ink",
  },
  primary: "body",
  secondary: "horn",
  morphs: {
    red: { color: { body: "#a83722", horn: "#822b1e", edge: "#d0664a", shine: "#e88a66" } },
    black: {
      color: {
        body: "#4a4543",
        horn: "#3c3736",
        edge: "#8a827e",
        shine: "#8d8682",
        line: "#141110",
      },
    },
  },
};

// The artwork is drawn on level ground; one group turns it up the trunk (the rotate in ART).
//
// The feet stay where they are in every behavior. A leg is built from the foot up: the foot stands
// still, the shin (rs-rb-n1t) turns about the ankle, and the thigh in it (rs-rb-n1f) about the knee, so
// that its upper end meets the body. The angles are the solution for each pose of the body:
// --rs-rb-d the horn dips, -p it is pushed forward, -u the body rises, -f it feeds. So the keyframes of
// the legs (leg, bend, brace) have the same times as those of the body (lean, press, rise), and a
// change of a body pose needs new angles.
//
// Wings: hidden under the wing cases at rest, the part beyond the fold turned back over the base. It
// turns out about the fold when the wing is up. On the way back it is drawn in under the case, and
// jumps to the folded pose while nothing of it is seen.
const CSS = `
.rs-rb-edge{--rs-body:var(--rs-edge);--rs-horn:var(--rs-edge);--rs-rb-r:1.2px;stroke-linejoin:round}
.rs-rb-body{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:var(--rs-rb-r,0px)}
.rs-rb-dark{fill:var(--rs-horn);stroke:var(--rs-horn);stroke-width:var(--rs-rb-r,0px)}
.rs-rb-bark{fill:var(--rs-bark)}
.rs-rb-sap{fill:var(--rs-sap)}
.rs-rb-wound{opacity:0}
.rs-rb-eye{fill:var(--rs-line)}
.rs-rb-glint{fill:var(--rs-shine)}
.rs-rb-fem,.rs-rb-tib,.rs-rb-tar,.rs-rb-arm,.rs-rb-tip,.rs-rb-crest,.rs-rb-shine,.rs-rb-seam,.rs-rb-brush,.rs-rb-vein{fill:none;stroke:var(--rs-horn);stroke-linecap:round;stroke-linejoin:round}
.rs-rb-fem{stroke-width:calc(3.4px + var(--rs-rb-r,0px))}
.rs-rb-tib{stroke-width:calc(2.4px + var(--rs-rb-r,0px))}
.rs-rb-tar{stroke-width:calc(1.4px + var(--rs-rb-r,0px))}
.rs-rb-arm{stroke-width:calc(3.1px + var(--rs-rb-r,0px))}
.rs-rb-tip{stroke-width:calc(2px + var(--rs-rb-r,0px))}
.rs-rb-crest{stroke:var(--rs-body);stroke-width:calc(1.9px + var(--rs-rb-r,0px))}
.rs-rb-shine{stroke:var(--rs-shine);stroke-width:1.8}
.rs-rb-seam{stroke:var(--rs-line);stroke-width:1.1}
.rs-rb-brush{stroke:var(--rs-brush);stroke-width:1.9;transform-origin:67px 67px;transform:scale(0)}
.rs-rb-wing{fill:var(--rs-wing)}
.rs-rb-vein{stroke-width:.7}
.rs-rb-far{opacity:0}
.rs-rb-drop{transform-origin:58px 82px;transform:scale(0)}
.rs-rb-n1t{transform-origin:73px 77px;--rs-rb-d:4.8deg;--rs-rb-p:16.9deg;--rs-rb-u:-13.5deg;--rs-rb-f:8.8deg}
.rs-rb-n1f{transform-origin:68.4px 65.6px;--rs-rb-d:-18.5deg;--rs-rb-p:-33.1deg;--rs-rb-u:40.4deg;--rs-rb-f:-34.8deg}
.rs-rb-n2t{transform-origin:33.5px 77.5px;--rs-rb-d:3.3deg;--rs-rb-p:26deg;--rs-rb-u:6.4deg;--rs-rb-f:11deg}
.rs-rb-n2f{transform-origin:36.5px 68px;--rs-rb-d:4.1deg;--rs-rb-p:-31.1deg;--rs-rb-u:-23.6deg;--rs-rb-f:2deg}
.rs-rb-n3t{transform-origin:14px 76.6px;--rs-rb-d:6.5deg;--rs-rb-p:30.8deg;--rs-rb-u:-2.2deg;--rs-rb-f:16.6deg}
.rs-rb-n3f{transform-origin:17.5px 66px;--rs-rb-d:-9deg;--rs-rb-p:-48.2deg;--rs-rb-u:1.9deg;--rs-rb-f:-21.5deg}
.rs-rb-f1t{transform-origin:60px 74.8px;--rs-rb-d:9.5deg;--rs-rb-p:30.7deg;--rs-rb-u:-17.5deg;--rs-rb-f:20.5deg}
.rs-rb-f1f{transform-origin:61px 67.5px;--rs-rb-d:-22deg;--rs-rb-p:-34.4deg;--rs-rb-u:42.6deg;--rs-rb-f:-42.6deg}
.rs-rb-f2t{transform-origin:46px 74.8px;--rs-rb-d:7.6deg;--rs-rb-p:26.3deg;--rs-rb-u:-5.8deg;--rs-rb-f:19.3deg}
.rs-rb-f2f{transform-origin:48px 67px;--rs-rb-d:-11.8deg;--rs-rb-p:-20.7deg;--rs-rb-u:15.9deg;--rs-rb-f:-26.2deg}
.rs-rb-f3t{transform-origin:25.5px 74.8px;--rs-rb-d:6.3deg;--rs-rb-p:32.2deg;--rs-rb-u:-0.1deg;--rs-rb-f:16.9deg}
.rs-rb-f3f{transform-origin:26.5px 67px;--rs-rb-d:-4.5deg;--rs-rb-p:-42.8deg;--rs-rb-u:-6.1deg;--rs-rb-f:-12.7deg}
.rs-rb-trunk{transform-origin:34px 64px}
.rs-rb-head{transform-origin:64px 61.5px}
.rs-rb-ant{transform-origin:71px 65px}
.rs-rb-abd{transform-origin:50px 58px}
.rs-rb-e1,.rs-rb-e2,.rs-rb-w1,.rs-rb-w2{transform-origin:49px 50px}
.rs-rb-e2{transform:rotate(0deg) scale(.94)}
.rs-rb-w1,.rs-rb-w2{opacity:0}
.rs-rb-fold{transform-origin:24px 48px;transform:translate(0px,0px) rotate(186deg)}
.rs-rb-b-sap-feed .rs-rb-wound{opacity:1}
.rs-rb-b-sap-feed .rs-rb-brush{transform:scale(1)}
.rs-rb-b-sap-feed .rs-rb-j{transform:rotate(var(--rs-rb-f))}
.rs-rb-b-sap-feed .rs-rb-trunk{transform:translate(2.5px,1.2px) rotate(8.5deg)}
.rs-rb-b-sap-feed .rs-rb-head{transform:rotate(17deg)}
.rs-rb-b-horn-pry .rs-rb-j{animation:rs-rb-leg calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-horn-pry .rs-rb-trunk{animation:rs-rb-lean calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-horn-pry .rs-rb-head{animation:rs-rb-pry calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-sap-feed .rs-rb-j{animation:rs-rb-bend calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-sap-feed .rs-rb-trunk{animation:rs-rb-press calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-sap-feed .rs-rb-head{animation:rs-rb-nod calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-sap-feed .rs-rb-brush{animation:rs-rb-lick calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-sap-feed .rs-rb-drop{animation:rs-rb-run calc(2.4s / var(--rs-speed)) linear infinite}
.rs-rb-b-sap-feed .rs-rb-ant{animation:rs-rb-feel calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-j{animation:rs-rb-brace calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-trunk{animation:rs-rb-rise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-e1{animation:rs-rb-case calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-e2{animation:rs-rb-far calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-w1{animation:rs-rb-fan calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-w2{animation:rs-rb-fan2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-fold{animation:rs-rb-unfold calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-rb-b-wing-spread .rs-rb-far{animation:rs-rb-veins calc(5s / var(--rs-speed)) linear infinite}
.rs-rb-b-wing-spread .rs-rb-abd{animation:rs-rb-pump calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-rb-leg{0%,4%,86%,100%{transform:rotate(0deg)}21%{transform:rotate(var(--rs-rb-d))}33%{transform:rotate(var(--rs-rb-p))}43%,58%{transform:rotate(var(--rs-rb-u))}}
@keyframes rs-rb-lean{0%,4%,86%,100%{transform:translate(0px,0px) rotate(0deg)}21%{transform:translate(1px,.4px) rotate(5deg)}33%{transform:translate(3.6px,.4px) rotate(5deg)}43%,58%{transform:translate(-.4px,-.8px) rotate(-7deg)}}
@keyframes rs-rb-pry{0%,4%,86%,100%{transform:rotate(0deg)}21%,33%{transform:rotate(27deg)}43%{transform:rotate(-15deg)}49%{transform:rotate(-10deg)}58%{transform:rotate(-12deg)}}
@keyframes rs-rb-nod{0%,100%{transform:rotate(17deg)}50%{transform:rotate(6deg)}}
@keyframes rs-rb-press{0%,100%{transform:translate(2.5px,1.2px) rotate(8.5deg)}50%{transform:translate(1px,.48px) rotate(3.4deg)}}
@keyframes rs-rb-bend{0%,100%{transform:rotate(var(--rs-rb-f))}50%{transform:rotate(calc(var(--rs-rb-f)*.4))}}
@keyframes rs-rb-lick{0%,100%{transform:rotate(0deg) scale(1)}25%{transform:rotate(22deg) scale(.9)}50%{transform:rotate(0deg) scale(.5)}75%{transform:rotate(-22deg) scale(.9)}}
@keyframes rs-rb-run{0%,100%{transform:translate(0px,0px) scale(0)}25%{transform:translate(-3px,0px) scale(1);animation-timing-function:ease-in}80%{transform:translate(-42px,0px) scale(1)}92%{transform:translate(-46px,0px) scale(0)}92.01%{transform:translate(0px,0px) scale(0)}}
@keyframes rs-rb-feel{0%,20%,60%,100%{transform:rotate(0deg)}30%,45%{transform:rotate(-36deg)}}
@keyframes rs-rb-brace{0%,2%,62%,100%{transform:rotate(0deg)}12%,44%{transform:rotate(calc(var(--rs-rb-u)*.5))}}
@keyframes rs-rb-rise{0%,2%,62%,100%{transform:translate(0px,0px) rotate(0deg)}12%,44%{transform:translate(-.2px,-.4px) rotate(-3.5deg)}}
@keyframes rs-rb-case{0%,2%,58%,100%{transform:rotate(0deg) scale(1,1)}6%,52%{transform:rotate(48deg) scale(.86,.9)}12%,46%{transform:rotate(115deg) scale(1,.82)}}
@keyframes rs-rb-far{0%,2%,58%,100%{transform:rotate(0deg) scale(.94,.94)}6%,52%{transform:rotate(40deg) scale(.82,.86)}12%,46%{transform:rotate(86deg) scale(1,.8)}}
@keyframes rs-rb-fan{0%,5%,54%{transform:rotate(0deg) scale(.92);opacity:.85}15%,29%,43%{transform:rotate(62deg) scale(.84);opacity:.85}22%,36%{transform:rotate(48deg) scale(.84);opacity:.85}50%{transform:rotate(24deg) scale(.82);opacity:.85}84%{transform:rotate(0deg) scale(.92);opacity:.85}84.01%,100%{transform:rotate(0deg) scale(.92);opacity:0}}
@keyframes rs-rb-fan2{0%,5%,54%{transform:rotate(0deg) scale(.92);opacity:.6}15%,29%,43%{transform:rotate(80deg) scale(.83);opacity:.6}22%,36%{transform:rotate(66deg) scale(.83);opacity:.6}50%{transform:rotate(34deg) scale(.82);opacity:.6}84%{transform:rotate(0deg) scale(.92);opacity:.6}84.01%,100%{transform:rotate(0deg) scale(.92);opacity:0}}
@keyframes rs-rb-unfold{0%,9%,84.01%,100%{transform:translate(0px,0px) rotate(186deg)}18%,60%{transform:translate(0px,0px) rotate(0deg)}66%{transform:translate(1.5px,0px) rotate(0deg)}74%{transform:translate(4px,0px) rotate(0deg)}84%{transform:translate(21px,1px) rotate(0deg)}}
@keyframes rs-rb-veins{0%,14%,84.01%,100%{opacity:0}18%,84%{opacity:1}}
@keyframes rs-rb-pump{0%,60%,68%,76%,84%,100%{transform:rotate(0deg)}64%,72%,80%{transform:rotate(3deg)}}
`;

// One hindwing, drawn lying along the back: the base, and the part beyond the fold.
const WING = (
  <>
    <path
      className="rs-rb-wing"
      d="M49 50C42 44.5 34 42.8 27.5 43.8C21.5 43.2 17 45 17 48C17 51.2 21.5 53 27.5 52.4C34 54.5 42 54 49 51Z"
    />
    <path className="rs-rb-vein" d="M47 50C40 46.5 32 45.5 25 46.5M46 50.6C39 50 32 50 25 50.5" />
    <g className="rs-rb-fold">
      <path
        className="rs-rb-wing"
        d="M24.5 44.2C15 42.5 6 43.5 3 48.5C8 53 17 53.5 25 52.1C27.5 50 27.5 46 24.5 44.2Z"
      />
      <path
        className="rs-rb-vein rs-rb-far"
        d="M25 46.5C19 46 13 46 8 47.5M25 50.5C19 51 14 50.5 10 49.5"
      />
    </g>
  </>
);

// The parts that form the outline. Each is drawn twice: in the rim, and in its own color.
const FAR_LEGS = (
  <>
    <path className="rs-rb-tar" d="M60 74.8L66 75.6M46 74.8L52 75.6M25.5 74.8L19.5 75.6" />
    <g className="rs-rb-j rs-rb-f1t">
      <path className="rs-rb-tib" d="M60 74.8L61 67.5" />
      <path className="rs-rb-fem rs-rb-j rs-rb-f1f" d="M61 67.5L53 65" />
    </g>
    <g className="rs-rb-j rs-rb-f2t">
      <path className="rs-rb-tib" d="M46 74.8L48 67" />
      <path className="rs-rb-fem rs-rb-j rs-rb-f2f" d="M48 67L40 65" />
    </g>
    <g className="rs-rb-j rs-rb-f3t">
      <path className="rs-rb-tib" d="M25.5 74.8L26.5 67" />
      <path className="rs-rb-fem rs-rb-j rs-rb-f3f" d="M26.5 67L34 65" />
    </g>
  </>
);

const NEAR_LEGS = (
  <>
    <path
      className="rs-rb-tar"
      d="M73 77L80.6 79l2 -1.2M80.6 79l1.6 1.4M33.5 77.5L26.6 80.4l-2.2 -.6M26.6 80.4l-1.2 1.8M14 76.6L8 80l-2.2 -.4M8 80l-1 2"
    />
    <g className="rs-rb-j rs-rb-n1t">
      <path className="rs-rb-tib" d="M73 77L68.4 65.6" />
      <path className="rs-rb-tar" d="M70.4 71.2l2.6 -1M72 74.6l2.6 -.8" />
      <path className="rs-rb-fem rs-rb-j rs-rb-n1f" d="M68.4 65.6L57 64" />
    </g>
    <g className="rs-rb-j rs-rb-n2t">
      <path className="rs-rb-tib" d="M33.5 77.5L36.5 68" />
      <path className="rs-rb-tar" d="M35.2 72.5l-2.6 -.6" />
      <path className="rs-rb-fem rs-rb-j rs-rb-n2f" d="M36.5 68L46 64.5" />
    </g>
    <g className="rs-rb-j rs-rb-n3t">
      <path className="rs-rb-tib" d="M14 76.6L17.5 66" />
      <path className="rs-rb-tar" d="M16 71.4l-2.6 -.4" />
      <path className="rs-rb-fem rs-rb-j rs-rb-n3f" d="M17.5 66L29 63.5" />
    </g>
  </>
);

const CASE = (
  <path d="M50 48.5C43 42 32 40 23 43C14.5 46 9 53 10.4 58.5C11.4 61.6 14 62 18 62.8C28 65 39 65.2 45.5 63.5C50.5 62 52 54 50 48.5Z" />
);

const ABDOMEN = (
  <>
    <path
      className="rs-rb-dark"
      d="M12 58C11.5 63 16 65.5 26 67C38 68.5 52 68.5 61 65L54 49C42 45.5 28 46 20 49.5C15 52 12 55 12 58Z"
    />
  </>
);

const HEAD = (
  <>
    <path className="rs-rb-tar rs-rb-ant" d="M71 65L75 66.4l2.2 -.6" />
    <path
      className="rs-rb-dark"
      d="M62 57C68 55.5 71 58 74 58.8C79 58.8 83 56.5 86 53.5L88.5 56.5C83 62.5 77 65 72.5 65.5C70.5 68.5 63 69 61.5 65Z"
    />
    <path
      className="rs-rb-arm"
      d="M87 55C88.4 52.6 88.4 50.6 87.6 48M87 55C90 54.8 92.4 54 94.4 52.4"
    />
    <path
      className="rs-rb-tip"
      d="M87.6 48L84.4 44.2M87.6 48L89.8 43.4M94.4 52.4L95.8 47.8M94.4 52.4L99 51.4"
    />
  </>
);

const PRONOTUM = (
  <>
    <path
      className="rs-rb-body"
      d="M49 49C52 45 57 43 61 43.6C63.4 43.4 65 41.6 66.6 39.6C69 36.6 73 36 76.6 38.4C72.6 38.4 70.4 40.4 69 43.6C67.4 47.6 68.6 53 67.8 57.6C67 62 64.5 65.5 61.5 66C56 66 50 65 48 62C51 57 51 53 49 49Z"
    />
    <path className="rs-rb-crest" d="M68 40.4C70.6 37.6 73.4 37.4 76 39.6M73 38.2L77.2 36.6" />
  </>
);

const ART = (
  <g transform="translate(-6 -2) rotate(-28 50 55) scale(.97)">
    {/* The trunk, and the wound with sap (shown in the "sap feeding" behavior only) */}
    <rect className="rs-rb-bark" x="4" y="75.5" width="97" height="10.5" rx="5" />
    <g className="rs-rb-wound">
      <path
        className="rs-rb-dark"
        d="M54 78C55 74.6 79 74.4 81 77.6C81.6 81 74 82.6 67 82.8C60 83 53.4 81.6 54 78Z"
      />
      <path
        className="rs-rb-sap"
        d="M57 78C59 75.6 76 75.4 78 77.6C78.4 80 73 81 69 81.2C64.5 81.4 62 83.8 58.6 83.6C55.4 83.4 55 80.8 57 78Z"
      />
      <path
        className="rs-rb-sap rs-rb-drop"
        d="M62.5 81.6C60.5 80.3 59 79.7 57.8 79.7C54.3 79.7 54.3 84.1 57.8 84.1C59.4 84.1 61 83.1 62.5 81.6Z"
      />
    </g>
    {/* The rim: the outline of every part, wider, behind the whole animal */}
    <g className="rs-rb-edge">
      {FAR_LEGS}
      {NEAR_LEGS}
      <g className="rs-rb-trunk">
        <g className="rs-rb-dark rs-rb-e2">{CASE}</g>
        <g className="rs-rb-abd">{ABDOMEN}</g>
        <g className="rs-rb-head">{HEAD}</g>
        <g className="rs-rb-body rs-rb-e1">{CASE}</g>
        {PRONOTUM}
      </g>
    </g>
    {/* Legs of the far side: feet, then shin and thigh, from front to back */}
    <g>{FAR_LEGS}</g>
    {/* Wing case and hindwing of the far side, and the abdomen under them */}
    <g className="rs-rb-trunk">
      <g className="rs-rb-dark rs-rb-e2">{CASE}</g>
      <g className="rs-rb-w2">{WING}</g>
      <g className="rs-rb-abd">
        {ABDOMEN}
        <path
          className="rs-rb-seam"
          d="M42 49.5L41 56M34.5 49.5L33 56M27.5 50.5L26 56.5M21.5 53L20 58"
        />
      </g>
    </g>
    {/* Legs of the near side, with two claws on each foot and teeth on the shins */}
    <g>{NEAR_LEGS}</g>
    {/* Head with its horn, hindwing and wing case of the near side, pronotum with its horn */}
    <g className="rs-rb-trunk">
      <g className="rs-rb-head">
        <path className="rs-rb-brush" d="M67 67L63.8 72.4M67 67L67.4 73.4M67 67L70.8 72" />
        {HEAD}
        <circle className="rs-rb-eye" cx="69.2" cy="62.4" r="2" />
        <circle className="rs-rb-glint" cx="69.8" cy="61.7" r=".7" />
      </g>
      <g className="rs-rb-w1">{WING}</g>
      <g className="rs-rb-e1">
        <g className="rs-rb-body">{CASE}</g>
        <path className="rs-rb-shine" d="M18.5 50C24.5 45.6 33 44.8 40 47" />
      </g>
      {PRONOTUM}
      <path className="rs-rb-seam" d="M50 48.5C52 54 50.5 61.5 46 63.3" />
      <path className="rs-rb-shine" d="M54.5 49C57 47.2 59.5 46.8 62 47.6" />
    </g>
  </g>
);

/**
 * Japanese rhinoceros beetle spinner. You can pick a behavior (horn pry / sap feeding / wing spread)
 * and a morph (dark brown / red / black).
 */
export function RhinocerosBeetleSpinner(
  props: AnimalSpinnerProps<RhinocerosBeetleMorph, RhinocerosBeetleBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="rhinoceros-beetle"
      prefix="rb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
