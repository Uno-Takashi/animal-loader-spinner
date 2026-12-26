import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Sulphur-crested cockatoo (Cacatua galerita). Spec: specs/078-sulphur-crested-cockatoo/spec.md
//
// Side-on on a branch, facing left. The artwork is drawn standing tall with the near foot raised and the crest
// open, the up-beat of the dance.
// Behaviors: dance (bows with both feet down, rises with the near foot lifted, crest open) /
// crest (the crest is thrown up, spread and laid back over the crown).

/** Species metadata. */
export const SULPHUR_CRESTED_COCKATOO_INFO = {
  id: "sulphur-crested-cockatoo",
  group: "birds",
  nameJa: "キバタン",
  nameEn: "Sulphur-crested cockatoo",
  scientificName: "Cacatua galerita",
  behaviors: [
    {
      id: "dance",
      nameJa: "音楽に合わせて踊る",
      nameEn: "Dance",
      descriptionJa:
        "冠羽を広げ、頭を下げては伸び上がり、そのたびに片足を上げる。飼育下で、音楽に合わせてこう動く個体が知られている。",
      descriptionEn:
        "With its crest spread it bows and rises, and lifts a foot each time it comes up. Birds in captivity are known to move like this to music.",
      cycleSeconds: 3.2,
    },
    {
      id: "crest",
      nameJa: "冠羽を立てる",
      nameEn: "Crest raise",
      descriptionJa:
        "頭に寝かせていた黄色い冠羽を立てて扇のように広げ、また寝かせる。危険に気づいたときや求愛のときなど、興奮すると立てる。",
      descriptionEn:
        "Raises the yellow crest that lay on its head, spreads it like a fan and lays it back. It does so when it is excited, as when it notices danger or during courtship.",
      cycleSeconds: 4.8,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "078-sulphur-crested-cockatoo",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SulphurCrestedCockatooMorph =
  (typeof SULPHUR_CRESTED_COCKATOO_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SulphurCrestedCockatooBehavior =
  (typeof SULPHUR_CRESTED_COCKATOO_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["dance", "crest"] as const;

// edge: the rim that keeps the white bird visible on a white page. line: what parts two shapes of the bird.
const PALETTE: Palette<
  | "body"
  | "crest"
  | "wing"
  | "edge"
  | "line"
  | "bill"
  | "ring"
  | "eye"
  | "glint"
  | "foot"
  | "branch"
> = {
  color: {
    body: "#fbf8f0",
    crest: "#f8cf1c",
    wing: "#ebe5d8",
    edge: "#a39c90",
    line: "#c3bbac",
    bill: "#3f3e45",
    ring: "#d9d5cf",
    eye: "#231b1c",
    glint: "#ffffff",
    foot: "#77747d",
    branch: "#9b6f4a",
  },
  mono: {
    body: "ink",
    crest: "ink",
    wing: "ink",
    edge: "ink",
    line: "paper",
    bill: "ink",
    ring: "paper",
    eye: "ink",
    glint: "paper",
    foot: "ink",
    branch: "ink",
  },
  primary: "body",
  secondary: "crest",
};

// The white parts are drawn twice, first with a stroke in the color of the rim. Each feather of the crest carries
// the ones behind it, so that one angle folds and spreads the whole fan.
const CSS = `
.rs-ck-white{fill:var(--rs-body)}
.rs-ck-rim{fill:var(--rs-edge);stroke:var(--rs-edge);stroke-width:2;stroke-linejoin:round}
.rs-ck-wing{fill:var(--rs-wing);stroke:var(--rs-line);stroke-width:1.3;stroke-linejoin:round}
.rs-ck-feather,.rs-ck-brow{fill:var(--rs-body);stroke:var(--rs-line);stroke-width:1.3}
.rs-ck-brow{stroke:var(--rs-edge);stroke-width:.7}
.rs-ck-line{fill:none;stroke:var(--rs-line);stroke-width:1.3;stroke-linecap:round}
.rs-ck-plume{fill:var(--rs-crest)}
.rs-ck-bill{fill:var(--rs-bill);stroke:var(--rs-edge);stroke-width:1;stroke-linejoin:round}
.rs-ck-ring{fill:var(--rs-ring)}
.rs-ck-eye{fill:var(--rs-eye)}
.rs-ck-glint{fill:var(--rs-glint)}
.rs-ck-toes,.rs-ck-branch{fill:none;stroke:var(--rs-foot);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.rs-ck-claws{stroke-width:2.6}
.rs-ck-branch{stroke:var(--rs-branch);stroke-width:5.5}
.rs-ck-trunk{transform-origin:62px 71px;transform:rotate(2deg)}
.rs-ck-head,.rs-ck-tilt{transform-origin:43px 44px}
.rs-ck-head{transform:translateY(-2px)}
.rs-ck-crest,.rs-ck-fan{transform-origin:42px 34px}
.rs-ck-crest{transform:rotate(-30deg)}
.rs-ck-fan{transform:rotate(17deg)}
.rs-ck-thigh{transform-origin:66px 69px;transform:translate(-15px,-6.5px) rotate(76deg)}
.rs-ck-shank{transform-origin:67px 72px;transform:translate(0,7px) rotate(26deg)}
.rs-ck-b-crest .rs-ck-thigh,.rs-ck-b-crest .rs-ck-shank{transform:none}
.rs-ck-b-crest .rs-ck-feather{stroke:var(--rs-edge)}
.rs-ck-b-dance .rs-ck-hop{animation:rs-ck-hop calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-trunk{animation:rs-ck-bow calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-head{animation:rs-ck-nod calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-fan{animation:rs-ck-flare calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-thigh{animation:rs-ck-thigh calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-feather{animation:rs-ck-part calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-shank{animation:rs-ck-shank calc(.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-dance .rs-ck-tilt{animation:rs-ck-tilt calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-crest .rs-ck-crest{animation:rs-ck-raise calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-crest .rs-ck-fan{animation:rs-ck-spread calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-crest .rs-ck-trunk{animation:rs-ck-stretch calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-ck-b-crest .rs-ck-tilt{animation:rs-ck-look calc(4.8s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ck-hop{0%,100%{transform:translate(0,-1.5px)}38%,62%{transform:translate(0,0)}}
@keyframes rs-ck-bow{0%,100%{transform:rotate(2deg)}50%{transform:rotate(-29deg)}}
@keyframes rs-ck-nod{0%,100%{transform:translate(0,-2px) rotate(0deg)}50%{transform:translate(2px,6px) rotate(15deg)}}
@keyframes rs-ck-flare{0%,100%{transform:rotate(15deg)}60%{transform:rotate(20deg)}}
@keyframes rs-ck-thigh{0%,100%{transform:translate(-15px,-6.5px) rotate(76deg);animation-timing-function:ease-in}22%,78%{transform:translate(0,-2px) rotate(0deg);animation-timing-function:ease-out}34%{transform:translate(0,0) rotate(0deg)}66%{transform:translate(0,0) rotate(0deg);animation-timing-function:ease-in}}
@keyframes rs-ck-part{0%,22%,78%,100%{stroke:var(--rs-line)}22.01%,77.99%{stroke:var(--rs-edge)}}
@keyframes rs-ck-shank{0%,100%{transform:translate(0,7px) rotate(26deg);animation-timing-function:ease-in}10%,90%{transform:translate(0,-3px) rotate(26deg);animation-timing-function:linear}22%,78%{transform:translate(0,-6px) rotate(0deg);animation-timing-function:ease-out}34%{transform:translate(0,0) rotate(0deg)}66%{transform:translate(0,0) rotate(0deg);animation-timing-function:ease-in}}
@keyframes rs-ck-tilt{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes rs-ck-raise{0%,20%,86%,100%{transform:rotate(80deg)}30%{transform:rotate(-32deg)}34%,64%{transform:rotate(-26deg)}}
@keyframes rs-ck-spread{0%,20%,86%,100%{transform:rotate(3deg)}30%{transform:rotate(19deg)}34%,64%{transform:rotate(17deg)}}
@keyframes rs-ck-stretch{0%,100%{transform:translateY(1.5px) rotate(-3deg)}20%{transform:translateY(2px) rotate(-9deg)}30%{transform:translateY(.5px) rotate(4deg)}40%{transform:translateY(.8px) rotate(2deg)}56%{transform:translateY(2px) rotate(1deg)}86%{transform:translateY(2px) rotate(0deg)}}
@keyframes rs-ck-look{0%,86%,100%{transform:rotate(0deg)}20%{transform:rotate(-5deg)}30%{transform:rotate(6deg)}40%{transform:rotate(4deg)}56%{transform:rotate(-7deg)}}
`;

const ART = (
  <>
    <path className="rs-ck-branch" d="M7 91.5H93" />
    <path className="rs-ck-toes" d="M49 72L47.5 86" />
    <path
      className="rs-ck-toes rs-ck-claws"
      d="M39 88.4C41 85.6 44.5 85.4 47.5 85.6C50.5 85.4 54 85.6 56 88.4M43.4 88.6C44.4 87 45.8 86 47.5 85.6C49.2 86 50.6 87 51.6 88.6"
    />
    <g className="rs-ck-hop">
      <g className="rs-ck-trunk">
        <g className="rs-ck-head">
          <g className="rs-ck-tilt">
            <g className="rs-ck-crest">
              <g className="rs-ck-fan">
                <g className="rs-ck-fan">
                  <g className="rs-ck-fan">
                    <g className="rs-ck-fan">
                      <g className="rs-ck-fan">
                        <path
                          className="rs-ck-plume"
                          d="M39 32C38 23 39.4 20 37 14C42 17.5 46 22 45 32Z"
                        />
                      </g>
                      <path
                        className="rs-ck-plume"
                        d="M39 32C38 22 39.4 18 36 11C42 14.5 46 21 45 32Z"
                      />
                    </g>
                    <path
                      className="rs-ck-plume"
                      d="M39 32C38 20 39.4 16 35 8C42 11.5 46 19 45 32Z"
                    />
                  </g>
                  <path className="rs-ck-plume" d="M39 32C38 20 39.4 14 34 5C42 9.5 46 19 45 32Z" />
                </g>
                <path className="rs-ck-plume" d="M39 32C38 20 39.4 13 33 3C41.6 7.5 46 19 45 32Z" />
              </g>
              <path className="rs-ck-plume" d="M39 32C38 20 39 13 31 2.6C41 6.5 46 19 45 32Z" />
              <path
                className="rs-ck-brow"
                d="M35.4 33C38 22 38.4 14 33.4 5.6C39.6 12 42.4 22 41.6 33Z"
              />
            </g>
            <path
              className="rs-ck-rim"
              d="M30.5 38A11.5 11.5 0 0 1 53.5 38C53.5 43 53.4 46 54 49.4L52 57H34C32 52 30.5 46 30.5 38Z"
            />
          </g>
        </g>
        <path
          className="rs-ck-rim"
          d="M31 40C31 48 32 52 33 60C35 72 46 80 57 80C62 80 65 79 69 78L85 87C88 88.4 90 85.4 88 82.6L74 64C67 53 55 52 51 40Z"
        />
        <path
          className="rs-ck-white"
          d="M31 40C31 48 32 52 33 60C35 72 46 80 57 80C62 80 65 79 69 78L85 87C88 88.4 90 85.4 88 82.6L74 64C67 53 55 52 51 40Z"
        />
        <g className="rs-ck-head">
          <g className="rs-ck-tilt">
            <path
              className="rs-ck-white"
              d="M30.5 38A11.5 11.5 0 0 1 53.5 38C53.5 43 53.4 46 54 49.4L52 57H34C32 52 30.5 46 30.5 38Z"
            />
            <path
              className="rs-ck-bill"
              d="M33 44C30.6 45.4 29 47.2 29.2 50C32 51 34.8 49.4 35.4 46Z"
            />
            <path
              className="rs-ck-bill"
              d="M34.4 32.4C28 30.6 24 35.4 24.2 42C24.4 46 25 49 26 52C27.6 48 30 45.4 34 44.4C36.4 41 36.6 35.6 34.4 32.4Z"
            />
            <path
              className="rs-ck-line"
              d="M34.4 32.4C36.6 35.6 36.4 41 34 44.4C30.4 45.4 28.4 47.4 27 50M35.4 46C34.8 49 32.8 50.2 30.6 50.2"
            />
            <circle className="rs-ck-ring" cx="40.4" cy="36" r="3.4" />
            <circle className="rs-ck-eye" cx="40.2" cy="36" r="2.4" />
            <circle className="rs-ck-glint" cx="39.4" cy="35.2" r=".8" />
          </g>
        </g>
      </g>
      <g className="rs-ck-thigh">
        <g className="rs-ck-shank">
          <path className="rs-ck-toes" d="M67 70V86" />
          <path
            className="rs-ck-toes rs-ck-claws rs-ck-foot"
            d="M58.5 88.4C60.5 85.6 64 85.4 67 85.6C70 85.4 73.5 85.6 75.5 88.4M62.9 88.6C63.9 87 65.3 86 67 85.6C68.7 86 70.1 87 71.1 88.6"
          />
        </g>
        <path
          className="rs-ck-feather"
          d="M59 71C59 75 61.4 78 64.4 80C66 81 68 81 69.4 80C72.4 77 73.6 74 73 70C72 65.6 59.4 65.6 59 71Z"
        />
      </g>
      <g className="rs-ck-trunk">
        <path
          className="rs-ck-wing"
          d="M52 54C45.6 58.6 48 67.6 55 71C62.6 74.6 71 76.4 81 81.6C79.6 74.4 74 67 69.4 61.6C64.4 55.6 58.4 50 52 54Z"
        />
        <path
          className="rs-ck-line"
          d="M58 65.4C62.6 68.4 67.4 70.2 72.6 72.6M62 60.6C65.2 64.2 68.4 66.4 71.8 68.6"
        />
      </g>
    </g>
  </>
);

/** Sulphur-crested cockatoo spinner. You can pick a behavior (dance / crest). */
export function SulphurCrestedCockatooSpinner(
  props: AnimalSpinnerProps<SulphurCrestedCockatooMorph, SulphurCrestedCockatooBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="sulphur-crested-cockatoo"
      prefix="ck"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
