import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Common ostrich (Struthio camelus), the Masai ostrich S. c. massaicus. Spec: specs/100-ostrich/spec.md
//
// Two figures: from the side for the run, from the front for the display.
// Behaviors: run (long strides, the body level, the neck upright) / kantling (the male sits on his hocks and raises his
// open wings in turn, the neck swinging toward the wing that is down).
// Morphs: the two sexes. Only males display so: kantling is painted in the male's colors in both.

/** Species metadata. */
export const OSTRICH_INFO = {
  id: "ostrich",
  group: "birds",
  nameJa: "ダチョウ",
  nameEn: "Common ostrich",
  scientificName: "Struthio camelus",
  behaviors: [
    {
      id: "run",
      nameJa: "走る",
      nameEn: "Run",
      descriptionJa:
        "片足に2本ずつの指で地面を蹴り、体を水平に保ち、首を立てたまま、大きな歩幅で走る。地上をいちばん速く走る鳥。急に向きを変えるときは、翼を広げてバランスをとる。",
      descriptionEn:
        "Runs on two toes per foot in long strides, its body level and its neck upright. No other bird runs faster. When it suddenly changes direction, it holds out its wings for balance.",
      cycleSeconds: 2.4,
    },
    {
      id: "kantling",
      nameJa: "翼の誇示（kantling）",
      nameEn: "Kantling",
      descriptionJa:
        "オスがかかとをついて座り、首を左右に振りながら、広げた翼を片方ずつ上げる。求愛にも、縄張りを守るときにも見せる。メスを選んでも、描かれるのはオス。",
      descriptionEn:
        "The male sits down on his hocks, swings his neck from side to side and raises his open wings in turn. He does it to court and to defend his territory. Even if the female is selected, it is the male that is drawn.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "male", nameJa: "オス", nameEn: "Male" },
    { id: "female", nameJa: "メス", nameEn: "Female" },
  ],
  spec: "100-ostrich",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type OstrichMorph = (typeof OSTRICH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type OstrichBehavior = (typeof OSTRICH_INFO)["behaviors"][number]["id"];

const MORPHS = ["male", "female"] as const;
const BEHAVIORS = ["run", "kantling"] as const;

const PALETTE: Palette<
  "body" | "plume" | "rim" | "skin" | "shade" | "seam" | "eye" | "glint" | "ground"
> = {
  color: {
    body: "#3b3842",
    plume: "#f6efe4",
    rim: "#8f8794",
    skin: "#ee9c92",
    shade: "#c96f6b",
    seam: "transparent",
    eye: "#2a1c1c",
    glint: "#ffffff",
    ground: "#c2a878",
  },
  mono: {
    body: "ink",
    plume: "ink",
    rim: "paper",
    skin: "ink",
    shade: "ink",
    seam: "paper",
    eye: "paper",
    glint: "ink",
    ground: "ink",
  },
  primary: "body",
  secondary: "plume",
  morphs: {
    female: {
      color: {
        body: "#93806d",
        plume: "#d9cab4",
        rim: "#6f6054",
        skin: "#d6b8a9",
        shade: "#a98a7c",
      },
    },
  },
};

const CSS = `
.rs-os-body{fill:var(--rs-body);stroke:var(--rs-rim);stroke-width:1}
.rs-os-plume{fill:var(--rs-plume);stroke:var(--rs-rim);stroke-width:1;stroke-linejoin:round}
.rs-os-ruff{fill:var(--rs-body)}
.rs-os-skin{fill:var(--rs-skin)}
.rs-os-bone{fill:none;stroke:var(--rs-skin);stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round}
.rs-os-toe{stroke-width:3.4}
.rs-os-outer{stroke-width:2.8}
.rs-os-joint,.rs-os-nail,.rs-os-bill,.rs-os-far .rs-os-skin{fill:var(--rs-shade)}
.rs-os-far .rs-os-bone{stroke:var(--rs-shade)}
.rs-os-far .rs-os-hem{display:none}
.rs-os-near .rs-os-skin{stroke:var(--rs-seam);stroke-width:1.2}
.rs-os-hem .rs-os-bone{stroke:var(--rs-seam);stroke-width:6.8}
.rs-os-line{fill:none;stroke:var(--rs-rim);stroke-width:1;stroke-linecap:round}
.rs-os-lash{fill:none;stroke:var(--rs-eye);stroke-width:.8;stroke-linecap:round}
.rs-os-eye{fill:var(--rs-eye)}
.rs-os-glint{fill:var(--rs-glint)}
.rs-os-ring{fill:none;stroke:var(--rs-plume);stroke-width:3}
.rs-os-m-female .rs-os-poise .rs-os-ring{stroke:var(--rs-skin)}
.rs-os-ground{fill:none;stroke:var(--rs-ground);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:10.49 6.99}
.rs-os-b-run .rs-os-front,.rs-os-b-kantling .rs-os-side{display:none}
.rs-os-leg{transform-origin:55px 53.6px;transform:rotate(47.5deg)}
.rs-os-hock{transform-origin:55px 72.6px;transform:rotate(-28.4deg)}
.rs-os-foot{transform-origin:55px 90.8px;transform:rotate(44.5deg)}
.rs-os-far .rs-os-leg{transform:rotate(10deg)}
.rs-os-far .rs-os-hock{transform:rotate(-71.7deg)}
.rs-os-far .rs-os-foot{transform:rotate(90.7deg)}
.rs-os-wing{transform-origin:55px 43px}
.rs-os-tail{transform-origin:33px 43px}
.rs-os-look{transform:translateX(5.6px)}
.rs-os-peep{opacity:0}
.rs-os-left .rs-os-peep{opacity:1}
.rs-os-roll{transform-origin:50px 79px;transform:rotate(3deg)}
.rs-os-arm{transform-origin:60px 56px}
.rs-os-arm .rs-os-plume{transform-origin:70px 72px}
.rs-os-left .rs-os-arm{transform:rotate(-70deg) scale(.825)}
.rs-os-crop{transform:translateX(4px)}
.rs-os-root{transform:rotate(98deg)}
.rs-os-bend{transform:translateY(-6.6px) rotate(-14deg)}
.rs-os-crop .rs-os-bone{stroke-width:4.4}
.rs-os-crop .rs-os-nape{stroke:var(--rs-body);stroke-width:6.6}
.rs-os-crop .rs-os-ring{stroke-width:4.4}
.rs-os-crop .rs-os-hem .rs-os-bone{stroke:var(--rs-seam);stroke-width:9}
.rs-os-hem .rs-os-look,.rs-os-crop .rs-os-hem .rs-os-ring{display:none}
.rs-os-hem .rs-os-skin{fill:var(--rs-seam);stroke:var(--rs-seam);stroke-width:5}
.rs-os-hem .rs-os-body,.rs-os-hem .rs-os-plume{fill:var(--rs-seam);stroke:var(--rs-seam);stroke-width:3.4}
.rs-os-b-kantling .rs-os-look{animation:rs-os-look calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-peep{animation:rs-os-peep calc(2.4s / var(--rs-speed)) linear infinite}
.rs-os-b-kantling .rs-os-crop{animation:rs-os-crop calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-roll{animation:rs-os-roll calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-root{animation:rs-os-root calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-bend{animation:rs-os-bend calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-arm{animation:rs-os-sweep calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-arm .rs-os-plume{animation:rs-os-wag calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-kantling .rs-os-left .rs-os-arm,.rs-os-b-kantling .rs-os-left .rs-os-peep{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-os-b-run .rs-os-leg{animation:rs-os-leg calc(.8s / var(--rs-speed)) linear infinite}
.rs-os-b-run .rs-os-hock{animation:rs-os-hock calc(.8s / var(--rs-speed)) linear infinite}
.rs-os-b-run .rs-os-foot{animation:rs-os-foot calc(.8s / var(--rs-speed)) linear infinite}
.rs-os-b-run .rs-os-far g{animation-delay:calc(-.4s / var(--rs-speed))}
.rs-os-b-run .rs-os-ground{animation:rs-os-pass calc(2.4s / var(--rs-speed)) linear infinite}
.rs-os-b-run .rs-os-trunk{animation:rs-os-bob calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-run .rs-os-poise{animation:rs-os-hold calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-run .rs-os-wing{animation:rs-os-flap calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-run .rs-os-tail{animation:rs-os-wag calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-os-b-run .rs-os-trunk,.rs-os-b-run .rs-os-poise{animation-delay:calc(-.32s / var(--rs-speed))}
@keyframes rs-os-look{0%,5%,95%,100%{transform:translateX(5.6px)}45%,55%{transform:translateX(-5.6px)}}
@keyframes rs-os-peep{0%,24%{opacity:0}24.01%,76%{opacity:1}76.01%,100%{opacity:0}}
@keyframes rs-os-crop{0%,5%,95%,100%{transform:translateX(4px)}45%,55%{transform:translateX(-4px)}}
@keyframes rs-os-root{0%,5%,95%,100%{transform:rotate(98deg)}45%,55%{transform:rotate(-98deg)}}
@keyframes rs-os-bend{0%,5%,95%,100%{transform:translateY(-6.6px) rotate(-14deg);animation-timing-function:ease-in}25%,75%{transform:translateY(-2.2px) rotate(0deg);animation-timing-function:ease-out}45%,55%{transform:translateY(-6.6px) rotate(14deg);animation-timing-function:ease-in}}
@keyframes rs-os-roll{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-os-sweep{0%,35%,84%,100%{transform:rotate(0deg) scale(1)}35%,62%{animation-timing-function:ease-in}42%{transform:rotate(-34deg) scale(.74);animation-timing-function:ease-out}50%,62%{transform:rotate(-70deg) scale(.825)}73%{transform:rotate(-34deg) scale(.74);animation-timing-function:ease-out}}
@keyframes rs-os-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:262.2}}
@keyframes rs-os-bob{0%,100%{transform:translateY(-.7px)}50%{transform:translateY(.9px)}}
@keyframes rs-os-hold{0%,100%{transform:translateY(.6px)}50%{transform:translateY(-.8px)}}
@keyframes rs-os-flap{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-4deg)}}
@keyframes rs-os-wag{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}
@keyframes rs-os-leg{0%,100%{transform:rotate(47.5deg)}4%{transform:rotate(49.9deg)}6.5%{transform:rotate(60.2deg)}12%{transform:rotate(63.6deg)}20%{transform:rotate(61.4deg)}28%{transform:rotate(50.3deg)}36%{transform:rotate(45.7deg)}44%{transform:rotate(22.9deg)}52%{transform:rotate(5.7deg)}58%{transform:rotate(1.9deg)}64%{transform:rotate(6.5deg)}74%{transform:rotate(19.8deg)}84%{transform:rotate(27.7deg)}94%{transform:rotate(36.6deg)}99%{transform:rotate(46.3deg)}}
@keyframes rs-os-hock{0%,100%{transform:rotate(-28.4deg)}4%{transform:rotate(-28.8deg)}6.5%{transform:rotate(-51.3deg)}12%{transform:rotate(-70.4deg)}20%{transform:rotate(-98.6deg)}28%{transform:rotate(-108.9deg)}36%{transform:rotate(-104deg)}44%{transform:rotate(-91.2deg)}52%{transform:rotate(-65.2deg)}58%{transform:rotate(-46.5deg)}64%{transform:rotate(-36.7deg)}74%{transform:rotate(-33.2deg)}84%{transform:rotate(-21.9deg)}94%{transform:rotate(-16.1deg)}99%{transform:rotate(-27.5deg)}}
@keyframes rs-os-foot{0%,100%{transform:rotate(44.5deg)}4%{transform:rotate(56.9deg)}6.5%{transform:rotate(79.7deg)}12%{transform:rotate(115.2deg)}20%{transform:rotate(141.5deg)}28%{transform:rotate(148.4deg)}36%{transform:rotate(139.2deg)}44%{transform:rotate(117.6deg)}52%{transform:rotate(81.8deg)}58%{transform:rotate(61.2deg)}64%{transform:rotate(56.1deg)}74%{transform:rotate(33.5deg)}84%{transform:rotate(18.2deg)}94%{transform:rotate(21.5deg)}99%{transform:rotate(41.1deg)}}
`;

const LEG = (
  <g className="rs-os-leg">
    <path
      className="rs-os-skin"
      d="M48 52.4C48 48.6 51.4 46.6 55 46.6C58.8 46.6 62.2 48.8 62.2 53C62.2 61 57.8 65 57.2 72.6H52.8C52.6 65 48 60 48 52.4Z"
    />
    <g className="rs-os-hock">
      <g className="rs-os-hem">
        <path className="rs-os-bone" d="M55 76V90.8" />
      </g>
      <g className="rs-os-foot">
        <g className="rs-os-hem">
          <path className="rs-os-bone" d="M55 90.8H65M55 90.8L60.7 93.1" />
        </g>
        <path className="rs-os-bone rs-os-toe" d="M55 90.8H65" />
        <path className="rs-os-bone rs-os-outer" d="M55 90.8L60.7 93.1" />
        <path className="rs-os-nail" d="M63 89.1Q66.4 89.2 67.6 91.8Q65.4 92.9 63 92.5Z" />
      </g>
      <path className="rs-os-bone" d="M55 72.6V90.8" />
      <circle className="rs-os-joint" cx="55" cy="72.6" r="2.8" />
    </g>
  </g>
);

const EYE = (
  <g className="rs-os-peep">
    <path className="rs-os-lash" d="M4.8 -2.4L5.8 -4.2M3.2 -2.6L3.2 -4.7" />
    <circle className="rs-os-eye" cx="3.6" cy="-.8" r="1.8" />
    <circle className="rs-os-glint" cx="3.9" cy="-1.3" r=".7" />
  </g>
);

const HEAD = (
  <>
    <ellipse className="rs-os-skin" rx="5.8" ry="4.1" />
    <g className="rs-os-look">
      <path
        className="rs-os-bill"
        d="M-4.9 1.6C-4.7 -.4 -2.6 -2 0 -2S4.7 -.4 4.9 1.6C4.7 3.2 2.4 3.6 0 3.6S-4.7 3.2 -4.9 1.6Z"
      />
      <path className="rs-os-lash" d="M-2.8 1.8H2.8" />
      <g className="rs-os-left" transform="scale(-1 1)">
        {EYE}
      </g>
      {EYE}
    </g>
  </>
);

const WING = (
  <g className="rs-os-arm">
    <path
      className="rs-os-plume"
      d="M80 64Q89 65.4 95 73.6Q93 75 90.6 74.8Q95.8 80.6 96 87.8Q92.6 87.8 90 85.6Q91.4 90 89.4 93.4Q84.6 91 82 87Q81 91.4 77.4 93.6Q73.4 91 72.4 86.4Q70 90.6 65.4 92Q62 87 62.6 79Z"
    />
    <path
      className="rs-os-body"
      d="M52 59C55 51 65 51.6 73 59.6C78 65 83 69.6 85.4 76L81.4 76.4Q81.6 79.6 79.4 82L75.4 80Q73.4 83 70 83.6L67.6 80Q65 82.4 61.4 82C56 76 51 68 52 58Z"
    />
  </g>
);

const NECK = (
  <g className="rs-os-root">
    <path className="rs-os-bone rs-os-nape" d="M0 0V-6.6" />
    <g className="rs-os-bend">
      <path className="rs-os-bone rs-os-nape" d="M0 0V-4" />
      <g className="rs-os-bend">
        <path className="rs-os-bone" d="M0 0V-6.6" />
        <path className="rs-os-ring" d="M0 2.4V-.4" />
        <g className="rs-os-bend">
          <path className="rs-os-bone" d="M0 0V-6.6" />
          <g className="rs-os-bend">
            <path className="rs-os-bone" d="M0 0V-6.6" />
            <g className="rs-os-bend">
              <path className="rs-os-bone" d="M0 0V-6.6" />
              <g className="rs-os-bend">
                <path className="rs-os-bone" d="M0 0V-4" />
                <g className="rs-os-bend">{HEAD}</g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-os-side">
      <g className="rs-os-far">{LEG}</g>
      <g className="rs-os-trunk">
        <g className="rs-os-poise">
          <path
            className="rs-os-skin"
            d="M71.8 8C70.2 16.4 73 25 77.9 37.2L82.8 35C77.4 25 74.2 17 75.6 8Z"
          />
          <path className="rs-os-ring" d="M77.4 36.2L83.2 33.6" />
          <g transform="translate(74.6 7.7) scale(.92)">{HEAD}</g>
        </g>
        <g className="rs-os-tail">
          <path
            className="rs-os-plume"
            d="M32 38C28 31 20 27 16.6 29.6Q15.4 31 16.4 32.6Q12 32.4 11.4 35.4Q11.4 37.6 13.6 38.4Q11 40.4 12.4 43Q17 47.6 31 48Z"
          />
        </g>
        <path
          className="rs-os-body"
          d="M77.4 38C79.4 42.2 75.6 44.6 71 42.8C64 38.6 56 35 46 35.2C38.6 35.4 33.6 37.6 30.4 39.6C27 36.6 25 35.2 21.8 34.4C21.6 39.6 23.4 44.6 27 48C28.6 52.4 31 55.6 35.4 57.8C41 60.9 48 62 56 61.6C65 61 72 57.6 75.6 51.4C81 47.4 85.6 43 84.4 36.6Z"
        />
        <path
          className="rs-os-ruff"
          d="M76.8 40L76.6 36L79.2 37.4L80.6 33.8L82.2 36L84.2 33.2L84.8 38.6L80 44Z"
        />
        <path className="rs-os-line" d="M66 47C59 43 50 41.6 42 43.4" />
      </g>
      <g className="rs-os-near">{LEG}</g>
      <g className="rs-os-trunk">
        <g className="rs-os-wing">
          <path
            className="rs-os-plume"
            d="M56 46C52 42.6 45 42.6 40 45Q33.6 48.4 31.4 53.4Q35 52.6 37 51.4Q33.4 55.6 33.4 59.4Q38.4 57.8 41.4 54.4Q40 58.4 41.2 61.6Q46.4 58.6 48.4 53.8Q53.6 52.4 56 46Z"
          />
        </g>
      </g>
    </g>
    <g className="rs-os-front">
      <path className="rs-os-bone" d="M42 74V88L37 90M58 74V88L63 90" />
      <path className="rs-os-bone rs-os-outer" d="M37 90L31 89.6M63 90L69 89.6" />
      <path className="rs-os-bone rs-os-toe" d="M37 90L31.8 92.4M63 90L68.2 92.4" />
      <path
        className="rs-os-nail"
        d="M33 93.5L31.6 90.7Q28.8 91.4 28 93.8Q30.4 94.8 33 93.5ZM67 93.5L68.4 90.7Q71.2 91.4 72 93.8Q69.6 94.8 67 93.5Z"
      />
      <circle className="rs-os-joint" cx="42" cy="87.6" r="2.8" />
      <circle className="rs-os-joint" cx="58" cy="87.6" r="2.8" />
      <path
        className="rs-os-body rs-os-roll"
        d="M26 66C26 53 37 36 50 36C63 36 74 53 74 66C74 75 64 79 50 79C36 79 26 75 26 66Z"
      />
      <g className="rs-os-left" transform="matrix(-1 0 0 1 100 0)">
        <g className="rs-os-hem">{WING}</g>
        {WING}
      </g>
      <g className="rs-os-hem">{WING}</g>
      {WING}
      <g className="rs-os-crop">
        <g transform="translate(50 55.5)">
          <g className="rs-os-hem">{NECK}</g>
          <path
            className="rs-os-ruff"
            d="M-10 4C-10 -6 -5 -8 0 -8S10 -6 10 4C10 10 5 13 0 13S-10 10 -10 4Z"
          />
          {NECK}
          <path className="rs-os-line" d="M-9.6 6Q-7 13 0 13Q7 13 9.6 6" />
        </g>
      </g>
    </g>
    <path className="rs-os-ground" d="M4 95.4H96" />
  </>
);

/**
 * Common ostrich spinner. You can pick a behavior (run / kantling) and a morph (male / female).
 */
export function OstrichSpinner(props: AnimalSpinnerProps<OstrichMorph, OstrichBehavior>) {
  // Without its morphs the palette is the male's; `color` and `secondaryColor` still change him
  const palette = props.behavior === "kantling" ? { ...PALETTE, morphs: undefined } : PALETTE;
  return (
    <SpinnerFrame
      {...props}
      species="ostrich"
      prefix="os"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={palette}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
