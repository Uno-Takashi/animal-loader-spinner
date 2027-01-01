import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Bald eagle (Haliaeetus leucocephalus). Spec: specs/133-bald-eagle/spec.md
//
// Seen from the side, facing right, in its nest of sticks. The trunk carries the tail, the neck and on it the head;
// their angles are worked out from where the bill has to be: on the stick, on the egg or on the branch it holds.
// White neck and head are drawn twice, first with the outline. The upper bill comes last, so that a stick lies
// between the two halves of the bill. In mono a paper gap parts the bill from all behind it, and the near rim (brim)
// from the sitting bird.
// Behaviors: arrange-sticks (upright, a stick in the bill; it puts it on the rim in three shoves, lets go, raises its
// head and picks it up again) / settle (rolls an egg, sits down breast first and rocks, a branch of the nest in the bill).
// The stick in the bill and the one on the rim are two copies that change places while they cover each other.
// Morphs: the adult and the juvenile, dark all over.

/** Species metadata. */
export const BALD_EAGLE_INFO = {
  id: "bald-eagle",
  group: "birds",
  nameJa: "ハクトウワシ",
  nameEn: "Bald eagle",
  scientificName: "Haliaeetus leucocephalus",
  behaviors: [
    {
      id: "arrange-sticks",
      nameJa: "巣の枝を組む",
      nameEn: "Arrange sticks",
      descriptionJa:
        "くわえた枝を巣の縁に下ろして放し、顔を上げてから、またくわえて持ち上げる。つがいの両方が、卵やひなのいる時期にもこうして巣に手を入れ続ける。大きく育った幼鳥も、親をまねて枝を動かす。",
      descriptionEn:
        "Lowers the stick in its bill onto the rim of the nest, lets go, raises its head and then picks it up again. Both parents keep working on the nest in this way, even while they have eggs or young. Well-grown young copy them and move sticks too.",
      cycleSeconds: 6,
    },
    {
      id: "settle",
      nameJa: "卵の上に座る",
      nameEn: "Settle on the eggs",
      descriptionJa:
        "くちばしで卵を転がしてから、巣の枝をくわえて支えにし、体を左右に揺すりながら、胸から卵の上に座る。抱卵は雌雄が交代で行い、卵の上にいる親鳥が1〜2時間おきにこれを繰り返す。",
      descriptionEn:
        "Rolls an egg with its bill, then grips a branch of the nest in its bill as a support and rocks from side to side as it sits down on the eggs, breast first. Both parents sit in turn, and the one on the eggs does this every hour or two.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "adult", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
  ],
  spec: "133-bald-eagle",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type BaldEagleMorph = (typeof BALD_EAGLE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type BaldEagleBehavior = (typeof BALD_EAGLE_INFO)["behaviors"][number]["id"];

const MORPHS = ["adult", "juvenile"] as const;
const BEHAVIORS = ["arrange-sticks", "settle"] as const;

// rim: the outline that holds the white feathers on a white page. seam: the edge of the wing. eye: also pupil and brow.
// mass and straw: the inside of the nest, left out in mono, where only the sticks are drawn.
const PALETTE: Palette<
  | "body"
  | "wing"
  | "edge"
  | "head"
  | "tail"
  | "rim"
  | "bill"
  | "jaw"
  | "foot"
  | "eye"
  | "iris"
  | "straw"
  | "mass"
  | "stick"
  | "twig"
  | "egg"
  | "seam"
> = {
  color: {
    body: "#765440",
    wing: "#614533",
    edge: "#94725b",
    head: "#fbf9f4",
    tail: "var(--rs-head)",
    rim: "#938b83",
    bill: "#f5b21d",
    jaw: "#dc9412",
    foot: "#f5b21d",
    eye: "#2a221d",
    iris: "#f3cf52",
    straw: "#dcb970",
    mass: "#6a5643",
    stick: "#97805f",
    twig: "#b8a283",
    egg: "#f6efe0",
    seam: "#614533",
  },
  mono: {
    body: "ink",
    wing: "ink",
    edge: "paper",
    head: "paper",
    tail: "paper",
    rim: "ink",
    bill: "ink",
    jaw: "ink",
    foot: "ink",
    eye: "ink",
    iris: "ink",
    straw: "paper",
    mass: "paper",
    stick: "ink",
    twig: "ink",
    egg: "paper",
    seam: "paper",
  },
  primary: "body",
  secondary: "head",
  morphs: {
    juvenile: {
      color: {
        head: "#684a38",
        tail: "#6b5140",
        rim: "#473124",
        bill: "#6b686d",
        jaw: "#57545a",
        eye: "#1f1a17",
        iris: "#5a4233",
      },
      mono: { head: "ink", tail: "ink", rim: "paper", eye: "paper" },
    },
  },
};

const CSS = `
.rs-be-body{fill:var(--rs-body)}
.rs-be-wing{transform-origin:6px -8px;fill:var(--rs-wing);stroke:var(--rs-seam);stroke-width:1.2;stroke-linejoin:round}
.rs-be-edge{fill:none;stroke:var(--rs-edge);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}
.rs-be-white{fill:var(--rs-head)}
.rs-be-hem .rs-be-white{stroke:var(--rs-rim);stroke-width:5.4;stroke-linejoin:round}
[data-variant=color] .rs-be-hem .rs-be-white{stroke-width:2.8}
.rs-be-fan{fill:var(--rs-tail);stroke:var(--rs-rim);stroke-width:2.6;stroke-linejoin:round}
[data-variant=color] .rs-be-fan{stroke-width:1.4}
.rs-be-bill{fill:var(--rs-bill)}
.rs-be-bill,.rs-be-jaw{stroke:var(--rs-edge);stroke-width:2;stroke-linejoin:round;paint-order:stroke}
.rs-be-jaw{fill:var(--rs-jaw);transform-origin:30px -11px;transform:rotate(9deg)}
.rs-be-eye{fill:var(--rs-eye)}
.rs-be-iris{fill:var(--rs-iris)}
.rs-be-brow{fill:none;stroke:var(--rs-eye);stroke-width:1.2;stroke-linecap:round}
.rs-be-foot{fill:none;stroke:var(--rs-foot);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.rs-be-fist{stroke-width:4.4}
.rs-be-egg{fill:var(--rs-egg);stroke:var(--rs-rim);stroke-width:1.2}
.rs-be-stick{fill:none;stroke:var(--rs-stick);stroke-width:1.2;stroke-linecap:round}
.rs-be-twig{fill:none;stroke:var(--rs-twig);stroke-width:1.2;stroke-linecap:round}
[data-variant=color] .rs-be-stick,[data-variant=color] .rs-be-twig{stroke-width:2.4}
.rs-be-brim{stroke:var(--rs-edge);stroke-width:4.2;stroke-linecap:round}
[data-variant=color] .rs-be-bill,[data-variant=color] .rs-be-jaw,[data-variant=color] .rs-be-brim{stroke:none}
.rs-be-held,.rs-be-laid{fill:none;stroke:var(--rs-twig);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.rs-be-straw,.rs-be-mass,.rs-be-brim{fill:none}
[data-variant=color] .rs-be-straw{fill:var(--rs-straw)}
[data-variant=color] .rs-be-mass{fill:var(--rs-mass)}
.rs-be-laid,.rs-be-hold,.rs-be-eggs,.rs-be-fist,.rs-be-b-settle .rs-be-held,.rs-be-b-settle .rs-be-foot{opacity:0}
.rs-be-b-settle .rs-be-fist,.rs-be-b-settle .rs-be-eggs,.rs-be-b-settle .rs-be-hold{opacity:1}
.rs-be-b-settle .rs-be-jaw{transform:rotate(0)}
.rs-be-roll{transform:translate(64.5px,75.2px) rotate(20deg)}
.rs-be-trunk{transform-origin:0px 0px;transform:translate(42.5px,50px) rotate(-34deg)}
.rs-be-tail{transform-origin:-22px 1px;transform:rotate(-16deg)}
.rs-be-neck{transform-origin:15px -6px;transform:rotate(10deg)}
.rs-be-head{transform-origin:22px -12px;transform:rotate(22deg)}
.rs-be-b-settle .rs-be-trunk{transform:translate(49.5px,66px) rotate(-7deg)}
.rs-be-b-settle .rs-be-tail{transform:rotate(0deg)}
.rs-be-b-settle .rs-be-neck{transform:rotate(-24deg)}
.rs-be-b-settle .rs-be-head{transform:rotate(32deg)}
.rs-be-b-arrange-sticks .rs-be-trunk{animation:rs-be-a-trunk calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-trunk{0%,12%,95.5%,100%{transform:translate(42.5px,50px) rotate(-34deg)}6%{transform:translate(42.5px,50.2px) rotate(-32deg)}18.5%{transform:translate(44.4px,50.6px) rotate(0deg)}25%,26%,39%,40%,53%,55%,82.5%,84.5%{transform:translate(45px,51.6px) rotate(26deg)}32.5%,46.5%{transform:translate(44.6px,50.6px) rotate(-5deg)}62.5%,75.5%{transform:translate(44px,52px) rotate(-20deg)}69%{transform:translate(44px,52px) rotate(-18deg)}88.5%{transform:translate(44.5px,50.5px) rotate(12deg)}}
.rs-be-b-arrange-sticks .rs-be-tail{animation:rs-be-a-tail calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-tail{0%,13%,96.5%,100%{transform:rotate(-16deg)}7%{transform:rotate(-13deg)}19.5%{transform:rotate(-5deg)}25%,55%,83.5%,84.5%{transform:rotate(-4deg)}64%,76.5%{transform:rotate(-10deg)}70%{transform:rotate(-12deg)}88.5%{transform:rotate(1deg)}}
.rs-be-b-arrange-sticks .rs-be-neck{animation:rs-be-a-neck calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-neck{0%,11%,94.5%,100%{transform:rotate(10deg)}5%{transform:rotate(13deg)}17.5%,26%,39%,40%,53%,55%,81.5%,84.5%{transform:rotate(32deg)}32%,46%{transform:rotate(29deg)}61%,74.5%{transform:rotate(14deg)}68%{transform:rotate(15deg)}88.5%{transform:rotate(28deg)}}
.rs-be-b-arrange-sticks .rs-be-head{animation:rs-be-a-head calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-head{0%,11%,94.5%,100%{transform:rotate(22deg)}5%{transform:rotate(24deg)}17.5%{transform:rotate(16deg)}25%,26%,39%,40%,53%,55%,81.5%,84.5%{transform:rotate(4deg)}32%,46%{transform:rotate(14deg)}61%,74.5%{transform:rotate(32deg)}68%{transform:rotate(35deg)}88.5%{transform:rotate(8deg)}}
.rs-be-b-settle .rs-be-trunk{animation:rs-be-s-trunk calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-trunk{0%,98.5%,100%{transform:translate(42.5px,50px) rotate(-34deg)}5%{transform:translate(42.5px,50.2px) rotate(-32deg)}17%{transform:translate(52.6px,51.3px) rotate(14deg)}20%{transform:translate(51.5px,51px) rotate(15deg)}25%{transform:translate(50px,50.2px) rotate(18deg)}29%{transform:translate(50px,50.8px) rotate(16deg)}34%,36%{transform:translate(48.4px,50.2px) rotate(18deg)}45%{transform:translate(48.4px,63.2px) rotate(25deg)}49%{transform:translate(50.5px,67px) rotate(19deg)}53%{transform:translate(48.2px,64.2px) rotate(21deg)}57%{transform:translate(49.5px,67.3px) rotate(14.5deg)}61%{transform:translate(48.5px,65.9px) rotate(15.5deg)}64.5%{transform:translate(48.8px,67.8px) rotate(9deg)}68%{transform:translate(48.4px,67.3px) rotate(8deg)}75%,83%{transform:translate(49.5px,66px) rotate(-7deg)}79%{transform:translate(49.5px,66.4px) rotate(-6deg)}90%{transform:translate(46px,58px) rotate(8deg)}}
.rs-be-b-settle .rs-be-tail{animation:rs-be-s-tail calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-tail{0%,99.5%,100%{transform:rotate(-16deg)}6%{transform:rotate(-13deg)}20%,36%{transform:rotate(-7deg)}47%,53%,61%,68%{transform:rotate(-4deg)}49%,64.5%{transform:rotate(-3deg)}77%,84%{transform:rotate(0deg)}80%{transform:rotate(1deg)}91.5%{transform:rotate(-12deg)}}
.rs-be-b-settle .rs-be-neck{animation:rs-be-s-neck calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-neck{0%,97.5%,100%{transform:rotate(10deg)}4%{transform:rotate(13deg)}14%{transform:rotate(56deg)}20%{transform:rotate(55deg)}25%,34%,36%{transform:rotate(52deg)}29%{transform:rotate(54deg)}43%{transform:rotate(-20deg)}49%{transform:rotate(-33deg)}53%{transform:rotate(-15deg)}57%{transform:rotate(-19deg)}61%{transform:rotate(-11deg)}64.5%{transform:rotate(-5deg)}68%{transform:rotate(1.5deg)}73%,82%{transform:rotate(-24deg)}78%{transform:rotate(-22deg)}88.5%{transform:rotate(-4deg)}}
.rs-be-b-settle .rs-be-head{animation:rs-be-s-head calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-head{0%,14%,36%,88.5%,100%{transform:rotate(22deg)}4%{transform:rotate(24deg)}43%{transform:rotate(19deg)}49%{transform:rotate(38deg)}53%{transform:rotate(18deg)}57%{transform:rotate(28.5deg)}61%{transform:rotate(19.5deg)}64.5%{transform:rotate(20deg)}68%{transform:rotate(14.5deg)}73%,82%{transform:rotate(32deg)}78%{transform:rotate(34deg)}}
.rs-be-b-arrange-sticks .rs-be-jaw{animation:rs-be-a-jaw calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-jaw{0%,52%,87%,100%{transform:rotate(9deg)}55.5%,80.5%{transform:rotate(24deg)}61.5%,75%{transform:rotate(0)}}
.rs-be-b-arrange-sticks .rs-be-held{animation:rs-be-a-held calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-held{0%,54%{opacity:1}54.01%,83.5%{opacity:0}83.51%,100%{opacity:1}}
.rs-be-b-arrange-sticks .rs-be-laid{animation:rs-be-a-laid calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-a-laid{0%,54%{opacity:0}54.01%,83.5%{opacity:1}83.51%,100%{opacity:0}}
.rs-be-b-settle .rs-be-jaw{animation:rs-be-s-jaw calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-jaw{0%,36%,72%,100%{transform:rotate(0)}41%{transform:rotate(16deg)}45%,68%{transform:rotate(9deg)}}
.rs-be-b-settle .rs-be-roll{animation:rs-be-s-roll calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-roll{0%,20%{transform:translate(64.5px,75.2px) rotate(20deg)}25%,29%{transform:translate(63px,75.3px) rotate(-8deg)}34%,56%{transform:translate(61.4px,75.3px) rotate(-40deg)}57%,100%{transform:translate(64.5px,75.2px) rotate(20deg)}}
.rs-be-b-settle .rs-be-wing{animation:rs-be-s-wing calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-be-s-wing{0%,41%,72%,100%{transform:rotate(0)}45%,53%{transform:translateY(-2.4px) rotate(4deg)}49%,57%{transform:translateY(2.6px) rotate(-4deg)}61%{transform:translateY(-1.4px) rotate(2deg)}65%{transform:translateY(1.2px) rotate(-2deg)}}
`;

// Neck with the ragged edge of the white feathers, and head
const NECK = (
  <>
    <path
      className="rs-be-white"
      d="M4.6 -9C7.6 -13.4 12 -18 17.6 -20.4A9.5 9.5 0 0 1 30.6 -7.8L25 -2.2L22.4 2.8L20.8 .2L18.4 5.4L16.8 1L13.4 3.8L13 -1L8.4 -.8L8.6 -5Z"
    />
    <path
      className="rs-be-white rs-be-head"
      d="M17.6 -20.4C20.4 -22.4 23 -23.2 25.6 -23.2C29.4 -23.2 32.6 -21.8 34 -19.6L34 -11.6C32.4 -8.4 28 -2.4 22 -2.5A9.5 9.5 0 0 1 17.6 -20.4Z"
    />
  </>
);

const EGG =
  "M-5.4 0C-5.4 -2.6 -3.2 -4.2 0 -4.1C3 -4 4.9 -2.2 4.9 0C4.9 2.2 3 4 0 4.1C-3.2 4.2 -5.4 2.6 -5.4 0Z";

const ART = (
  <>
    <path className="rs-be-stick" d="M4 75L40 68M24 68L70 73M52 68L92 75M8 70L30 74M68 70L97 71" />
    <path className="rs-be-mass" d="M8 76H92L89 86L86 92L74 97H26L15 93L11 85Z" />
    <path
      className="rs-be-straw"
      d="M8 77L14 73L17 74L22 71L27 73L34 70L40 72L48 70L55 72L63 70L68 72L76 71L80 74L87 73L92 77L86 79L79 80L74 82L66 81L60 83L51 81L43 83L36 81L28 82L22 80L15 80Z"
    />
    <path
      className="rs-be-body rs-be-leg"
      d="M34 57C35 51 55 51 55.4 57C55 63 52.6 68 51.4 72.4L44.8 72.4L43.4 66L40.4 71L34 71C34.4 66 33.4 61 34 57Z"
    />
    <path
      className="rs-be-foot"
      d="M37.6 69.6V73L33.4 75.4M37.6 73L38.6 76.4M37.6 73L43 75M48.4 71V74.4L44.4 76.8M48.4 74.4L49.6 77.8M48.4 74.4L54.2 76.2"
    />
    <path className="rs-be-foot rs-be-fist" d="M40 71V74.4H42.8M47.6 72V75.4H50.6" />
    <g className="rs-be-eggs">
      <path className="rs-be-egg" transform="translate(55.6 74.6) rotate(-14)" d={EGG} />
      <path className="rs-be-egg rs-be-roll" d={EGG} />
    </g>
    <g className="rs-be-trunk">
      <path
        className="rs-be-fan rs-be-tail"
        d="M-20 -4L-40.6 -3L-42.2 .6L-41.2 5L-38.4 7.8L-20 7Z"
      />
      <path
        className="rs-be-body"
        d="M-28 -3C-18 -12.6 -5 -18 8 -17.6C19 -17.2 27 -10 27.4 -.4C27.8 9.4 20.6 16.6 10 17.2C-3 18 -13 12.4 -22 6Z"
      />
      <g className="rs-be-wing">
        <path d="M12 -13.4C18.6 -9 19 1.6 12.6 7.4C6 12.4 -4 10.6 -14 8C-22 6 -28 4 -34 .8C-26 -5.4 -13 -13.4 -1 -15.4C5 -16.2 9 -15.4 12 -13.4Z" />
        <path
          className="rs-be-edge"
          d="M8 -6.6Q10 -2.8 6.2 -1.4Q7.2 2.6 2.4 3.4M.4 -9Q2.4 -4.6 -2.4 -3.2Q-1.4 .8 -6 1.4M-8 -7.8Q-6 -4 -11 -2.4M-13 2L-26 .8"
        />
      </g>
      <g className="rs-be-neck rs-be-hem">{NECK}</g>
      <g className="rs-be-neck">
        {NECK}
        <g className="rs-be-head">
          <path
            className="rs-be-jaw"
            d="M28 -11.6L38.6 -11.8C38.6 -10 37 -9 34.6 -8.9C31.8 -8.8 29 -9.6 28 -11.6Z"
          />
          <path
            className="rs-be-held"
            d="M28 3.2L37.6 -11.4L43 -19.6L47.6 -25M43 -19.6L43.2 -26M32.4 -3.4L35.6 2"
          />
          <circle className="rs-be-eye" cx="27.4" cy="-16.4" r="2.2" />
          <circle className="rs-be-iris" cx="27.6" cy="-16.4" r="1.5" />
          <circle className="rs-be-eye" cx="27.8" cy="-16.4" r=".8" />
          <path className="rs-be-brow" d="M24.4 -19.6L30.6 -18.4" />
        </g>
      </g>
    </g>
    <path
      className="rs-be-laid"
      d="M59.3 68L76.7 69.6L86.5 70.5L93.4 72M86.5 70.5L92.2 67.7M67.2 68.8L63.9 74.1"
    />
    <path className="rs-be-twig rs-be-hold" d="M81 80L87 62.3M82.4 75.8L92.6 70.4" />
    <g className="rs-be-trunk">
      <g className="rs-be-neck">
        <path
          className="rs-be-bill rs-be-head"
          d="M31.4 -20.2C35.4 -21 40 -20.6 42.6 -18C45.2 -15.2 45 -9.6 42.8 -5.2C41.8 -8.8 40.8 -11.2 38 -11.6L27.4 -11.2C29.8 -13 31.2 -16 31.4 -20.2Z"
        />
      </g>
    </g>
    <path
      className="rs-be-brim"
      d="M30 84.9L72 82M60 84.4L82 79.4M44 90L78 85M32 87.2L50 80M66 88.5L50 83"
    />
    <path
      className="rs-be-stick"
      d="M2 76L42 84M28 84L72 81M58 84L98 75M4 82L48 91M42 90L96 82M9 88L60 95M44 95L92 87M16 95L70 98M56 97L88 92"
    />
    <path
      className="rs-be-twig"
      d="M9 79L36 96M92 78L58 96M20 92L50 80M82 94L50 83M98 85L74 90M2 86L26 86M29 80L16 97M70 80L85 96"
    />
  </>
);

/**
 * Bald eagle spinner. You can pick a behavior (arrange-sticks / settle) and a morph (adult / juvenile).
 */
export function BaldEagleSpinner(props: AnimalSpinnerProps<BaldEagleMorph, BaldEagleBehavior>) {
  // Only adults have eggs. Without the juvenile's colors the palette is the adult's
  const palette = props.behavior === "settle" ? { ...PALETTE, morphs: {} } : PALETTE;
  return (
    <SpinnerFrame
      {...props}
      species="bald-eagle"
      prefix="be"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={palette}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
