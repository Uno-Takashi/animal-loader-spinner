import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// North American beaver (Castor canadensis). Spec: specs/110-beaver/spec.md
//
// From the side, facing right: a stout body on squat hind legs, a round head on top, and the broad scaly tail flat
// behind it, turned a little toward the viewer.
// Behaviors: gnaw (sits up at a trunk, the head on its side; three bites, then a chip is torn out; the notch itself
// never changes) / carry (walks upright, earth and sticks held against the chin, the tail trailing).
// Morphs: brown, blond, black, the natural colors of the fur. The outline is the same for all.

/** Species metadata. */
export const BEAVER_INFO = {
  id: "beaver",
  group: "mammals",
  nameJa: "アメリカビーバー",
  nameEn: "North American beaver",
  scientificName: "Castor canadensis",
  behaviors: [
    {
      id: "gnaw",
      nameJa: "木をかじる",
      nameEn: "Gnaw a tree",
      descriptionJa:
        "平たい尾を支えにして体を起こし、前足を幹にあてる。頭を横に傾けて深くかじり、木片を引きはがす。",
      descriptionEn:
        "Sits up against a trunk, propped on its flat tail, forepaws on the bark. It tilts its head to the side, bites deep and tears out a chip.",
      cycleSeconds: 4,
    },
    {
      id: "carry",
      nameJa: "ダムや巣の材料を運ぶ",
      nameEn: "Carry material for dam and lodge",
      descriptionJa:
        "後ろ足で立って歩き、土や枝を前足であごに押しあてて運ぶ。引きずる平たい尾が、つり合いをとって体を支える。",
      descriptionEn:
        "Walks upright on its hind legs, holding earth and sticks against its chin with its forepaws. The flat tail trails behind, a counterweight and a support.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "brown", nameJa: "茶色", nameEn: "Brown" },
    { id: "blond", nameJa: "ブロンド", nameEn: "Blond" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "110-beaver",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type BeaverMorph = (typeof BEAVER_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BeaverBehavior = (typeof BEAVER_INFO)["behaviors"][number]["id"];

const MORPHS = ["brown", "blond", "black"] as const;
const BEHAVIORS = ["gnaw", "carry"] as const;

// shade: the limbs on the far side. dark: tail, feet, ears and nose. scale: the edge of dark parts and of the earth, and
// the pattern of the tail. rim: around the teeth. grain: edge and marks of trunk and chips, sticks and roots. bark is not
// painted in mono, where the trunk is a line. mud: the lump of earth.
const PALETTE: Palette<
  | "body"
  | "cheek"
  | "shade"
  | "dark"
  | "line"
  | "scale"
  | "eye"
  | "glint"
  | "tooth"
  | "grain"
  | "bark"
  | "wood"
  | "rim"
  | "leaf"
  | "mud"
  | "ground"
> = {
  color: {
    body: "#8c5732",
    cheek: "#ab7244",
    shade: "#6b4026",
    dark: "#4a3b36",
    line: "#5f3820",
    scale: "#927d74",
    eye: "#1d1514",
    glint: "#ffffff",
    tooth: "#d9691e",
    grain: "#857562",
    bark: "#b3a48e",
    wood: "#f6dfae",
    rim: "#8a3f0c",
    leaf: "#7fa04a",
    mud: "#4b4038",
    ground: "#a9a06f",
  },
  mono: {
    body: "ink",
    cheek: "ink",
    shade: "ink",
    dark: "ink",
    line: "paper",
    scale: "paper",
    eye: "paper",
    glint: "ink",
    tooth: "paper",
    grain: "ink",
    bark: "paper",
    wood: "paper",
    rim: "ink",
    leaf: "ink",
    mud: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "cheek",
  morphs: {
    blond: { color: { body: "#d3a566", cheek: "#ecca92", shade: "#ad8049", line: "#99703f" } },
    black: {
      color: {
        body: "#574f52",
        cheek: "#766965",
        shade: "#423b3e",
        line: "#8b8183",
      },
    },
  },
};

// The widths of the lines are those of mono, heavier so that the tree holds at small sizes; color has its own.
const CSS = `
.rs-bv-f{fill:var(--rs-body)}
.rs-bv-far{fill:var(--rs-shade)}
.rs-bv-ch{fill:var(--rs-cheek)}
.rs-bv-dk{fill:var(--rs-dark)}
.rs-bv-rm{stroke:var(--rs-scale);stroke-width:.9;stroke-linejoin:round}
.rs-bv-ln,.rs-bv-sc,.rs-bv-gr,.rs-bv-gn,.rs-bv-tk,.rs-bv-sk{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-bv-ln{stroke:var(--rs-line);stroke-width:1.5}
.rs-bv-er{stroke:var(--rs-line);stroke-width:1.2}
.rs-bv-sc{stroke:var(--rs-scale);stroke-width:.8}
.rs-bv-ey{fill:var(--rs-eye)}
.rs-bv-gl{fill:var(--rs-glint)}
.rs-bv-to{fill:var(--rs-tooth);stroke:var(--rs-rim);stroke-width:1;stroke-linejoin:round}
.rs-bv-gn{stroke:var(--rs-grain);stroke-width:1.4}
.rs-bv-tk,.rs-bv-sk{stroke:var(--rs-grain);stroke-width:2.8}
.rs-bv-wd{fill:var(--rs-wood);stroke:var(--rs-grain);stroke-width:2.2;stroke-linejoin:round}
.rs-bv-ci{fill:var(--rs-wood);stroke:var(--rs-grain);stroke-width:1.4;stroke-linejoin:round}
.rs-bv-lf{fill:var(--rs-leaf)}
.rs-bv-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:16 9 6 11 10 8}
.rs-bv-md{fill:var(--rs-mud);stroke:var(--rs-scale);stroke-width:2.2}
[data-variant=color] .rs-bv-tk{fill:var(--rs-bark);stroke-width:1.4}
[data-variant=color] .rs-bv-sc{stroke-width:1.1}
[data-variant=color] .rs-bv-wd{stroke-width:1.2}
[data-variant=color] .rs-bv-md{stroke-width:1.4}
[data-variant=color] .rs-bv-ci{stroke-width:1}
.rs-bv-bd{transform-origin:47px 89px}
.rs-bv-hd{transform-origin:58px 43px}
.rs-bv-tl{transform-origin:33px 84px}
.rs-bv-tw{transform-origin:78px 17px}
.rs-bv-l2 .rs-bv-f{fill:var(--rs-shade)}
.rs-bv-lg{transform-origin:65px 91px}
.rs-bv-cr,.rs-bv-cp{opacity:0}
.rs-bv-cr{transform-origin:83px 44px}
.rs-bv-cp{transform-origin:85px 44px}
.rs-bv-b-carry .rs-bv-nr{transform:translateY(-2px)}
.rs-bv-b-gnaw .rs-bv-nr{transform:translateY(3px);animation:rs-bv-roll calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-carry .rs-bv-hd{transform:translate(-1px,-3px) rotate(-6deg)}
.rs-bv-b-carry .rs-bv-tr,.rs-bv-b-carry .rs-bv-to,.rs-bv-b-gnaw .rs-bv-ld{display:none}
.rs-bv-b-carry .rs-bv-al{transform:translateY(-10px)}
.rs-bv-b-carry .rs-bv-tl{transform:rotate(-25deg)}
.rs-bv-b-carry .rs-bv-lg{transform:translateX(-7px)}
.rs-bv-b-carry .rs-bv-l2{transform:translateX(7px)}
.rs-bv-b-gnaw .rs-bv-hd{transform:rotate(-12deg);animation:rs-bv-bite calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-gnaw .rs-bv-tw{animation:rs-bv-shake calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-gnaw .rs-bv-bd{animation:rs-bv-heave calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-gnaw .rs-bv-cr{animation:rs-bv-crumb calc(4s / var(--rs-speed)) linear infinite}
.rs-bv-b-gnaw .rs-bv-c2{animation-delay:calc(-1s / var(--rs-speed))}
.rs-bv-b-gnaw .rs-bv-c3{animation-delay:calc(-3s / var(--rs-speed))}
.rs-bv-b-gnaw .rs-bv-cp{animation:rs-bv-chip calc(4s / var(--rs-speed)) linear infinite}
.rs-bv-b-carry .rs-bv-gr{animation:rs-bv-pass calc(2.4s / var(--rs-speed)) linear infinite}
.rs-bv-b-carry .rs-bv-lg{animation:rs-bv-step calc(1.2s / var(--rs-speed)) linear infinite}
.rs-bv-b-carry .rs-bv-l2{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-bv-b-carry .rs-bv-al{animation:rs-bv-bob calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-carry .rs-bv-bd{animation:rs-bv-sway calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-carry .rs-bv-hd{animation:rs-bv-nod calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-bv-b-carry .rs-bv-tl{animation:rs-bv-drag calc(.6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-bv-bite{0%,100%{transform:rotate(-12deg)}4%{transform:translate(-1px,-2px) rotate(-14deg)}8%{transform:translateY(1px) rotate(-12deg)}14%{transform:translateX(-5px) rotate(-5deg)}20%{transform:translateX(-5px) rotate(7deg)}25%{transform:translateY(-1px) rotate(10deg)}29%{transform:translate(-1px,-3px) rotate(7deg)}33%{transform:rotate(10deg)}39%{transform:translateX(-5px) rotate(5deg)}45%{transform:translateX(-5px) rotate(-2deg)}50%{transform:rotate(-2deg)}54%{transform:translate(-1px,-2px) rotate(-4deg)}59%{transform:rotate(-2deg);animation-timing-function:ease-in}66%{transform:translate(-9px,-5px) rotate(-24deg)}72%{transform:translate(-8px,-4px) rotate(-17deg)}80%{transform:translate(-8px,-4px) rotate(-19deg)}94%{transform:translateX(-5px) rotate(-15deg);animation-timing-function:ease-in}}
@keyframes rs-bv-heave{0%,25%,50%,100%{transform:rotate(1deg)}14%,39%,94%{transform:rotate(-1deg)}59%{transform:rotate(1.5deg);animation-timing-function:ease-in}67%{transform:rotate(-4deg)}80%{transform:rotate(-2deg)}}
@keyframes rs-bv-shake{0%,16%,25%,41%,50%,62%,90%,100%{transform:rotate(0)}4%,29%,54%{transform:rotate(-6deg)}10%,35%,58%{transform:rotate(4deg)}67%{transform:rotate(9deg)}74%{transform:rotate(-6deg)}82%{transform:rotate(3deg)}}
@keyframes rs-bv-roll{0%,100%{transform:translateY(3px)}25%,34%{transform:translateY(5px)}50%,59%{transform:translateY(3px)}68%,80%{transform:translateY(0)}}
@keyframes rs-bv-crumb{0%,24.99%{opacity:0;transform:rotate(0)}25%{opacity:1;transform:rotate(0);animation-timing-function:ease-in}37%{opacity:1;transform:translate(1px,43px) rotate(270deg)}37.01%,100%{opacity:0;transform:translate(1px,43px) rotate(270deg)}}
@keyframes rs-bv-chip{0%,58.99%{opacity:0;transform:translate(-10px,0)}59%{opacity:1;transform:translate(-10px,0)}65%{transform:translateX(-1px)}80%{transform:translateX(-1px);animation-timing-function:ease-in}91%{opacity:1;transform:translate(-5px,50px) rotate(196deg)}91.01%,100%{opacity:0;transform:translate(-5px,50px) rotate(196deg)}}
@keyframes rs-bv-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:60}}
@keyframes rs-bv-step{0%{transform:translateX(9px)}60%{transform:translateX(-9px)}66%{transform:translate(-11px,-2px) rotate(26deg)}78%{transform:translate(-2px,-6.5px) rotate(22deg)}90%{transform:translate(10px,-5px) rotate(-14deg)}100%{transform:translateX(9px)}}
@keyframes rs-bv-bob{0%,100%{transform:translateY(-9px)}50%{transform:translateY(-11px)}}
@keyframes rs-bv-sway{0%,100%{transform:rotate(3.5deg)}50%{transform:rotate(-.5deg)}}
@keyframes rs-bv-nod{0%,100%{transform:translate(-1px,-3px) rotate(-5deg)}50%{transform:translate(-1px,-3px) rotate(-8deg)}}
@keyframes rs-bv-drag{0%,100%{transform:rotate(-23deg)}50%{transform:rotate(-27deg)}}
`;

const LEG = (
  <>
    <path className="rs-bv-f" d="M48 87Q47.5 83 42 80L47 75Q60 74 59.5 82L58 87Z" />
    <path
      className="rs-bv-dk rs-bv-rm"
      d="M45 84.8C49 82 55 84.6 60 83.4Q66.6 81.4 68.8 83.4Q69.8 85 67.6 85.8Q71.6 85.4 71.8 87.4Q71.6 89 69 89Q70.6 90.4 68.6 91H46Q42 88.8 45 84.8Z"
    />
    <path className="rs-bv-sc" d="M61.5 87L67.6 85.8M62 89.2L69 89" />
  </>
);

const ART = (
  <>
    <path className="rs-bv-gr" d="M3 92.4H97" />
    <g className="rs-bv-al">
      <path className="rs-bv-far" d="M60 56L79 54V60L60 66Z" />
    </g>
    <g className="rs-bv-tr">
      <g className="rs-bv-tw">
        <path className="rs-bv-gn" d="M78 17Q73 15.4 70.6 10" />
        <path
          className="rs-bv-lf"
          d="M70.6 11C64.6 12.4 60.4 9.6 59.6 4.6C65.6 3 69.8 5.6 70.6 11ZM72 13C69.8 7.6 71 3.4 75.4 1C78.4 5.6 76.8 10.8 72 13Z"
        />
      </g>
      <path
        className="rs-bv-tk"
        d="M77 -4L77.4 26L84.6 40L77.4 54L74.4 91H96.6L95 54L90.4 40L94.8 26L95.2 -4"
      />
      <path
        className="rs-bv-wd"
        d="M77.4 26Q86 30.5 94.8 26L90.4 40L95 54Q86 49.5 77.4 54L84.6 40Z"
      />
      <path className="rs-bv-gn" d="M82 12H86M88 19H91M84 72H87M89 64H92M79 79H82" />
    </g>
    <g className="rs-bv-al">
      <g className="rs-bv-tl">
        <path
          className="rs-bv-dk rs-bv-rm"
          d="M36 78C27 71 11 71 4.6 77.4C.8 81.4 1.4 87.4 6 89.4C14 92.6 27 91.6 37 90Z"
        />
        <path
          className="rs-bv-sc"
          d="M7.5 78.5L16 89.4M14.5 75.6L25 89.4M23.5 75.6L31.5 86.4M6 87L16.5 75.4M13.5 89.4L25.5 75.8M22.5 89.6L32 79"
        />
      </g>
    </g>
    <g transform="translate(5 -1.2)">
      <g className="rs-bv-lg rs-bv-l2">{LEG}</g>
    </g>
    <g className="rs-bv-al">
      <path className="rs-bv-far" d="M52 66C62 61 70.5 69 70.5 79C70.5 86 64 89 54 88Z" />
      <g className="rs-bv-bd">
        <path
          className="rs-bv-f"
          d="M42 91C28 90 20 79 21.5 66C23 51 32 39.5 43 36C53 33.4 63 35 66 43C69 54 68 70 64 81C62 88 58 91 51 91Z"
        />
        <path
          className="rs-bv-ln"
          d="M37 88C33 78 38 69 46.5 67.8C51 67.4 54.6 69.2 56.6 72M23 75C24.6 82 29.6 88.4 37 90"
        />
      </g>
    </g>
    <g className="rs-bv-lg">{LEG}</g>
    <g className="rs-bv-al">
      <g className="rs-bv-ld">
        <path className="rs-bv-sk" d="M68 66L95 41M62 50L97 64M89 74L84 40" />
        <path
          className="rs-bv-lf"
          d="M91.6 44C89 38 91 33 96 31.5C98.4 36 97 42 91.6 44ZM92 62C97 61.6 99 66 97.6 71C93 70.6 90.4 66.6 92 62Z"
        />
        <path
          className="rs-bv-md"
          d="M59 62C57.6 55 62 50 67.6 50C70 47 75.6 46 78.6 48.6C82 46.6 87.6 48 89 51.6C92.6 53 93.6 57.6 91.4 60C91.6 64 87.6 66.4 84 65.4C80.6 68.6 74 68.4 71 66.4C66.6 68 60.4 66 59 62Z"
        />
        <path className="rs-bv-gn" d="M69 66.6L66 73M75 67.6L76 75M80 67L83 73" />
        <path className="rs-bv-sc" d="M72 53L77 54.4M83 52.4L86 55M86 60L88.6 58.4M65 56L68 55" />
      </g>
      <path
        className="rs-bv-dk rs-bv-rm"
        d="M73 59L77 58Q79 56.2 82 55.4Q84.4 55 84.6 56.6Q84.6 57.8 81.6 58.8Q86.4 58 87 59.6Q87.2 61 82 61.4Q86.6 61.8 86.4 63.4Q86 64.8 81.6 64Q84 65.6 83 66.6Q81.6 67.6 78 66L73 66Z"
      />
      <path
        className="rs-bv-f"
        d="M50 57.6C53 54.6 59 55 62 58.2L75.6 58.8Q77.6 62.4 75.6 66L59.5 67.6C52.5 67.6 47.6 61.6 50 57Z"
      />
      <path className="rs-bv-ln" d="M49.6 59C49 64 53.5 67.8 59.5 67.7L74 66.3" />
      <path className="rs-bv-ci rs-bv-cr" d="M80.5 48L84.5 46.4L86 49L82 50.6Z" />
      <path className="rs-bv-ci rs-bv-cr rs-bv-c2" d="M80.5 39L84.5 37.4L86 40L82 41.6Z" />
      <path className="rs-bv-ci rs-bv-cr rs-bv-c3" d="M80.5 44.6L84.5 43L86 45.6L82 47.2Z" />
      <g className="rs-bv-bd">
        <g className="rs-bv-hd">
          <path
            className="rs-bv-dk rs-bv-rm"
            d="M55 31C53 27 54.4 23.6 57.6 23.4C60.6 23.4 62.2 26 61.4 29Z"
          />
          <path className="rs-bv-ci rs-bv-cp" d="M81 43L93.4 42.4L96.4 45L83 47.4Z" />
          <path className="rs-bv-to" d="M80 42.2L87 42.8V47L80 47.8ZM82 45H87" />
          <path
            className="rs-bv-f"
            d="M50 41C49.5 31 56 25.5 63.5 25.5C69 25.5 72.5 28 75.5 30.2C79.5 30.4 82.6 33 82.8 37C83 42 83 47 80.8 49.2C77.5 52 68 55 61.5 54C55 53 50.5 48 50 41Z"
          />
          <path className="rs-bv-ln" d="M50.6 36C49.6 44 52.5 50.5 57.5 53" />
          <path className="rs-bv-ln rs-bv-ld" d="M60 54C67 55.6 77 52.4 81 48.4" />
          <path
            className="rs-bv-dk"
            d="M78.4 30.7C81.4 31.4 82.8 34 82.8 37.6Q82.4 39.4 80.8 39C78 37.4 77 33.6 78.4 30.7Z"
          />
          <path
            className="rs-bv-ch"
            d="M78.6 46C75 44 69.6 44.4 66.5 46.8C64 49 62.6 52 63.4 54C69 54.6 75.6 52.8 78.4 50Z"
          />
          <g className="rs-bv-nr">
            <circle className="rs-bv-ey" cx="70.5" cy="38" r="2.2" />
            <circle className="rs-bv-gl" cx="71.2" cy="37.3" r=".75" />
            <ellipse className="rs-bv-dk rs-bv-er" cx="56.4" cy="39" rx="2.9" ry="3.3" />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-bv-tr">
      <path
        className="rs-bv-ci"
        d="M72.5 91.6L75.5 86L84 87.4L85.6 91.6ZM79.6 87.6L83.4 82L92 84.4L89.6 90ZM86 91.6L88 87.6L96 88.6L97 91.6ZM67 91.6L72 88.6L78.6 90L77 92Z"
      />
    </g>
  </>
);

/** North American beaver spinner. You can pick a behavior (gnaw / carry) and a morph (brown / blond / black). */
export function BeaverSpinner(props: AnimalSpinnerProps<BeaverMorph, BeaverBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="beaver"
      prefix="bv"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
