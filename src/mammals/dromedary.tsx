import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Dromedary camel (Camelus dromedarius). Spec: specs/112-dromedary/spec.md
//
// Seen from the side, facing right; in the walk the view follows it and the ground passes below.
// Behaviors: walk (the two legs of a side go forward almost together) / sit (lying, up over the knees, down again).
// Morphs: four coat colors. The outline is the same for all of them.

/** Species metadata. */
export const DROMEDARY_INFO = {
  id: "dromedary",
  group: "mammals",
  nameJa: "ヒトコブラクダ",
  nameEn: "Dromedary camel",
  scientificName: "Camelus dromedarius",
  behaviors: [
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "同じ側の前足と後ろ足をほぼ同時に前へ出し、次に反対側の2本を出して歩く。",
      descriptionEn:
        "Moves the front and the hind leg of one side forward almost together, then the two of the other side.",
      cycleSeconds: 4,
    },
    {
      id: "sit",
      nameJa: "座る・立つ",
      nameEn: "Sit down and get up",
      descriptionJa:
        "前ひざをつき、後ろ足を折り、最後に胸を下ろして座る。立つときは、ひざをついたまま腰を先に上げる。",
      descriptionEn:
        "Drops to its knees, folds its hind legs and lowers its chest last. To get up, it raises its hindquarters first, still on its knees.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "light-brown", nameJa: "薄茶", nameEn: "Light brown" },
    { id: "dark-brown", nameJa: "こげ茶", nameEn: "Dark brown" },
    { id: "white", nameJa: "白", nameEn: "White" },
    { id: "black", nameJa: "黒", nameEn: "Black" },
  ],
  spec: "112-dromedary",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type DromedaryMorph = (typeof DROMEDARY_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type DromedaryBehavior = (typeof DROMEDARY_INFO)["behaviors"][number]["id"];

const MORPHS = ["light-brown", "dark-brown", "white", "black"] as const;
const BEHAVIORS = ["walk", "sit"] as const;

// far: the legs of the far side. line: the edge of thigh and upper arm, mouth, nostril. hair: crown of the hump, upper lid,
// tail. hem: a rim behind the near legs that parts them from the far ones in mono.
const PALETTE: Palette<"body" | "far" | "line" | "hair" | "eye" | "glint" | "ground" | "hem"> = {
  color: {
    body: "#d9a65f",
    far: "#a8763c",
    line: "var(--rs-far)",
    hair: "#96663a",
    eye: "#2a1a12",
    glint: "#ffffff",
    ground: "#c2a878",
    hem: "transparent",
  },
  mono: {
    body: "ink",
    far: "ink",
    line: "paper",
    hair: "ink",
    eye: "paper",
    glint: "ink",
    ground: "ink",
    hem: "paper",
  },
  primary: "body",
  secondary: "hair",
  morphs: {
    "dark-brown": { color: { body: "#7a4d31", far: "#5a3722", hair: "#54331f" } },
    white: { color: { body: "#e6dccb", far: "#b3a48c", hair: "#c2b08e" } },
    black: { color: { body: "#6b5f5c", far: "#4e4442", hair: "#473d3b" } },
  },
};

const CSS = `
.rs-dc-f{fill:var(--rs-body)}
.rs-dc-far .rs-dc-f{fill:var(--rs-far)}
.rs-dc-l{fill:none;stroke:var(--rs-body);stroke-width:4;stroke-linecap:round}
.rs-dc-far .rs-dc-l{stroke:var(--rs-far)}
.rs-dc-hem .rs-dc-f{fill:var(--rs-hem);stroke:var(--rs-hem);stroke-width:2.6}
.rs-dc-hem .rs-dc-l{stroke:var(--rs-hem);stroke-width:6.6}
.rs-dc-far .rs-dc-ln,.rs-dc-hem .rs-dc-ln{stroke:none}
.rs-dc-ha{fill:var(--rs-hair)}
.rs-dc-tl{fill:none;stroke:var(--rs-hair);stroke-width:2.6;stroke-linecap:round}
.rs-dc-ey{fill:var(--rs-eye)}
.rs-dc-gl{fill:var(--rs-glint)}
.rs-dc-ln,.rs-dc-ld,.rs-dc-gr{fill:none;stroke:var(--rs-line);stroke-linecap:round;stroke-width:1}
.rs-dc-ld{stroke:var(--rs-eye)}
.rs-dc-gr{stroke:var(--rs-ground);stroke-width:2;stroke-dasharray:20 8 15 9}
.rs-dc-h{transform-origin:21px 35.5px}
.rs-dc-s{transform-origin:28px 52.5px}
.rs-dc-m{transform-origin:20.8px 70.8px}
.rs-dc-p{transform-origin:23px 84.5px}
.rs-dc-u{transform-origin:53px 33.5px}
.rs-dc-e{transform-origin:49.5px 51px}
.rs-dc-c{transform-origin:50.5px 68.6px}
.rs-dc-q{transform-origin:50.5px 84.5px}
.rs-dc-k{transform-origin:33px 37.5px}
.rs-dc-n1{transform-origin:53px 39.5px}
.rs-dc-n2{transform-origin:66px 41.5px}
.rs-dc-d{transform-origin:77.5px 21.5px}
.rs-dc-hu{transform-origin:33px 27.5px}
.rs-dc-t{transform-origin:12.6px 33.4px}
.rs-dc-z{transform:translate(.5px,2.2px);transform-origin:21px 35.5px}
.rs-dc-h{transform:rotate(-22deg)}
.rs-dc-s{transform:rotate(15deg)}
.rs-dc-m{transform:rotate(17deg)}
.rs-dc-p{transform:rotate(-8deg)}
.rs-dc-u{transform:rotate(-18deg)}
.rs-dc-e{transform:rotate(-8deg)}
.rs-dc-c{transform:rotate(13deg)}
.rs-dc-q{transform:rotate(14deg)}
.rs-dc-far .rs-dc-h{transform:rotate(8deg)}
.rs-dc-far .rs-dc-s{transform:rotate(19deg)}
.rs-dc-far .rs-dc-m{transform:rotate(3deg)}
.rs-dc-far .rs-dc-p{transform:rotate(12deg)}
.rs-dc-far .rs-dc-u{transform:rotate(18deg)}
.rs-dc-far .rs-dc-e{transform:rotate(-13deg)}
.rs-dc-far .rs-dc-c{transform:rotate(4deg)}
.rs-dc-far .rs-dc-q{transform:rotate(-6deg)}
.rs-dc-b-walk .rs-dc-z{animation:rs-dc-bob calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-walk .rs-dc-gr{animation:rs-dc-pass calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-h{animation:rs-dc-h1 calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-s{animation:rs-dc-h2 calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-m{animation:rs-dc-h3 calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-walk .rs-dc-p{animation:rs-dc-h4 calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-walk .rs-dc-u{animation:rs-dc-f1 calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-e{animation:rs-dc-f4 calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-c{animation:rs-dc-f2 calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-walk .rs-dc-q{animation:rs-dc-f3 calc(2s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-far g{animation-delay:calc(-1s / var(--rs-speed))}
.rs-dc-b-walk .rs-dc-n2{animation:rs-dc-push calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.35s / var(--rs-speed))}
.rs-dc-b-walk .rs-dc-d{animation:rs-dc-nod calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-dc-b-walk .rs-dc-hu{animation:rs-dc-sway calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.5s / var(--rs-speed))}
.rs-dc-b-walk .rs-dc-k{animation:rs-dc-roll calc(2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.5s / var(--rs-speed))}
.rs-dc-b-walk .rs-dc-bk{animation:rs-dc-blink calc(4s / var(--rs-speed)) linear infinite}
.rs-dc-b-walk .rs-dc-t{animation:rs-dc-wag calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-z{transform:translate(-7.5px,35.5px) rotate(-2deg);animation:rs-dc-sit calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-far{transform:translate(5px,-.8px)}
.rs-dc-b-sit .rs-dc-h{transform:rotate(-18deg);animation:rs-dc-g1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-s{transform:rotate(84deg);animation:rs-dc-g2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-m{transform:rotate(-152deg);animation:rs-dc-g3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-p{transform:rotate(91deg);animation:rs-dc-g4 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-u{transform:none;animation:rs-dc-i0 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-e{transform:rotate(-82deg);animation:rs-dc-i1 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-c{transform:rotate(173deg);animation:rs-dc-i2 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-q{transform:rotate(62deg);animation:rs-dc-i3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-far .rs-dc-u{animation:rs-dc-j0 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-far .rs-dc-e{animation:rs-dc-j1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-far .rs-dc-c{animation:rs-dc-j2 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-far .rs-dc-q{animation:rs-dc-j3 calc(6s / var(--rs-speed)) linear infinite}
.rs-dc-b-sit .rs-dc-t{transform:rotate(-62deg);animation:rs-dc-tuck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-n1{animation:rs-dc-k1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-n2{animation:rs-dc-k2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-dc-b-sit .rs-dc-d{animation:rs-dc-k3 calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-dc-push{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg)}}
@keyframes rs-dc-nod{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-7deg)}}
@keyframes rs-dc-sway{0%,100%{transform:skewX(-4deg)}50%{transform:skewX(4deg)}}
@keyframes rs-dc-roll{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
@keyframes rs-dc-blink{0%,84%,90%,100%{opacity:1}86%,88%{opacity:0}}
@keyframes rs-dc-wag{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(9deg)}}
@keyframes rs-dc-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:52}}
@keyframes rs-dc-h1{0%,100%{transform:rotate(-22deg)}35%{transform:rotate(11deg)}52%{transform:rotate(7deg)}64%{transform:rotate(-11deg)}88%{transform:rotate(-14deg)}}
@keyframes rs-dc-h2{0%,100%{transform:rotate(15deg)}35%{transform:rotate(-2deg)}64%{transform:rotate(38deg)}88%{transform:rotate(-3deg)}}
@keyframes rs-dc-h3{0%,32%,100%{transform:rotate(17deg)}74%{transform:rotate(-19deg)}94%{transform:rotate(13deg)}}
@keyframes rs-dc-h4{0%,100%{transform:rotate(-8deg)}38%{transform:rotate(-24deg)}62%{transform:rotate(49deg)}}
@keyframes rs-dc-f1{0%,100%{transform:rotate(-18deg)}7%{transform:rotate(-6deg)}24%{transform:rotate(-4deg)}43%{transform:rotate(18deg)}57%{transform:rotate(19deg)}68%{transform:rotate(11deg)}87%{transform:rotate(-16deg)}}
@keyframes rs-dc-f4{0%,100%{transform:rotate(-8deg)}7%{transform:rotate(-15deg)}24%{transform:rotate(-2deg)}43%{transform:rotate(-16deg)}50%{transform:rotate(-13deg)}91%{transform:rotate(-22deg)}}
@keyframes rs-dc-f2{0%,100%{transform:rotate(13deg)}9%{transform:rotate(4deg)}42%{transform:rotate(0deg)}86%{transform:rotate(61deg)}}
@keyframes rs-dc-f3{0%,100%{transform:rotate(14deg)}53%{transform:rotate(-7deg)}71%{transform:rotate(42deg)}90%{transform:rotate(-8deg)}}
@keyframes rs-dc-sit{0%,8%,92%,100%{transform:translate(-7.5px,35.5px) rotate(-2deg)}18%,82%{transform:translate(-7.5px,33px) rotate(-18deg)}30%,35%,65%,70%{transform:translate(1.5px,6.5px) rotate(25deg)}46%,50%,54%{transform:translate(-2.5px,0px) rotate(0deg)}}
@keyframes rs-dc-g1{0%,100%{transform:rotate(-18deg)}7.5%,92.5%{transform:rotate(-19deg)}18%,82%{transform:rotate(-1deg)}29%,35%,65%,71%{transform:rotate(-25deg)}47%,53%{transform:rotate(1deg)}50%{transform:rotate(2deg)}}
@keyframes rs-dc-g2{0%,100%{transform:rotate(84deg)}21.5%,78.5%{transform:rotate(77deg)}29.5%,70.5%{transform:rotate(29deg)}34%,66%{transform:rotate(30deg)}48.5%,51.5%{transform:rotate(0deg)}50%{transform:rotate(-1deg)}}
@keyframes rs-dc-g3{0%,8.5%,91.5%,100%{transform:rotate(-152deg)}18%,82%{transform:rotate(-145deg)}30.5%,69.5%{transform:rotate(-42deg)}34%,66%{transform:rotate(-44deg)}47.5%,50%,52.5%{transform:rotate(-3deg)}}
@keyframes rs-dc-g4{0%,100%{transform:rotate(91deg)}18%,82%{transform:rotate(90deg)}28%,72%{transform:rotate(17deg)}50%{transform:rotate(0deg)}}
@keyframes rs-dc-i0{0%,46%,50%,54%,100%{transform:rotate(0deg)}12.5%,87.5%{transform:rotate(2deg)}24%,76%{transform:rotate(-10deg)}28.5%,71.5%{transform:rotate(-29deg)}}
@keyframes rs-dc-i1{0%,9.5%,90.5%,100%{transform:rotate(-82deg)}11.5%,88.5%{transform:rotate(-70deg)}16.5%,28.5%,71.5%,83.5%{transform:rotate(-26deg)}20.5%,79.5%{transform:rotate(-19deg)}24%,76%{transform:rotate(-31deg)}33.5%,66.5%{transform:rotate(-84deg)}37.5%,62.5%{transform:rotate(-80deg)}42%,58%{transform:rotate(-39deg)}45.5%,54.5%{transform:rotate(-3deg)}50%{transform:rotate(-5deg)}}
@keyframes rs-dc-i2{0%,100%{transform:rotate(173deg)}10%,90%{transform:rotate(171deg)}16.5%,83.5%{transform:rotate(135deg)}28.5%,71.5%{transform:rotate(121deg)}31%,69%{transform:rotate(144deg)}38.5%,61.5%{transform:rotate(113deg)}42%,58%{transform:rotate(69deg)}45.5%,54.5%{transform:rotate(-2deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-dc-i3{0%,100%{transform:rotate(62deg)}27%,73%{transform:rotate(60deg)}35.5%,64.5%{transform:rotate(-51deg)}48.5%,51.5%{transform:rotate(7deg)}50%{transform:rotate(11deg)}}
@keyframes rs-dc-j0{0%,100%{transform:rotate(0deg)}13%,87%{transform:rotate(2deg)}23%,77%{transform:rotate(-10deg)}29%,71%{transform:rotate(-30deg)}35.5%,64.5%{transform:rotate(-32deg)}42.5%,57.5%{transform:rotate(4deg)}50%{transform:rotate(-1deg)}}
@keyframes rs-dc-j1{0%,8%,92%,100%{transform:rotate(-82deg)}19.5%,80.5%{transform:rotate(-19deg)}26.5%,73.5%{transform:rotate(-27deg)}34%,66%{transform:rotate(-22deg)}41%,59%{transform:rotate(-57deg)}45.5%,54.5%{transform:rotate(-7deg)}50%{transform:rotate(-4deg)}}
@keyframes rs-dc-j2{0%,9.5%,90.5%,100%{transform:rotate(173deg)}16.5%,83.5%{transform:rotate(135deg)}31%,69%{transform:rotate(116deg)}39%,61%{transform:rotate(129deg)}41.5%,58.5%{transform:rotate(82deg)}44%,56%{transform:rotate(12deg)}45%,55%{transform:rotate(-3deg)}50%{transform:rotate(-2deg)}}
@keyframes rs-dc-j3{0%,100%{transform:rotate(62deg)}34.5%,65.5%{transform:rotate(63deg)}42%,58%{transform:rotate(-16deg)}45%,50%,55%{transform:rotate(8deg)}}
@keyframes rs-dc-k1{0%,50%,100%{transform:rotate(0deg)}8%{transform:rotate(6deg)}18%{transform:rotate(36deg)}24%{transform:rotate(39deg)}30%,35%,65%,70%{transform:rotate(24deg)}41%{transform:rotate(23deg)}59%,74%{transform:rotate(26deg)}82%{transform:rotate(2deg)}92%{transform:rotate(4deg)}}
@keyframes rs-dc-k2{0%,50%,100%{transform:rotate(0deg)}8%{transform:rotate(31deg)}18%{transform:rotate(32deg)}24%{transform:rotate(14deg)}30%,35%,65%,70%{transform:rotate(21deg)}41%,74%{transform:rotate(1deg)}59%{transform:rotate(-1deg)}82%{transform:rotate(5deg)}92%{transform:rotate(16deg)}}
@keyframes rs-dc-k3{0%,100%{transform:rotate(3deg)}8%{transform:rotate(-36deg)}18%{transform:rotate(-46deg)}24%{transform:rotate(-32deg)}30%,35%,65%,70%{transform:rotate(-44deg)}41%{transform:rotate(-3deg)}50%{transform:rotate(0deg)}59%{transform:rotate(-6deg)}74%{transform:rotate(-13deg)}82%{transform:rotate(6deg)}92%{transform:rotate(-19deg)}}
@keyframes rs-dc-tuck{0%,18%,82%,100%{transform:rotate(-62deg)}26%,74%{transform:rotate(-26deg)}30%,35%,65%,70%{transform:rotate(-22deg)}46%,54%{transform:rotate(0deg)}}
@keyframes rs-dc-bob{0%,100%{transform:translate(.5px,2.2px)}50%{transform:translate(.5px,0)}}
`;

const HIND = (
  <g className="rs-dc-h">
    <path
      className="rs-dc-f"
      d="M10.4 38C10.4 29 21 26 26 31C31 36 33 45 32.2 53A4.2 4.2 0 0 1 23.8 54C16 52 10.4 47 10.4 38Z"
    />
    <path className="rs-dc-ln" d="M30.6 40Q33 47 32 53" />
    <g className="rs-dc-s">
      <path
        className="rs-dc-f"
        d="M32.2 52.5A4.2 4.2 0 0 0 23.8 52.5C23 60 19 65 18.3 71A2.5 2.5 0 0 0 23.3 71C26 66 32 60 32.2 52.5Z"
      />
      <g className="rs-dc-m">
        <path className="rs-dc-l" d="M20.8 70.8L23 84.5" />
        <g className="rs-dc-p">
          <path
            className="rs-dc-f"
            d="M21 84A2 2 0 0 1 25 84C27.4 84.4 28.4 86 28.4 87.4Q28.4 89 26.8 89H21Q19.6 89 19.8 87.4Z"
          />
        </g>
      </g>
    </g>
  </g>
);
const FORE = (
  <g className="rs-dc-u">
    <path
      className="rs-dc-f"
      d="M48 48A3.6 3.6 0 0 1 55 48Q54.6 50 52.8 51.5A3.4 3.4 0 0 1 46 51Z"
    />
    <path className="rs-dc-ln" d="M47.6 41Q46 47 46.2 51" />
    <g className="rs-dc-e">
      <path className="rs-dc-f" d="M46 51A3.4 3.4 0 0 1 53 51L53 68.6A2.5 2.5 0 0 1 48 68.6Z" />
      <g className="rs-dc-c">
        <path className="rs-dc-l" d="M50.5 68.6V84.5" />
        <g className="rs-dc-q">
          <path
            className="rs-dc-f"
            d="M48.5 84A2 2 0 0 1 52.5 84C54.9 84.4 55.9 86 55.9 87.4Q55.9 89 54.3 89H48.5Q47.1 89 47.3 87.4Z"
          />
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-dc-far" transform="translate(3.5 -.8)">
      <g className="rs-dc-z">
        {HIND}
        {FORE}
      </g>
    </g>
    <g className="rs-dc-z">
      <g className="rs-dc-hem">
        {HIND}
        {FORE}
      </g>
      <g className="rs-dc-k">
        <g className="rs-dc-t">
          <path className="rs-dc-tl" d="M12.6 33.4Q7 37 7.8 47" />
          <path className="rs-dc-ha" d="M6.5 45Q4.5 52 8 57Q11 52 9 45Z" />
        </g>
        <g className="rs-dc-n1">
          <path
            className="rs-dc-f"
            d="M52 30.4C57.4 29.6 59.6 36.2 66 35.9A5.6 5.6 0 0 1 66 47Q59 48 50 51Z"
          />
          <g className="rs-dc-n2">
            <path
              className="rs-dc-f"
              d="M66 35.9C69.8 34.8 72.5 29.5 73.4 19L81.6 22C82 35.5 77 46.5 66 47A5.6 5.6 0 0 1 66 35.9Z"
            />
            <g className="rs-dc-d">
              <path className="rs-dc-f" d="M75.4 16Q71 13 72.8 9.6Q77 9.6 78.4 14Z" />
              <path
                className="rs-dc-f"
                d="M73.2 21C73 16 75.6 12.7 79.6 12.7C83 12.7 85 14 86.4 15.3C88 16.7 90 16 92 16.3C94.6 16.7 95.8 18.5 95.6 20.5C95.4 22.4 94 23 92.6 23C95 25 93.4 28 90.6 27C88 26 86.4 26.5 84 28C79.6 30 73.6 27 73.2 21Z"
              />
              <path className="rs-dc-ln" d="M91.4 23Q90 22.9 88.6 22M93.4 18.4L92 19.5" />
              <path className="rs-dc-ld" d="M81 19Q82.4 20.4 83.8 19" />
              <g className="rs-dc-bk">
                <circle className="rs-dc-ey" cx="82.4" cy="18" r="2.1" />
                <circle className="rs-dc-gl" cx="83.2" cy="18.4" r=".6" />
              </g>
              <path className="rs-dc-ha" d="M79.6 18C79.6 15 85 15 85.4 18L86.6 18.3Z" />
            </g>
          </g>
        </g>
        <path
          className="rs-dc-f"
          d="M9.8 40C9.6 34.5 12 30 17 28C27 23.6 39 20.6 47 21.4C54.4 22.1 60.6 33 59.8 43.6C58 51.6 50.6 54.6 44 53.3C38 52 32 47.6 27 48C17 51 10 47 9.8 40Z"
        />
        <g className="rs-dc-hu">
          <path
            className="rs-dc-f"
            d="M15 29C21 26.6 22.4 22.5 24.8 18C27 14 30 12.5 33 12.5C38 12.5 41 16.2 44.2 18.8C46.4 20.5 48 21.3 50 22.2L40 34H17Z"
          />
          <path
            className="rs-dc-ha"
            d="M22.6 22C25 17.4 27 12.5 33 12.5C38 12.5 41 16.2 44.2 18.8C41 20 38.6 17.6 34 17.6C28.6 17.6 27 21.6 22.6 22Z"
          />
        </g>
      </g>
      <g className="rs-dc-near">
        {HIND}
        {FORE}
      </g>
    </g>
    <path className="rs-dc-gr" d="M-4 90H106" />
  </>
);

export function DromedarySpinner(props: AnimalSpinnerProps<DromedaryMorph, DromedaryBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="dromedary"
      prefix="dc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
