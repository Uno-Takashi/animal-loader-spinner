import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Sacred scarab (Scarabaeus sacer). Spec: specs/095-sacred-scarab/spec.md
//
// "roll": seen from the side, head down with the forelegs on the ground and the middle and hind legs on the
// ball, walking backward to the right; the view goes along, so the ground runs to the left.
// "turn": the same beetle on top of its ball, seen a little from above, facing left, the viewer, right, and back
// the same way. It turns in steps: a foot keeps still until its leg lifts.
//
// The ball turns once in 4.8 s, the time of 8 steps, and the ground runs by its circumference meanwhile. The
// joints of the legs were solved for feet that keep still on the ball or on the ground while they carry: change
// the radius of the ball, a hip or a period, and all of them have to be solved again.

/** Species metadata. */
export const SACRED_SCARAB_INFO = {
  id: "sacred-scarab",
  group: "insects",
  nameJa: "ヒジリタマオシコガネ",
  nameEn: "Sacred scarab",
  scientificName: "Scarabaeus sacer",
  behaviors: [
    {
      id: "roll",
      nameJa: "玉を転がす",
      nameEn: "Ball rolling",
      descriptionJa:
        "頭を下げ、前あしで地面を押しながら、中あしと後ろあしで糞の玉を後ろ向きに転がしていく。",
      descriptionEn:
        "Head down, it pushes against the ground with its forelegs and rolls its ball of dung backward with its middle and hind legs.",
      cycleSeconds: 4.8,
    },
    {
      id: "turn",
      nameJa: "玉の上で向きを変える",
      nameEn: "Turning on the ball",
      descriptionJa:
        "糞の玉を転がすコガネムシには、玉の上に登って体の向きを変えるものがいる。アフリカ南部の近縁種は、こうして進む方向を確かめているらしい。",
      descriptionEn:
        "Some dung beetles that roll a ball climb onto it and turn round on top. A relative from southern Africa is thought to take its bearings this way.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "095-sacred-scarab",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SacredScarabMorph = (typeof SACRED_SCARAB_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SacredScarabBehavior = (typeof SACRED_SCARAB_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["roll", "turn"] as const;

const PALETTE: Palette<
  "body" | "limb" | "rim" | "shine" | "line" | "ball" | "ring" | "dent" | "straw" | "sand"
> = {
  color: {
    body: "#3a3e4c",
    limb: "#30343f",
    rim: "#8b91a3",
    shine: "#878ea3",
    line: "#1c202b",
    ball: "#87673f",
    ring: "var(--rs-ball)",
    dent: "#5c4128",
    straw: "#d2ba84",
    sand: "#c9a66b",
  },
  mono: {
    body: "ink",
    limb: "ink",
    rim: "paper",
    shine: "ink",
    line: "paper",
    ball: "paper",
    ring: "ink",
    dent: "ink",
    straw: "ink",
    sand: "ink",
  },
  primary: "body",
  secondary: "ball",
};

// The legs of "roll", 1 at the hip and 2 at the knee: h and k hind, m and n middle, f and g fore, the near one
// first. h, n and f step together, and the other three (in .rs-sb-alt) half a step later. They rest in the middle
// of a stroke: these three push, h, n and f swing.
// In "turn", te are the wing cases, ts their seam, tp the pronotum and tc the head. The legs are la, lb and ld from
// the front backward, placed by the foot (lk: the thigh of la), drawn once for each side; the mirrored side is half
// a cycle on. A leg on the far side is folded up behind the body.
const CSS = `
.rs-sb-body{fill:var(--rs-body);stroke:var(--rs-rim);stroke-width:1;stroke-linejoin:round}
.rs-sb-ln{fill:none;stroke:var(--rs-line);stroke-width:1;stroke-linecap:round}
.rs-sb-shine{fill:none;stroke:var(--rs-shine);stroke-width:2.2;stroke-linecap:round}
.rs-sb-limb{fill:none;stroke:var(--rs-limb);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.rs-sb-hem{stroke:var(--rs-rim);stroke-width:5}
.rs-sb-thin{stroke-width:2.4}
.rs-sb-hem.rs-sb-thin{stroke-width:4.2}
.rs-sb-foot{stroke-width:1.4}
.rs-sb-hem.rs-sb-foot{stroke-width:3}
.rs-sb-saw{fill:var(--rs-limb);stroke:var(--rs-rim);stroke-width:.9;stroke-linejoin:round}
.rs-sb-eye{fill:none;stroke:var(--rs-line);stroke-width:3;stroke-linecap:round}
.rs-sb-glint{stroke:var(--rs-shine);stroke-width:1.2}
.rs-sb-ball{fill:var(--rs-ball);stroke:var(--rs-ring);stroke-width:3.4}
.rs-sb-dent{fill:var(--rs-dent)}
.rs-sb-straw{fill:none;stroke:var(--rs-straw);stroke-width:1.6;stroke-linecap:round}
.rs-sb-floor{fill:none;stroke:var(--rs-sand);stroke-width:1.8;stroke-linecap:round}
.rs-sb-sand{stroke-width:1.6;stroke-dasharray:0 13 1.6 9 0 19.6}
.rs-sb-spin{transform-origin:69.5px 54.5px}
.rs-sb-h1{transform:rotate(-3.4deg)}
.rs-sb-h2{transform:rotate(-57.4deg)}
.rs-sb-k1{transform:rotate(-122.9deg)}
.rs-sb-k2{transform:rotate(106.9deg)}
.rs-sb-n1{transform:rotate(-2.4deg)}
.rs-sb-n2{transform:rotate(90.3deg)}
.rs-sb-m1{transform:rotate(52.2deg)}
.rs-sb-m2{transform:rotate(-70.6deg)}
.rs-sb-f1{transform:rotate(16.3deg)}
.rs-sb-f2{transform:rotate(91.3deg)}
.rs-sb-g1{transform:rotate(131.6deg)}
.rs-sb-g2{transform:rotate(-60.7deg)}
.rs-sb-b-roll .rs-sb-spin{animation:rs-sb-spin calc(4.8s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-sand{animation:rs-sb-pass calc(1.2s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-h1{animation:rs-sb-h1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-h2{animation:rs-sb-h2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-k1{animation:rs-sb-k1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-k2{animation:rs-sb-k2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-n1{animation:rs-sb-n1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-n2{animation:rs-sb-n2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-m1{animation:rs-sb-m1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-m2{animation:rs-sb-m2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-f1{animation:rs-sb-f1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-f2{animation:rs-sb-f2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-g1{animation:rs-sb-g1 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-b-roll .rs-sb-g2{animation:rs-sb-g2 calc(.6s / var(--rs-speed)) linear infinite}
.rs-sb-nod{transform-origin:0px 9px}
.rs-sb-b-roll .rs-sb-trunk{animation:rs-sb-rock calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-roll .rs-sb-nod{animation:rs-sb-nod calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-roll .rs-sb-top,.rs-sb-b-turn .rs-sb-push{display:none}
.rs-sb-b-turn .rs-sb-scene{transform:translate(-19.5px,9px)}
.rs-sb-b-turn .rs-sb-spin{transform:rotate(-130deg)}
.rs-sb-b-turn .rs-sb-te{animation:rs-sb-te calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-turn .rs-sb-ts{animation:rs-sb-ts calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-turn .rs-sb-tc{animation:rs-sb-tc calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-turn .rs-sb-tp{animation:rs-sb-tp calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sb-b-turn .rs-sb-la{animation:rs-sb-la calc(6s / var(--rs-speed)) linear infinite}
.rs-sb-b-turn .rs-sb-lk{animation:rs-sb-lk calc(6s / var(--rs-speed)) linear infinite}
.rs-sb-b-turn .rs-sb-lb{animation:rs-sb-lb calc(6s / var(--rs-speed)) linear infinite}
.rs-sb-b-turn .rs-sb-ld{animation:rs-sb-ld calc(6s / var(--rs-speed)) linear infinite}
.rs-sb-b-turn .rs-sb-alt .rs-sb-j{animation-delay:calc(-3s / var(--rs-speed))}
.rs-sb-b-roll .rs-sb-alt .rs-sb-j{animation-delay:calc(-.3s / var(--rs-speed))}
@keyframes rs-sb-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes rs-sb-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:43.2}}
@keyframes rs-sb-rock{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes rs-sb-nod{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-sb-te{0%,4%,96%,100%{transform:translate(5.9px,-7.2px) scale(0.95,1)}21%,29%,71%,79%{transform:translate(0px,-7.6px) scale(1.07,0.95)}46%,54%{transform:translate(-5.9px,-7.2px) scale(0.95,1)}}
.rs-sb-te{transform:translate(5.9px,-7.2px) scale(0.95,1)}
@keyframes rs-sb-tc{0%,4%,96%,100%{transform:translate(-14px,-7px) rotate(62deg) scale(0.62,0.95)}21%,29%,71%,79%{transform:translate(0px,-1px) rotate(0deg) scale(0.98,0.63)}46%,54%{transform:translate(14px,-7px) rotate(-62deg) scale(0.62,0.95)}}
.rs-sb-tc{transform:translate(-14px,-7px) rotate(62deg) scale(0.62,0.95)}
@keyframes rs-sb-tp{0%,4%,96%,100%{transform:translate(-7.7px,-5.2px) scale(0.68,1.08)}21%,29%,71%,79%{transform:translate(0px,-3.4px) scale(1.07,0.95)}46%,54%{transform:translate(7.7px,-5.2px) scale(0.68,1.08)}}
.rs-sb-tp{transform:translate(-7.7px,-5.2px) scale(0.68,1.08)}
@keyframes rs-sb-ts{0%,4%,96%,100%{transform:translate(3px,-13.7px) rotate(13deg) scale(0.95,1)}12.5%,87.5%{transform:translate(2.5px,-11.6px) rotate(-38deg) scale(0.37,1)}21%,29%,71%,79%{transform:translate(0px,-10px) rotate(-90deg) scale(0.33,1)}37.5%,62.5%{transform:translate(-2.5px,-11.6px) rotate(-142deg) scale(0.37,1)}46%,50%,54%{transform:translate(-3px,-13.7px) rotate(-193deg) scale(0.95,1)}}
.rs-sb-ts{transform:translate(3px,-13.7px) rotate(13deg) scale(0.95,1)}
@keyframes rs-sb-la{0%,4%,96%,100%{transform:translate(-9px,11.5px) rotate(-5deg)}6.1%,93.9%{transform:translate(-2px,6px) rotate(-4deg)}8.25%,12.5%,87.5%,91.75%{transform:translate(6px,14px) rotate(2deg)}14.6%,85.4%{transform:translate(13px,4px) rotate(7deg)}16.75%,29%,71%,83.25%{transform:translate(19.5px,10.5px) rotate(14deg)}31.1%,68.9%{transform:translate(24px,4px) rotate(3deg)}33.25%,37.5%,62.5%,66.75%{transform:translate(24px,14.5px) rotate(-8deg)}39.6%,60.4%{transform:translate(24px,3px) rotate(-20deg)}41.75%,50%,58.25%{transform:translate(20.5px,10px) rotate(-26deg)}}
.rs-sb-la{transform:translate(-9px,11.5px) rotate(-5deg)}
.rs-sb-alt .rs-sb-la{transform:translate(20.5px,10px) rotate(-26deg)}
@keyframes rs-sb-lk{0%,12.5%,87.5%,100%{transform:rotate(-170deg)}16.75%,29%,71%,83.25%{transform:rotate(-213deg)}33.25%,50%,66.75%{transform:rotate(-160deg)}}
.rs-sb-lk{transform:rotate(-170deg)}
.rs-sb-alt .rs-sb-lk{transform:rotate(-160deg)}
@keyframes rs-sb-lb{0%,8.25%,91.75%,100%{transform:translate(6px,13.5px) rotate(0deg)}10.4%,89.6%{transform:translate(11px,6px) rotate(2deg)}12.5%,16.75%,83.25%,87.5%{transform:translate(16px,15.5px) rotate(2deg)}18.9%,81.1%{transform:translate(23px,7px) rotate(2deg)}21%,33.25%,66.75%,79%{transform:translate(25.4px,18px) rotate(3deg)}35.4%,64.6%{transform:translate(20px,4px) rotate(-30deg)}37.5%,50%,62.5%{transform:translate(10px,-2.8px) rotate(-40deg)}}
.rs-sb-lb{transform:translate(6px,13.5px) rotate(0deg)}
.rs-sb-alt .rs-sb-lb{transform:translate(10px,-2.8px) rotate(-40deg)}
@keyframes rs-sb-ld{0%,4%,96%,100%{transform:translate(21.5px,11.5px) rotate(-10deg)}6.1%,93.9%{transform:translate(15px,-1px) rotate(-20deg)}8.25%,50%,91.75%{transform:translate(10px,-2.8px) rotate(-40deg)}}
.rs-sb-ld{transform:translate(21.5px,11.5px) rotate(-10deg)}
.rs-sb-alt .rs-sb-ld{transform:translate(10px,-2.8px) rotate(-40deg)}
@keyframes rs-sb-h1{0%,100%{transform:rotate(15.9deg)}27%{transform:rotate(4.9deg)}54%{transform:rotate(-9.2deg)}69.2%{transform:rotate(-10.1deg)}84.8%{transform:rotate(3.3deg)}}
@keyframes rs-sb-h2{0%,100%{transform:rotate(-87.8deg)}27%{transform:rotate(-65.6deg)}54%{transform:rotate(-36.2deg)}69.2%{transform:rotate(-43.2deg)}84.8%{transform:rotate(-71.6deg)}}
@keyframes rs-sb-k1{0%,100%{transform:rotate(-162.8deg)}27%{transform:rotate(-122.9deg)}54%{transform:rotate(-89.1deg)}69.2%{transform:rotate(-103.7deg)}84.8%{transform:rotate(-139.2deg)}}
@keyframes rs-sb-k2{0%,100%{transform:rotate(134deg)}27%{transform:rotate(106.9deg)}54%{transform:rotate(77.1deg)}69.2%{transform:rotate(84.9deg)}84.8%{transform:rotate(113.1deg)}}
@keyframes rs-sb-m1{0%,100%{transform:rotate(40.6deg)}27%{transform:rotate(52.2deg)}54%{transform:rotate(55.6deg)}69.2%{transform:rotate(64.4deg)}84.8%{transform:rotate(56.5deg)}}
@keyframes rs-sb-m2{0%,100%{transform:rotate(-44deg)}27%{transform:rotate(-70.6deg)}54%{transform:rotate(-86.8deg)}69.2%{transform:rotate(-88.3deg)}84.8%{transform:rotate(-66.4deg)}}
@keyframes rs-sb-n1{0%,100%{transform:rotate(27.8deg)}27%{transform:rotate(-7.2deg)}54%{transform:rotate(-38.6deg)}69.2%{transform:rotate(-16.3deg)}84.8%{transform:rotate(11.5deg)}}
@keyframes rs-sb-n2{0%,100%{transform:rotate(30.5deg)}27%{transform:rotate(92.3deg)}54%{transform:rotate(129.9deg)}69.2%{transform:rotate(113.1deg)}84.8%{transform:rotate(67.6deg)}}
@keyframes rs-sb-f1{0%,100%{transform:rotate(33.5deg)}27%{transform:rotate(34.3deg)}54%{transform:rotate(47.1deg)}69.2%{transform:rotate(21.3deg)}84.8%{transform:rotate(11.4deg)}}
@keyframes rs-sb-f2{0%,100%{transform:rotate(46.5deg)}27%{transform:rotate(67.9deg)}54%{transform:rotate(73deg)}69.2%{transform:rotate(96.9deg)}84.8%{transform:rotate(85.7deg)}}
@keyframes rs-sb-g1{0%,100%{transform:rotate(116.1deg)}27%{transform:rotate(131.6deg)}54%{transform:rotate(137.7deg)}69.2%{transform:rotate(154.7deg)}84.8%{transform:rotate(140.9deg)}}
@keyframes rs-sb-g2{0%,100%{transform:rotate(-59.5deg)}27%{transform:rotate(-60.7deg)}54%{transform:rotate(-47.4deg)}69.2%{transform:rotate(-82.9deg)}84.8%{transform:rotate(-87.7deg)}}
`;

// A thigh, or a shin with its foot: the lines, over wider ones in the color of the rim.
function Limb({ d, foot }: { d: string; foot?: string }) {
  return (
    <>
      <path className={foot ? "rs-sb-limb rs-sb-hem rs-sb-thin" : "rs-sb-limb rs-sb-hem"} d={d} />
      {foot && <path className="rs-sb-limb rs-sb-hem rs-sb-foot" d={foot} />}
      <path className={foot ? "rs-sb-limb rs-sb-thin" : "rs-sb-limb"} d={d} />
      {foot && <path className="rs-sb-limb rs-sb-foot" d={foot} />}
    </>
  );
}

// The head from above: a crown of six teeth.
const HEAD = (
  <>
    <path
      className="rs-sb-body"
      d="M-8.5 13L-11 19L-7.4 20.2L-8.2 24.2L-4.3 23.4L-3 27.2L0 24.6L3 27.2L4.3 23.4L8.2 24.2L7.4 20.2L11 19L8.5 13Q0 6 -8.5 13Z"
    />
    <path className="rs-sb-eye" d="M-6.8 15.8V16M6.8 15.8V16" />
    <path className="rs-sb-eye rs-sb-glint" d="M-6.2 15.3V15.4M7.4 15.3V15.4" />
  </>
);

// The shin of a foreleg: four teeth and no foot.
const SAW = (
  <path
    className="rs-sb-saw"
    d="M-1.8 1.8L4 2.2L12.4 1.4L15 0L13.8 -1.6L12 -1.6L11 -5L8.7 -2L7.1 -5.6L5 -2.2L3.3 -5.2L1.5 -2L-1 -2Z"
  />
);

// Shin and foot of a hind leg.
const HIND = <Limb d="M0 0Q6 1.4 12 0" foot="M12 0H18.5" />;

// A middle or hind leg of the turning beetle, drawn from the foot.
const WALK = <Limb d="M.5 -5L1.5 -10.5L-11 -17" foot="M0 0L.5 -5" />;

// The three legs of one side of the turning beetle.
const SIDE = (
  <>
    <g className="rs-sb-ld rs-sb-j">{WALK}</g>
    <g className="rs-sb-lb rs-sb-j">{WALK}</g>
    <g className="rs-sb-la rs-sb-j">
      <g transform="translate(0 -15)">
        <g className="rs-sb-lk rs-sb-j">
          <Limb d="M0 0H11" />
        </g>
        <g transform="rotate(90)">{SAW}</g>
      </g>
    </g>
  </>
);

const ART = (
  <g className="rs-sb-scene">
    <path className="rs-sb-floor" d="M-30 82.9H130" />
    <path className="rs-sb-floor rs-sb-sand" d="M-30 86.6H130M-51.6 89.6H130" />
    <g className="rs-sb-push">
      <g className="rs-sb-alt">
        <g transform="translate(28.4 60.5)">
          <g className="rs-sb-g1 rs-sb-j">
            <Limb d="M0 0H11" />
            <g transform="translate(11 0)">
              <g className="rs-sb-g2 rs-sb-j">
                <g transform="scale(1 -1)">{SAW}</g>
              </g>
            </g>
          </g>
        </g>
        <g transform="translate(52.3 40.5)">
          <g className="rs-sb-k1 rs-sb-j">
            <Limb d="M0 0H10" />
            <g transform="translate(10 0)">
              <g className="rs-sb-k2 rs-sb-j">{HIND}</g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(37 62)">
        <g className="rs-sb-n1 rs-sb-j">
          <Limb d="M0 0H10" />
          <g transform="translate(10 0)">
            <g className="rs-sb-n2 rs-sb-j">
              <Limb d="M0 0H8" foot="M8 0H12.5" />
            </g>
          </g>
        </g>
      </g>
    </g>
    <g className="rs-sb-spin">
      <circle className="rs-sb-ball" cx="69.5" cy="54.5" r="25.8" />
      <g transform="translate(69.5 54.5)">
        <path
          className="rs-sb-dent"
          d="M3 -21C13 -21 21 -12 21 -3C20.5 5 14 5 11 -2C8 -8 -2 -8 -4 -13C-5.5 -18 -2 -21 3 -21ZM-17 7C-13 5 -9 9 -10 13C-11 16 -15 15 -17 12C-19 10 -19 8 -17 7ZM4 15C7 14 9 16 8 18C7 20 3 20 2 18C1 17 2 15 4 15Z"
        />
        <path
          className="rs-sb-straw"
          d="M-19 -8Q-12 -7 -7 -1.5M0 5Q5 6 8 9M-8 20L-4 21.5M-13 -17L-10 -19"
        />
      </g>
    </g>
    <g className="rs-sb-push">
      <g transform="translate(46.6 51.7)">
        <g className="rs-sb-h1 rs-sb-j">
          <Limb d="M0 0H12" />
          <g transform="translate(12 0)">
            <g className="rs-sb-h2 rs-sb-j">{HIND}</g>
          </g>
        </g>
      </g>
      <g className="rs-sb-alt">
        <g transform="translate(42 59.4)">
          <g className="rs-sb-m1 rs-sb-j">
            <Limb d="M0 0H10" />
            <g transform="translate(10 0)">
              <g className="rs-sb-m2 rs-sb-j">
                <Limb d="M0 0H7.5" foot="M7.5 0H12.5" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(32.4 62.6)">
        <g className="rs-sb-f1 rs-sb-j">
          <Limb d="M0 0H10" />
          <g transform="translate(10 0)">
            <g className="rs-sb-f2 rs-sb-j">{SAW}</g>
          </g>
        </g>
      </g>
      <g transform="translate(31 51) rotate(42) scale(1.1)">
        <g className="rs-sb-trunk">
          <g transform="rotate(-9 0 9)">
            <g className="rs-sb-nod">{HEAD}</g>
          </g>
          <path
            className="rs-sb-body"
            d="M-12 0C-14 -10 -13 -20 -6 -25C-2 -27.5 5 -27.5 9 -24.5C15 -19 15.5 -8 14 0Z"
          />
          <path className="rs-sb-ln" d="M-3.5 -1Q-6 -14 .5 -26" />
          <path
            className="rs-sb-body"
            d="M-12.5 .5C-15 6 -11 11.5 -4 12.5C2 13.3 9 13 12.5 9.5C15.5 6.5 15.5 3 14 0Q0 -2.5 -12.5 .5Z"
          />
          <path className="rs-sb-shine" d="M0 -19Q-2 -12 -.5 -5M-8 4.5Q-7 7.5 -3.5 8.7" />
        </g>
      </g>
    </g>
    <g className="rs-sb-top" transform="translate(69.5 27)">
      <g className="rs-sb-alt" transform="scale(-1 1)">
        {SIDE}
      </g>
      {SIDE}
      <g className="rs-sb-te">
        <path
          className="rs-sb-body"
          d="M-15.5 1C-15.5 -5.5 -8 -8.5 0 -8.5S15.5 -5.5 15.5 1C15 6 8 8 0 8S-15 6 -15.5 1Z"
        />
      </g>
      <g className="rs-sb-ts">
        <path className="rs-sb-ln" d="M0 0H15" />
      </g>
      <g className="rs-sb-tc">
        <g transform="translate(0 -9)">{HEAD}</g>
      </g>
      <g className="rs-sb-tp">
        <path
          className="rs-sb-body"
          d="M-15 1C-15 -5 -8 -7.2 0 -7.2S15 -5 15 1C14.5 5 11 7 8 7Q0 4.5 -8 7C-11 7 -14.5 5 -15 1Z"
        />
        <path className="rs-sb-shine" d="M-8.5 -2.5Q-3 -4.7 4 -4.3" />
      </g>
    </g>
  </g>
);

/** Sacred scarab spinner. */
export function SacredScarabSpinner(
  props: AnimalSpinnerProps<SacredScarabMorph, SacredScarabBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="sacred-scarab"
      prefix="sb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
