import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Eurasian red squirrel (Sciurus vulgaris). Spec: specs/109-red-squirrel/spec.md
//
// Seen from the side, facing right, with the tail held up along the back.
// Behaviors: strip a cone (sitting upright, turning the cone in both forepaws, the scales fall) / bury a nut (digs,
// rams it in with the snout, pushes soil over it with one paw after the other, presses, and takes the nut up again).
// Morphs: the three natural colors, red, brown and black; the belly is white in all of them.

/** Species metadata. */
export const RED_SQUIRREL_INFO = {
  id: "red-squirrel",
  group: "mammals",
  nameJa: "キタリス",
  nameEn: "Eurasian red squirrel",
  scientificName: "Sciurus vulgaris",
  behaviors: [
    {
      id: "strip-cone",
      nameJa: "松ぼっくりをかじる",
      nameEn: "Strip a cone",
      descriptionJa:
        "松ぼっくりを両方の前足で持ち、口もとで回しながら、歯で鱗片をはがして中の種を食べる。はがした鱗片は地面に落ちる。",
      descriptionEn:
        "Holds a cone in both forepaws, turns it at its mouth and strips off the scales with its teeth to eat the seeds inside. The scales fall to the ground.",
      cycleSeconds: 5,
    },
    {
      id: "bury",
      nameJa: "木の実を埋める",
      nameEn: "Bury a nut",
      descriptionJa:
        "くわえてきた木の実を埋める。前足で地面を掘り、鼻先で木の実を押し込み、前足で土をかけて押さえる。土をかける前に木の実をくわえ直し、別の場所を探すことも多い。",
      descriptionEn:
        "Buries the nut it has brought: digs with its forepaws, rams the nut in with its snout, pushes soil over the nut and presses it down. Often it picks the nut up again before covering it and looks for another place.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "red", nameJa: "赤", nameEn: "Red" },
    { id: "brown", nameJa: "茶色", nameEn: "Brown" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "109-red-squirrel",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type RedSquirrelMorph = (typeof RED_SQUIRREL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedSquirrelBehavior = (typeof RED_SQUIRREL_INFO)["behaviors"][number]["id"];

const MORPHS = ["red", "brown", "black"] as const;
const BEHAVIORS = ["strip-cone", "bury"] as const;

// tail: also the arm and the foot of the far side. line: thigh and upper arm. ring: around the eye. chin: the light
// chin and the edge of the belly, darker than the belly so that both hold on a white page. scale: the edges of the
// scales on the cone; core: its stripped end, and the light base of the nut. dark: eye and nose. hem: only for mono, the
// gap that keeps the back off the tail, the head off cone and nut, the paws off what they hold, and the falling scale
// off the cone. The black animal is drawn lighter than it is, so that it holds on a dark page.
const PALETTE: Palette<
  | "body"
  | "tail"
  | "tuft"
  | "belly"
  | "line"
  | "cone"
  | "scale"
  | "core"
  | "ground"
  | "hem"
  | "ring"
  | "chin"
  | "dark"
> = {
  color: {
    body: "#cc652f",
    tail: "#ad4b20",
    tuft: "#7d3417",
    belly: "#fcf1e2",
    line: "#8f3f1b",
    cone: "#8f673f",
    scale: "#5b3b20",
    core: "#dcb98a",
    ground: "#a39682",
    hem: "transparent",
    ring: "#f0b48a",
    chin: "#f2bd94",
    dark: "#2a1712",
  },
  mono: {
    body: "ink",
    tail: "ink",
    tuft: "ink",
    belly: "paper",
    line: "paper",
    cone: "ink",
    scale: "paper",
    core: "ink",
    ground: "ink",
    hem: "paper",
    ring: "paper",
    chin: "ink",
    dark: "ink",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    brown: {
      color: {
        body: "#86583b",
        tail: "#643f2a",
        tuft: "#6b4430",
        line: "#4f2f1e",
        cone: "#b08a55",
        ring: "#d9b08f",
        chin: "#dcbb9f",
      },
    },
    black: {
      color: {
        body: "#594b46",
        tail: "#4f433f",
        tuft: "#736159",
        line: "#8d7d77",
        ring: "#b5a69f",
        chin: "#a8988f",
      },
    },
  },
};

// The trunk (k) turns about the hip and carries tail (t1 to t3), arms (u, e), head (n) and cone (c); feet and thigh
// stay on the ground. The angles of the arms while it buries were solved from the places of the paws, which is why they
// change with every keyframe of the trunk. The cone keeps its size and its place in the paws. That it turns is shown by
// the edges of its scales, which move around it (sc), by two whole scales with each turn. The scale that has fallen lies
// exactly on one of the heap (hp) when it is hidden.
const CSS = `
.rs-sq-f{fill:var(--rs-body)}
.rs-sq-t,.rs-sq-far{fill:var(--rs-tail)}
.rs-sq-tu{fill:var(--rs-tuft)}
.rs-sq-be{fill:var(--rs-belly)}
.rs-sq-v{stroke:var(--rs-chin);stroke-width:.9}
.rs-sq-ch{fill:var(--rs-chin)}
.rs-sq-dk,.rs-sq-ey{fill:var(--rs-dark)}
.rs-sq-ln{stroke:var(--rs-line);stroke-width:1.3}
.rs-sq-ln,.rs-sq-hm,.rs-sq-gr,.rs-sq-gn{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-sq-hm{stroke:var(--rs-hem);stroke-width:1.5}
.rs-sq-ey{stroke:var(--rs-ring);stroke-width:1.5}
.rs-sq-co{fill:var(--rs-cone)}
.rs-sq-cr{fill:var(--rs-core)}
.rs-sq-sc{fill:none;stroke:var(--rs-scale);stroke-width:1;stroke-dasharray:2.7 .9}
.rs-sq-gr,.rs-sq-gn{stroke:var(--rs-ground);stroke-width:1.6}
.rs-sq-gn{stroke-width:3}
.rs-sq-sl{fill:var(--rs-ground)}
.rs-sq-so{transform-origin:76px 93px;transform:scaleY(.25)}
.rs-sq-z{transform:translate(.5px,4.6px) scale(.95)}
.rs-sq-w{transform-origin:60px 54px;transform:translate(3px,-1.4px) rotate(17deg)}
.rs-sq-k{transform-origin:50px 80px}
.rs-sq-h{transform-origin:54px 78px}
.rs-sq-n{transform-origin:62px 43px}
.rs-sq-a{transform-origin:64px 27px}
.rs-sq-a2{transform-origin:71px 25px}
.rs-sq-u{transform-origin:60px 54px}
.rs-sq-e{transform-origin:71px 63px}
.rs-sq-t1{transform-origin:42px 86px}
.rs-sq-t2{transform-origin:27px 58px;animation:rs-sq-sway calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-4.6s / var(--rs-speed))}
.rs-sq-t3{transform-origin:33px 29px;animation:rs-sq-sway calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-4.2s / var(--rs-speed))}
.rs-sq-c{transform-origin:86px 52px}
.rs-sq-fl{stroke:var(--rs-hem);opacity:0}
.rs-sq-nu,.rs-sq-so,.rs-sq-gn{opacity:0}
.rs-sq-b-strip-cone .rs-sq-n{transform:rotate(5deg);animation:rs-sq-bite calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-k{animation:rs-sq-give calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-c{animation:rs-sq-tug calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-sc{animation:rs-sq-roll calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-u{animation:rs-sq-grip-u calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-e{animation:rs-sq-grip-e calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-strip-cone .rs-sq-far .rs-sq-u,.rs-sq-b-strip-cone .rs-sq-far .rs-sq-e{animation-delay:calc(-4.92s / var(--rs-speed))}
.rs-sq-b-strip-cone .rs-sq-fl{animation:rs-sq-fall calc(5s / var(--rs-speed)) linear infinite}
.rs-sq-b-strip-cone .rs-sq-t1{animation:rs-sq-sway calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-c,.rs-sq-b-bury .rs-sq-hp,.rs-sq-b-bury .rs-sq-u .rs-sq-ln{opacity:0}
.rs-sq-b-bury .rs-sq-so,.rs-sq-b-bury .rs-sq-nu{opacity:1}
.rs-sq-b-bury .rs-sq-z{transform:translate(-21px,-5.7px) scale(.96)}
.rs-sq-b-bury .rs-sq-k{transform:rotate(63deg);animation:rs-sq-bury-k calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-h{transform:rotate(-20deg)}
.rs-sq-b-bury .rs-sq-t{transform:translate(12px,10px) scale(.92)}
.rs-sq-b-bury .rs-sq-t1{transform:rotate(-28deg);animation:rs-sq-lean calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-a,.rs-sq-b-bury .rs-sq-a2{transform:rotate(-40deg)}
.rs-sq-b-bury .rs-sq-w{transform:translate(.5px,-3.7px)}
.rs-sq-b-bury .rs-sq-ft{transform:translate(-1.5px,10px)}
.rs-sq-b-bury .rs-sq-n{transform:rotate(-16deg);animation:rs-sq-bury-n calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-u{transform:rotate(-19deg);animation:rs-sq-bury-u calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-e{transform:rotate(8deg);animation:rs-sq-bury-e calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-far .rs-sq-u{transform:rotate(48deg);animation:rs-sq-bury-fu calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-far .rs-sq-e{transform:rotate(-36deg);animation:rs-sq-bury-fe calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sq-b-bury .rs-sq-nu{animation:rs-sq-nut calc(5s / var(--rs-speed)) linear infinite}
.rs-sq-b-bury .rs-sq-gn{animation:rs-sq-fling calc(5s / var(--rs-speed)) linear infinite}
.rs-sq-b-bury .rs-sq-so{animation:rs-sq-soil calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-sq-bite{0%,6%,25%,31%,50%,56%,100%{transform:rotate(5deg)}3%,28%,53%{transform:rotate(.5deg)}9%,34%,59%{transform:rotate(3deg)}13%,38%,63%{transform:rotate(-10deg)}18%,43%,68%,76%,84%,92%{transform:rotate(-7deg)}80%,88%{transform:rotate(-3deg)}}
@keyframes rs-sq-give{0%,25%,50%,100%{transform:rotate(1.6deg)}13%,38%,63%,90%{transform:rotate(-1.2deg)}}
@keyframes rs-sq-tug{0%,9%,22%,34%,47%,59%,72%,100%{transform:rotate(0)}12%,37%,62%{transform:rotate(-5deg)}17%,42%,67%{transform:rotate(5deg)}}
@keyframes rs-sq-roll{0%,13%{stroke-dashoffset:0}21%,38%{stroke-dashoffset:7.2}46%,63%{stroke-dashoffset:14.4}71%,100%{stroke-dashoffset:21.6}}
@keyframes rs-sq-grip-u{0%,13%,28%,38%,53%,63%,78%,100%{transform:rotate(0)}21%,46%,71%{transform:rotate(-11deg)}}
@keyframes rs-sq-grip-e{0%,13%,28%,38%,53%,63%,78%,100%{transform:rotate(0)}21%,46%,71%{transform:rotate(9deg)}24%,49%,74%{transform:rotate(14deg)}}
@keyframes rs-sq-fall{0%,9%,23.01%,34%,48.01%,59%,73.01%,100%{opacity:0;transform:translate(82px,43px)}9.01%,34.01%,59.01%{opacity:1;transform:translate(82px,43px)}13%,38%,63%{transform:translate(82px,38.5px) rotate(20deg)}14.6%,39.6%,64.6%{transform:translate(87.6px,38px) rotate(40deg)}17%,42%,67%{transform:translate(91px,48px) rotate(90deg)}20%,45%,70%{transform:translate(93px,67px) rotate(140deg)}23%,48%,73%{opacity:1;transform:translate(93px,90px) rotate(180deg)}}
@keyframes rs-sq-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(2.4deg)}}
@keyframes rs-sq-lean{0%,40%,65%,91%,100%{transform:rotate(-28deg)}20%{transform:rotate(-25deg)}48%,60%,95.5%{transform:rotate(-36deg)}}
@keyframes rs-sq-bury-k{0%,5%,10%,15%,20%,25%,30%,35%,40%,100%{transform:rotate(63deg)}2.5%,7.5%,12.5%,17.5%,22.5%,27.5%,32.5%,37.5%{transform:rotate(65.5deg)}44%,52%,60%,95.5%{transform:rotate(69.5deg)}48%,56%{transform:rotate(64.5deg)}65%,70%,75%,80%{transform:rotate(57deg)}67.5%,72.5%,77.5%,88%{transform:rotate(59deg)}85%,91%{transform:rotate(62.5deg)}}
@keyframes rs-sq-bury-n{0%,40%,100%{transform:rotate(-16deg)}44%,52%,60%,95.5%{transform:rotate(10deg)}48%,56%{transform:rotate(3deg)}65%,91%{transform:rotate(-8deg)}}
@keyframes rs-sq-bury-u{0%,10%,20%,30%,40%,100%{transform:rotate(-19deg)}5%,15%,25%,35%{transform:rotate(47deg)}44%,52%,60%,95.5%{transform:rotate(26.4deg)}48%,56%{transform:rotate(25.8deg)}65%,75%{transform:rotate(18deg)}70%,80%{transform:rotate(-20deg)}85%,91%{transform:rotate(-19.4deg)}88%{transform:rotate(-5.6deg)}}
@keyframes rs-sq-bury-e{0%,10%,20%,30%,40%,100%{transform:rotate(8deg)}2.5%,12.5%,22.5%,32.5%{transform:rotate(-25deg)}5%,15%,25%,35%{transform:rotate(-40deg)}7.5%,17.5%,27.5%,37.5%{transform:rotate(-48deg)}44%,52%,60%,95.5%{transform:rotate(-39.1deg)}48%,56%{transform:rotate(-28.5deg)}65%,75%{transform:rotate(-11deg)}67.5%,77.5%{transform:rotate(-9deg)}70%,80%{transform:rotate(4deg)}72.5%{transform:rotate(-36deg)}85%,91%{transform:rotate(5.7deg)}88%{transform:rotate(-21.3deg)}}
@keyframes rs-sq-bury-fu{0%,10%,20%,30%,40%,100%{transform:rotate(48deg)}5%,15%,25%,35%{transform:rotate(-13deg)}44%,52%,60%,95.5%{transform:rotate(20.4deg)}48%,56%{transform:rotate(19.1deg)}65%,75%{transform:rotate(-14deg)}70%,80%{transform:rotate(18deg)}85%,91%{transform:rotate(-26.8deg)}88%{transform:rotate(-12.1deg)}}
@keyframes rs-sq-bury-fe{0%,10%,20%,30%,40%,100%{transform:rotate(-36deg)}2.5%,12.5%,22.5%,32.5%{transform:rotate(-49deg)}5%,15%,25%,35%{transform:rotate(5deg)}7.5%,17.5%,27.5%,37.5%{transform:rotate(-24deg)}44%,52%,60%,95.5%{transform:rotate(-34.6deg)}48%,56%{transform:rotate(-22.3deg)}65%,75%{transform:rotate(0deg)}67.5%,77.5%{transform:rotate(-31deg)}70%,80%{transform:rotate(-8deg)}72.5%{transform:rotate(-13deg)}85%,91%{transform:rotate(15.3deg)}88%{transform:rotate(-13.4deg)}}
@keyframes rs-sq-nut{0%,42%,97.7%,100%{opacity:1}42.01%,97.69%{opacity:0}}
@keyframes rs-sq-fling{0%,5%,14%,15%,24%,25%,34%,35%,44%,100%{opacity:0;transform:translate(0,0)}5.01%,15.01%,25.01%,35.01%{opacity:1;transform:translate(0,0);animation-timing-function:ease-out}10%,20%,30%,40%{opacity:1;transform:translate(-40px,-6px);animation-timing-function:ease-in}13.99%,23.99%,33.99%,43.99%{opacity:1;transform:translate(-54px,3px)}}
@keyframes rs-sq-soil{0%,100%{transform:scaleY(.25)}40%{transform:scaleY(.55)}42%,64%,95.5%,97%{transform:scaleY(1.1)}80%{transform:scaleY(1.5)}85%,91%{transform:scaleY(.7)}}
`;

const ARM = (
  <g className="rs-sq-u">
    <path d="M55 52C60 48 65 50 67.5 54L73.6 60.4A3.6 3.6 0 0 1 69 66C61 65 53 57 55 52Z" />
    <path className="rs-sq-ln" d="M61.6 64C64 65.6 66 66.3 69 66.4" />
    <g className="rs-sq-e">
      <path className="rs-sq-hm" d="M82 50C84 49 87 48 89 49.4L91 52.4V55L88.6 58.6H82" />
      <path d="M68 65.6A3.6 3.6 0 0 1 68.6 60L80 52.4C82 50.6 84 49.2 88 49.8L85 51.6L90 52L86 53.6L90 55L85.6 55.6L88 57.8C86 58.4 84 58 82 57L74 65.4A4 4 0 0 1 68 65.6Z" />
    </g>
  </g>
);

const FOOT = <path d="M55 86L66 86.6C71 86.6 76 87 79 88.4L76.6 89.6L80.6 90.2L77 91L79 92H53Z" />;

const ART = (
  <>
    <path
      className="rs-sq-co rs-sq-hp"
      d="M97.4 89Q94.6 93.6 88.6 92Q89.4 87.4 97.4 89ZM83 92Q85 88.6 90 90.6V92Z"
    />
    <path className="rs-sq-gn" d="M66 88h.1M62 90h.1M58 86h.1" />
    <g className="rs-sq-z">
      <g className="rs-sq-ft">
        <g className="rs-sq-far" transform="translate(4)">
          {FOOT}
        </g>
      </g>
      <g className="rs-sq-k">
        <g className="rs-sq-far rs-sq-w">{ARM}</g>
        <g className="rs-sq-t" transform="translate(3)">
          <g className="rs-sq-t1">
            <path d="M48 90C38 92 29 88 24 80C20 76 15 72 12 65L16.6 66C15 63 14.6 61 14.6 58A12.4 12.4 0 0 1 39.4 58C39 70 40 80 48 86Z" />
            <g className="rs-sq-t2">
              <path d="M14.6 58A12.4 12.4 0 0 0 39.4 58C39.4 48 45.6 42 45.6 29A12.6 12.6 0 0 0 20.4 29C20 33 18 35 14.6 36L18 38.6C17 43 14 46 10.4 48L15.6 49.6C14.8 52 14.6 55 14.6 58Z" />
              <g className="rs-sq-t3">
                <path d="M45.6 29C46 16 38 7 26 6.5C17 6 9 8 3.4 14L8.6 14.4L2 20.6L8 20L4.4 26.6C10 23 17 24 20.4 29A12.6 12.6 0 0 0 45.6 29Z" />
              </g>
            </g>
          </g>
        </g>
        <path className="rs-sq-hm" d="M42 47C38 53 36 60 36 68C35 80 39 88 46 91" />
        <path
          className="rs-sq-f"
          d="M57 38C46 42 37 54 36 68C35 82 42 92 54 92H64C71 89 75 80 74 70C74 62 73 54 72 43Z"
        />
        <path
          className="rs-sq-be rs-sq-v"
          d="M71 42C75 43 79 41.4 82 40L79.8 53C76 57 75 62 75.2 70C75.8 79 72.6 86 67 87C60 79 60.6 68 66 62C67 58 72 52 71 42Z"
        />
        <g className="rs-sq-c">
          <g transform="translate(81 41) rotate(57)">
            <path className="rs-sq-cr" d="M0 -2.2H9V2.2H0Z" />
            <path
              className="rs-sq-co"
              d="M4 -5L9 -7V-6L14 -7V-6L18 -6V-5L23 -4V-3Q27 -2 27 0Q27 2 23 3V4L18 5V6L14 6V7L9 6V7L4 5L6 2L4 0L6 -2Z"
            />
            <path
              className="rs-sq-sc"
              d="M14 -4.6Q16.6 0 14 4.6M18 -3.6Q20.6 0 18 3.6M22 -2.6Q24.4 0 22 2.6"
            />
          </g>
        </g>
        <g className="rs-sq-n">
          <path
            className="rs-sq-tu rs-sq-a2"
            d="M67 26C67 18 68 12 69.4 7.6L71 10L72.6 3L74 9L76.4 6C76.8 12 77 20 75.4 28Z"
          />
          <g className="rs-sq-nu">
            <circle className="rs-sq-co" cx="88.6" cy="40.2" r="4.4" />
            <path className="rs-sq-cr" d="M86 43.7A4.4 4.4 0 0 0 92.1 42.8Q88.2 41.4 86 43.7Z" />
          </g>
          <path className="rs-sq-hm" d="M88 34.6C86.8 40 81.4 44.4 74 46.6" />
          <path
            className="rs-sq-f"
            d="M51 45C50 33 54 23 64 20.6C72 18 79 22 83 29C86 31 87.6 34 86.8 37C85 41 80 44 74 46C66 49 58 50 51 45Z"
          />
          <path className="rs-sq-ch" d="M86 38.4C81 37 75 39 71.6 47L74 46C80 44 85 41 86 38.4Z" />
          <circle className="rs-sq-dk" cx="85.6" cy="34" r="1.7" />
          <circle className="rs-sq-ey" cx="74" cy="31" r="3.2" />
          <circle className="rs-sq-be" cx="75" cy="30" r="1" />
          <g className="rs-sq-a">
            <path
              className="rs-sq-tu"
              d="M57.4 21C56 14 55.6 10 56 6L58 9L59 1.6L61 7.6L63 4C63.6 9 66.4 14 67.8 24Z"
            />
            <path className="rs-sq-f" d="M57.8 27C56 21 57 15 59.6 12C64 15 68 20 67.8 26.4Z" />
          </g>
        </g>
        <g className="rs-sq-f">{ARM}</g>
      </g>
      <g className="rs-sq-f rs-sq-ft">
        <path d="M46 66C40 74 41 91 53 92H64L68 76Z" />
        {FOOT}
      </g>
      <g className="rs-sq-h">
        <ellipse className="rs-sq-f" cx="54" cy="77" rx="15" ry="13.6" />
        <path className="rs-sq-ln" d="M45 66.1A15 13.6 0 0 1 68.4 81" />
      </g>
    </g>
    <path className="rs-sq-gr" d="M5 92.9H95" />
    <path className="rs-sq-co rs-sq-fl" d="M-4.4 1Q-1.6 -3.6 4.4 -2Q3.6 2.6 -4.4 1Z" />
    <g className="rs-sq-so">
      <path className="rs-sq-hm" d="M66 90.6C69.6 88 72 85.6 76 85.6C81 85.6 83 88 87 91" />
      <path className="rs-sq-sl" d="M60 93C66 91 71 86 76 85.6C82 85.6 86 91 92 93Z" />
    </g>
  </>
);

/**
 * Eurasian red squirrel spinner.
 *
 * By default it sits upright and strips a cone. With `behavior`: `strip-cone` or `bury`; with `morph`: `red`, `brown`
 * or `black`.
 */
export function RedSquirrelSpinner(
  props: AnimalSpinnerProps<RedSquirrelMorph, RedSquirrelBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="red-squirrel"
      prefix="sq"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
