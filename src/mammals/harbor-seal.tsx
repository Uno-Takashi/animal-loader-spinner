import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Harbor seal (Phoca vitulina). Spec: specs/117-harbor-seal/spec.md
//
// Seen from the side, the head on the right and turned a little toward the viewer, so that both eyes show.
// Behaviors: banana-pose (it rests on a rock, a wave comes in, head and hind flippers go up, it rocks on its belly and
// sinks back as the water falls) / bottling (it sleeps upright, only the head above the surface, and lifts its face for
// a breath) / crawl (a hump runs forward from the loin to the neck; the foreflipper lies on the flank).
// Morphs: light (dark spots with a pale ring) / dark (pale rings on a dark coat).

/** Species metadata. */
export const HARBOR_SEAL_INFO = {
  id: "harbor-seal",
  group: "mammals",
  nameJa: "ゼニガタアザラシ",
  nameEn: "Harbor seal",
  scientificName: "Phoca vitulina",
  behaviors: [
    {
      id: "banana-pose",
      nameJa: "バナナのポーズ",
      nameEn: "Banana pose",
      descriptionJa:
        "岩の上で休んでいて波をかぶると、頭と後ろひれを持ち上げ、バナナのように反る。岩についているのはおなかだけ。",
      descriptionEn:
        "Splashed by a wave while it rests on a rock, it lifts its head and hind flippers and curves like a banana. Only its belly touches the rock.",
      cycleSeconds: 6,
    },
    {
      id: "bottling",
      nameJa: "縦に浮いて眠る",
      nameEn: "Bottling",
      descriptionJa:
        "体を縦にして水に浮き、頭だけを水面から出して、目を閉じて眠る。鼻の穴は息をするときに開く。",
      descriptionEn:
        "Sleeps floating upright in the water, with its eyes closed and only its head above the surface. Its nostrils open when it breathes.",
      cycleSeconds: 6,
    },
    {
      id: "crawl",
      nameJa: "おなかではって進む",
      nameEn: "Belly crawl",
      descriptionJa:
        "後ろひれを体の下に入れて歩くことができないので、陸ではおなかを波打たせ、芋虫のようにはって進む。",
      descriptionEn:
        "It cannot walk on its hind flippers, because they do not turn under its body. On land it humps along on its belly like a caterpillar.",
      cycleSeconds: 2,
    },
  ],
  morphs: [
    { id: "light", nameJa: "明色型", nameEn: "Light" },
    { id: "dark", nameJa: "暗色型", nameEn: "Dark" },
  ],
  spec: "117-harbor-seal",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HarborSealMorph = (typeof HARBOR_SEAL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HarborSealBehavior = (typeof HARBOR_SEAL_INFO)["behaviors"][number]["id"];

const MORPHS = ["light", "dark"] as const;
const BEHAVIORS = ["banana-pose", "bottling", "crawl"] as const;

// far: the hind flipper of the far side, and the foreflipper, which is darker than the body so that it is seen on the
// pale belly. spot and ring: the middle of a mark and the line around it; the dark coat has no middle of its own.
// line: toes, claws, lids and mouth. foam: the surface of the water, the crest of the wave and the drops.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "far"
  | "spot"
  | "ring"
  | "line"
  | "muzzle"
  | "eye"
  | "shine"
  | "whisker"
  | "rock"
  | "water"
  | "foam"
> = {
  color: {
    body: "#a0a8ac",
    belly: "#c8cdcb",
    far: "#7b858c",
    spot: "#566068",
    ring: "#b5bbbd",
    line: "#5b646b",
    muzzle: "#dcdeda",
    eye: "#23272b",
    shine: "#ffffff",
    whisker: "var(--rs-line)",
    rock: "#8d837a",
    water: "#7fbcd6",
    foam: "#c3e2ee",
  },
  mono: {
    body: "ink",
    belly: "ink",
    far: "ink",
    spot: "paper",
    ring: "ink",
    line: "paper",
    muzzle: "ink",
    eye: "paper",
    shine: "ink",
    whisker: "ink",
    rock: "ink",
    water: "ink",
    foam: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    dark: {
      color: {
        body: "#5f5b58",
        belly: "#79736c",
        far: "#4a474c",
        spot: "var(--rs-body)",
        ring: "#c9c3b4",
        line: "#39363a",
        muzzle: "#8f887d",
        eye: "#17181a",
        whisker: "#cfc8b9",
      },
      mono: { spot: "ink", ring: "paper" },
    },
  },
};

// The artwork is drawn in the held pose: without motion the seal lies like that on its rock.
// The body is a chain cut from one outline: chest (f0), neck (f1) and head (h) in front of the trunk, loin (r0), rump
// (r1) and hind flippers (t, tf) behind it. The joints lie on the line between back and belly, so that the pale
// belly stays in one piece; an arc of each piece runs on under the next and fills the back when the body stretches.
// The trunk (w) rolls: it turns about the middle of the round belly and moves by the arc it has turned, so that the
// belly neither leaves the rock nor slides on it.
// Water: a slab (up) at the height of its surface (lv), once behind the seal and once, half clear (veil), in front of it.
// The inner <svg> cuts the surface and the wave off at the edges of the water.
// The rules without a variant are the mono look, where lines stand for the water and the rock; color fills them in. The
// line of the rock runs from the middle of its top to both sides, and its dash (shore) ends where the water begins.
const CSS = `
.rs-hs-bo{fill:var(--rs-body)}
.rs-hs-be{fill:var(--rs-belly)}
.rs-hs-fa{fill:var(--rs-far)}
.rs-hs-ln,.rs-hs-wh,.rs-hs-top,.rs-hs-dr,.rs-hs-cr,.rs-hs-gr{fill:none;stroke-linecap:round}
.rs-hs-ln{stroke:var(--rs-line);stroke-width:.9}
.rs-hs-sp{fill:var(--rs-spot);stroke:var(--rs-ring)}
.rs-hs-wh{stroke:var(--rs-whisker);stroke-width:.8}
.rs-hs-mu{fill:var(--rs-muzzle)}
.rs-hs-ey,.rs-hs-no{fill:var(--rs-eye)}
.rs-hs-sh{fill:var(--rs-shine)}
.rs-hs-f0{transform-origin:59.7px 65.5px}
.rs-hs-f1{transform-origin:72.2px 59.4px}
.rs-hs-h{transform-origin:81.2px 47.4px;transform:rotate(-6deg)}
.rs-hs-r0{transform-origin:41.1px 66px}
.rs-hs-r1{transform-origin:28.5px 60.8px}
.rs-hs-t,.rs-hs-tf{transform-origin:16.8px 49.4px}
.rs-hs-p{transform-origin:62px 65px}
.rs-hs-w{transform-origin:50px 41.6px}
.rs-hs-s{transform:translate(7.9px,7.4px) scale(.86)}
.rs-hs-lid{stroke-width:1.3}
.rs-hs-rk{fill:none;stroke:var(--rs-rock);stroke-width:1.8;stroke-dasharray:36 99;stroke-dashoffset:11}
.rs-hs-ff{stroke:var(--rs-line);stroke-width:1.2}
.rs-hs-pool{fill:var(--rs-water);display:none}
.rs-hs-veil{opacity:.36}
.rs-hs-up{transform-origin:50px 92px}
.rs-hs-up,.rs-hs-lv{transform:translateY(-6.5px)}
.rs-hs-top,.rs-hs-dr,.rs-hs-cr{stroke:var(--rs-foam);stroke-width:2.2}
.rs-hs-top{animation:rs-hs-flow calc(2s / var(--rs-speed)) linear infinite}
.rs-hs-cr{transform-origin:78px 86px;transform:translate(36px)}
.rs-hs-dr{transform-origin:79px 86px;transform:scale(0)}
.rs-hs-gr{stroke:var(--rs-rock);stroke-width:2;display:none}
.rs-hs-gn{stroke-dasharray:0 7 0 13;stroke-width:1.6}
[data-variant=color] .rs-hs-pool{display:inline}
[data-variant=color] .rs-hs-cr{fill:var(--rs-water)}
[data-variant=color] .rs-hs-rk{fill:var(--rs-rock);stroke-dasharray:none}
[data-variant=color] .rs-hs-ff{stroke:none}
.rs-hs-b-banana-pose .rs-hs-z{transform:translateY(-7px)}
.rs-hs-b-banana-pose .rs-hs-rk{animation:rs-hs-shore calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-up,.rs-hs-b-banana-pose .rs-hs-lv{animation:rs-hs-level calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-cr{animation:rs-hs-crest calc(6s / var(--rs-speed)) linear infinite}
.rs-hs-b-banana-pose .rs-hs-dr{animation:rs-hs-drops calc(6s / var(--rs-speed)) linear infinite}
.rs-hs-b-banana-pose .rs-hs-w{animation:rs-hs-rock calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-f0,.rs-hs-b-banana-pose .rs-hs-f1{animation:rs-hs-neck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-f1{animation-delay:calc(-5.94s / var(--rs-speed))}
.rs-hs-b-banana-pose .rs-hs-h{animation:rs-hs-head calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-tf,.rs-hs-b-banana-pose .rs-hs-p{animation:rs-hs-spread calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-r0,.rs-hs-b-banana-pose .rs-hs-r1,.rs-hs-b-banana-pose .rs-hs-t{animation:rs-hs-rump calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-banana-pose .rs-hs-r1{animation-delay:calc(-5.92s / var(--rs-speed))}
.rs-hs-b-banana-pose .rs-hs-t{animation-delay:calc(-5.84s / var(--rs-speed))}
.rs-hs-b-banana-pose .rs-hs-ope{animation:rs-hs-wake calc(6s / var(--rs-speed)) linear infinite}
@keyframes rs-hs-flow{100%{transform:translate(-24px)}}
@keyframes rs-hs-shore{0%,11%,86%,100%{stroke-dashoffset:0}26%,62%{stroke-dashoffset:11}}
@keyframes rs-hs-level{0%,11%,86%,100%{transform:translateY(0)}26%,62%{transform:translateY(-6.5px)}}
@keyframes rs-hs-crest{0%,2%{transform:translate(36px)}16%{transform:translate(5px)}21%{transform:translate(-3px) scale(1,.6)}25%,100%{transform:translate(-9px) scale(1.2,0)}}
@keyframes rs-hs-drops{0%,18.5%,34%,100%{transform:scale(0);animation-timing-function:ease-out}23%{transform:translateY(-3px) scale(1);animation-timing-function:ease-in-out}26%{transform:translateY(-4px) scale(1.15);animation-timing-function:ease-in}33.9%{transform:translateY(7px) scale(1.25,.9)}}
@keyframes rs-hs-rock{0%,17%,88%,100%{transform:translate(0) rotate(0)}28%{transform:translate(-1.9px) rotate(-3deg)}39%{transform:translate(1.9px) rotate(3deg)}50%{transform:translate(-1.9px) rotate(-3deg)}61%{transform:translate(1.6px) rotate(2.5deg)}72%{transform:translate(-.6px) rotate(-1deg)}}
@keyframes rs-hs-neck{0%,16%,92%,100%{transform:rotate(25deg)}25%,69%{transform:rotate(0)}46%{transform:rotate(2deg)}}
@keyframes rs-hs-head{0%,16%,92%,100%{transform:rotate(-38deg)}26%,70%{transform:rotate(-6deg)}}
@keyframes rs-hs-rump{0%,18%,92%,100%{transform:rotate(-24deg)}30%,66%{transform:rotate(0)}47%{transform:rotate(-2deg)}}
@keyframes rs-hs-wake{0%,16%,90.01%,100%{opacity:0}16.01%,90%{opacity:1}}
.rs-hs-b-bottling .rs-hs-rk,.rs-hs-b-bottling .rs-hs-dr,.rs-hs-b-bottling .rs-hs-cr,.rs-hs-b-bottling .rs-hs-ope,.rs-hs-b-bottling .rs-hs-h .rs-hs-sp,.rs-hs-b-crawl .rs-hs-sea{display:none}
.rs-hs-b-bottling .rs-hs-s{transform:translate(-5px,74.4px) rotate(-76deg) scale(.77)}
.rs-hs-b-bottling .rs-hs-up{transform:scaleY(9.3)}
.rs-hs-b-bottling .rs-hs-lv{transform:translateY(-58px)}
.rs-hs-b-bottling .rs-hs-f0,.rs-hs-b-bottling .rs-hs-f1{transform:rotate(9deg)}
.rs-hs-b-bottling .rs-hs-h{transform:rotate(46deg);animation:rs-hs-tilt calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-bottling .rs-hs-w{animation:rs-hs-bob calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-bottling .rs-hs-r0,.rs-hs-b-bottling .rs-hs-r1,.rs-hs-b-bottling .rs-hs-t{transform:rotate(-12deg);animation:rs-hs-hang calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-bottling .rs-hs-r1{animation-delay:calc(-2.6s / var(--rs-speed))}
.rs-hs-b-bottling .rs-hs-t{animation-delay:calc(-2.2s / var(--rs-speed))}
.rs-hs-b-bottling .rs-hs-tf{animation:rs-hs-spread calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-bottling .rs-hs-p{transform:translateY(6px) rotate(-78deg);animation:rs-hs-paddle calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-bottling .rs-hs-no{transform:scale(.5,.9);animation:rs-hs-sniff calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hs-bob{0%,100%{transform:translate(-3px)}22%,42%{transform:translate(4px)}62%{transform:translate(-2px)}80%{transform:translate(0)}}
@keyframes rs-hs-tilt{0%,100%{transform:rotate(50deg)}24%,40%{transform:rotate(36deg)}60%{transform:rotate(49deg)}}
@keyframes rs-hs-hang{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(-8deg)}}
@keyframes rs-hs-spread{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-8deg)}}
@keyframes rs-hs-paddle{0%,100%{transform:translateY(6px) rotate(-60deg)}50%{transform:translateY(6px) rotate(-95deg)}}
.rs-hs-b-bottling .rs-hs-fc{transform:translateY(-4.5px);animation:rs-hs-face calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hs-face{0%,18%,48%,100%{transform:translateY(-4.5px)}26%,38%{transform:translateY(-5.7px)}}
@keyframes rs-hs-sniff{0%,18%,48%,100%{transform:scale(.5,.9)}26%,38%{transform:scale(1.3,1.1)}}
.rs-hs-b-crawl .rs-hs-z{transform:translateY(-4px)}
.rs-hs-b-crawl .rs-hs-gr{display:inline}
.rs-hs-b-crawl .rs-hs-gn{animation:rs-hs-pass calc(2s / var(--rs-speed)) linear infinite;animation-delay:calc(-1.94s / var(--rs-speed))}
.rs-hs-b-crawl .rs-hs-w{animation:rs-hs-tip calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-crawl .rs-hs-f0,.rs-hs-b-crawl .rs-hs-f1,.rs-hs-b-crawl .rs-hs-t{transform:rotate(18deg);animation:rs-hs-dip calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.94s / var(--rs-speed))}
.rs-hs-b-crawl .rs-hs-h{transform:rotate(-30deg);animation:rs-hs-nod calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-crawl .rs-hs-r0{transform:rotate(-28deg);animation:rs-hs-hump calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-hs-b-crawl .rs-hs-r0,.rs-hs-b-crawl .rs-hs-t{animation-delay:calc(-.13s / var(--rs-speed))}
.rs-hs-b-crawl .rs-hs-r1{transform:rotate(6deg)}
@keyframes rs-hs-pass{0%{stroke-dashoffset:0;animation-timing-function:ease-in-out}25%,50%{stroke-dashoffset:10;animation-timing-function:ease-in-out}75%,100%{stroke-dashoffset:20}}
@keyframes rs-hs-tip{0%,100%{transform:translate(2.6px,-1.2px) rotate(4deg)}50%{transform:translate(-2.6px) rotate(-4deg)}}
@keyframes rs-hs-dip{0%,100%{transform:rotate(31deg)}50%{transform:rotate(4deg)}}
@keyframes rs-hs-nod{0%,100%{transform:rotate(-52deg)}50%{transform:rotate(-8deg)}}
@keyframes rs-hs-hump{0%,100%{transform:rotate(-49deg)}50%{transform:rotate(-8deg)}}
`;

// A hind flipper, from the ankle down: five toes, the outer two the longest.
const FLIPPER =
  "M-4.2 -2C-4.6 4 -6.4 9 -7 16.4Q-6 19.2 -4 17Q-3 17.4 -1.8 15.4Q0 16.8 1.8 15.4Q3 17.4 4 17Q6 19.2 7 16.4C6.4 9 4.6 4 4.2 -2Z";

const WATER = (
  <>
    <path d="M4 85H96V91Q96 95 90 95H10Q4 95 4 91Z" />
    <path className="rs-hs-up" d="M4 85H96V92H4Z" />
  </>
);

const ART = (
  <g className="rs-hs-z">
    <g className="rs-hs-pool rs-hs-sea">{WATER}</g>
    <path
      className="rs-hs-rk rs-hs-sea"
      d="M50 74.6H39Q31 74.6 25 79L14 87L12 94H50ZM50 74.6H61Q70 74.6 75 79L86 87L88 94H50Z"
    />
    <path className="rs-hs-gr" d="M5 75.7H95" />
    <path className="rs-hs-gr rs-hs-gn" d="M7 79.6H95M12 83H95" />
    <g className="rs-hs-s">
      <g className="rs-hs-w">
        <path
          className="rs-hs-bo"
          d="M56.8 48.4C51.8 49 46.7 49.5 41.7 49.8A16.2 16.2 0 0 0 25.2 63L35.7 75.6C44.8 79.1 55.3 78.9 64.7 76.1L76.7 61.9A17.4 17.4 0 0 0 56.8 48.4Z"
        />
        <path
          className="rs-hs-be"
          d="M69.9 63.3L59.7 65.5C53.7 66.8 47.2 67.1 41.1 66L31.5 64.2L35.7 75.6C44.8 79.1 55.3 78.9 64.7 76.1Z"
        />
        <g className="rs-hs-r0">
          <path
            className="rs-hs-bo"
            d="M41.7 49.8C38.5 49.7 35.1 49.6 31.9 49.2A12.1 12.1 0 0 0 18.3 54.2L21.4 65.4C25.8 70.3 31.5 74.2 37.7 76.3L41.1 66Z"
          />
          <path
            className="rs-hs-be"
            d="M41.6 66.1C37 65.2 32.4 63.3 28.5 60.8L22.2 56.7L21.2 65.5C25.7 70.6 31.7 74.6 38.4 76.7Z"
          />
          <g className="rs-hs-r1">
            <g className="rs-hs-t">
              <g className="rs-hs-tf">
                <path className="rs-hs-fa" transform="translate(17.9 49) rotate(138)" d={FLIPPER} />
              </g>
              <g transform="translate(17.9 49) rotate(156)">
                <path className="rs-hs-bo" d={FLIPPER} />
                <path className="rs-hs-ln" d="M-3 8l-1 6M-1 8v5M1 8v5M3 8l1 6" />
              </g>
            </g>
            <path
              className="rs-hs-bo"
              d="M31.9 49.2C28.2 48 24.8 46.3 21.4 44.3A6.8 6.8 0 0 0 12.8 43.9L12.1 50.2C14.6 56.1 18.1 61.8 22.5 66.5L28.5 60.8Z"
            />
            <path
              className="rs-hs-be"
              d="M28.8 61C24 57.9 20.1 54 16.8 49.4L14.4 46L12.1 50.2C14.6 56.2 18.2 62.1 22.8 66.9Z"
            />
            <path className="rs-hs-sp" d="M25.9 51.5a2.2 1.9 0 1 0 .1 0z" />
          </g>
          <path
            className="rs-hs-sp"
            d="M34.6 52.7a2.2 1.9 0 1 0 .1 0zM37.1 58.7a2.2 1.9 0 1 0 .1 0z"
          />
        </g>
        <path
          className="rs-hs-sp"
          d="M50.7 52.7a2.2 1.9 0 1 0 .1 0zM43.7 52.5a2.2 1.9 0 1 0 .1 0zM46.6 59.5a2.2 1.9 0 1 0 .1 0z"
        />
        <g className="rs-hs-f0">
          <path
            className="rs-hs-bo"
            d="M64 46C61.7 47 59.3 47.8 56.8 48.4L59.7 65.5L62.7 76.7C69.8 74.8 75.3 71.2 80.5 65.9L84.5 49.7A15.7 15.7 0 0 0 64 46Z"
          />
          <path
            className="rs-hs-be"
            d="M79.6 53.6L72.2 59.4C68.3 62.4 64.1 64.6 59.2 65.6L62 77C69.4 75.2 75.2 71.5 80.5 66Z"
          />
          <path
            className="rs-hs-sp"
            d="M56 55.6a2.2 1.9 0 1 0 .1 0zM62.3 51.4a2.2 1.9 0 1 0 .1 0z"
          />
          <g className="rs-hs-f1">
            <path
              className="rs-hs-bo"
              d="M69.9 40.3C68.2 42.3 66.2 44.4 64 46L72.2 59.4L79.5 66.9C82.5 64 85.4 59.4 87 54.6Q88.6 49 87 35.3A13.5 13.5 0 0 0 69.9 40.3Z"
            />
            <path
              className="rs-hs-be"
              d="M84.7 40.1L81.2 47.4C79 52.2 76 56.3 71.9 59.6L79.2 67.2C82.5 64.2 85.6 59.5 87.2 54.8Q89 49.5 87.6 42Z"
            />
            <g className="rs-hs-h">
              <g transform="translate(81.5 40.5)">
                <ellipse className="rs-hs-bo" rx="12.6" ry="12" />
                <path
                  className="rs-hs-sp"
                  d="M-5.9 -8.9a2.2 1.9 0 1 0 .1 0zM-0.9 -10.9a2.2 1.9 0 1 0 .1 0zM-9.3 -4.3a2.2 1.9 0 1 0 .1 0z"
                />
                <g className="rs-hs-fc">
                  <path
                    className="rs-hs-wh"
                    d="M-1.4 5.2L-9.4 6M-1.4 6.6L-8.8 9.4M6.6 5.2L14.6 6M6.6 6.6L14 9.4"
                  />
                  <ellipse className="rs-hs-mu" cx="-.1" cy="5.4" rx="4" ry="3.6" />
                  <ellipse className="rs-hs-mu" cx="5.3" cy="5.4" rx="3.7" ry="3.6" />
                  <path
                    className="rs-hs-ln rs-hs-lid"
                    d="M-4.4 -1.2Q-2.4 1.6 -.4 -1.2M5.2 -1.2Q7.2 1.6 9.2 -1.2"
                  />
                  <g className="rs-hs-ope">
                    <circle className="rs-hs-ey" cx="-2.4" cy="-1.2" r="2.7" />
                    <circle className="rs-hs-ey" cx="7.2" cy="-1.2" r="2.5" />
                    <circle className="rs-hs-sh" cx="-1.8" cy="-1.9" r="1.1" />
                    <circle className="rs-hs-sh" cx="7.7" cy="-1.9" r="1" />
                  </g>
                  <g transform="translate(1.1 2.6) rotate(-36)">
                    <ellipse className="rs-hs-no" rx=".9" ry="1.8" />
                  </g>
                  <g transform="translate(4.1 2.6) rotate(36)">
                    <ellipse className="rs-hs-no" rx=".9" ry="1.8" />
                  </g>
                  <path
                    className="rs-hs-ln"
                    d="M2.6 4.2V6.2Q1.2 8.2 -1 7.4M2.6 6.2Q4 8.2 6.1 7.4"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
        <g className="rs-hs-p">
          <g transform="translate(62 65) rotate(-4)">
            <path
              className="rs-hs-fa rs-hs-ff"
              d="M3 -3.4C-3 -4.6 -10 -2.4 -14.6 1.4Q-16.2 3 -14.8 4.4Q-15.2 6.2 -13.4 6.4Q-13 8 -11.2 7.8Q-10.2 9.2 -8.6 8.4Q-7 9 -5.6 8C-2 7.6 3 6.4 4.6 2.4C5.4 0 5 -3 3 -3.4Z"
            />
            <path
              className="rs-hs-ln"
              d="M-13 2.6l-3 1M-12.4 4.2l-3 2M-11 5.4l-2 3M-9 6.2l-1 3M-7 6.4v3"
            />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-hs-pool rs-hs-veil rs-hs-sea">{WATER}</g>
    <svg className="rs-hs-sea" x="4" width="92" height="100" viewBox="4 0 92 100">
      <g className="rs-hs-lv">
        <path
          className="rs-hs-cr"
          d="M94 86C86 86 85 77.6 78 76.6C79.4 80 77 81.4 74 80.6C71.4 84 68 86 62 86"
        />
        <path
          className="rs-hs-dr"
          d="M77.6 80l-2 -3.8M81 77.2l-.5 -4.4M85 77.8l1.6 -4.2M88.2 80.6l3 -3"
        />
        <path
          className="rs-hs-top"
          d="M0 85q6 1.8 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"
        />
      </g>
    </svg>
  </g>
);

/** Spinner of a harbor seal. */
export function HarborSealSpinner(props: AnimalSpinnerProps<HarborSealMorph, HarborSealBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="harbor-seal"
      prefix="hs"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
