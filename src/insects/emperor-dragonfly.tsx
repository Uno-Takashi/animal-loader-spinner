import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Emperor dragonfly (Anax imperator). Spec: specs/085-emperor-dragonfly/spec.md
//
// From above, on four spread wings.
// Behaviors: patrol (hovers, darts across the frame, hovers, turns and darts back) / groom (hangs on a stem and
// grooms: the forelegs wipe the eyes, one after the other).
// Morphs: the adult male and the adult female.

/** Species metadata. */
export const EMPEROR_DRAGONFLY_INFO = {
  id: "emperor-dragonfly",
  group: "insects",
  nameJa: "コウテイギンヤンマ",
  nameEn: "Emperor dragonfly",
  scientificName: "Anax imperator",
  behaviors: [
    {
      id: "patrol",
      nameJa: "なわばりを見回る",
      nameEn: "Patrol flight",
      descriptionJa:
        "オスは水辺のなわばりを守り、決まった道すじを行ったり来たりして飛ぶ。ほかのオスが来ると追い払う。",
      descriptionEn:
        "The male holds a territory at the water and flies back and forth along a set path. It chases rival males away.",
      cycleSeconds: 4,
    },
    {
      id: "groom",
      nameJa: "身づくろい",
      nameEn: "Grooming",
      descriptionJa:
        "めったに止まらず、休むときは茎などに縦にぶら下がる。止まっている間に頭を動かすのは、体をそうじするときと食べるときだけだった。",
      descriptionEn:
        "It rarely settles, and hangs vertically when it rests. Perched ones were seen to move the head only while they cleaned themselves or ate.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "male", nameJa: "オス", nameEn: "Male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
  ],
  spec: "085-emperor-dragonfly",
} as const satisfies SpeciesInfo;

/** Available morphs (the two sexes). */
export type EmperorDragonflyMorph = (typeof EMPEROR_DRAGONFLY_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EmperorDragonflyBehavior = (typeof EMPEROR_DRAGONFLY_INFO)["behaviors"][number]["id"];

// Kept apart from the metadata, so that the descriptions stay out of the bundle.
const MORPHS = ["male", "female"] as const;
const BEHAVIORS = ["patrol", "groom"] as const;

// body: the abdomen. seam: the two lines on the thorax. A leg that wipes stays beside the pupil: in mono both are ink.
const PALETTE: Palette<
  | "body"
  | "stripe"
  | "thorax"
  | "seam"
  | "eye"
  | "pupil"
  | "glint"
  | "wing"
  | "vein"
  | "costa"
  | "limb"
  | "stem"
> = {
  color: {
    body: "#35a7ee",
    stripe: "#27435f",
    thorax: "#86c440",
    seam: "#4c7f2c",
    eye: "#2f7fd0",
    pupil: "#1d4c8c",
    glint: "#ffffff",
    wing: "#a9c8d9",
    vein: "#7c99ab",
    costa: "#d3a92f",
    limb: "#78625b",
    stem: "#8fae62",
  },
  mono: {
    body: "ink",
    stripe: "paper",
    thorax: "ink",
    seam: "paper",
    eye: "paper",
    pupil: "ink",
    glint: "paper",
    wing: "ink",
    vein: "ink",
    costa: "ink",
    limb: "ink",
    stem: "ink",
  },
  primary: "body",
  secondary: "stripe",
  morphs: {
    female: {
      color: {
        body: "#55bb8c",
        stripe: "#7a4a2c",
        eye: "#5fa63c",
        pupil: "#386d25",
      },
    },
  },
};

// The insect is drawn head up, with the root of the wings at (0, 0). Around it are, from the outside: its place
// (go), its heading (yaw), a small unrest (bob) and the lean into a turn (bank).
//
// The second half of the patrol is the mirror image of the first. In a turn the four pieces of the abdomen follow
// one after the other (lag). A beat: the wings of one side swing and get shorter toward the ends of the stroke, the
// hindwings half a beat after the forewings.
const CSS = `
.rs-df-body{fill:var(--rs-body)}
.rs-df-l{fill:none;stroke:var(--rs-limb);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.rs-df-stripe{stroke:var(--rs-stripe);stroke-width:1.5}
.rs-df-m-female .rs-df-stripe{stroke-width:3.3}
.rs-df-clasp{stroke-width:1.7}
.rs-df-thorax{fill:var(--rs-thorax)}
.rs-df-seam{stroke:var(--rs-seam);stroke-width:1.1}
.rs-df-eye{fill:var(--rs-eye);stroke:var(--rs-thorax);stroke-width:.9}
.rs-df-pupil{fill:var(--rs-pupil)}
.rs-df-glint{fill:var(--rs-glint)}
.rs-df-wing{fill:var(--rs-wing);fill-opacity:.6;stroke:var(--rs-vein);stroke-width:.8;stroke-linejoin:round}
.rs-df-vein{stroke:var(--rs-vein);stroke-width:.6}
.rs-df-costa{stroke:var(--rs-costa);stroke-width:1.1}
.rs-df-stigma{stroke:var(--rs-limb);stroke-width:1.8;stroke-linecap:butt}
.rs-df-stem{stroke:var(--rs-stem);stroke-width:2}
.rs-df-perch{opacity:0}
.rs-df-b-groom .rs-df-perch{opacity:1}
.rs-df-go{transform:translate(50px,40px)}
.rs-df-b-patrol .rs-df-yaw{transform:rotate(24deg)}
.rs-df-b-groom .rs-df-go{transform:translate(50px,38px) rotate(6deg) scale(1.1)}
.rs-df-fore{transform:rotate(-12deg)}
.rs-df-hind{transform:rotate(9deg)}
.rs-df-head{transform-origin:0px -9px}
.rs-df-arm{transform-origin:4px -8px}
.rs-df-shin{transform-origin:13px -15px}
.rs-df-b-patrol .rs-df-go{animation:rs-df-go calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-yaw{animation:rs-df-yaw calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-bank{animation:rs-df-bank calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-bob{animation:rs-df-bob calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-sweep{animation:rs-df-sweep calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-fore{animation:rs-df-fore calc(.25s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-hind{animation:rs-df-hind calc(.25s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.125s / var(--rs-speed))}
.rs-df-b-patrol .rs-df-ring{animation:rs-df-lag calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-patrol .rs-df-r2{animation-delay:calc(-3.94s / var(--rs-speed))}
.rs-df-b-patrol .rs-df-r3{animation-delay:calc(-3.88s / var(--rs-speed))}
.rs-df-b-patrol .rs-df-r4{animation-delay:calc(-3.82s / var(--rs-speed))}
.rs-df-b-groom .rs-df-head{animation:rs-df-tilt calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-groom .rs-df-arm{animation:rs-df-arm calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-groom .rs-df-shin{animation:rs-df-shin calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-groom .rs-df-left .rs-df-arm,.rs-df-b-groom .rs-df-left .rs-df-shin{animation-delay:calc(-2.5s / var(--rs-speed))}
.rs-df-b-groom .rs-df-ring{animation:rs-df-breathe calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-df-b-groom .rs-df-sweep{animation:rs-df-droop calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-df-go{0%,100%{transform:translate(45px,50px) scale(.95)}8%{transform:translate(43.8px,50.4px) scale(.95);animation-timing-function:cubic-bezier(.5,0,.3,1)}21%{transform:translate(77px,49.4px) scale(.95)}27%{transform:translate(74.6px,50px) scale(.95)}34%{transform:translate(75px,50px) scale(.95);animation-timing-function:ease-in}42%{transform:translate(62px,43px) scale(.95);animation-timing-function:ease-out}50%{transform:translate(55px,50px) scale(.95)}58%{transform:translate(56.2px,50.4px) scale(.95);animation-timing-function:cubic-bezier(.5,0,.3,1)}71%{transform:translate(23px,49.4px) scale(.95)}77%{transform:translate(25.4px,50px) scale(.95)}84%{transform:translate(25px,50px) scale(.95);animation-timing-function:ease-in}92%{transform:translate(38px,43px) scale(.95);animation-timing-function:ease-out}}
@keyframes rs-df-yaw{0%,33%{transform:rotate(90deg)}49%,83%{transform:rotate(-90deg)}99%,100%{transform:rotate(90deg)}}
@keyframes rs-df-bank{0%,64%,100%{transform:scaleX(1)}82%{transform:scaleX(.8)}}
@keyframes rs-df-bob{0%,100%{transform:translate(-.6px,.3px)}50%{transform:translate(.6px,-.3px)}}
@keyframes rs-df-sweep{0%,14%,46%,100%{transform:rotate(0deg)}28%{transform:rotate(12deg)}40%{transform:rotate(-6deg)}}
@keyframes rs-df-fore{0%,100%{transform:rotate(-20deg) scaleX(.86)}50%{transform:rotate(-7deg) scaleX(1)}}
@keyframes rs-df-hind{0%,100%{transform:rotate(3deg) scaleX(.88)}50%{transform:rotate(16deg) scaleX(1)}}
@keyframes rs-df-lag{0%,33%,54%,83%,100%{transform:rotate(0deg)}42%{transform:rotate(11deg)}49%{transform:rotate(-3deg)}92%{transform:rotate(-11deg)}99%{transform:rotate(3deg)}}
@keyframes rs-df-tilt{0%,2%,50%,52%,100%{transform:rotate(0deg)}11%,40%{transform:rotate(15deg)}61%,90%{transform:rotate(-15deg)}}
@keyframes rs-df-arm{0%,3%,47%,100%{transform:rotate(0deg)}12%,22%,32%{transform:rotate(106deg)}17%,27%,38%{transform:rotate(74deg)}}
@keyframes rs-df-shin{0%,3%,47%,100%{transform:rotate(0deg)}12%,22%,32%{transform:rotate(-61deg)}17%,27%,38%{transform:rotate(-45deg)}}
@keyframes rs-df-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.97)}}
@keyframes rs-df-droop{0%,100%{transform:rotate(0deg)}50%{transform:rotate(3deg)}}
`;

// The wings of the right side, the root at (0, 0).
const WINGS = (
  <g transform="translate(3 0)">
    <g className="rs-df-sweep">
      <g transform="translate(0 2.5)">
        <g className="rs-df-hind">
          <path
            className="rs-df-wing"
            d="M0 -1.4C10 -2.8 20 -3.6 28 -3C33.4 -2.4 34.4 .8 31.4 3.4C26 8 14 11 6.4 9.8C2.6 9 .6 5 0 1.4Z"
          />
          <path
            className="rs-df-l rs-df-vein"
            d="M2 0C12 1.6 22 1.6 31.4 .4M3 2C10 5 16 6.6 23 7M15 -2.8L16.6 1.4"
          />
          <path className="rs-df-l rs-df-costa" d="M0 -1.4C10 -2.8 20 -3.6 28 -3" />
          <path className="rs-df-l rs-df-stigma" d="M24.6 -2.6L28.6 -2.3" />
        </g>
      </g>
      <g transform="translate(0 -4)">
        <g className="rs-df-fore">
          <path
            className="rs-df-wing"
            d="M0 -1.4C10 -3.2 21 -4.4 30 -4C35.4 -3.6 36.6 -.6 34 1.4C29 5 17 6.4 7.6 5C3 4.2 .6 3 0 1.4Z"
          />
          <path
            className="rs-df-l rs-df-vein"
            d="M2 0C13 .4 24 0 34 -1.4M4 2.4C11 3.8 18 4 25 3.4M17 -3.6L18.6 .2"
          />
          <path className="rs-df-l rs-df-costa" d="M0 -1.4C10 -3.2 21 -4.4 30 -4" />
          <path className="rs-df-l rs-df-stigma" d="M26.4 -3.5L30.6 -3.3" />
        </g>
      </g>
    </g>
  </g>
);

// A piece of the abdomen, two segments long, and the dark band along it, which starts on the band before it.
const RING = "M-3.1 0A3.1 3.1 0 0 1 3.1 0V8.6A3.1 3.1 0 0 1 -3.1 8.6Z";
const BAND = "M0 -3.4V8.6M-1 -.9H1M-1 3.4H1";

const LEGS = <path className="rs-df-l rs-df-grip" d="M4 -4.5L10.6 -1.6L1 4M3 3L12 9L0 14" />;

const ARM = (
  <g className="rs-df-arm">
    <g className="rs-df-shin">
      <path className="rs-df-l" d="M13 -15L1.2 -26.5" />
    </g>
    <path className="rs-df-l" d="M4 -8L13 -15" />
  </g>
);

// The eyes meet along the midline, x = 0.
const EYE = (
  <>
    <path
      className="rs-df-eye"
      d="M0 -19C1.4 -21 4.6 -21.6 7 -19.6C9.8 -17 9.8 -12.6 7.2 -10.8C4.8 -9.2 1.4 -10 0 -12Z"
    />
    <ellipse className="rs-df-pupil" cx="3.3" cy="-15.6" rx="1.6" ry="2.4" />
  </>
);

const ART = (
  <g className="rs-df-go">
    <path className="rs-df-l rs-df-stem rs-df-perch" d="M0 -44C.6 -24 -1 2 4 22C7 34 10 46 10 60" />
    <g className="rs-df-yaw">
      <g className="rs-df-bob">
        <g className="rs-df-bank">
          <g className="rs-df-perch">
            {LEGS}
            <g transform="scale(-1 1)">{LEGS}</g>
          </g>
          {WINGS}
          <g transform="scale(-1 1)">{WINGS}</g>
          <g transform="translate(0 7)">
            <g className="rs-df-ring">
              <path
                className="rs-df-body"
                d="M-4.2 -1C-5.2 3 -3.4 5 -3.1 8.6A3.1 3.1 0 0 0 3.1 8.6C3.4 5 5.2 3 4.2 -1Z"
              />
              <path className="rs-df-l rs-df-stripe" d="M0 2V8.6M-1 3.4H1" />
              <g transform="translate(0 8.6)">
                <g className="rs-df-ring rs-df-r2">
                  <path className="rs-df-body" d={RING} />
                  <path className="rs-df-l rs-df-stripe" d={BAND} />
                  <g transform="translate(0 8.6)">
                    <g className="rs-df-ring rs-df-r3">
                      <path className="rs-df-body" d={RING} />
                      <path className="rs-df-l rs-df-stripe" d={BAND} />
                      <g transform="translate(0 8.6)">
                        <g className="rs-df-ring rs-df-r4">
                          <path className="rs-df-l rs-df-clasp" d="M-1.3 7L-1.8 11M1.3 7L1.8 11" />
                          <path
                            className="rs-df-body"
                            d="M-3.1 0A3.1 3.1 0 0 1 3.1 0L2.5 7Q0 9 -2.5 7Z"
                          />
                          <path
                            className="rs-df-l rs-df-stripe"
                            d="M0 -3.4V6.4M-1 -.9H1M-1 3.4H1"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
          <g className="rs-df-head">
            <ellipse className="rs-df-thorax" cx="0" cy="-16" rx="4.6" ry="6.6" />
            {EYE}
            <g transform="scale(-1 1)">{EYE}</g>
            <circle className="rs-df-glint" cx="3.9" cy="-16.8" r=".9" />
            <circle className="rs-df-glint" cx="-2.7" cy="-16.8" r=".9" />
          </g>
          <g className="rs-df-perch">
            {ARM}
            <g className="rs-df-left" transform="matrix(-1 0 0 1 0 1.5)">
              {ARM}
            </g>
          </g>
          <path
            className="rs-df-thorax"
            d="M0 -11C5 -11 6.6 -6 6 -1C5.6 4 4.6 8 0 8C-4.6 8 -5.6 4 -6 -1C-6.6 -6 -5 -11 0 -11Z"
          />
          <path
            className="rs-df-l rs-df-seam"
            d="M-3.6 -5.4Q0 -3 3.6 -5.4M-3.4 1.6Q0 3.6 3.4 1.6"
          />
        </g>
      </g>
    </g>
  </g>
);

/**
 * Emperor dragonfly spinner. You can pick a behavior (patrol flight / grooming) and a sex as the
 * morph (male / female).
 */
export function EmperorDragonflySpinner(
  props: AnimalSpinnerProps<EmperorDragonflyMorph, EmperorDragonflyBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="emperor-dragonfly"
      prefix="df"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
