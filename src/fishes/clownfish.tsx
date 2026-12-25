import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ocellaris clownfish (Amphiprion ocellaris). Spec: specs/059-clownfish/spec.md
//
// Seen from the side, facing right, with its sea anemone.
// Behaviors: nestle (it sinks among the tentacles, wriggles there and comes up again; the tentacles give way) /
// fan (the male fans the eggs on a rock beside the anemone with his pectoral fins, and mouths them).
// Morphs: normal, the black form of Darwin, and the captive-bred snowflake and naked.

/** Species metadata. */
export const CLOWNFISH_INFO = {
  id: "clownfish",
  group: "fishes",
  nameJa: "カクレクマノミ",
  nameEn: "Ocellaris clownfish",
  scientificName: "Amphiprion ocellaris",
  behaviors: [
    {
      id: "nestle",
      nameJa: "イソギンチャクにもぐる",
      nameEn: "Nestle in the anemone",
      descriptionJa:
        "イソギンチャクの触手の間を泳ぎ、腹とひれをこすりつける。体の粘液が、触手の毒から身を守る。",
      descriptionEn:
        "Swims among the tentacles of its sea anemone and rubs its belly and fins on them. The mucus on its body protects it from their sting.",
      cycleSeconds: 4,
    },
    {
      id: "fan",
      nameJa: "卵に水を送る",
      nameEn: "Fan the eggs",
      descriptionJa:
        "イソギンチャクのそばの岩に産みつけられた卵を、おもにオスが世話する。ひれであおいで新しい水を送り、口でごみを取る。",
      descriptionEn:
        "Mostly the male cares for the eggs, laid on a rock beside the anemone. He fans fresh water over them with his fins and picks off debris with his mouth.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "black", nameJa: "ブラック（ダーウィン）", nameEn: "Black (Darwin)" },
    { id: "snowflake", nameJa: "スノーフレーク", nameEn: "Snowflake" },
    { id: "naked", nameJa: "ネイキッド", nameEn: "Naked" },
  ],
  spec: "059-clownfish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type ClownfishMorph = (typeof CLOWNFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type ClownfishBehavior = (typeof CLOWNFISH_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "black", "snowflake", "naked"] as const;
const BEHAVIORS = ["nestle", "fan"] as const;

// edge: the black margins of the fins and the thin lines along the bars. arm, back: the tentacles in front of
// the fish and behind it. seam: what parts a tentacle from what it covers. halo: what
// parts the fins, the gill cover and the snout from what is behind them, in mono only.
const PALETTE: Palette<
  | "body"
  | "bar"
  | "edge"
  | "line"
  | "iris"
  | "eye"
  | "arm"
  | "back"
  | "tip"
  | "seam"
  | "foot"
  | "rock"
  | "egg"
  | "glint"
  | "halo"
> = {
  color: {
    body: "#f4701f",
    bar: "#fbfaf4",
    edge: "#23222b",
    line: "#23222b",
    iris: "#c4501a",
    eye: "#17161c",
    arm: "#a9b77c",
    back: "#7f9160",
    tip: "#e3e8b4",
    seam: "#7f9160",
    foot: "#8d64a3",
    rock: "#77717f",
    egg: "#ffb648",
    glint: "#ffffff",
    halo: "transparent",
  },
  mono: {
    body: "ink",
    bar: "paper",
    edge: "ink",
    line: "paper",
    iris: "paper",
    eye: "ink",
    arm: "ink",
    back: "ink",
    tip: "ink",
    seam: "paper",
    foot: "ink",
    rock: "ink",
    egg: "paper",
    glint: "paper",
    halo: "paper",
  },
  primary: "body",
  secondary: "bar",
  morphs: {
    black: { color: { body: "#454552", iris: "#6d6d7c" } },
    snowflake: { color: { body: "#f58a2a" } },
    naked: { color: { body: "#f7812b", bar: "var(--rs-body)" }, mono: { bar: "ink" } },
  },
};

// A tentacle is a chain of three pieces, each drawn upward from (0, 0) and standing on the one below.
const CSS = `
.rs-cl-body{fill:var(--rs-body)}
.rs-cl-fin{fill:var(--rs-body);stroke:var(--rs-edge);stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}
.rs-cl-bar{fill:var(--rs-bar);stroke:var(--rs-edge);stroke-width:1.1;stroke-linejoin:round}
.rs-cl-flake{display:none}
.rs-cl-m-snowflake .rs-cl-flake{display:inline}
.rs-cl-m-snowflake .rs-cl-plain,.rs-cl-m-naked .rs-cl-bar{display:none}
.rs-cl-iris{fill:var(--rs-iris)}
.rs-cl-eye{fill:var(--rs-eye)}
.rs-cl-glint{fill:var(--rs-glint)}
.rs-cl-halo,.rs-cl-part{fill:none;stroke:var(--rs-halo);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.rs-cl-part{stroke-width:1.1}
.rs-cl-pec .rs-cl-halo{stroke-width:4}
.rs-cl-lip{fill:none;stroke:var(--rs-line);stroke-width:1.1;stroke-linecap:round}
.rs-cl-arm,.rs-cl-tip,.rs-cl-seam{fill:none;stroke:var(--rs-arm);stroke-width:6.2;stroke-linecap:round}
.rs-cl-rear .rs-cl-arm{stroke:var(--rs-back)}
.rs-cl-tip{stroke:var(--rs-tip)}
.rs-cl-seam{stroke:var(--rs-seam);stroke-width:7.8}
.rs-cl-foot{fill:var(--rs-foot);stroke:var(--rs-halo);stroke-width:1.4;paint-order:stroke}
.rs-cl-rock{fill:var(--rs-rock)}
.rs-cl-shell,.rs-cl-egg{fill:none;stroke:var(--rs-edge);stroke-width:7.2;stroke-linecap:round}
.rs-cl-egg{stroke:var(--rs-egg);stroke-width:5.2}
.rs-cl-dot{fill:none;stroke:var(--rs-eye);stroke-width:1.6;stroke-linecap:round}
.rs-cl-nest,.rs-cl-b-fan .rs-cl-home{display:none}
.rs-cl-b-fan .rs-cl-nest{display:inline}
.rs-cl-s1,.rs-cl-s2,.rs-cl-s3,.rs-cl-t{transform-origin:0px 0px}
.rs-cl-s1,.rs-cl-s2{transform:translateY(-9px) rotate(8deg)}
.rs-cl-s3{transform:translateY(-9px) rotate(-16deg)}
.rs-cl-fish{transform:translate(0,-5px)}
.rs-cl-b-fan .rs-cl-fish{transform:translate(0,0) rotate(50deg) scale(.88)}
.rs-cl-b-fan .rs-cl-pec .rs-cl-fin{stroke-width:1.5}
.rs-cl-b-fan .rs-cl-pec{transform:rotate(-105deg) scale(1.4)}
.rs-cl-fish,.rs-cl-swim{transform-origin:54px 42px}
.rs-cl-hind{transform-origin:55px 42px}
.rs-cl-tail{transform-origin:25px 42px}
.rs-cl-pec,.rs-cl-fold{transform-origin:68px 47px}
.rs-cl-s1,.rs-cl-s2{animation:rs-cl-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cl-s2{animation-delay:calc(-3.6s / var(--rs-speed))}
.rs-cl-s3{animation:rs-cl-curl calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-cl-v .rs-cl-s1{animation-delay:calc(-2.7s / var(--rs-speed))}
.rs-cl-v .rs-cl-s2{animation-delay:calc(-2.3s / var(--rs-speed))}
.rs-cl-v .rs-cl-s3{animation-delay:calc(-1.9s / var(--rs-speed))}
.rs-cl-t{animation:rs-cl-lean calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-sway{0%,100%{transform:translateY(-9px) rotate(-4deg)}50%{transform:translateY(-9px) rotate(15deg)}}
@keyframes rs-cl-curl{0%,100%{transform:translateY(-9px) rotate(-34deg)}50%{transform:translateY(-9px) rotate(10deg)}}
@keyframes rs-cl-lean{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.rs-cl-b-nestle .rs-cl-swim{animation:rs-cl-dip calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-dip{0%,100%{transform:translate(0,-3px) rotate(-3deg)}14%{transform:translate(-1px,-1px) rotate(5deg)}28%{transform:translate(3px,12px) rotate(-6deg)}41%{transform:translate(-4px,15px) rotate(6deg)}54%{transform:translate(4px,16px) rotate(-6deg)}67%{transform:translate(-3px,13px) rotate(5deg)}83%{transform:translate(1px,2px) rotate(-5deg)}}
.rs-cl-left,.rs-cl-right{transform-origin:50px 86px}
.rs-cl-b-nestle .rs-cl-left{animation:rs-cl-left calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-cl-b-nestle .rs-cl-right{animation:rs-cl-right calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-left{0%,100%{transform:skewX(-4deg)}16%{transform:skewX(-3deg)}30%{transform:skewX(3deg)}43%{transform:skewX(5deg)}56%{transform:skewX(4deg)}69%{transform:skewX(4deg)}86%{transform:skewX(-2deg)}}
@keyframes rs-cl-right{0%,100%{transform:skewX(4deg)}16%{transform:skewX(3deg)}30%{transform:skewX(-4deg)}43%{transform:skewX(-3deg)}56%{transform:skewX(-5deg)}69%{transform:skewX(-3deg)}86%{transform:skewX(2deg)}}
.rs-cl-hind{animation:rs-cl-hind calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-hind{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.88)}}
.rs-cl-tail{animation:rs-cl-tail calc(1s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-tail{0%,100%{transform:scaleX(.6)}50%{transform:scaleX(1)}}
.rs-cl-pec{animation:rs-cl-pec calc(.5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-pec{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-58deg) scaleX(.78)}}
.rs-cl-b-fan .rs-cl-pec{animation:rs-cl-fan calc(.5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-fan{0%,100%{transform:rotate(-72deg) scale(1.4)}50%{transform:rotate(-136deg) scale(1.4)}}
.rs-cl-b-fan .rs-cl-fold{animation:rs-cl-fold calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-fold{0%,54%,96%,100%{transform:rotate(0deg)}64%,86%{transform:rotate(62deg)}}
.rs-cl-b-fan .rs-cl-swim{animation:rs-cl-nip calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-cl-nip{0%,25%,50%,100%{transform:translate(0,0) rotate(0deg)}12.5%,37.5%{transform:translate(-1px,-1px) rotate(-3deg)}66%{transform:translate(10px,10px) rotate(3deg)}75%{transform:translate(7px,1px) rotate(0deg)}84%{transform:translate(18px,3px) rotate(-3deg)}}
.rs-cl-r1{transform-origin:0px 87.4px}
.rs-cl-r2{transform-origin:0px 93.4px}
.rs-cl-b-fan .rs-cl-row{animation:rs-cl-egg calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-cl-b-fan .rs-cl-r1{animation-delay:calc(-.45s / var(--rs-speed))}
.rs-cl-b-fan .rs-cl-r2{animation-delay:calc(-.4s / var(--rs-speed))}
@keyframes rs-cl-egg{0%,100%{transform:skewX(24deg)}50%{transform:skewX(-20deg)}}
`;

const ARM = (
  <g className="rs-cl-t">
    <path className="rs-cl-seam" d="M0 0V-9" />
    <g className="rs-cl-s1">
      <path className="rs-cl-seam" d="M0 0V-9" />
      <g className="rs-cl-s2">
        <path className="rs-cl-seam" d="M0 0V-9" />
        <g className="rs-cl-s3">
          <path className="rs-cl-seam" d="M0 0V-7" />
          <path className="rs-cl-arm" d="M0 0V-7" />
          <path className="rs-cl-tip" d="M0 -6V-7" />
        </g>
        <path className="rs-cl-arm" d="M0 0V-9" />
      </g>
      <path className="rs-cl-arm" d="M0 0V-9" />
    </g>
    <path className="rs-cl-arm" d="M0 0V-9" />
  </g>
);

const FISH = (
  <g className="rs-cl-fish">
    <g className="rs-cl-swim">
      <g className="rs-cl-hind">
        <g className="rs-cl-tail">
          <path
            className="rs-cl-fin"
            d="M26 38.4C22 36.2 17.6 32 13 31.4C8.6 32 5.8 36.8 5.8 42.2S8.6 52.4 13 53C17.6 52.4 22 48.4 26 46.2Z"
          />
        </g>
        <path
          className="rs-cl-fin"
          d="M55 29.4C52 24 46.6 20.8 41.4 21.4C35.4 22.4 34.4 31.4 30.8 37.8L50 42Z"
        />
        <path
          className="rs-cl-fin"
          d="M51 54C49.4 60.2 44.6 63.6 40 63C35 62 34.4 52.8 30.8 46.8L50 43Z"
        />
        <path
          className="rs-cl-body"
          d="M56 28C46 28.4 38 32.6 32 36.6C29 37.8 26 37.4 22.6 37.6V47C26 47.2 29 46.8 32 48C38 52 46 56.8 56 57.2Z"
        />
        <path
          className="rs-cl-part"
          d="M50 30.8C45 31.4 40.6 33.2 37 35.6M50 55C45 54 41 51.8 37.4 49.2"
        />
        <path
          className="rs-cl-bar"
          d="M22.6 37.6C25 37.6 27.6 37.6 29.6 37.3C30.8 40.4 30.8 44.4 29.6 47.2C27.6 46.9 25 47 22.6 47C23.6 43.8 23.6 40.8 22.6 37.6Z"
        />
      </g>
      <path className="rs-cl-fin" d="M57 29C58.6 25 62 23 66 23.2C70.6 23.6 74 26.4 76 31Z" />
      <path className="rs-cl-fin" d="M67 55C65.4 61.4 61.4 66 57 66.6C54.8 64.4 56 59 59 55Z" />
      <path className="rs-cl-halo" d="M80.4 31.6C85 35 89 39.6 88.4 43.6C86.6 50 80 55.6 70 57.6" />
      <path
        className="rs-cl-body"
        d="M53 28C66 26.8 78 29.6 85 36.2C88.6 40 89.4 43.6 87.4 46.6C81 54.6 68 58 53 57.1Z"
      />
      <path
        className="rs-cl-part"
        d="M58 30.8C63 29.8 69 30.2 73.6 32.2M75.6 33.6C72 39 72 46.4 75.6 51.8"
      />
      <path
        className="rs-cl-bar rs-cl-plain"
        d="M50 28.3C54 27.9 58 27.7 61.4 27.9C59.4 31.4 60.4 34.6 64 37.4C68.4 40.8 68.4 43.8 64 46.8C59.8 49.6 57.8 53 59.2 57.3C56 57.4 53 57.3 49.6 56.7C46.8 48 47 37 50 28.3Z"
      />
      <path
        className="rs-cl-bar rs-cl-plain"
        d="M73.2 29.8C75.2 30.4 77.2 31.2 78.9 32.2C76.7 38.4 76.9 46 79 52.4C77.4 53.4 75.4 54.2 73.2 54.8C70.7 47 70.7 38 73.2 29.8Z"
      />
      <g className="rs-cl-flake">
        <path
          className="rs-cl-bar"
          d="M48 28.7L61.4 27.9L58.6 32L64 33.6L62 37L69 41L66 45L61 46L64 50L58 52L60 57.2L50 57L51.6 53L45 51L48 47L42 43.4L47 40L43 36L49 34Z"
        />
        <path
          className="rs-cl-bar"
          d="M71 29.2L78.9 32.2L76.4 36L77.6 40.6L76 44L80.6 46.4L78 49L80 51.6L71.4 55.3L72.8 50L69 47L72 42L69.4 37L72.8 34Z"
        />
      </g>
      <circle className="rs-cl-iris" cx="82" cy="39.8" r="3.7" />
      <circle className="rs-cl-eye" cx="82.2" cy="39.8" r="2.8" />
      <circle className="rs-cl-glint" cx="83.2" cy="38.8" r=".9" />
      <path className="rs-cl-lip" d="M87.6 46C86.4 47.8 84.6 48.6 82.4 48.2" />
      <g className="rs-cl-fold">
        <g className="rs-cl-pec">
          <path
            className="rs-cl-halo"
            d="M69.2 47C65 41.6 58 39.6 53.6 42.6C50 45.4 50.4 50.6 54.6 53.2C59.6 55.6 65.6 52 69.2 47Z"
          />
          <path
            className="rs-cl-fin"
            d="M69.2 47C65 41.6 58 39.6 53.6 42.6C50 45.4 50.4 50.6 54.6 53.2C59.6 55.6 65.6 52 69.2 47Z"
          />
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-cl-home rs-cl-rear">
      <g transform="translate(25 82) rotate(-16) scale(-.98 .98)">{ARM}</g>
      <g className="rs-cl-v" transform="translate(36 82) rotate(-9) scale(-1.05 1.05)">
        {ARM}
      </g>
      <g transform="translate(46 82) rotate(-3) scale(-1.16 1.16)">{ARM}</g>
      <g className="rs-cl-v" transform="translate(56 82) rotate(3) scale(1.16)">
        {ARM}
      </g>
      <g transform="translate(65 82) rotate(9) scale(1.06)">{ARM}</g>
      <g className="rs-cl-v" transform="translate(75 82) rotate(15) scale(1)">
        {ARM}
      </g>
    </g>
    <path
      className="rs-cl-rock"
      d="M3 98.6C2.6 94 6 91.4 12 91.8C18 89.4 25 91 31 90C38 88 45 90 52 88.8C60 88 67 90 74 88.6C82 87.4 88 89.6 92 90.4C96.4 91.4 97.6 95 97.2 98.6Z"
    />
    <g className="rs-cl-nest">
      <g className="rs-cl-row rs-cl-r1">
        <path
          className="rs-cl-shell"
          d="M47 87.4V83.6M56 87.4V83.6M65 87.4V83.6M74 87.4V83.6M83 87.4V83.6"
        />
        <path
          className="rs-cl-egg"
          d="M47 87.4V83.6M56 87.4V83.6M65 87.4V83.6M74 87.4V83.6M83 87.4V83.6"
        />
        <path
          className="rs-cl-dot"
          d="M47 83.6h.01M56 83.6h.01M65 83.6h.01M74 83.6h.01M83 83.6h.01"
        />
      </g>
      <g className="rs-cl-row rs-cl-r2">
        <path
          className="rs-cl-shell"
          d="M42.5 93.4V89.6M51.5 93.4V89.6M60.5 93.4V89.6M69.5 93.4V89.6M78.5 93.4V89.6M87.5 93.4V89.6"
        />
        <path
          className="rs-cl-egg"
          d="M42.5 93.4V89.6M51.5 93.4V89.6M60.5 93.4V89.6M69.5 93.4V89.6M78.5 93.4V89.6M87.5 93.4V89.6"
        />
        <path
          className="rs-cl-dot"
          d="M42.5 89.6h.01M51.5 89.6h.01M60.5 89.6h.01M69.5 89.6h.01M78.5 89.6h.01M87.5 89.6h.01"
        />
      </g>
      <g className="rs-cl-v" transform="translate(9.5 86) rotate(-2) scale(.76)">
        {ARM}
      </g>
      <g transform="translate(17 86) rotate(-2) scale(.9)">{ARM}</g>
      <g className="rs-cl-v" transform="translate(24 88) rotate(8) scale(.84)">
        {ARM}
      </g>
      <path
        className="rs-cl-foot"
        d="M4 85C7 82.6 10 86 13 84.4S20 85.6 23 84.8S29 84 29.6 87C29.6 90 26 90 24 92.6C22 95 10 95.4 8 92.8C6.4 90.4 3 89 4 85Z"
      />
    </g>
    {FISH}
    <g className="rs-cl-home">
      <g className="rs-cl-left">
        <g className="rs-cl-v" transform="translate(22.5 84) rotate(-16) scale(-.88 .88)">
          {ARM}
        </g>
        <g transform="translate(31 86) rotate(-15) scale(-.98 .98)">{ARM}</g>
        <g className="rs-cl-v" transform="translate(42 86) rotate(-7) scale(-.9 .9)">
          {ARM}
        </g>
      </g>
      <g className="rs-cl-right">
        <g transform="translate(77.5 84) rotate(14) scale(.78)">{ARM}</g>
        <g className="rs-cl-v" transform="translate(69 86) rotate(14) scale(.8)">
          {ARM}
        </g>
        <g transform="translate(58 86) rotate(6) scale(.92)">{ARM}</g>
      </g>
      <path
        className="rs-cl-foot"
        d="M15 82.6C17 79.6 22 82.4 27 83.4S36 81.6 42 83S53 84.4 59 82.8S69 84 75 83S83 79.8 85 82.6C87 87 82 90 78 87.6C75 91.4 69 91 67 88.6C66 91 66.6 93.6 69.6 95.6C58 97.2 42 97.2 30.4 95.6C33.4 93.6 34 91 33 88.6C31 91 25 91.4 22 87.6C18 90 13 87 15 82.6Z"
      />
    </g>
  </>
);

/**
 * Ocellaris clownfish spinner. You can pick a behavior (nestle in the anemone / fan the eggs) and a morph
 * (normal / black / snowflake / naked).
 */
export function ClownfishSpinner(props: AnimalSpinnerProps<ClownfishMorph, ClownfishBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="clownfish"
      prefix="cl"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
