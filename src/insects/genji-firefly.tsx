import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Genji firefly (Nipponoluciola cruciata). Spec: specs/051-genji-firefly/spec.md
//
// Seen from the side, head to the right. A flying male hangs in the air with the head up, the wing cases
// raised and the hindwings beating; the lantern is on the underside of the last segments of the abdomen.
// Behaviors: glow (the light swells, stays and fades more slowly) / glow together (other males around it
// swell and fade with it) / perch and glow (a female on a leaf, wing cases closed, gives one soft pulse).
// The light never blinks: it takes most of a second to come and longer to go.

/** Species metadata. */
export const GENJI_FIREFLY_INFO = {
  id: "genji-firefly",
  group: "insects",
  nameJa: "ゲンジボタル",
  nameEn: "Genji firefly",
  scientificName: "Nipponoluciola cruciata",
  behaviors: [
    {
      id: "glow",
      nameJa: "飛びながら光る",
      nameEn: "Glow in flight",
      descriptionJa:
        "オスは体を立てるように傾けて飛び、腹の先の発光器をゆっくり明るくし、さらにゆっくり消す。これを繰り返してメスを探す。",
      descriptionEn:
        "A male flies with its body tilted steeply, and the lantern at the end of its abdomen slowly brightens and more slowly fades, again and again, as it searches for a female.",
      cycleSeconds: 4,
    },
    {
      id: "sync",
      nameJa: "そろって光る",
      nameEn: "Glow together",
      descriptionJa: "群れて飛ぶオスたちが、光る間合いをそろえて、いっせいに明るくなり暗くなる。",
      descriptionEn:
        "Males flying in a group keep the same rhythm, and all their lights brighten and fade together.",
      cycleSeconds: 4,
    },
    {
      id: "perch",
      nameJa: "葉の上で光る",
      nameEn: "Glow on a leaf",
      descriptionJa: "メスは草や木の葉にとまり、オスの明滅には合わせずに、ぽつりと一度ずつ光る。",
      descriptionEn:
        "A female sits on grass or a leaf and gives single glows, out of step with the males.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "051-genji-firefly",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GenjiFireflyMorph = (typeof GENJI_FIREFLY_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GenjiFireflyBehavior = (typeof GENJI_FIREFLY_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["glow", "sync", "perch"] as const;

// edge: a thin rim around the whole animal, which keeps the black insect visible on a dark page; the other
// males of "glow together" are drawn in it too, as they are farther away. lit and lantern: the two ends of
// the light's color. rib: the veins of the leaf.
const PALETTE: Palette<
  "body" | "glow" | "lit" | "lantern" | "pink" | "edge" | "shine" | "eye" | "wing" | "leaf" | "rib"
> = {
  color: {
    body: "#39353c",
    glow: "#c4e62f",
    lit: "#e4f75a",
    lantern: "#e6dcb4",
    pink: "#e8647c",
    edge: "#7d747f",
    shine: "#6d6670",
    eye: "#17151a",
    wing: "#b2977a",
    leaf: "#6c9a55",
    rib: "#a9c78e",
  },
  mono: {
    body: "ink",
    glow: "ink",
    lit: "paper",
    lantern: "paper",
    pink: "paper",
    edge: "ink",
    shine: "paper",
    eye: "ink",
    wing: "ink",
    leaf: "ink",
    rib: "paper",
  },
  primary: "body",
  secondary: "glow",
};

// The insect is drawn lying level, head to the right, back up. rs-gf-bug turns it: steep in flight, level on
// the leaf. rs-gf-fly holds what belongs to a flying insect only, rs-gf-sit what belongs to a sitting one.
// The artwork at rest is lit: under reduced motion the light stays on.
//
// The light is three discs that grow and appear together (rs-gf-swell, rs-gf-pulse), and the lantern
// changes color at the same times (rs-gf-lamp, rs-gf-dim). In mono the growing discs carry it alone.
// A hindwing sweeps from behind the raised wing cases, past the abdomen, to below the breast, and back. In
// the middle of the stroke it points toward the viewer: it is seen narrower and a little shorter.
const CSS = `
.rs-gf-edge{--rs-body:var(--rs-edge);--rs-gf-r:1.4px}
.rs-gf-body{fill:var(--rs-body);stroke:var(--rs-body);stroke-width:var(--rs-gf-r,0px);stroke-linejoin:round}
.rs-gf-rib,.rs-gf-leg,.rs-gf-foot,.rs-gf-ant,.rs-gf-shine,.rs-gf-vein{fill:none;stroke:var(--rs-body);stroke-linecap:round;stroke-linejoin:round}
.rs-gf-leg{stroke-width:calc(1.7px + var(--rs-gf-r,0px))}
.rs-gf-foot{stroke-width:calc(1.2px + var(--rs-gf-r,0px))}
.rs-gf-ant{stroke-width:calc(1.3px + var(--rs-gf-r,0px))}
.rs-gf-shine{stroke:var(--rs-shine);stroke-width:1.3}
.rs-gf-rib{stroke:var(--rs-rib);stroke-width:1.1}
.rs-gf-more{--rs-body:var(--rs-edge)}
.rs-gf-more .rs-gf-halo{transform:scale(1.35)}
.rs-gf-pink{fill:var(--rs-pink)}
.rs-gf-eye{fill:var(--rs-eye);stroke:var(--rs-shine);stroke-width:.9}
.rs-gf-glint{fill:var(--rs-lantern)}
.rs-gf-wing{fill:var(--rs-wing);stroke:var(--rs-shine);stroke-width:.8}
.rs-gf-vein{stroke:var(--rs-shine);stroke-width:.8}
.rs-gf-leaf{fill:var(--rs-leaf)}
.rs-gf-stem{fill:none;stroke:var(--rs-leaf);stroke-width:2.2;stroke-linecap:round}
.rs-gf-lamp{fill:var(--rs-lit)}
.rs-gf-halo{fill:var(--rs-glow);opacity:.22;transform-origin:21px 53px}
.rs-gf-core{opacity:.6}
.rs-gf-light{transform-origin:21px 53px}
.rs-gf-bug{transform-origin:60px 47px;transform:translate(4px,-6.5px) rotate(-55deg) scale(.92)}
.rs-gf-abd{transform-origin:47px 50px;transform:rotate(4deg)}
.rs-gf-end{transform-origin:27px 51px;transform:rotate(8deg)}
.rs-gf-e1,.rs-gf-e2{transform-origin:61px 45px;transform:rotate(100deg) scale(.82)}
.rs-gf-e2{transform:rotate(116deg) scale(.8)}
.rs-gf-w1,.rs-gf-w2{transform-origin:57px 46px;opacity:.7}
.rs-gf-w1{transform:rotate(8deg)}
.rs-gf-w2{transform:rotate(19deg) scale(.95)}
.rs-gf-a1,.rs-gf-a2{transform-origin:81px 47px}
.rs-gf-sit,.rs-gf-more{display:none}
.rs-gf-b-perch .rs-gf-sit,.rs-gf-b-sync .rs-gf-more{display:inline}
.rs-gf-b-perch .rs-gf-fly{display:none}
.rs-gf-b-perch .rs-gf-bug{transform:translate(-2px,-5px) rotate(8deg) scale(.9)}
.rs-gf-b-perch .rs-gf-e1{transform:rotate(0deg)}
.rs-gf-b-perch .rs-gf-abd{transform:rotate(-4deg)}
.rs-gf-b-perch .rs-gf-end{transform:rotate(-8deg)}
.rs-gf-air{transform-origin:50px 50px}
.rs-gf-b-perch .rs-gf-halo{transform:translate(5px,8px) scale(.85)}
.rs-gf-b-perch .rs-gf-light{transform-origin:26px 59px}
.rs-gf-lit{fill:var(--rs-lit);opacity:.7}
.rs-gf-b-sync .rs-gf-air{transform:translate(-1px,0px) scale(.7)}
.rs-gf-b-glow .rs-gf-light,.rs-gf-b-sync .rs-gf-light{animation:rs-gf-swell calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-glow .rs-gf-lamp,.rs-gf-b-sync .rs-gf-lamp{animation:rs-gf-lamp calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-glow .rs-gf-hover,.rs-gf-b-sync .rs-gf-hover{animation:rs-gf-hover calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-glow .rs-gf-w1,.rs-gf-b-sync .rs-gf-w1{animation:rs-gf-beat calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-glow .rs-gf-w2,.rs-gf-b-sync .rs-gf-w2{animation:rs-gf-beat2 calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-sync .rs-gf-m1 .rs-gf-light,.rs-gf-b-sync .rs-gf-m1 .rs-gf-lamp{animation-delay:calc(-.1s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m2 .rs-gf-light,.rs-gf-b-sync .rs-gf-m2 .rs-gf-lamp{animation-delay:calc(-.05s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m3 .rs-gf-light,.rs-gf-b-sync .rs-gf-m3 .rs-gf-lamp{animation-delay:calc(-3.95s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m4 .rs-gf-light,.rs-gf-b-sync .rs-gf-m4 .rs-gf-lamp{animation-delay:calc(-.03s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m1 .rs-gf-w1{animation-delay:calc(-.15s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m2 .rs-gf-w1{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m3 .rs-gf-w1{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-gf-b-sync .rs-gf-m4 .rs-gf-w1{animation-delay:calc(-.35s / var(--rs-speed))}
.rs-gf-b-perch .rs-gf-light{animation:rs-gf-pulse calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-perch .rs-gf-lamp{animation:rs-gf-dim calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-perch .rs-gf-a1{animation:rs-gf-feel calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-gf-b-perch .rs-gf-a2{animation:rs-gf-feel2 calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gf-swell{0%,20%,85%,100%{transform:scale(.3);opacity:0}42%,50%{transform:scale(1);opacity:1}}
@keyframes rs-gf-lamp{0%,20%,85%,100%{fill:var(--rs-lantern)}42%,50%{fill:var(--rs-lit)}}
@keyframes rs-gf-hover{0%,100%{transform:translate(0px,1.5px)}50%{transform:translate(1px,-1.5px)}}
@keyframes rs-gf-beat{0%,100%{transform:rotate(8deg) scale(1,1);animation-timing-function:ease-in}25%{transform:rotate(-80deg) scale(.5,.7);animation-timing-function:ease-out}50%{transform:rotate(-168deg) scale(.95,.8);animation-timing-function:ease-in}75%{transform:rotate(-80deg) scale(.5,.7);animation-timing-function:ease-out}}
@keyframes rs-gf-beat2{0%,100%{transform:rotate(19deg) scale(.95,.95);animation-timing-function:ease-in}25%{transform:rotate(-78deg) scale(.5,.7);animation-timing-function:ease-out}50%{transform:rotate(-176deg) scale(.9,.76);animation-timing-function:ease-in}75%{transform:rotate(-78deg) scale(.5,.7);animation-timing-function:ease-out}}
@keyframes rs-gf-pulse{0%,25%,70%,100%{transform:scale(.3);opacity:0}40%,46%{transform:scale(1);opacity:1}}
@keyframes rs-gf-dim{0%,25%,70%,100%{fill:var(--rs-lantern)}40%,46%{fill:var(--rs-lit)}}
@keyframes rs-gf-feel{0%,72%,94%,100%{transform:rotate(0deg)}80%,86%{transform:rotate(-22deg)}}
@keyframes rs-gf-feel2{0%,4%,24%,100%{transform:rotate(0deg)}11%,17%{transform:rotate(20deg)}}
`;

// A wing case, drawn closed over the back.
const CASE = (
  <path
    className="rs-gf-body"
    d="M63.5 42C57 39.4 46 39 34 40C22 41 12.5 44.6 11.5 49.2C11 52.8 17 53.4 26 53.4L57 54C61.5 54 64.8 48 63.5 42Z"
  />
);

// A hindwing, drawn standing up from the back.
const WING = (
  <>
    <path
      className="rs-gf-wing"
      d="M59 46C62 34 64 14 61 0C59 -9 52 -13 46.5 -10C39 -6 38 8 41 20C44 33 51 42 56 47Z"
    />
    <path
      className="rs-gf-vein"
      d="M57.5 44C59 28 58 10 51 -3M57 44C54 30 50 16 45 5M56.5 44C52 35 47 27 43 19"
    />
  </>
);

// The parts that form the outline. Each is drawn twice: in the rim, and in its own color.
const LEGS = (
  <>
    <g className="rs-gf-fly">
      <path className="rs-gf-leg" d="M64 56L69 63L65 67M56 58L58 66L52 69M49 57L45 65L38 63" />
      <path className="rs-gf-foot" d="M65 67L67.5 70.5M52 69L52.5 73M38 63L34.5 66" />
    </g>
    <g className="rs-gf-sit">
      <path
        className="rs-gf-leg"
        d="M65 54L72 60L75 71.5M54 56L57 61L54 69.5M46 56L35 60L29 68.5M61 55L65 61L63.5 69.5M51 57L50 62L46 68.5M46 57L41 61L38.5 68"
      />
      <path
        className="rs-gf-foot"
        d="M75 71.5L80 74.3M54 69.5L49 70.8M29 68.5L24 70M63.5 69.5L68 71.6M46 68.5L42 69.8M38.5 68L34.5 69.6"
      />
    </g>
  </>
);

const ANTENNAE = (
  <>
    <path className="rs-gf-ant rs-gf-a2" d="M81 46C85 40 90 37 97 36.5" />
    <path className="rs-gf-ant rs-gf-a1" d="M82 47C88 44 94 44 101 48" />
  </>
);

const TRUNK = (
  <>
    <g className="rs-gf-abd">
      <path className="rs-gf-body" d="M50 44C42 43 34 44 27.5 45L27.5 57.6C35 59 43 59.5 50 58Z" />
      <path
        className="rs-gf-body rs-gf-end"
        d="M29 45C21 45.6 14.5 48 13.5 52C13.5 56 20 57.7 29 57.8Z"
      />
    </g>
    <path
      className="rs-gf-body"
      d="M64 43.5C57 42 49 43 45 45C43 50 45 57 50 59.5C56 61.5 63 59 66 55Z"
    />
    <path
      className="rs-gf-body"
      d="M72 42.5C78 40 84 43 84.5 48.5C84.5 53.6 81 56 76 56C73.5 56 71 55 70 53Z"
    />
    <path
      className="rs-gf-body"
      d="M61 43C65 38.8 72 38.8 77 42.5C78.6 47 77.6 52.5 74 56.6C70 58.8 64.5 58.8 61 57C59.4 52 59.4 47 61 43Z"
    />
  </>
);

// The light around the lantern.
const LIGHT = (
  <>
    <circle className="rs-gf-halo" cx="21" cy="53" r="23" />
    <circle className="rs-gf-halo" cx="21" cy="53" r="17" />
    <circle className="rs-gf-halo rs-gf-core" cx="21" cy="53" r="11" />
  </>
);

// The lantern, on the underside: the last two visible segments of a male, the first of them alone in a female.
const LAMP = (
  <g className="rs-gf-end">
    <path
      className="rs-gf-lamp rs-gf-fly"
      d="M29 49.2C26.4 49.2 24 49.4 22 49.7C21.4 52 21.5 54.6 22.4 56.7C24.4 56.9 26.6 57 29 57Z"
    />
    <path
      className="rs-gf-lamp rs-gf-fly"
      d="M20.8 49.9C17.8 50.4 15.7 51.4 14.8 52.4C15.2 54.6 17.8 55.9 21.2 56.5C20.4 54.4 20.3 52 20.8 49.9Z"
    />
    <path
      className="rs-gf-lamp rs-gf-sit"
      d="M32 51L32.4 57.2C27.6 57.6 22.4 57 18.6 55.6C18 54 18 52.4 18.4 51Z"
    />
  </g>
);

// The pronotum is pink, with a dark line along the middle of the back that widens into the arms of a cross.
const PINK = (
  <path
    className="rs-gf-pink"
    d="M62 45C64.4 44.2 66.6 44.2 67.6 44.6C67.8 46 66.9 46.4 66.9 47.6C66.9 50.2 71.1 50.2 71.1 47.6C71.1 46.4 70.2 46 70.4 44.5C72.4 44.2 74.4 44.5 75.6 45.2C76 49 75.2 52.6 73 55.4C69.6 57.2 65.2 57.2 62 55.8C61 52 61 48.4 62 45Z"
  />
);

// Another male, farther away: the same animal without the small parts.
const OTHER = (
  <g className="rs-gf-bug">
    <g className="rs-gf-light">{LIGHT}</g>
    <g className="rs-gf-w1">{WING}</g>
    <g className="rs-gf-e2">{CASE}</g>
    {TRUNK}
    <g className="rs-gf-abd">{LAMP}</g>
    {PINK}
    <g className="rs-gf-e1">{CASE}</g>
  </g>
);

const ART = (
  <>
    <g className="rs-gf-more">
      <g className="rs-gf-hover rs-gf-m1">
        <g transform="translate(-1 1) scale(.36)">{OTHER}</g>
      </g>
      <g className="rs-gf-hover rs-gf-m2">
        <g transform="translate(74.4 7) scale(.25)">{OTHER}</g>
      </g>
      <g className="rs-gf-hover rs-gf-m3">
        <g transform="translate(68.6 66) scale(.31)">{OTHER}</g>
      </g>
      <g className="rs-gf-hover rs-gf-m4">
        <g transform="translate(3 73) scale(.24)">{OTHER}</g>
      </g>
    </g>
    <g className="rs-gf-air">
      <g className="rs-gf-hover">
        <g className="rs-gf-bug">
          {/* The leaf (in "glow on a leaf" only) and the light, behind the animal */}
          <g className="rs-gf-sit">
            <path className="rs-gf-stem" d="M12 72C9 71.6 6 70 2 71" />
            <path className="rs-gf-leaf" d="M9 70.4C28 65.6 76 68 103 82C78 92 32 92.4 9 70.4Z" />
            <path
              className="rs-gf-rib"
              d="M18 74.4C40 80 66 83 90 82.4M36 78.2L46 73.6M52 80.8L64 75.8M40 79L46 84.6M58 81.4L66 86"
            />
          </g>
          <g className="rs-gf-light">
            <ellipse
              className="rs-gf-lit rs-gf-sit"
              cx="34"
              cy="75.4"
              rx="14"
              ry="4.2"
              transform="rotate(8 34 75.4)"
            />
            {LIGHT}
          </g>
          {/* The rim: the outline of every part, wider, behind the whole animal */}
          <g className="rs-gf-edge">
            {LEGS}
            {ANTENNAE}
            <g className="rs-gf-e2 rs-gf-fly">{CASE}</g>
            {TRUNK}
            <g className="rs-gf-e1">{CASE}</g>
          </g>
          {/* Far wing and wing case, legs, antennae, body; then the near wing and wing case */}
          <g className="rs-gf-w2 rs-gf-fly">{WING}</g>
          <g className="rs-gf-e2 rs-gf-fly">{CASE}</g>
          {LEGS}
          {ANTENNAE}
          {TRUNK}
          <g className="rs-gf-abd">
            {LAMP}
            <path
              className="rs-gf-shine"
              d="M33.5 53C33 54.6 33 56 33.4 57.4M40 53C39.6 54.8 39.6 56.6 40 58.2"
            />
          </g>
          {PINK}
          <circle className="rs-gf-eye" cx="80" cy="48.6" r="3.1" />
          <circle className="rs-gf-glint" cx="81" cy="47.5" r="1" />
          <g className="rs-gf-w1 rs-gf-fly">{WING}</g>
          <g className="rs-gf-e1">
            {CASE}
            <path className="rs-gf-shine" d="M55 42.8C46 41.8 34 42.4 24 45" />
            <path
              className="rs-gf-shine rs-gf-fly"
              d="M46 54.6L26 54.2C20 54.2 14 53.6 11.6 51.6"
            />
          </g>
        </g>
      </g>
    </g>
  </>
);

/**
 * Genji firefly spinner. You can pick a behavior (glow in flight / glow together / glow on a leaf).
 */
export function GenjiFireflySpinner(
  props: AnimalSpinnerProps<GenjiFireflyMorph, GenjiFireflyBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="genji-firefly"
      prefix="gf"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
