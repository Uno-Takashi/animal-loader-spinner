import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Asian swallowtail (Papilio xuthus). Spec: specs/050-asian-swallowtail/spec.md
//
// A female in profile, head to the right, the wings raised over the back: four wings, one tail on each
// hindwing, six legs, two clubbed antennae.
// Behaviors: egg laying (the forelegs drum the citrus leaf in turn, the abdomen curls down to it and
// leaves one egg) / sipping nectar (the coiled proboscis unrolls into a flower) / fluttering flight.
// Morphs: the two seasonal forms, summer and spring.

/** Species metadata. */
export const ASIAN_SWALLOWTAIL_INFO = {
  id: "asian-swallowtail",
  group: "insects",
  nameJa: "アゲハ",
  nameEn: "Asian swallowtail",
  scientificName: "Papilio xuthus",
  behaviors: [
    {
      id: "egg-laying",
      nameJa: "卵を産む",
      nameEn: "Egg laying",
      descriptionJa:
        "メスは前あしでミカンの葉をたたいて味を確かめ、幼虫の食べられる葉だとわかると、腹を曲げて卵を1つ産みつける。",
      descriptionEn:
        "The female drums a citrus leaf with her forelegs to taste whether caterpillars can eat it, then curls her abdomen to the leaf and attaches one egg.",
      cycleSeconds: 5,
    },
    {
      id: "sip",
      nameJa: "蜜を吸う",
      nameEn: "Sipping nectar",
      descriptionJa:
        "花にとまり、ストローのような口を伸ばして蜜を吸う。糖の味は、その口の内側で感じ取る。",
      descriptionEn:
        "Stands on a flower and drinks nectar through its long proboscis, which tastes the sugar on the inside.",
      cycleSeconds: 5,
    },
    {
      id: "flutter",
      nameJa: "ひらひら飛ぶ",
      nameEn: "Fluttering flight",
      descriptionJa:
        "大きなはねを打ち下ろしては背中の上で合わせて飛ぶ。オスはメスを探して、木の葉に沿って決まった道すじを飛ぶことが多い。",
      descriptionEn:
        "Flies by sweeping its large wings down and closing them again above its back. Males looking for a female often follow a set route along the foliage of trees.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "summer", nameJa: "夏型", nameEn: "Summer form" },
    { id: "spring", nameJa: "春型", nameEn: "Spring form" },
  ],
  spec: "050-asian-swallowtail",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type AsianSwallowtailMorph = (typeof ASIAN_SWALLOWTAIL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type AsianSwallowtailBehavior = (typeof ASIAN_SWALLOWTAIL_INFO)["behaviors"][number]["id"];

// Kept apart from the metadata, so that the descriptions stay out of the bundle.
const MORPHS = ["summer", "spring"] as const;
const BEHAVIORS = ["egg-laying", "sip", "flutter"] as const;

// body: the pale trunk, which has to be ink in mono although the wing panels (ground) are cut out.
// limb: legs, antennae and proboscis, thin lines without a rim that have to show on light and dark pages.
// shade: the panels of the far wings. rim: the pale fringe, which keeps the wings apart.
const PALETTE: Palette<
  | "ground"
  | "body"
  | "dark"
  | "limb"
  | "shade"
  | "rim"
  | "blue"
  | "orange"
  | "leaf"
  | "vein"
  | "flower"
  | "bloom"
  | "egg"
> = {
  color: {
    ground: "#f1ebc4",
    body: "var(--rs-ground)",
    dark: "#494b5e",
    limb: "#7b7d93",
    shade: "#c9c196",
    rim: "#d3cba4",
    blue: "#4f7fa8",
    orange: "#e8842b",
    leaf: "#5f9a4c",
    vein: "#8dbd6d",
    flower: "#cf5f8d",
    bloom: "#e58bb0",
    egg: "#f3d95c",
  },
  mono: {
    ground: "paper",
    body: "ink",
    dark: "ink",
    limb: "ink",
    shade: "paper",
    rim: "paper",
    blue: "ink",
    orange: "paper",
    leaf: "ink",
    vein: "paper",
    flower: "ink",
    bloom: "ink",
    egg: "ink",
  },
  primary: "ground",
  secondary: "dark",
  morphs: {
    spring: { color: { blue: "#5b93c4", orange: "#ee9030" } },
  },
};

// Each pair of wings turns about the line of the body (tilted 26 degrees). Seen from the side, from a
// little above and in front, that is a change of height (scaleY) and a slant (skewX) across this line. When
// the wings open, the near pair gets shorter and leans back, and the far pair stays taller, so both are
// seen. In flight the near pair goes below 0, where it hangs under the body, and the far pair ends low
// behind the back. The near pair skips the heights next to 0 (steps), where it would be a line, and its
// pattern is hidden there (dim): that fine, it breaks into dots.
//
// The feet never move while they stand. When the trunk sinks (settle, dip), the legs are squashed toward
// the line of the feet, y 89, by the same amount at the height of the hips, y 71 (yield, give): the
// keyframes of the two have to have the same times.
//
// The abdomen and the proboscis are chains: each piece turns by the same angle in the one before it. The
// pieces of the proboscis also shrink while it is coiled, so that the coil is small and tight.
const CSS = `
.rs-aw-dark{fill:var(--rs-dark)}
.rs-aw-pale{fill:var(--rs-ground);stroke:var(--rs-ground);stroke-width:var(--rs-aw-w,.5);stroke-linejoin:round}
.rs-aw-l{fill:none;stroke:var(--rs-dark);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.rs-aw-limb{stroke:var(--rs-limb);stroke-width:1.3}
.rs-aw-dots{stroke:var(--rs-ground);stroke-width:2.3;stroke-dasharray:0 5.4}
.rs-aw-streak{stroke:var(--rs-ground);stroke-width:1.5}
.rs-aw-rim{stroke:var(--rs-rim);stroke-width:.7}
.rs-aw-club{stroke-width:2.1}
.rs-aw-blue{stroke:var(--rs-blue);stroke-width:2.2}
.rs-aw-orange{stroke:var(--rs-orange);stroke-width:2.4}
.rs-aw-body{fill:var(--rs-body);stroke:var(--rs-dark);stroke-width:.9}
.rs-aw-leaf{fill:var(--rs-leaf)}
.rs-aw-stem{stroke:var(--rs-leaf);stroke-width:2}
.rs-aw-vein{stroke:var(--rs-vein);stroke-width:.9}
.rs-aw-petal{stroke:var(--rs-flower);stroke-width:7.6;stroke-dasharray:0 6}
.rs-aw-top{stroke:var(--rs-bloom)}
.rs-aw-eye{stroke:var(--rs-ground);stroke-width:2.2;stroke-dasharray:0 6}
.rs-aw-glint{fill:var(--rs-ground)}
.rs-aw-egg{fill:var(--rs-egg);stroke:var(--rs-vein);stroke-width:.5;transform-origin:67.5px 91px;transform:scale(0)}
.rs-aw-far{--rs-ground:var(--rs-shade)}
.rs-aw-m-spring{--rs-aw-w:1.3}
.rs-aw-m-spring .rs-aw-blue{stroke-width:3}
.rs-aw-flower,.rs-aw-tuck{opacity:0}
.rs-aw-b-sip .rs-aw-flower{opacity:1}
.rs-aw-b-sip .rs-aw-twig,.rs-aw-b-flutter .rs-aw-twig,.rs-aw-b-flutter .rs-aw-stand{opacity:0}
.rs-aw-b-flutter .rs-aw-tuck{opacity:1}
.rs-aw-stand{transform-origin:70px 89px}
.rs-aw-fore{transform-origin:72px 71px}
.rs-aw-near{transform-origin:67px 66px}
.rs-aw-far{transform-origin:67px 66px;transform:rotate(-26deg) scaleY(1.05) skewX(-5deg) rotate(26deg)}
.rs-aw-tongue,.rs-aw-knee{transform:rotate(70deg) scale(.9)}
.rs-aw-coil{transform:scale(.85)}
.rs-aw-lip{stroke-width:1.5}
.rs-aw-tip{transform:translate(3px,0px)}
.rs-aw-b-sip .rs-aw-scene{transform:translate(5.5px,0px) scale(.9)}
.rs-aw-b-flutter .rs-aw-all{transform:translate(5px,-3px) scale(.95)}
.rs-aw-b-egg-laying .rs-aw-near{animation:rs-aw-n1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-far{animation:rs-aw-f1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-curl{animation:rs-aw-curl calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-fore1{animation:rs-aw-tap calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-fore2{animation:rs-aw-tap2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-trunk{animation:rs-aw-settle calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-stand{animation:rs-aw-yield calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-tip{animation:rs-aw-push calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-egg-laying .rs-aw-egg{animation:rs-aw-lay calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-near{animation:rs-aw-n2 calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-far{animation:rs-aw-f2 calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-tongue{animation:rs-aw-roll calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-coil{animation:rs-aw-grow calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-knee{animation:rs-aw-bend calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-trunk{animation:rs-aw-dip calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-sip .rs-aw-stand{animation:rs-aw-give calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-flutter .rs-aw-near{animation:rs-aw-n3 calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-flutter .rs-aw-far{animation:rs-aw-f3 calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-flutter .rs-aw-near .rs-aw-print{animation:rs-aw-dim calc(1.2s / var(--rs-speed)) linear infinite}
.rs-aw-b-flutter .rs-aw-trunk{animation:rs-aw-bob calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-aw-b-flutter .rs-aw-all{animation:rs-aw-sway calc(2.4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-aw-n1{0%,18%,34%,66%,80%,100%{transform:rotate(-26deg) scaleY(1) skewX(0deg) rotate(26deg)}9%,26%{transform:rotate(-26deg) scaleY(.8) skewX(6deg) rotate(26deg)}52%{transform:rotate(-26deg) scaleY(.88) skewX(4deg) rotate(26deg)}90%{transform:rotate(-26deg) scaleY(.55) skewX(9deg) rotate(26deg)}}
@keyframes rs-aw-f1{0%,18%,34%,66%,80%,100%{transform:rotate(-26deg) scaleY(1.05) skewX(-5deg) rotate(26deg)}9%,26%{transform:rotate(-26deg) scaleY(1.03) skewX(-9deg) rotate(26deg)}52%{transform:rotate(-26deg) scaleY(1.04) skewX(-7deg) rotate(26deg)}90%{transform:rotate(-26deg) scaleY(.92) skewX(-12deg) rotate(26deg)}}
@keyframes rs-aw-n2{0%,100%{transform:rotate(-26deg) scaleY(1) skewX(0deg) rotate(26deg)}50%{transform:rotate(-26deg) scaleY(.6) skewX(9deg) rotate(26deg)}}
@keyframes rs-aw-f2{0%,100%{transform:rotate(-26deg) scaleY(1.05) skewX(-5deg) rotate(26deg)}50%{transform:rotate(-26deg) scaleY(.95) skewX(-12deg) rotate(26deg)}}
@keyframes rs-aw-n3{0%,100%{transform:rotate(-26deg) scaleY(1) skewX(0deg) rotate(26deg);animation-timing-function:ease-in}26%{transform:rotate(-26deg) scaleY(.12) skewX(15deg) rotate(26deg);animation-timing-function:steps(1)}26.1%{transform:rotate(-26deg) scaleY(-.12) skewX(15deg) rotate(26deg);animation-timing-function:ease-out}45%{transform:rotate(-26deg) scaleY(-.64) skewX(27deg) rotate(26deg);animation-timing-function:ease-in}66%{transform:rotate(-26deg) scaleY(-.12) skewX(15deg) rotate(26deg);animation-timing-function:steps(1)}66.1%{transform:rotate(-26deg) scaleY(.12) skewX(15deg) rotate(26deg);animation-timing-function:ease-out}}
@keyframes rs-aw-f3{0%,100%{transform:rotate(-26deg) scaleY(1.05) skewX(-5deg) rotate(26deg);animation-timing-function:ease-in}24%{transform:rotate(-26deg) scaleY(.92) skewX(-12deg) rotate(26deg);animation-timing-function:ease-out}45%{transform:rotate(-26deg) scaleY(.34) skewX(-8deg) rotate(26deg);animation-timing-function:ease-in}68%{transform:rotate(-26deg) scaleY(.92) skewX(-12deg) rotate(26deg);animation-timing-function:ease-out}}
@keyframes rs-aw-dim{0%,21%,31%,61%,71%,100%{opacity:1}25%,27.5%,64.5%,67.5%{opacity:0}}
@keyframes rs-aw-curl{0%,36%{transform:rotate(0deg)}52%,66%{transform:rotate(-26deg)}82%,100%{transform:rotate(0deg)}}
@keyframes rs-aw-push{0%,51%{transform:translate(3px,0px)}56%,62%{transform:translate(0px,0px)}67%,100%{transform:translate(3px,0px)}}
@keyframes rs-aw-tap{0%,2%,8%,12%,18%,22%,28%,100%{transform:rotate(0deg)}5%,15%,25%{transform:rotate(-15deg)}}
@keyframes rs-aw-tap2{0%,7%,13%,17%,23%,27%,33%,100%{transform:rotate(0deg)}10%,20%,30%{transform:rotate(-15deg)}}
@keyframes rs-aw-settle{0%,38%{transform:translate(0px,0px)}53%,65%{transform:translate(0px,1.2px)}80%,100%{transform:translate(0px,0px)}}
@keyframes rs-aw-yield{0%,38%{transform:scaleY(1)}53%,65%{transform:scaleY(.933)}80%,100%{transform:scaleY(1)}}
@keyframes rs-aw-lay{0%,100%{opacity:0;transform:scale(1)}50%{opacity:0;transform:scale(0)}54%{opacity:1;transform:scale(0)}62%,86%{opacity:1;transform:scale(1)}}
@keyframes rs-aw-roll{0%,6%{transform:rotate(70deg) scale(.9)}24%,72%{transform:rotate(4deg) scale(1)}92%,100%{transform:rotate(70deg) scale(.9)}}
@keyframes rs-aw-grow{0%,6%{transform:scale(.85)}24%,72%{transform:scale(1)}92%,100%{transform:scale(.85)}}
@keyframes rs-aw-bend{0%,6%{transform:rotate(70deg) scale(.9)}24%,72%{transform:rotate(58deg) scale(1)}92%,100%{transform:rotate(70deg) scale(.9)}}
@keyframes rs-aw-dip{0%,22%{transform:translate(0px,0px)}30%,46%,62%{transform:translate(0px,2px)}38%,54%{transform:translate(0px,.5px)}74%,100%{transform:translate(0px,0px)}}
@keyframes rs-aw-give{0%,22%{transform:scaleY(1)}30%,46%,62%{transform:scaleY(.889)}38%,54%{transform:scaleY(.972)}74%,100%{transform:scaleY(1)}}
@keyframes rs-aw-bob{0%,100%{transform:translate(0px,4px)}45%{transform:translate(0px,-4px)}}
@keyframes rs-aw-sway{0%,100%{transform:translate(3px,-2px) scale(.95)}50%{transform:translate(6px,-4px) scale(.95)}}
`;

// The wings are drawn closed, seen from outside.
const FORE = (
  <>
    <path
      className="rs-aw-dark"
      d="M69 66C74 56 75 45 72 35C69 25 63 16.5 56 12.5C52.5 10.7 50 12.2 49.3 15.5C47.5 25 42.5 36 39.2 47.5C37.9 52.5 39.5 56 44 57C52 58.8 61 62 67 68Z"
    />
    <g className="rs-aw-print">
      <path
        className="rs-aw-l rs-aw-rim"
        d="M73.8 47C74 42 73.5 39 72 35C69 25 63 16.5 56 12.5C52.5 10.7 50 12.2 49.3 15.5C47.5 25 42.5 36 39.2 47.5C37.9 52.5 39.5 56 44 57"
      />
      <path
        className="rs-aw-pale"
        d="M58.2 19L55.3 25L61 23ZM54.3 28.5L52 34L60.8 30L61.3 25.5ZM50.9 37L48.7 42.5L59.3 37L60.3 32.5ZM47.8 45.5L46.3 51L58.5 45.5L59 39.5ZM46.2 54.3L52 55.8L63.5 60L59 48.5ZM64.5 30L62.5 34.5L68.5 37L68 33ZM62.2 37L61.7 40.5L69.7 42.5L69.4 39.7Z"
      />
      <path className="rs-aw-l rs-aw-streak" d="M62.6 43.8L67 61M66 44.5L68.6 60M69.4 45L70 58.5" />
      <path className="rs-aw-l rs-aw-dots" d="M52.3 16.5C50.5 26 45.5 37 42.2 48V52" />
    </g>
  </>
);

const HIND = (
  <>
    <path
      className="rs-aw-dark"
      d="M68 63C59 57 50 54.5 42 55.5Q36.5 56.5 35.5 61Q31 62.5 30.5 67Q26.5 69 26.5 73.5Q22 75.5 21.5 78.5C18 81.5 13 82 9 82C5.5 82.3 5.5 86.8 9 86.8C15 86.6 20 84.8 24 82.5Q22.5 86.5 26 88.5Q29.5 88.5 31.5 85.5Q35.5 86 37.5 82C42 77 53 73 66 69.5Z"
    />
    <g className="rs-aw-print">
      <path
        className="rs-aw-l rs-aw-rim"
        d="M57 57.3C52 55.5 47 54.9 42 55.5Q36.5 56.5 35.5 61Q31 62.5 30.5 67Q26.5 69 26.5 73.5Q22 75.5 21.5 78.5C18 81.5 13 82 9 82C5.5 82.3 5.5 86.8 9 86.8C15 86.6 20 84.8 24 82.5Q22.5 86.5 26 88.5Q29.5 88.5 31.5 85.5Q35.5 86 37.5 82"
      />
      <path
        className="rs-aw-pale"
        d="M65 64C59 60 54 58 49.5 57.7L47 61L58 65.5ZM45.3 62.5L42.5 66L52 67.5L55 66.2ZM64 66.5L57 67.5L48 72L52 72.3ZM41.5 68L40 71L46 71L50.5 69.3ZM39.5 73L38 77L44 74.5L46 73Z"
      />
      <path
        className="rs-aw-l rs-aw-blue"
        d="M44.5 58.5L42 61.5M39.5 64L37.3 67.5M35.5 70.5L34.5 74M33.5 77.5L34 80"
      />
      <path className="rs-aw-l rs-aw-orange" d="M41 58.3L39.5 60M28.5 84.5L30.5 82.5" />
      <path className="rs-aw-l rs-aw-dots" d="M37.5 61.5L33.3 66.5L29.5 73L27 79" />
    </g>
  </>
);

// A ring of the abdomen, the joint at (0, 0), backwards to the left.
const RING = (
  <>
    <ellipse className="rs-aw-body" cx="-3" rx="4.6" ry="4.6" />
    <path className="rs-aw-dark" d="M1.5 -2.5C-1 -5.5 -5 -5.5 -7.5 -2Q-3 -3.6 1.5 -2.5Z" />
    <path className="rs-aw-l" d="M0 .8H-6" />
  </>
);

const ABDOMEN = (
  <g transform="translate(64 71) rotate(-30)">
    <g className="rs-aw-curl">
      <g transform="translate(-5.6 0) scale(.96)">
        <g className="rs-aw-curl">
          <g transform="translate(-5.6 0) scale(.92)">
            <g className="rs-aw-curl">
              <g transform="translate(-5.6 0) scale(.84)">
                <g className="rs-aw-curl">
                  <path className="rs-aw-l rs-aw-club rs-aw-tip" d="M-6 1H-9" />
                  {RING}
                </g>
              </g>
              {RING}
            </g>
          </g>
          {RING}
        </g>
      </g>
      {RING}
    </g>
  </g>
);

// The proboscis from joint `at` on: ten pieces, each in the one before it.
function Tongue({ at }: { at: number }) {
  return (
    <g className={at === 3 ? "rs-aw-knee" : "rs-aw-tongue"}>
      <path className="rs-aw-l rs-aw-limb rs-aw-lip" d="M0 0Q.25 1.7 0 3.4" />
      {at === 9 ? null : (
        <g transform="translate(0 3.4) scale(.97)">
          <Tongue at={at + 1} />
        </g>
      )}
    </g>
  );
}

const ART = (
  <g className="rs-aw-scene">
    <g className="rs-aw-twig">
      <path className="rs-aw-l rs-aw-stem" d="M88 90.5Q94 88 98 83" />
      <path
        className="rs-aw-leaf"
        d="M10 94C24 88 44 88.2 62 88.8C76 89 84 88.5 92 88C86 95 72 99 52 99C34 99 20 98 10 94Z"
      />
      <path className="rs-aw-l rs-aw-vein" d="M20 94C40 92.5 66 95 84 91.5" />
    </g>
    <g className="rs-aw-flower">
      <path className="rs-aw-l rs-aw-stem" d="M73 98V110" />
      <path
        className="rs-aw-leaf"
        d="M73 106Q62 101 53 108Q65 112 73 106Q81 112 93 108Q84 101 73 106Z"
      />
      <path className="rs-aw-l rs-aw-petal" d="M55.5 99.7Q73 97.3 90.5 99.7" />
      <path className="rs-aw-l rs-aw-petal rs-aw-top" d="M46.5 92.2Q73 90 98.5 92.2" />
      <path
        className="rs-aw-l rs-aw-eye"
        d="M55.5 99.7Q73 97.3 90.5 99.7M46.5 92.2Q73 90 98.5 92.2"
      />
    </g>
    <circle className="rs-aw-egg" cx="68" cy="88.8" r="2.2" />
    <g className="rs-aw-all">
      <g className="rs-aw-trunk">
        <g className="rs-aw-far">{HIND}</g>
        <g className="rs-aw-far">{FORE}</g>
      </g>
      <g className="rs-aw-stand">
        <path className="rs-aw-l rs-aw-limb rs-aw-fore rs-aw-fore2" d="M72 71L77.5 76L79.5 89" />
        <path className="rs-aw-l rs-aw-limb" d="M69 72L71.5 79L71 89M65 72L56 78L50 89" />
      </g>
      <g className="rs-aw-trunk">
        {ABDOMEN}
        <path
          className="rs-aw-l rs-aw-limb rs-aw-tuck"
          d="M73 70L78 73L72 74.5M69 72L72 76L65 75.5M65 73L64 77L57 77.5"
        />
        <ellipse
          className="rs-aw-body"
          cx="68"
          cy="68"
          rx="7.4"
          ry="5.8"
          transform="rotate(-26 68 68)"
        />
      </g>
      <g className="rs-aw-stand">
        <path className="rs-aw-l rs-aw-limb rs-aw-fore rs-aw-fore1" d="M72 71L80.5 76L84 89" />
        <path className="rs-aw-l rs-aw-limb" d="M70 71.5L74 79L74.5 89M66.5 72.5L59 79L54.5 89" />
      </g>
      <g className="rs-aw-trunk">
        <g className="rs-aw-near">{FORE}</g>
        <g className="rs-aw-near">{HIND}</g>
        <path className="rs-aw-l rs-aw-limb" d="M78 61Q82 53 90 51.5M77 61Q78.5 52 86 47.5" />
        <path className="rs-aw-l rs-aw-limb rs-aw-club" d="M88 52L90.5 51.5M84.5 48.5L86.5 47.3" />
        <circle className="rs-aw-body" cx="77" cy="64.5" r="4" />
        <circle className="rs-aw-dark" cx="78" cy="64.3" r="2.7" />
        <circle className="rs-aw-glint" cx="78.9" cy="63.3" r=".8" />
        <g transform="translate(80 67.8) rotate(-84)">
          <g className="rs-aw-coil">
            <Tongue at={0} />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/**
 * Asian swallowtail spinner. You can pick a behavior (egg laying / sipping nectar / fluttering flight) and
 * a seasonal form as the morph (summer / spring).
 */
export function AsianSwallowtailSpinner(
  props: AnimalSpinnerProps<AsianSwallowtailMorph, AsianSwallowtailBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="asian-swallowtail"
      prefix="aw"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
