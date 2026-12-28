import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Rhombic egg-eater (Dasypeltis scabra). Spec: specs/122-egg-eating-snake/spec.md
//
// Seen from the side, facing right, with its raised neck over a bird's egg.
// Behaviors: eat egg (the jaws walk over the egg, the full neck is pressed flat on the ground, the folded shell
// comes back up; the view then moves on to the next egg) / smell egg (tongue flicks at the egg and above it).
// Morphs: the natural color forms. The outline is the same for all.
//
// The whole snake is a stack of dashed lines on one path (BODY, from the far side of the egg to the tail tip),
// so one stroke-dashoffset moves it along its own track. The keyframes of the head, the rim of the mouth and the
// skin over the egg follow from that path and from the outlines of the egg and the bulge: change them together.

/** Species metadata. */
export const EGG_EATING_SNAKE_INFO = {
  id: "egg-eating-snake",
  group: "reptiles",
  nameJa: "アフリカタマゴヘビ",
  nameEn: "Rhombic egg-eater",
  scientificName: "Dasypeltis scabra",
  behaviors: [
    {
      id: "eat-egg",
      nameJa: "卵をのむ",
      nameEn: "Eat an egg",
      descriptionJa:
        "頭よりずっと太い鳥の卵に、上下のあごを少しずつかぶせてのみこむ。のどの中で背骨の突起で殻に穴をあけ、中身をしぼり出して飲みこむ。つぶれてたたまれた殻は、口から吐き出す。",
      descriptionEn:
        "Works its jaws step by step over a bird's egg far wider than its head. In its throat, spines of its backbone pierce the shell, and it squeezes out and swallows the contents. The flattened, folded shell comes back up out of its mouth.",
      cycleSeconds: 6,
    },
    {
      id: "smell-egg",
      nameJa: "卵のにおいを調べる",
      nameEn: "Smell the egg",
      descriptionJa:
        "二股に分かれた舌を出し入れして、鳥の卵を調べる。舌が集めたにおいで、卵を食べ物と見分ける。",
      descriptionEn:
        "Examines a bird's egg with flicks of its forked tongue. By the scent the tongue picks up, it recognizes the egg as food.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "rhombic", nameJa: "ひし形模様", nameEn: "Rhombic" },
    { id: "striped", nameJa: "ストライプ", nameEn: "Striped" },
    { id: "plain", nameJa: "無地", nameEn: "Plain" },
    { id: "red-brown", nameJa: "赤褐色", nameEn: "Red-brown" },
  ],
  spec: "122-egg-eating-snake",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type EggEatingSnakeMorph = (typeof EGG_EATING_SNAKE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EggEatingSnakeBehavior = (typeof EGG_EATING_SNAKE_INFO)["behaviors"][number]["id"];

const MORPHS = ["rhombic", "striped", "plain", "red-brown"] as const;
const BEHAVIORS = ["eat-egg", "smell-egg"] as const;

// saddle, pale, bar: the dark ovals on the back, the light gaps between them, the short bars on the flanks. skin,
// band: the bare skin over the egg and the rows of scales pulled apart on it. lip, gum: the lips and the black
// lining, in the open mouth and as its rim around the egg. A morph without gaps or bars gives them the color of
// what lies beside them. In mono the body is solid ink, so that the egg, paper in a ring of ink, stays the
// brightest thing.
const PALETTE: Palette<
  | "body"
  | "saddle"
  | "pale"
  | "bar"
  | "skin"
  | "band"
  | "egg"
  | "shell"
  | "lip"
  | "gum"
  | "tongue"
  | "iris"
  | "pupil"
> = {
  color: {
    body: "#ab9273",
    saddle: "#4d3a2c",
    pale: "#dcc9a6",
    bar: "#6d543f",
    skin: "#caa688",
    band: "#57412f",
    egg: "#fdf3dc",
    shell: "#b98f5e",
    lip: "#dfcdab",
    gum: "#3b3547",
    tongue: "#55516f",
    iris: "#f0dca4",
    pupil: "#231a14",
  },
  mono: {
    body: "ink",
    saddle: "ink",
    pale: "ink",
    bar: "ink",
    skin: "ink",
    band: "paper",
    egg: "paper",
    shell: "ink",
    lip: "ink",
    gum: "ink",
    tongue: "ink",
    iris: "paper",
    pupil: "ink",
  },
  primary: "body",
  secondary: "saddle",
  morphs: {
    striped: { color: { body: "#a08466", pale: "var(--rs-saddle)" } },
    plain: {
      color: {
        body: "#b59c82",
        saddle: "#8f7458",
        pale: "var(--rs-saddle)",
        bar: "var(--rs-body)",
        band: "var(--rs-saddle)",
        skin: "#cbaa8e",
      },
    },
    "red-brown": {
      color: {
        body: "#bd6d43",
        saddle: "#64301d",
        pale: "#e8bb8f",
        bar: "var(--rs-body)",
        band: "#9a5236",
        skin: "#d59a78",
        lip: "#ecc7a0",
      },
    },
  },
};

const CSS = `
.rs-ee-l{fill:none;stroke:var(--rs-body);stroke-dashoffset:-60.5px}
.rs-ee-l path{stroke-linecap:round}
.rs-ee-l0{stroke-width:9.6;stroke-dasharray:117 999}
.rs-ee-l1{stroke-width:9.05;stroke-dasharray:122 999}
.rs-ee-l2{stroke-width:8.5;stroke-dasharray:127 999}
.rs-ee-l3{stroke-width:7.95;stroke-dasharray:131 999}
.rs-ee-l4{stroke-width:7.4;stroke-dasharray:136 999}
.rs-ee-l5{stroke-width:6.85;stroke-dasharray:141 999}
.rs-ee-l6{stroke-width:6.3;stroke-dasharray:146 999}
.rs-ee-l7{stroke-width:5.75;stroke-dasharray:150 999}
.rs-ee-l8{stroke-width:5.2;stroke-dasharray:155 999}
.rs-ee-l9{stroke-width:4.65;stroke-dasharray:160 999}
.rs-ee-l10{stroke-width:4.1;stroke-dasharray:164 999}
.rs-ee-l11{stroke-width:3.55;stroke-dasharray:169 999}
.rs-ee-l12{stroke-width:3;stroke-dasharray:174 999}
.rs-ee-l13{stroke-width:2.45;stroke-dasharray:178 999}
.rs-ee-l14{stroke-width:1.9;stroke-dasharray:183 999}
.rs-ee-l .rs-ee-st{stroke:var(--rs-saddle);stroke-width:1.3;stroke-dasharray:181 999}
.rs-ee-l .rs-ee-s2{stroke:var(--rs-saddle);stroke-width:3;stroke-dasharray:148 999}
.rs-ee-l .rs-ee-ba{stroke:var(--rs-bar);stroke-width:8;stroke-dasharray:0 7 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 999;stroke-linecap:butt}
.rs-ee-l .rs-ee-pa{stroke:var(--rs-pale);stroke-width:4.8;stroke-dasharray:125 999;stroke-linecap:butt}
.rs-ee-l .rs-ee-sa{stroke:var(--rs-saddle);stroke-width:4.8;stroke-dasharray:0 2 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 2 999}
.rs-ee-f{fill:var(--rs-body)}
.rs-ee-sk{fill:var(--rs-skin)}
.rs-ee-bd{fill:none;stroke:var(--rs-band);stroke-width:2.8;stroke-dasharray:4.6 .9}
.rs-ee-tp{fill:none;stroke:var(--rs-pale);stroke-width:4.8}
.rs-ee-ts{stroke:var(--rs-saddle);stroke-dasharray:4.6 3.8;stroke-dashoffset:-3.2}
.rs-ee-eg{fill:var(--rs-egg);stroke:var(--rs-shell);stroke-width:1.9;stroke-linejoin:round}
.rs-ee-dt{fill:none;stroke:var(--rs-shell);stroke-width:1.7;stroke-linecap:round}
.rs-ee-gu{fill:var(--rs-gum)}
.rs-ee-r{stroke-linecap:round;transform-origin:100px 60px;transform:scaleY(0)}
.rs-ee-lp{fill:none;stroke:var(--rs-lip);stroke-width:3.4}
.rs-ee-lg{fill:none;stroke:var(--rs-gum);stroke-width:1.8}
.rs-ee-pl{fill:var(--rs-lip)}
.rs-ee-dk{fill:none;stroke:var(--rs-saddle);stroke-width:2.2}
.rs-ee-lb{fill:none;stroke:var(--rs-bar);stroke-width:1.5}
.rs-ee-ir{fill:var(--rs-iris)}
.rs-ee-pu{fill:var(--rs-pupil)}
.rs-ee-h{transform:translate(30.7px,41.3px) rotate(46deg)}
.rs-ee-w{transform:translateX(-74px)}
.rs-ee-v{transform:scaleX(-1)}
.rs-ee-j{transform-origin:0px 3px}
.rs-ee-g{transform-origin:32px 45px}
.rs-ee-p{transform:translate(-43px,71px)}
.rs-ee-t{fill:none;stroke:var(--rs-tongue);stroke-width:1.2;stroke-linecap:round;transform-origin:13px 3px;transform:scaleX(0)}
.rs-ee-b-eat-egg .rs-ee-l{animation:rs-ee-e-b calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-h{animation:rs-ee-e-h calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-j{animation:rs-ee-e-j calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-w{animation:rs-ee-e-w calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-r{animation:rs-ee-e-r calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-g{animation:rs-ee-e-g calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-e{animation:rs-ee-e-e calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-p{animation:rs-ee-e-p calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-t{animation:rs-ee-e-t calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-eat-egg .rs-ee-l{stroke-dashoffset:-36.6px}
.rs-ee-b-eat-egg .rs-ee-h{transform:translate(49px,43px) rotate(-13deg)}
.rs-ee-b-eat-egg .rs-ee-j{transform:rotate(25deg) scale(.2)}
.rs-ee-b-eat-egg .rs-ee-w{transform:translateX(-47px)}
.rs-ee-b-eat-egg .rs-ee-r{transform:scaleY(.95)}
.rs-ee-b-smell-egg .rs-ee-t{transform:none}
.rs-ee-b-smell-egg .rs-ee-l{stroke-dashoffset:-59px}
.rs-ee-b-smell-egg .rs-ee-h{transform:translate(31.2px,42.7px) rotate(53deg)}
.rs-ee-b-smell-egg .rs-ee-l{animation:rs-ee-s-b calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-smell-egg .rs-ee-h{animation:rs-ee-s-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ee-b-smell-egg .rs-ee-t{animation:rs-ee-s-t calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ee-e-h{0%,7%,99%,100%{transform:translate(30.7px,41.3px) rotate(46deg)}9.5%{transform:translate(29.2px,36.6px) rotate(18deg)}13%,15%{transform:translate(36.9px,49.2px) rotate(-16deg)}18%{transform:translate(43px,46px) rotate(-20deg)}21%{transform:translate(43px,46px) rotate(-12deg)}24%{transform:translate(49px,43px) rotate(-5deg)}27%{transform:translate(49px,43px) rotate(-13deg)}30%{transform:translate(55px,44px) rotate(2deg)}33%{transform:translate(55px,44px) rotate(10deg)}36%{transform:translate(62px,44px) rotate(19deg)}39%{transform:translate(62px,44px) rotate(11deg)}42%{transform:translate(70px,46px) rotate(31deg)}45%{transform:translate(70px,46px) rotate(39deg)}49%{transform:translate(80px,60.5px) rotate(0)}53%{transform:translate(79px,69.2px) rotate(8deg)}56%{transform:translate(74.1px,68.3px) rotate(1deg)}58%{transform:translate(78px,69px) rotate(10deg)}60%{transform:translate(73.1px,68px) rotate(0)}62%{transform:translate(75.1px,68.5px) rotate(4deg)}65%{transform:translate(79px,69.2px) rotate(6deg);animation-timing-function:ease-in}67%{transform:translate(71.2px,67.5px) rotate(14deg);animation-timing-function:linear}69%{transform:translate(58px,63px) rotate(26deg);animation-timing-function:linear}71%{transform:translate(43.3px,56.6px) rotate(36deg);animation-timing-function:linear}73%{transform:translate(32.6px,46.5px) rotate(48deg);animation-timing-function:ease-out}75%{transform:translate(29.2px,36.6px) rotate(24deg)}78%{transform:translate(29.2px,36.6px) rotate(30deg)}82%{transform:translate(29.2px,36.6px) rotate(28deg)}86%{transform:translate(27.8px,32.8px) rotate(16deg)}94%{transform:translate(31.7px,44.2px) rotate(35deg)}}
@keyframes rs-ee-e-b{0%,7%,99%,100%{stroke-dashoffset:-60.5px}9.5%,75%,82%{stroke-dashoffset:-65.5px}13%,15%,18%{stroke-dashoffset:-50.1px}21%,24%{stroke-dashoffset:-43.5px}27%,30%{stroke-dashoffset:-36.6px}33%,36%{stroke-dashoffset:-30px}39%,42%{stroke-dashoffset:-23.6px}45%{stroke-dashoffset:-17.2px}49%{stroke-dashoffset:-13px}53%{stroke-dashoffset:-2px}56%{stroke-dashoffset:-7px}58%{stroke-dashoffset:-3px}60%{stroke-dashoffset:-8px}62%{stroke-dashoffset:-6px}65%{stroke-dashoffset:-2px;animation-timing-function:ease-in}67%{stroke-dashoffset:-10px;animation-timing-function:linear}69%{stroke-dashoffset:-24px;animation-timing-function:linear}71%{stroke-dashoffset:-40px;animation-timing-function:linear}73%{stroke-dashoffset:-55px;animation-timing-function:ease-out}86%{stroke-dashoffset:-69.5px}94%{stroke-dashoffset:-57.5px}}
@keyframes rs-ee-e-g{0%,49%,90.01%,100%{transform:translate(0,0) rotate(0) scale(1,1)}53%{transform:translate(-2px,-5px) rotate(13deg) scale(1,1)}56%{transform:translate(-2px,-5px) rotate(15deg) scale(.96,.96)}58%{transform:translate(-2px,-4px) rotate(16deg) scale(1,.98)}60%{transform:translate(-1px,-1px) rotate(20deg) scale(.98,.66)}62%{transform:translate(-1px,-1px) rotate(20deg) scale(.96,.72)}65%{transform:translate(0,0) rotate(26deg) scale(.94,.36)}67%{transform:translate(3px,9px) rotate(5deg) scale(.64,.36);animation-timing-function:linear}69%{transform:translate(-2px,4px) rotate(8deg) scale(.5,.38);animation-timing-function:linear}71%{transform:translate(-4px,-9px) rotate(41deg) scale(.42,.38);animation-timing-function:linear}73%{transform:translate(-4px,-17px) rotate(53deg) scale(.32,.34);animation-timing-function:linear}75%,77%{transform:translate(-8px,-23px) rotate(42deg) scale(.28,.32)}80%{transform:translate(-4px,-17px) rotate(51deg) scale(.2,.25)}80.01%,90%{transform:translate(-3px,-10px) rotate(51deg) scale(0,0)}}
@keyframes rs-ee-e-w{0%,13%,90.01%,100%{transform:translateX(-74px)}13.01%,15%,18%{transform:translateX(-59px)}21%,24%{transform:translateX(-53px)}27%,30%{transform:translateX(-47px)}33%,36%{transform:translateX(-41px)}39%,42%{transform:translateX(-35px)}45%{transform:translateX(-29px)}47%{transform:translateX(-22px)}49%,90%{transform:translateX(-14px)}}
@keyframes rs-ee-e-r{0%,13%,49%,90%,90.01%,100%{transform:scaleY(0)}13.01%,15%,18%{transform:scaleY(.68)}21%,24%{transform:scaleY(.84)}27%,30%{transform:scaleY(.95)}33%,36%{transform:scaleY(1)}39%,42%{transform:scaleY(.98)}45%{transform:scaleY(.87)}47%{transform:scaleY(.61)}}
@keyframes rs-ee-e-j{0%,7%,49%,72.5%,85%,100%{transform:rotate(0) scale(1)}9.5%{transform:rotate(62deg) scale(1)}13%{transform:rotate(105deg) scale(1)}13.01%,46%{transform:rotate(25deg) scale(.2)}47%{transform:rotate(40deg) scale(.2)}48%{transform:rotate(34deg) scale(1)}75.5%,81%{transform:rotate(64deg) scale(1)}}
@keyframes rs-ee-e-e{0%,49%,100%{transform:translateX(0)}49.01%,86%{transform:translateX(95px)}}
@keyframes rs-ee-e-p{0%,75.5%,100%{transform:translate(-43px,71px) rotate(0) scaleX(1)}75.51%{transform:translate(29.4px,40.3px) rotate(60deg) scaleX(.3);animation-timing-function:ease-in}80%{transform:translate(38.4px,55.9px) rotate(60deg) scaleX(1);animation-timing-function:ease-in}82.5%{transform:translate(52px,71px) rotate(-5deg) scaleX(1)}83.6%{transform:translate(52px,71px) rotate(3deg) scaleX(1)}86%{transform:translate(52px,71px) rotate(0) scaleX(1)}}
@keyframes rs-ee-e-t{0%,1%,5.4%,100%{transform:rotate(-8deg) scaleX(0)}2.4%{transform:rotate(-8deg) scaleX(1)}4%{transform:rotate(9deg) scaleX(1)}}
@keyframes rs-ee-s-h{0%,99%,100%{transform:translate(30.7px,41.3px) rotate(46deg)}10%{transform:translate(31.2px,42.7px) rotate(53deg)}24%{transform:translate(31.2px,42.7px) rotate(47deg)}32%{transform:translate(29.2px,36.6px) rotate(28deg)}44%{transform:translate(29.2px,36.6px) rotate(34deg)}58%{transform:translate(25.9px,29.3px) rotate(26deg)}70%{transform:translate(25.9px,29.3px) rotate(10deg)}84%{transform:translate(25.9px,29.3px) rotate(22deg)}}
@keyframes rs-ee-s-b{0%,99%,100%{stroke-dashoffset:-60.5px}10%,24%{stroke-dashoffset:-59px}32%,44%{stroke-dashoffset:-65.5px}58%,84%{stroke-dashoffset:-73.5px}}
@keyframes rs-ee-s-t{0%,13%,20%,34%,41%,61%,68%,74%,81%,100%{transform:rotate(-8deg) scaleX(0)}15%,36%,63%,76%{transform:rotate(-8deg) scaleX(1)}18%,39%,66%,79%{transform:rotate(9deg) scaleX(1)}}
`;

const BODY =
  "M81 69.5C70 68 61 64.5 52 60.5C43 56.5 35.5 54 32 45C28.6 36 27.6 26 19.6 26C11 26 7.6 37 7.6 53C7.6 72 14 82.4 30 82.4C46 82.4 58 80.4 72 81.2C87 82 94 77 94 66C94 60 92.5 56 90 52C87.6 48.2 86.4 46.4 84.6 45";
const ENV =
  "M36.6 43.4C40 48 48 41 60 41C72 41 79 49 84 56V64.5C79 72 72 79 60 79C46 79 33 67 27.9 47.4C27.8 45 35 41.6 36.6 43.4Z";

// The inner svg clips the skin over the egg to what the mouth has passed. "w" moves the clip with the rim of the mouth;
// inside it, the same motion between two mirrors ("v") moves the skin back, so that only the edge travels. No clipPath,
// so no id. The first path of the rim ("r") is the nape: it fills the step between the skin and the back of the head.
const ART = (
  <>
    <g className="rs-ee-e">
      <path
        className="rs-ee-eg"
        d="M38.8 60C38.8 53.4 49 44.5 60.4 44.5C71.4 44.5 77.5 51.6 77.5 60C77.5 68.4 71.4 75.5 60.4 75.5C49 75.5 38.8 66.6 38.8 60Z"
      />
      <path
        className="rs-ee-dt"
        d="M66 51.4l1.2 .4M71.4 60h.1M70 65l-.6 1.4M54.4 55.2h.1M49.6 58.4l.4 1.2M53.4 68.4l1.4 .4M64 69.6h.1M62 58.6l1 .8M46.4 64.4h.1M72.6 54.6l.4 .8M57 61.6h.1"
      />
    </g>
    <g className="rs-ee-p">
      <path
        className="rs-ee-eg"
        d="M-16 -1.4C-15.4 3.4 -8 5.2 0 5.2C8 5.2 15.6 4 16 -.4L12.4 -3.4L9 -1.4L4.6 -5L.6 -2.2L-4 -5.2L-7.8 -2.2L-12 -4.4Z"
      />
      <path
        className="rs-ee-dt"
        d="M-11 .6l.8 .4M-6 2h.1M-1.4 .4l1 .6M4 2.4h.1M8 1l1 -.4M12 .4h.1"
      />
    </g>
    <g className="rs-ee-l">
      <path className="rs-ee-l14" d={BODY} />
      <path className="rs-ee-l13" d={BODY} />
      <path className="rs-ee-l12" d={BODY} />
      <path className="rs-ee-l11" d={BODY} />
      <path className="rs-ee-l10" d={BODY} />
      <path className="rs-ee-l9" d={BODY} />
      <path className="rs-ee-l8" d={BODY} />
      <path className="rs-ee-l7" d={BODY} />
      <path className="rs-ee-l6" d={BODY} />
      <path className="rs-ee-l5" d={BODY} />
      <path className="rs-ee-l4" d={BODY} />
      <path className="rs-ee-l3" d={BODY} />
      <path className="rs-ee-l2" d={BODY} />
      <path className="rs-ee-l1" d={BODY} />
      <path className="rs-ee-l0" d={BODY} />
      <path className="rs-ee-ba" d={BODY} />
      <path className="rs-ee-st" d={BODY} />
      <path className="rs-ee-s2" d={BODY} />
      <path className="rs-ee-pa" d={BODY} />
      <path className="rs-ee-sa" d={BODY} />
    </g>
    <g className="rs-ee-g">
      <g className="rs-ee-w">
        <svg width="100" height="100">
          <g className="rs-ee-v">
            <g className="rs-ee-w">
              <g className="rs-ee-v">
                <path className="rs-ee-sk" d={ENV} />
                <path
                  className="rs-ee-bd"
                  d="M38.4 49.6C37 53.4 35.4 57 34 60.6M46 46.6C43.6 54 43.4 63 45 71M53.4 45.4C51 55 51 66 52.6 75.4M61.4 45.2C59.4 55 59.4 67 61 76.4M69.4 47.2C68 56 68 66 69.2 74M77 52.6C76.4 58 76.4 63 77 68.4"
                />
                <path
                  className="rs-ee-tp"
                  d="M31.6 44C37 51 46 43.8 59 43.8C69 43.8 76 48.6 83 58"
                />
                <path
                  className="rs-ee-tp rs-ee-ts"
                  d="M31.6 44C37 51 46 43.8 59 43.8C69 43.8 76 48.6 83 58"
                />
              </g>
            </g>
          </g>
        </svg>
        <g className="rs-ee-r">
          <path className="rs-ee-f" d="M89 44Q95 40 101 39L107 44Z" />
          <path className="rs-ee-sk" d="M100 42L103.6 42C99.2 52 99.2 68 103.6 78L100 78Z" />
          <path className="rs-ee-lp" d="M103 42.4C99 52 98.4 68 101.4 78.4" />
          <path className="rs-ee-lg" d="M105 44C101.4 52 100.8 68 103.8 77" />
        </g>
      </g>
    </g>
    <g className="rs-ee-h">
      <path className="rs-ee-t" d="M13.2 3.3H20.5L23.8 1.5M20.5 3.3L23.8 5.5" />
      <g className="rs-ee-j">
        <path
          className="rs-ee-pl"
          d="M-3.3 2.6L14.3 3.2C14.6 6 12.4 7.8 8 7.8C2 7.8 -3.3 6.8 -4 4.8Z"
        />
        <path className="rs-ee-gu" d="M0 3.4L12 5C13.2 5 13.7 4.4 13.8 3.2L11.4 3Q4 1 -2 -5.4Z" />
      </g>
    </g>
    <g className="rs-ee-h">
      <path
        className="rs-ee-f"
        d="M-2.6 -6.4C2 -7.4 7.7 -8.2 11.9 -5.4C16.1 -2.8 17.2 1.5 15 3.7C9.9 4.6 4.4 4.4 0 3.7L-2.6 4.8C-6 5.2 -8.4 3 -8.4 .2C-8.2 -3 -6 -5.6 -2.6 -6.4Z"
      />
      <path
        className="rs-ee-pl"
        d="M15 3.7C9.9 4.6 4.4 4.4 0 3.7L1.1 1.3C5.5 2.4 11 2.4 16.2 1.1Z"
      />
      <path className="rs-ee-lb" d="M5.3 .7L4 3.3M10 .2L11 3.3" />
      <path
        className="rs-ee-dk"
        d="M.4 -5.6C-.6 -3.8 -2.2 -1.8 -4.4 -.4M-3.8 -4.8C-4.6 -2.8 -5.8 -1 -7.6 .2"
      />
      <circle className="rs-ee-ir" cx="7.3" cy="-2.4" r="3.7" />
      <ellipse className="rs-ee-pu" cx="7.7" cy="-2.4" rx="1.9" ry="3" />
      <circle className="rs-ee-ir" cx="8.7" cy="-3.7" r=".9" />
    </g>
  </>
);

/** Rhombic egg-eater spinner. */
export function EggEatingSnakeSpinner(
  props: AnimalSpinnerProps<EggEatingSnakeMorph, EggEatingSnakeBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="egg-eating-snake"
      prefix="ee"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
