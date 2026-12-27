import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Domestic pig (Sus domesticus), a Large White. Spec: specs/105-pig/spec.md
//
// Seen from the side, facing left, on a patch of mud.
// Behaviors: wallow (it wriggles on its belly in the mud, sits up and shakes its head, then lifts the rump, stands,
// kneels and lies again) / root (the snout pushes through the ground, the tail hangs and swings).
// The mud on legs, belly and chin stays on in every pose, so nothing has to become clean. One morph: the breed has one
// color.

/** Species metadata. */
export const PIG_INFO = {
  id: "pig",
  group: "mammals",
  nameJa: "ブタ（大ヨークシャー）",
  nameEn: "Pig (Large White)",
  scientificName: "Sus domesticus",
  behaviors: [
    {
      id: "wallow",
      nameJa: "泥浴び",
      nameEn: "Wallowing",
      descriptionJa:
        "前足のひざから泥に入り、腹ばいになって体を前後にゆする。起き上がると頭を振る。汗をほとんどかかないので、泥で体を冷やす。",
      descriptionEn:
        "Goes into the mud knees first, lies down on its belly and wriggles back and forth. When it gets up, it shakes its head. It hardly sweats and cools itself in the mud.",
      cycleSeconds: 6,
    },
    {
      id: "root",
      nameJa: "鼻で土を掘る",
      nameEn: "Rooting",
      descriptionJa: "平らな鼻先で土を掘り返し、食べ物を探す。しっぽは垂れている。",
      descriptionEn:
        "Turns over the ground with its flat snout to look for food. Its tail hangs down.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "105-pig",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PigMorph = (typeof PIG_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PigBehavior = (typeof PIG_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["wallow", "root"] as const;

// far: the ear of the far side. mud: what sticks to the pig, and the clods. mire: the ground it lies in.
const PALETTE: Palette<
  "body" | "far" | "pink" | "line" | "eye" | "glint" | "mud" | "mire" | "hoof"
> = {
  color: {
    body: "#f3a7a9",
    far: "#dc8a90",
    pink: "#e47d86",
    line: "#c8656f",
    eye: "#3b2328",
    glint: "#ffffff",
    mud: "#74503a",
    mire: "#93705a",
    hoof: "#4a3933",
  },
  mono: {
    body: "ink",
    far: "ink",
    pink: "paper",
    line: "paper",
    eye: "paper",
    glint: "ink",
    mud: "ink",
    mire: "ink",
    hoof: "ink",
  },
  primary: "body",
  secondary: "pink",
};

const CSS = `
.rs-pg-body{fill:var(--rs-body)}
.rs-pg-far{fill:var(--rs-far)}
.rs-pg-pink{fill:var(--rs-pink);transform-origin:32px 34px;transform:scale(.5,.85)}
[data-variant=color] .rs-pg-pink{transform:none}
.rs-pg-mud{fill:var(--rs-mud)}
.rs-pg-disc{fill:var(--rs-body)}
[data-variant=color] .rs-pg-disc{fill:var(--rs-pink)}
.rs-pg-fold{fill:var(--rs-line)}
.rs-pg-hole,.rs-pg-eye{fill:var(--rs-eye)}
.rs-pg-glint{fill:var(--rs-glint)}
.rs-pg-line,.rs-pg-tail,.rs-pg-lid{fill:none;stroke:var(--rs-line);stroke-width:1.9;stroke-linecap:round}
.rs-pg-tail{stroke:var(--rs-body);stroke-width:2.8;transform-origin:84px 41px}
.rs-pg-lid{stroke:var(--rs-eye)}
.rs-pg-leg{stroke:var(--rs-mud);stroke-width:7;stroke-linecap:round}
.rs-pg-hoof{fill:var(--rs-hoof)}
.rs-pg-mire{fill:var(--rs-mire)}
.rs-pg-pool,.rs-pg-mouth,.rs-pg-shut{opacity:0}
[data-variant=color] .rs-pg-pool,[data-variant=color] .rs-pg-mouth{opacity:1}
.rs-pg-trunk{transform-origin:72px 52px}
.rs-pg-head{transform-origin:36px 48px}
.rs-pg-ear{transform-origin:33px 35px}
.rs-pg-ear2{transform-origin:25px 34px}
.rs-pg-arm{transform-origin:40px 60px}
.rs-pg-shin{transform-origin:40px 76px}
.rs-pg-ham{transform-origin:74px 56px}
.rs-pg-shank{transform-origin:74px 70px}
.rs-pg-bank{transform-origin:50px 86px;transform:skewX(-24deg)}
.rs-pg-fall,.rs-pg-pile{transform:translateY(28px)}
.rs-pg-b-wallow .rs-pg-trunk{transform:translate(-3px,20px) rotate(5deg);animation:rs-pg-roll calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-head{transform:rotate(3deg);animation:rs-pg-nod calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-ear{animation:rs-pg-flop calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-ear2{animation-delay:calc(-5.88s / var(--rs-speed))}
.rs-pg-b-wallow .rs-pg-curl{animation:rs-pg-flick calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-shut{animation:rs-pg-shut calc(6s / var(--rs-speed)) linear infinite}
.rs-pg-b-wallow .rs-pg-arm{transform:rotate(35deg);animation:rs-pg-arm calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-shin{transform:rotate(-125deg);animation:rs-pg-shin calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-farside .rs-pg-arm{animation:rs-pg-arm2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-farside .rs-pg-shin{animation:rs-pg-shin2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-ham{transform:rotate(-26deg);animation:rs-pg-ham calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-shank{transform:rotate(113deg);animation:rs-pg-shank calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-pile{transform:none;animation:rs-pg-swell calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-splash{animation:rs-pg-splash calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-rear{animation-delay:calc(-5.52s / var(--rs-speed))}
.rs-pg-b-wallow .rs-pg-bank{animation:rs-pg-slosh calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-fall{animation:rs-pg-fleck calc(6s / var(--rs-speed)) ease-in infinite}
.rs-pg-b-wallow .rs-pg-drip{animation:rs-pg-drip calc(6s / var(--rs-speed)) ease-in infinite}
.rs-pg-b-root .rs-pg-trunk{transform:translate(3px,-3.5px) rotate(-6deg);animation:rs-pg-lean calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-head{transform:translate(-6px,6px) rotate(-30deg);animation:rs-pg-dig calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-ear{transform:rotate(12deg);animation:rs-pg-prick calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-arm{transform:rotate(46deg);animation:rs-pg-arm3 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-shin{transform:rotate(-46deg);animation:rs-pg-shin3 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-ham{transform:rotate(-4deg);animation:rs-pg-ham3 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-shank{transform:rotate(14.5deg);animation:rs-pg-shank3 calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-hang{animation:rs-pg-swing calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-wallow .rs-pg-hang,.rs-pg-b-root .rs-pg-curl{opacity:0}
.rs-pg-b-root .rs-pg-bank{transform:translateY(-1px) scaleY(.5)}
.rs-pg-b-root .rs-pg-front{transform:translateX(1.5px);animation:rs-pg-heap calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-pg-b-root .rs-pg-fall{animation:rs-pg-toss calc(3s / var(--rs-speed)) ease-in infinite}
@keyframes rs-pg-roll{0%,15%,31%,100%{transform:translate(5px,21px) rotate(-3deg)}8%,23%{transform:translate(-2.8px,20px) rotate(5deg)}39%{transform:translate(2px,18.6px) rotate(32deg)}52%{animation-timing-function:ease-in;transform:translate(2px,18.6px) rotate(32deg)}57%{animation-timing-function:ease-out;transform:translate(0px,12px) rotate(8deg)}62%,64%{transform:translate(-1px,3px) rotate(-13deg)}72%,75%{transform:translate(0px,0px) rotate(0deg)}79%{transform:translate(-3px,2px) rotate(-10deg)}82%{animation-timing-function:ease-in;transform:translate(-3px,2px) rotate(-10deg)}85%{animation-timing-function:ease-out;transform:translate(-2px,2.5px) rotate(-17deg)}88%,94%{transform:translate(-1px,3px) rotate(-26deg)}99%{transform:translate(5px,22px) rotate(-2deg)}}
@keyframes rs-pg-nod{0%,15%,31%{transform:rotate(1deg)}8%,23%{transform:rotate(3deg)}39%,43%,47%{transform:rotate(-23deg)}41%,45%,49%{transform:rotate(-28deg)}52%{transform:rotate(-25deg)}62%{transform:rotate(0deg)}73%{transform:rotate(-6deg)}78.5%,82%{transform:rotate(-26deg)}88%,94%{transform:rotate(22deg)}99%,100%{transform:rotate(1deg)}}
@keyframes rs-pg-flop{0%,33%,54%,74%,95%,100%{transform:rotate(0deg)}4%,19%,37%{transform:rotate(12deg)}12%,27%,99%{transform:rotate(-10deg)}41%,45%,49%{transform:rotate(26deg)}43%,47%,51%{transform:rotate(-24deg)}}
@keyframes rs-pg-flick{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-16deg)}}
@keyframes rs-pg-shut{0%,3%,33%,39%,53%,100%{opacity:0}3.01%,32.99%,39.01%,52.99%{opacity:1}}
@keyframes rs-pg-arm{0%,31%,99%,100%{transform:rotate(35deg)}39%{transform:rotate(-26deg)}52%{animation-timing-function:ease-in;transform:rotate(-26deg)}57%{animation-timing-function:ease-out;transform:rotate(26deg)}62%,64%{transform:rotate(59deg)}72%,75%{transform:rotate(1deg)}79%{transform:rotate(43deg)}82%{animation-timing-function:ease-in;transform:rotate(43deg)}85%{animation-timing-function:ease-out;transform:rotate(42deg)}88%,94%{transform:rotate(71deg)}}
@keyframes rs-pg-shin{0%,31%,99%,100%{transform:rotate(-125deg)}39%,72%,75%{transform:rotate(0deg)}52%{animation-timing-function:ease-in;transform:rotate(0deg)}57%{animation-timing-function:ease-out;transform:rotate(-84deg)}62%,64%{transform:rotate(-98deg)}79%{transform:rotate(-83deg)}82%{animation-timing-function:ease-in;transform:rotate(-83deg)}85%{animation-timing-function:ease-out;transform:rotate(-111deg)}88%,94%{transform:rotate(-131deg)}}
@keyframes rs-pg-arm2{0%,31%,99%,100%{transform:rotate(35deg)}39%{transform:rotate(-35deg)}52%{animation-timing-function:ease-in;transform:rotate(-35deg)}57%{animation-timing-function:ease-out;transform:rotate(21deg)}62%,64%{transform:rotate(50deg)}72%,75%{transform:rotate(2deg)}79%{transform:rotate(34deg)}82%{animation-timing-function:ease-in;transform:rotate(34deg)}85%{animation-timing-function:ease-out;transform:rotate(56deg)}88%,94%{transform:rotate(64deg)}}
@keyframes rs-pg-shin2{0%,31%,99%,100%{transform:rotate(-125deg)}39%{transform:rotate(1deg)}52%{animation-timing-function:ease-in;transform:rotate(1deg)}57%{animation-timing-function:ease-out;transform:rotate(-94deg)}62%,64%{transform:rotate(-93deg)}72%,75%{transform:rotate(-15deg)}79%{transform:rotate(-78deg)}82%{animation-timing-function:ease-in;transform:rotate(-78deg)}85%{animation-timing-function:ease-out;transform:rotate(-98deg)}88%,94%{transform:rotate(-124deg)}}
@keyframes rs-pg-ham{0%,31%,99%,100%{transform:rotate(-26deg)}39%{transform:rotate(-75deg)}52%{animation-timing-function:ease-in;transform:rotate(-75deg)}57%{animation-timing-function:ease-out;transform:rotate(-70deg)}62%,64%{transform:rotate(-10deg)}72%,75%{transform:rotate(0deg)}79%{transform:rotate(-11deg)}82%{animation-timing-function:ease-in;transform:rotate(-11deg)}85%{animation-timing-function:ease-out;transform:rotate(-3deg)}88%,94%{transform:rotate(9deg)}}
@keyframes rs-pg-shank{0%,31%,99%,100%{transform:rotate(113deg)}39%{transform:rotate(114deg)}52%{animation-timing-function:ease-in;transform:rotate(114deg)}57%{animation-timing-function:ease-out;transform:rotate(103deg)}62%,64%{transform:rotate(41deg)}72%,75%{transform:rotate(0deg)}79%{transform:rotate(29deg)}82%{animation-timing-function:ease-in;transform:rotate(29deg)}85%{animation-timing-function:ease-out;transform:rotate(32deg)}88%,94%{transform:rotate(32deg)}}
@keyframes rs-pg-swell{0%,15%,30%,86%,96%,100%{transform:translateY(8px)}8%,23%,91%{transform:translateY(0px)}}
@keyframes rs-pg-splash{0%,86%,96%,100%{transform:translateY(0px)}91%{transform:translateY(-15px)}}
@keyframes rs-pg-slosh{0%,15%,31%,100%{transform:skewX(24deg)}8%,23%{transform:skewX(-24deg)}39%,88%{transform:skewX(0deg)}}
@keyframes rs-pg-fleck{0%,42%,47%,52%,100%{transform:translateY(28px)}42.01%,47.01%{transform:translateY(0px)}}
@keyframes rs-pg-drip{0%,59%,69.01%,100%{transform:translateY(0px)}69%{transform:translateY(32px)}}
@keyframes rs-pg-lean{0%,33%,50%,100%{transform:translate(4px,-3.5px) rotate(-6deg)}18%{transform:translate(3px,-3.5px) rotate(-6deg)}72%{transform:translate(1.8px,-3.5px) rotate(-6deg)}}
@keyframes rs-pg-arm3{0%,33%,50%,100%{transform:rotate(46.2deg)}18%{transform:rotate(46.3deg)}72%{transform:rotate(45.8deg)}}
@keyframes rs-pg-shin3{0%,33%,50%,100%{transform:rotate(-37deg)}18%{transform:rotate(-41.9deg)}72%{transform:rotate(-46.7deg)}}
@keyframes rs-pg-ham3{0%,33%,50%,100%{transform:rotate(-2.4deg)}18%{transform:rotate(-4deg)}72%{transform:rotate(-5.1deg)}}
@keyframes rs-pg-shank3{0%,33%,50%,100%{transform:rotate(15deg)}18%{transform:rotate(14.5deg)}72%{transform:rotate(12.7deg)}}
@keyframes rs-pg-dig{0%,33%,100%{transform:translate(-4px,6px) rotate(-40deg)}18%{transform:translate(-6px,6px) rotate(-29deg)}50%{transform:translate(-4px,7px) rotate(-43deg)}72%{transform:translate(-6px,5px) rotate(-10deg)}}
@keyframes rs-pg-prick{0%,33%,50%,100%{transform:rotate(14deg)}20%{transform:rotate(6deg)}75%{transform:rotate(-6deg)}}
@keyframes rs-pg-swing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(9deg)}}
@keyframes rs-pg-heap{0%,99%,100%{transform:translate(8px,8px)}18%,52%{transform:translate(1.5px,0px)}72%{transform:translate(1px,-3.5px)}95%,98.99%{transform:translate(1px,8px)}}
@keyframes rs-pg-toss{0%,68%,78%,100%{transform:translate(-12.5px,28px)}68.01%{transform:translate(-12.5px,6px)}}
`;

/** A hind leg: two links with mud on them, two hooves and a dewclaw. */
const HIND = (
  <g className="rs-pg-ham">
    <path className="rs-pg-leg" d="M74 56V70" />
    <g className="rs-pg-shank">
      <path className="rs-pg-leg" d="M74 70V80" />
      <path
        className="rs-pg-hoof"
        d="M70.6 82L70 88H73.4L74 85.6L74.8 88H78L77.4 82ZM77 79.4A1.2 1.2 0 1 1 77 81.6Z"
      />
    </g>
  </g>
);

/** A foreleg, built the same way; its joint is the wrist, which touches the mud when the pig kneels. */
const FORE = (
  <g className="rs-pg-arm">
    <path className="rs-pg-leg" d="M40 60V76" />
    <g className="rs-pg-shin">
      <path className="rs-pg-leg" d="M40 76V80" />
      <path
        className="rs-pg-hoof"
        d="M36.6 82L36 88H39.4L40 85.6L40.8 88H44L43.4 82ZM43 79.4A1.2 1.2 0 1 1 43 81.6Z"
      />
    </g>
  </g>
);

const ART = (
  <>
    <path className="rs-pg-mire rs-pg-pool" d="M2 84H98C99 91 80 94.5 50 94.5S1 91 2 84Z" />
    {/* Cuts off what is under the surface of the mud. */}
    <svg width="100" height="84.4">
      <g className="rs-pg-mud">
        <path
          className="rs-pg-fall"
          d="M18 61a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0ZM25 63a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0ZM31 66a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z"
        />
        <path
          className="rs-pg-drip"
          d="M53 62a1.4 1.4 0 0 0 2.8 0l-1.4 -4ZM60 59a1.4 1.4 0 0 0 2.8 0l-1.4 -4Z"
        />
        <path
          className="rs-pg-splash"
          d="M1.6 87a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM7 91a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z"
        />
        <path
          className="rs-pg-splash rs-pg-rear"
          d="M91 87a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM95 91a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z"
        />
      </g>
      <g className="rs-pg-trunk">
        <g className="rs-pg-farside">
          <g transform="translate(-9 -.9)">{HIND}</g>
          <g transform="translate(8 .8)">{FORE}</g>
        </g>
        {HIND}
        {FORE}
        <path
          className="rs-pg-tail rs-pg-hang"
          d="M82 40C87.6 39.6 90.6 43.6 90.6 49C90.6 53.4 88.4 55.4 89.2 58C89.6 59.4 90.4 59.8 91.6 59.4"
        />
        <path
          className="rs-pg-tail rs-pg-curl"
          d="M83 42C87.4 43.4 91.4 41.6 91.4 38.4C91.4 35.2 86.8 35.2 86.8 38.4C86.8 41.4 90.4 42.4 92.4 40.6"
        />
        <path
          className="rs-pg-body"
          d="M34 34C42 28 53 26.5 65 28C78 29.6 86 37 86.4 47.5C86.8 56 83 63 76 65.5C66 69 50 69.5 41 67C31 64.4 26 58 26 50C26 43 29 37.6 34 34Z"
        />
        <path
          className="rs-pg-mud"
          d="M26.8 56.3C31 56 31 61 35 60S42 57 45 61 52 59 56 61 63 64 66 60 73 62 76 60 80 55 85.3 55.7C84 60.6 80.7 64.3 76 66C66 69.5 50 70 41 67.5C33.5 65.5 28.8 61.6 26.8 56.3Z"
        />
        <path
          className="rs-pg-fold"
          d="M70.5 46C64.6 49.6 63.4 56 66 62.4C62 56.4 63.2 48.6 70.5 46Z"
        />
        <g className="rs-pg-head">
          <g className="rs-pg-ear rs-pg-ear2">
            <path className="rs-pg-far" d="M22 41C18 30 18.6 22.6 21.4 19C26.4 22 30 28 31 38Z" />
          </g>
          <path
            className="rs-pg-body"
            d="M19 37C22 31.5 29 29.6 35.6 31.4C44 33.8 47.6 42.4 45.6 51.6C43.6 60.6 37.6 66.6 30 66.6C24.6 66.6 21 64.4 17 63L10 62.6C7 62 5.6 59 5.6 55.6C5.6 52.2 7 49.6 9.4 49C13.4 48 16 43.4 19 37Z"
          />
          <path
            className="rs-pg-mud"
            d="M12 63L17 63.4C21 64.8 24.6 67 30 67C34.4 67 38.2 65.2 41 62C37 63 36 60 32 62S26 60 22 61.6 16 60.6 12 63Z"
          />
          <path
            className="rs-pg-fold"
            d="M44 45C46 52 43.8 57.6 38.8 61.6C42.4 57 43.8 51.6 44 45Z"
          />
          <ellipse
            className="rs-pg-disc"
            cx="9"
            cy="55.6"
            rx="5"
            ry="7.6"
            transform="rotate(-5 9 55.6)"
          />
          <path className="rs-pg-line" d="M12.8 48.6C15.6 52.6 15.8 58.6 14 63" />
          <path
            className="rs-pg-hole"
            d="M5.4 56a1.1 2.4 0 1 0 2.2 0a1.1 2.4 0 1 0 -2.2 0ZM9.2 55.7a1.5 2.6 0 1 0 3 0a1.5 2.6 0 1 0 -3 0Z"
          />
          <path className="rs-pg-line rs-pg-mouth" d="M17.4 60L22 59.2" />
          <circle className="rs-pg-eye" cx="22.4" cy="45" r="2.4" />
          <circle className="rs-pg-glint" cx="21.8" cy="44.3" r=".9" />
          <g className="rs-pg-shut">
            <circle className="rs-pg-body" cx="22.4" cy="45" r="3" />
            <path className="rs-pg-lid" d="M19.6 44.4Q22.4 47.8 25.2 44.4" />
          </g>
          <g className="rs-pg-ear">
            <path
              className="rs-pg-body"
              d="M26.4 36.4C23.6 28 24 21 27 17C33.4 20.4 39 27 39.4 36C37 40.4 29.4 40.6 26.4 36.4Z"
            />
            <path
              className="rs-pg-pink"
              d="M29 34C27.4 28.6 27.4 24.6 28.6 22C32 25 34.6 29 35 34C33.4 35.8 30.6 35.8 29 34Z"
            />
          </g>
        </g>
      </g>
      <path
        className="rs-pg-mud rs-pg-pile rs-pg-front"
        d="M2 90C3 82 5 79 7 79.6S8.6 81 9.4 81.6 11.6 86 12 90ZM12.8 90C13.4 85 14.6 82 16.2 82.2S19.4 85 19.8 90ZM20.6 90C21 86 22 84 23.2 84S25.6 87 25.8 90Z"
      />
      <path
        className="rs-pg-mud rs-pg-pile rs-pg-rear"
        d="M75 90C75.4 86 76.4 83.6 77.6 83.8S80 87 80.2 90ZM81 90C81.4 85 82.6 81.6 84.4 81.8S87.6 85 88 90ZM88.6 90C89 84 91 79 93 79.4S97.4 84 97.8 90Z"
      />
    </svg>
    <path
      className="rs-pg-mire rs-pg-bank"
      d="M3 87C0 83 7 84 11 82.6S19 80.6 23 82.4 32 84 38 83.4 48 80 55 80.4 64 83.8 71 83.6 82 81.6 88 82.2 100 83 97 87C90 89 10 89 3 87Z"
    />
  </>
);

/** Pig spinner, a Large White. You can pick a behavior (wallowing / rooting). */
export function PigSpinner(props: AnimalSpinnerProps<PigMorph, PigBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="pig"
      prefix="pg"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
