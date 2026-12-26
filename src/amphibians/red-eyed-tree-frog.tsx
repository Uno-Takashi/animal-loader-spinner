import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Red-eyed tree frog (Agalychnis callidryas). Spec: specs/080-red-eyed-tree-frog/spec.md
//
// Sitting on a twig, the body from the side with its head to the left, the face half turned to the viewer.
// The artwork is drawn awake: that is the rest pose of both behaviors.
// Behaviors: wake (it sinks flat and the lids cover the eyes; the eyes open first, then it rises) / shake (it
// stands up and its hind legs shake the rump and the twig).
// Morphs: the color of the flanks, which differs by region.

/** Species metadata. */
export const RED_EYED_TREE_FROG_INFO = {
  id: "red-eyed-tree-frog",
  group: "amphibians",
  nameJa: "アカメアマガエル",
  nameEn: "Red-eyed tree frog",
  scientificName: "Agalychnis callidryas",
  behaviors: [
    {
      id: "wake",
      nameJa: "目を覚ます",
      nameEn: "Waking up",
      descriptionJa:
        "眠るときは足を体に引き寄せて脇腹の色を隠し、金色の模様がある膜で目を覆う。目が開くと赤い目があらわれ、体を起こすと脇腹のしま模様が見える。夜に活動する。",
      descriptionEn:
        "Asleep, it pulls in its legs, which hides the color of its flanks, and covers its eyes with a membrane marked in gold. The red eyes open, and as it gets up the striped flanks show. It is active at night.",
      cycleSeconds: 6,
    },
    {
      id: "shake",
      nameJa: "枝をゆらす",
      nameEn: "Shaking the branch",
      descriptionJa:
        "オスどうしが争うとき、四本のあしで立ち、後ろあしをすばやく曲げ伸ばしして体をゆする。その振動が植物を伝わり、相手への合図になる。",
      descriptionEn:
        "In a contest between males it stands up on all fours and quickly bends and stretches its hind legs, so that its body shakes. The vibrations travel through the plant and are a signal to the rival.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "blue-flanks", nameJa: "青い脇腹", nameEn: "Blue flanks" },
    { id: "orange-flanks", nameJa: "オレンジの脇腹", nameEn: "Orange flanks" },
    { id: "purple-flanks", nameJa: "紫の脇腹", nameEn: "Purple flanks" },
  ],
  spec: "080-red-eyed-tree-frog",
} as const satisfies SpeciesInfo;

/** Available morphs (regional colors of the flanks). */
export type RedEyedTreeFrogMorph = (typeof RED_EYED_TREE_FROG_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type RedEyedTreeFrogBehavior = (typeof RED_EYED_TREE_FROG_INFO)["behaviors"][number]["id"];

const MORPHS = ["blue-flanks", "orange-flanks", "purple-flanks"] as const;
const BEHAVIORS = ["wake", "shake"] as const;

// far, chest and toe set apart what lies behind; edge parts the limbs from the body and is the only one of them that
// is paper in mono. plant and midrib are the plant.
const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "belly"
  | "chest"
  | "flank"
  | "bar"
  | "foot"
  | "toe"
  | "eye"
  | "rim"
  | "pupil"
  | "glint"
  | "lid"
  | "plant"
  | "midrib"
> = {
  color: {
    body: "#5fb832",
    far: "#418a2a",
    edge: "#357a22",
    belly: "#f8f0d6",
    chest: "#e4d7ae",
    flank: "#2f55b4",
    bar: "#f3d455",
    foot: "#f47a1f",
    toe: "#d95f12",
    eye: "#e3281e",
    rim: "#8f1712",
    pupil: "#1c1213",
    glint: "#ffffff",
    lid: "#e9c65a",
    plant: "#2f7a52",
    midrib: "#8cc79a",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "paper",
    belly: "ink",
    chest: "ink",
    flank: "paper",
    bar: "ink",
    foot: "ink",
    toe: "ink",
    eye: "paper",
    rim: "ink",
    pupil: "ink",
    glint: "paper",
    lid: "paper",
    plant: "ink",
    midrib: "paper",
  },
  primary: "body",
  secondary: "flank",
  morphs: {
    "orange-flanks": { color: { flank: "#e9741c", bar: "#fbe48f" } },
    "purple-flanks": { color: { flank: "#8455b5" } },
  },
};

// The hands and feet stay where they are. Each limb is built from there up to the shoulder or hip, and its angles were
// solved for every keyframe, so that it ends where the trunk has taken the joint.
const CSS = `
.rs-tf-g{fill:var(--rs-body)}
.rs-tf-belly{fill:var(--rs-belly)}
.rs-tf-chest{fill:var(--rs-chest)}
.rs-tf-flank{fill:var(--rs-flank)}
.rs-tf-bar{fill:none;stroke:var(--rs-bar);stroke-width:1.9;stroke-linecap:round}
.rs-tf-limb,.rs-tf-rim{fill:none;stroke:var(--rs-body);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.rs-tf-far .rs-tf-limb{stroke:var(--rs-far)}
.rs-tf-rim{stroke:var(--rs-edge);stroke-width:8.8}
.rs-tf-foot{fill:none;stroke:var(--rs-foot);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.rs-tf-pad{fill:var(--rs-foot)}
.rs-tf-far .rs-tf-foot{stroke:var(--rs-toe)}
.rs-tf-far .rs-tf-pad{fill:var(--rs-toe)}
.rs-tf-line{fill:none;stroke:var(--rs-edge);stroke-width:1.2;stroke-linecap:round}
.rs-tf-eye{fill:var(--rs-eye);stroke:var(--rs-rim);stroke-width:1.2}
.rs-tf-pupil{fill:var(--rs-pupil)}
.rs-tf-glint{fill:var(--rs-glint)}
.rs-tf-slit{fill:var(--rs-lid);stroke:var(--rs-edge);stroke-width:.8}
.rs-tf-twig{fill:none;stroke:var(--rs-plant);stroke-width:3;stroke-linecap:round}
.rs-tf-blade{fill:var(--rs-plant)}
.rs-tf-mid{fill:none;stroke:var(--rs-midrib);stroke-width:1.2;stroke-linecap:round}
.rs-tf-sprig{transform-origin:94px 70px}
.rs-tf-hand{transform-origin:42px 81px}
.rs-tf-hand-far{transform-origin:22.5px 81px}
.rs-tf-toes{transform-origin:72px 81px}
.rs-tf-throat{transform-origin:34px 48px;animation:rs-tf-pump calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-back{transform-origin:88px 77px}
.rs-tf-trunk{transform-origin:84px 82px}
.rs-tf-a1{transform-origin:42px 80.5px}
.rs-tf-a2{transform-origin:56px 67px}
.rs-tf-f1{transform-origin:23px 80px}
.rs-tf-f2{transform-origin:25px 68px}
.rs-tf-l1{transform-origin:69px 82px}
.rs-tf-l2{transform-origin:87px 76px}
.rs-tf-l3{transform-origin:60px 69px}
.rs-tf-lid{transform-origin:44px 35.3px;transform:scale(.3,0)}
.rs-tf-lid-far{transform-origin:15.5px 33.7px;transform:scale(.3,0)}
.rs-tf-b-wake .rs-tf-trunk{animation:rs-tf-w-trunk calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-head{animation:rs-tf-w-head calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-a1{animation:rs-tf-w-a1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-a2{animation:rs-tf-w-a2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-f1{animation:rs-tf-w-f1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-f2{animation:rs-tf-w-f2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-l1{animation:rs-tf-w-l1 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-l2{animation:rs-tf-w-l2 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-l3{animation:rs-tf-w-l3 calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-trunk{animation:rs-tf-s-trunk calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-head{animation:rs-tf-s-head calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-a1{animation:rs-tf-s-a1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-a2{animation:rs-tf-s-a2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-f1{animation:rs-tf-s-f1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-f2{animation:rs-tf-s-f2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-l1{animation:rs-tf-s-l1 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-l2{animation:rs-tf-s-l2 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-l3{animation:rs-tf-s-l3 calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-lid,.rs-tf-b-wake .rs-tf-lid-far{animation:rs-tf-lid calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-near{animation:rs-tf-near calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-other{animation:rs-tf-other calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-hand,.rs-tf-b-wake .rs-tf-toes{animation:rs-tf-toes calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-hand-far{animation:rs-tf-hand calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-wake .rs-tf-back{animation:rs-tf-back calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-tf-b-shake .rs-tf-sprig{animation:rs-tf-sprig calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-tf-w-trunk{0%,28%,92%,100%{transform:translate(0px,0px) rotate(0deg) scale(1,1)}46%,71%{transform:translate(1px,1px) rotate(0deg) scale(1,.6)}83%{transform:translate(0px,-1.5px) rotate(0deg) scale(1,1)}}
@keyframes rs-tf-s-trunk{0%,8%,84%,100%{transform:translate(0px,0px) rotate(0deg)}16%,72%{transform:translate(0px,-6px) rotate(0deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:translate(0px,-2px) rotate(5deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:translate(0px,-9px) rotate(-5.5deg)}}
@keyframes rs-tf-w-head{0%,28%,92%,100%{transform:translate(0px,0px)}46%,71%{transform:translate(1px,27.5px)}83%{transform:translate(-.5px,-2.5px)}}
@keyframes rs-tf-s-head{0%,8%,84%,100%{transform:translate(0px,0px)}16%,72%{transform:translate(-.8px,-6.6px)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:translate(-.5px,-6px)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:translate(-1.2px,-7.2px)}}
@keyframes rs-tf-w-a1{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(36.6deg)}83%{transform:rotate(-7.4deg)}}
@keyframes rs-tf-s-a1{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(-22.3deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(-15.5deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(-21.9deg)}}
@keyframes rs-tf-w-a2{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(-52.3deg)}83%{transform:rotate(13.6deg)}}
@keyframes rs-tf-s-a2{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(41.9deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(37.8deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(32.2deg)}}
@keyframes rs-tf-w-f1{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(-5.4deg)}83%{transform:rotate(12.6deg)}}
@keyframes rs-tf-s-f1{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(10.2deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(14.1deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(7.2deg)}}
@keyframes rs-tf-w-f2{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(72deg)}83%{transform:rotate(-23.9deg)}}
@keyframes rs-tf-s-f2{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(-24deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(-24.1deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(-23.9deg)}}
@keyframes rs-tf-w-l1{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(15.4deg)}83%{transform:rotate(-1.4deg)}}
@keyframes rs-tf-s-l1{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(-8.8deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(3.1deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(-18.7deg)}}
@keyframes rs-tf-w-l2{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(-15.2deg)}83%{transform:rotate(2.5deg)}}
@keyframes rs-tf-s-l2{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(16.2deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(2.1deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(30.2deg)}}
@keyframes rs-tf-w-l3{0%,28%,92%,100%{transform:rotate(0deg)}46%,71%{transform:rotate(-2.7deg)}83%{transform:rotate(-3.6deg)}}
@keyframes rs-tf-s-l3{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(-7.1deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(-7.3deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(-5.9deg)}}
@keyframes rs-tf-sprig{0%,8%,84%,100%{transform:rotate(0deg)}16%,72%{transform:rotate(1deg)}20%,25.6%,31.2%,36.8%,42.4%,48%,53.6%,59.2%{transform:rotate(-3deg)}22.8%,28.4%,34%,39.6%,45.2%,50.8%,56.4%,62%{transform:rotate(4deg)}}
@keyframes rs-tf-hand{0%,34%,78%,100%{transform:none}47%,71%{transform:translate(1px,-1px) scale(.7,.6)}}
@keyframes rs-tf-toes{0%,34%,78%,100%{transform:none}47%,71%{transform:translate(2px,0px) scale(.75,.6)}}
@keyframes rs-tf-back{0%,28%,84%,100%{transform:none}46%,71%{transform:translateY(6.5px) rotate(-7.5deg)}}
@keyframes rs-tf-pump{0%,100%{transform:none}50%{transform:scaleY(1.1)}}
@keyframes rs-tf-lid{0%,27%,67%,100%{transform:scale(.3,0)}40%,62%{transform:scale(1,1)}}
@keyframes rs-tf-near{0%,28%,68%,100%{transform:translateY(0px)}42%,62%{transform:translateY(4px)}}
@keyframes rs-tf-other{0%,28%,68%,100%{transform:translate(0px,0px)}42%,62%{transform:translate(4px,4px)}}
`;

const ART = (
  <>
    <path className="rs-tf-twig" d="M4 87.5C20 84 36 84.2 52 85C70 86 90 88 94 70" />
    <g className="rs-tf-sprig">
      <path className="rs-tf-twig" d="M94 70C95 62 94 55 91 48" />
      <path className="rs-tf-blade" d="M92 52C84 46 79 32 81 17C91 23 97 36 92 52Z" />
      <path className="rs-tf-mid" d="M91 48C88.5 40 85 31 83.5 24" />
    </g>
    <g className="rs-tf-far">
      <g className="rs-tf-f1">
        <path className="rs-tf-limb" d="M23 80L25 68" />
        <path className="rs-tf-limb rs-tf-f2" d="M25 68L36 53" />
      </g>
      <g className="rs-tf-hand-far">
        <path
          className="rs-tf-foot"
          d="M22.5 81L15.5 83.5M22.5 81L18.5 87M22.5 81L24 88.5M22.5 81L29 86.5"
        />
        <circle className="rs-tf-pad" cx="15" cy="83.7" r="2.3" />
        <circle className="rs-tf-pad" cx="18.2" cy="87.6" r="2.3" />
        <circle className="rs-tf-pad" cx="24" cy="89" r="2.3" />
        <circle className="rs-tf-pad" cx="29.5" cy="87" r="2.3" />
      </g>
    </g>
    <g className="rs-tf-trunk">
      <path className="rs-tf-chest" d="M30 45C28 57 33 69 44 74C56 78 76 79 84 75L78 61L56 41Z" />
      <path className="rs-tf-flank" d="M46 47C44 55 48 65 56 70L77 74L79 65L66 50Z" />
      <path
        className="rs-tf-bar"
        d="M55 51C53 56 54 61 56 66M62 52C60 57 61 63 63 67M69 55C67 60 68 65 70 70M76 61C75 64 75 69 77 72"
      />
      <g className="rs-tf-back">
        <path
          className="rs-tf-g"
          d="M40 27C54 22 71 32 81 48C88 58 92 69 88 77C85 80 80 79 80 74C79 65 74 58 66 53C58 48 50 49 44 53Z"
        />
        <path className="rs-tf-bar" d="M46 52C52 48 60 49 67 53.5C74 58 79 65 80 73" />
      </g>
    </g>
    <g className="rs-tf-toes">
      <path
        className="rs-tf-foot"
        d="M72 81.5L61 83.5M70 82L62 88M70 82L67.5 90M70 82L73.5 89.5M72 81.5L78.5 87"
      />
      <circle className="rs-tf-pad" cx="60" cy="83.7" r="2.5" />
      <circle className="rs-tf-pad" cx="61.5" cy="88.5" r="2.5" />
      <circle className="rs-tf-pad" cx="67.3" cy="90.6" r="2.5" />
      <circle className="rs-tf-pad" cx="73.8" cy="90" r="2.5" />
      <circle className="rs-tf-pad" cx="79" cy="87.5" r="2.5" />
    </g>
    <g className="rs-tf-l1">
      <g className="rs-tf-l2">
        <g className="rs-tf-l3">
          <path className="rs-tf-rim" d="M81 70L60 69" />
          <path className="rs-tf-limb" d="M81 70L60 69" />
        </g>
        <path className="rs-tf-rim" d="M60 69L87 76" />
        <path className="rs-tf-limb" d="M60 69L87 76" />
      </g>
      <path className="rs-tf-rim" d="M86 76.3L76 79.7" />
      <path className="rs-tf-limb" d="M87 76L73 80.7" />
    </g>
    <g className="rs-tf-a1">
      <path className="rs-tf-rim rs-tf-a2" d="M56 67L48 50" />
      <path className="rs-tf-rim" d="M42 80.5L56 67" />
      <path className="rs-tf-limb" d="M42 80.5L56 67" />
      <path className="rs-tf-limb rs-tf-a2" d="M56 67L48 50" />
    </g>
    <g className="rs-tf-hand">
      <path
        className="rs-tf-foot"
        d="M41.5 81.5L34 83.5M41.5 81.5L37 87.5M41.5 81.5L43 89M41.5 81.5L48.5 87"
      />
      <circle className="rs-tf-pad" cx="33.5" cy="83.7" r="2.5" />
      <circle className="rs-tf-pad" cx="36.7" cy="88" r="2.5" />
      <circle className="rs-tf-pad" cx="43" cy="89.6" r="2.5" />
      <circle className="rs-tf-pad" cx="49" cy="87.5" r="2.5" />
    </g>
    <g className="rs-tf-head">
      <g className="rs-tf-other">
        <ellipse className="rs-tf-eye" cx="15.5" cy="24.5" rx="6.5" ry="8.5" />
        <ellipse className="rs-tf-pupil" cx="13.5" cy="24.5" rx="1.7" ry="5.5" />
        <ellipse className="rs-tf-g rs-tf-lid-far" cx="15.5" cy="24.5" rx="7.8" ry="9.6" />
      </g>
      <path
        className="rs-tf-belly rs-tf-throat"
        d="M13.5 38C15 48 23 53.5 34 53.5C46 53.5 55 49 57 38Z"
      />
      <path
        className="rs-tf-g"
        d="M12.5 40C11 33 14 24 19 19C22 16 25 19 29 20C36 18 50 19 55 25C59 29 59.5 35 58 39C48 46 24 47 12.5 40Z"
      />
      <path className="rs-tf-line" d="M14 40.8C25 47 48 46 57.5 39.3M22 32V32.6M28 33V33.6" />
      <g className="rs-tf-near">
        <circle className="rs-tf-g" cx="44" cy="24" r="11.3" />
        <circle className="rs-tf-eye" cx="44" cy="23.5" r="9.5" />
        <ellipse className="rs-tf-pupil" cx="43" cy="23.5" rx="2.5" ry="6.3" />
        <circle className="rs-tf-glint" cx="45.5" cy="19.5" r="1.6" />
        <g className="rs-tf-lid">
          <circle className="rs-tf-g" cx="44" cy="24" r="11.3" />
          <path className="rs-tf-slit" d="M35.5 24C40 27.5 48 27.5 52.5 24C49 32 39 32 35.5 24Z" />
        </g>
      </g>
    </g>
  </>
);

/**
 * Red-eyed tree frog spinner. You can pick a behavior (wake / shake) and a morph (the color of the flanks: blue /
 * orange / purple).
 */
export function RedEyedTreeFrogSpinner(
  props: AnimalSpinnerProps<RedEyedTreeFrogMorph, RedEyedTreeFrogBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="red-eyed-tree-frog"
      prefix="tf"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
