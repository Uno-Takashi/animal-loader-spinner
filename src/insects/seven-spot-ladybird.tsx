import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Seven-spot ladybird (Coccinella septempunctata). Spec: specs/064-seven-spot-ladybird/spec.md
//
// Seen from above, on a green leaf. The red wing cases carry three black spots each and share the seventh.
// Behaviors: take off (it climbs to the tip of the leaf, opens the wing cases, unfolds the hindwings, flies
// one round and lands; the cases close first, then the tips of the hindwings are drawn in under them) /
// walk (round the leaf, three legs at a time). Morph: the wild type only.

/** Species metadata. */
export const SEVEN_SPOT_LADYBIRD_INFO = {
  id: "seven-spot-ladybird",
  group: "insects",
  nameJa: "ナナホシテントウ",
  nameEn: "Seven-spot ladybird",
  scientificName: "Coccinella septempunctata",
  behaviors: [
    {
      id: "take-off",
      nameJa: "飛び立つ",
      nameEn: "Take off",
      descriptionJa:
        "高いところへ登り、赤い前ばねを開いて、折りたたんだ後ろばねを一気に広げて飛び立つ。降りると前ばねを先に閉じ、はみ出した後ろばねをその下にたたみ込む。",
      descriptionEn:
        "Climbs to a high point, opens its red wing cases, unfolds the hindwings in a moment and takes off. After landing it closes the wing cases first and then folds the hindwings away under them.",
      cycleSeconds: 6,
    },
    {
      id: "walk",
      nameJa: "歩く",
      nameEn: "Walk",
      descriptionJa: "6本の短いあしで、葉の上を歩き回る。",
      descriptionEn: "Walks about on a leaf on its six short legs.",
      cycleSeconds: 6,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "064-seven-spot-ladybird",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type SevenSpotLadybirdMorph = (typeof SEVEN_SPOT_LADYBIRD_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type SevenSpotLadybirdBehavior =
  (typeof SEVEN_SPOT_LADYBIRD_INFO)["behaviors"][number]["id"];

// Kept apart from the metadata, so that the descriptions stay out of the bundle.
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["take-off", "walk"] as const;

// dark: head, pronotum, legs and abdomen. edge: a thin rim around the dark parts and the wings, which shows them
// on a dark page and parts them from each other in mono. seam: the same for the wing cases. feeler: the antennae,
// which lie on the leaf and so are ink in mono. white: the patches of head and pronotum. belly: the orange sides
// of the abdomen.
const PALETTE: Palette<
  | "body"
  | "spot"
  | "dark"
  | "edge"
  | "feeler"
  | "seam"
  | "white"
  | "belly"
  | "wing"
  | "vein"
  | "leaf"
  | "rib"
> = {
  color: {
    body: "#e23b22",
    spot: "#241d21",
    dark: "#37303a",
    edge: "#7f7484",
    feeler: "#7f7484",
    seam: "#a3200f",
    white: "#fdf6e8",
    belly: "#e98a3c",
    wing: "#cdb193",
    vein: "#8a6340",
    leaf: "#6fae4e",
    rib: "#94c96f",
  },
  mono: {
    body: "ink",
    spot: "paper",
    dark: "ink",
    edge: "paper",
    feeler: "ink",
    seam: "paper",
    white: "paper",
    belly: "ink",
    wing: "ink",
    vein: "paper",
    leaf: "ink",
    rib: "ink",
  },
  primary: "body",
  secondary: "spot",
};

// go is the place, the heading and the size of the animal. Where it turns between two moves (walk), the second one
// is the distance from the center of the round.
//
// Feet that stand keep their place on the leaf. In the climb, each set of three legs (a, b) moves back as fast
// as the animal goes up: 18 in four half steps are 1.8 to each side at the size 1.25. In the walk they turn back
// about the center of the round, 12 degrees while the animal goes on by 12.
//
// The view draws back while the wings are open, so that they fit in the frame: leaf and animal shrink alike, about
// the same point (50, 50). In flight the leaf shrinks more than the animal, which is nearer to the viewer, and
// gives way to the left, for the round is flown to the right. In mono its line fades meanwhile.
//
// The outer half of a hindwing (tip) lies flipped over on the inner one. Its height goes from -1 to 1 as it
// unfolds, and the same way back in three pulls, which looks as if it were drawn in under the wing case.
const CSS = `
.rs-ld-l{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ld-leg{stroke:var(--rs-dark);stroke-width:2.4}
.rs-ld-ant{stroke:var(--rs-feeler);stroke-width:1.1;animation:rs-ld-feel calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-dark{fill:var(--rs-dark);stroke:var(--rs-edge);stroke-width:.9}
.rs-ld-case{fill:var(--rs-body);stroke:var(--rs-seam);stroke-width:.9;stroke-linejoin:round}
.rs-ld-spot{fill:var(--rs-spot)}
.rs-ld-white{fill:var(--rs-white)}
.rs-ld-back{fill:var(--rs-dark)}
.rs-ld-belly{fill:var(--rs-belly);stroke:var(--rs-edge);stroke-width:.9}
.rs-ld-band{stroke:var(--rs-edge);stroke-width:1}
.rs-ld-wing{fill:var(--rs-wing);fill-opacity:.84;stroke:var(--rs-edge);stroke-width:.5}
.rs-ld-vein{stroke:var(--rs-vein);stroke-width:.8}
.rs-ld-line,.rs-ld-leaf{stroke:var(--rs-leaf);stroke-width:1.5}
.rs-ld-leaf{fill:var(--rs-leaf)}
.rs-ld-rib{stroke:var(--rs-rib);stroke-width:1.3}
.rs-ld-land{transform-origin:50px 50px}
.rs-ld-go{transform:translate(50px,45px) rotate(0deg) scale(1.25)}
.rs-ld-a{transform:translate(0px,1.8px)}
.rs-ld-b{transform:translate(0px,-1.8px)}
.rs-ld-elytron{transform-origin:1.6px -9px}
.rs-ld-hind{transform-origin:3px -7px}
.rs-ld-tip{transform-origin:3px 13px;transform:scaleY(-1)}
.rs-ld-b-walk .rs-ld-go{transform:translate(50px,50px) rotate(45deg) translate(-14px,0px) scale(1.22);animation:rs-ld-round calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-walk .rs-ld-a,.rs-ld-b-walk .rs-ld-b{transform-origin:11.475px 0px}
.rs-ld-b-walk .rs-ld-a{transform:rotate(6deg);animation:rs-ld-pace calc(.4s / var(--rs-speed)) linear infinite}
.rs-ld-b-walk .rs-ld-b{transform:rotate(-6deg);animation:rs-ld-pace calc(.4s / var(--rs-speed)) linear infinite;animation-delay:calc(-.2s / var(--rs-speed))}
.rs-ld-b-walk .rs-ld-trunk{animation:rs-ld-sway calc(.4s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-b-take-off .rs-ld-land{animation:rs-ld-recede calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-take-off .rs-ld-line{animation:rs-ld-fade calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-take-off .rs-ld-go{animation:rs-ld-fly calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-take-off .rs-ld-a{animation:rs-ld-stepa calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-take-off .rs-ld-b{animation:rs-ld-stepb calc(6s / var(--rs-speed)) linear infinite}
.rs-ld-b-take-off .rs-ld-trunk{animation:rs-ld-settle calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-b-take-off .rs-ld-elytron{animation:rs-ld-open calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-b-take-off .rs-ld-hind{animation:rs-ld-beat calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-b-take-off .rs-ld-tip{animation:rs-ld-fold calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-ld-b-take-off .rs-ld-abdomen{animation:rs-ld-pump calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ld-round{0%{transform:translate(50px,50px) rotate(45deg) translate(-14px,0px) scale(1.22)}100%{transform:translate(50px,50px) rotate(405deg) translate(-14px,0px) scale(1.22)}}
@keyframes rs-ld-pace{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-6deg)}}
@keyframes rs-ld-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes rs-ld-feel{0%,100%{transform:rotate(0deg)}50%{transform:rotate(9deg)}}
@keyframes rs-ld-settle{0%,5%,10%,15%,20%,30%,39%,73%,79%,100%{transform:translate(0px,0px) rotate(0deg)}2.5%,12.5%{transform:translate(0px,0px) rotate(-1.6deg)}7.5%,17.5%{transform:translate(0px,0px) rotate(1.6deg)}36%{transform:translate(0px,1.8px) rotate(0deg)}76%{transform:translate(0px,1.4px) rotate(0deg)}}
@keyframes rs-ld-recede{0%,23%,100%{transform:translate(0px,0px) scale(1)}31%,39%,74%,90%{transform:translate(0px,0px) scale(.88)}47%,66%{transform:translate(-10px,0px) scale(.5)}}
@keyframes rs-ld-fade{0%,22%,84%,100%{opacity:1}30%,77%{opacity:.2}}
@keyframes rs-ld-fly{0%{transform:translate(50px,61px) rotate(0deg) scale(1.25)}20%,23%{transform:translate(50px,43px) rotate(0deg) scale(1.25)}31%,38%{transform:translate(50px,43.84px) rotate(0deg) scale(1.1)}40%{transform:translate(49.7px,43.5px) rotate(12deg) scale(1.1)}42%{transform:translate(48px,41.6px) rotate(38deg) scale(1.03)}44%{transform:translate(47.5px,39px) rotate(61deg) scale(.88)}46%{transform:translate(49.4px,37.2px) rotate(76deg) scale(.76)}48%{transform:translate(54.2px,36.6px) rotate(91deg) scale(.74)}50%{transform:translate(59.3px,37.6px) rotate(113deg) scale(.74)}52%{transform:translate(63.5px,40.6px) rotate(138deg) scale(.74)}54%{transform:translate(66.1px,45.1px) rotate(160deg) scale(.74)}56%{transform:translate(67.1px,49.9px) rotate(177deg) scale(.74)}58%{transform:translate(66.7px,55.1px) rotate(196deg) scale(.74)}60%{transform:translate(64.3px,59.7px) rotate(220deg) scale(.74)}62%{transform:translate(60.2px,62.8px) rotate(246deg) scale(.74)}64%{transform:translate(55.1px,64px) rotate(264deg) scale(.74)}66%{transform:translate(49.9px,64px) rotate(275deg) scale(.74)}68%{transform:translate(46.6px,63.3px) rotate(287deg) scale(.8)}70%{transform:translate(46.6px,61.6px) rotate(312deg) scale(.93)}72%{transform:translate(48.7px,60px) rotate(345deg) scale(1.05)}74%,90%{transform:translate(50px,59.68px) rotate(360deg) scale(1.1)}100%{transform:translate(50px,61px) rotate(360deg) scale(1.25)}}
@keyframes rs-ld-stepa{0%,10%,20%,38%,74%,100%{transform:translate(0px,1.8px)}5%,15%{transform:translate(0px,-1.8px)}43%,69%{transform:translate(0px,1.8px) scale(.72)}}
@keyframes rs-ld-stepb{0%,10%,20%,38%,74%,100%{transform:translate(0px,-1.8px)}5%,15%{transform:translate(0px,1.8px)}43%,69%{transform:translate(0px,1px) scale(.72)}}
@keyframes rs-ld-open{0%,23%,80%,100%{transform:rotate(0deg)}31%,74%{transform:rotate(-80deg) scale(.92)}}
@keyframes rs-ld-beat{0%,25%,80%,100%{transform:rotate(-2deg) scaleX(.8)}34%,38%,42%,46%,50%,54%,58%,62%,66%,70%,74%{transform:rotate(-56deg)}36%,40%,44%,48%,52%,56%,60%,64%,68%,72%{transform:rotate(-98deg) scaleY(.94)}}
@keyframes rs-ld-fold{0%,27%,95%,100%{transform:scaleY(-1)}34%,81%{transform:scaleY(1)}84%,86%{transform:scaleY(.75)}89%,91%{transform:scaleY(.4)}}
@keyframes rs-ld-pump{0%,81%,86%,91%,96%,100%{transform:translate(0px,0px)}84%,89%,94%{transform:translate(0px,2.4px)}}
`;

const LEAF =
  "M50 5C62 11 75 12 84 23C91 32 93 41 93 50C93 74 77 94 58 94Q53 94 50 92Q47 94 42 94C23 94 7 74 7 50C7 41 9 32 16 23C25 12 38 11 50 5ZM50 92Q50 96 53 98.4";

const FRONT = <path className="rs-ld-l rs-ld-leg" d="M7 -8L13.4 -14L15 -19" />;
const MIDDLE = <path className="rs-ld-l rs-ld-leg" d="M10 1L18.6 -.4L21.6 3.2" />;
const REAR = <path className="rs-ld-l rs-ld-leg" d="M9 11L15 13.4L16.4 17" />;

const HIND = (
  <g className="rs-ld-hind">
    <path className="rs-ld-wing" d="M3 -7C6.4 -4 9 4 9 13H-5C-5 5 -1 -3 3 -7Z" />
    <path className="rs-ld-l rs-ld-vein" d="M4 -4Q7 4 7 13M3 -3Q0 4 -1 9" />
    <g className="rs-ld-tip">
      <path className="rs-ld-wing" d="M9 13C9 22 6 30 2.4 34C-2.6 30 -5 21 -5 13Z" />
      <path className="rs-ld-l rs-ld-vein" d="M7 13Q6.6 21 4.6 27M1.6 15Q1.6 21 -.4 25" />
    </g>
  </g>
);

const ELYTRON = (
  <g className="rs-ld-elytron">
    <path className="rs-ld-case" d="M0 -10C9 -12.6 16.6 -5 16.6 5C16.6 13.6 9.6 20 0 20.4Z" />
    <path className="rs-ld-white" d="M5 -7.8L9 -7.4L6.6 -4.8Z" />
    <path className="rs-ld-spot" d="M0 -8C5 -8 5 -.6 0 -.6Z" />
    <circle className="rs-ld-spot" cx="11.5" cy="-1.8" r="2.4" />
    <circle className="rs-ld-spot" cx="6.4" cy="4.2" r="3" />
    <circle className="rs-ld-spot" cx="9" cy="12.4" r="2.8" />
  </g>
);

const FACE = (
  <>
    <path
      className="rs-ld-white"
      d="M9.4 -10.2C9.4 -12.4 7.8 -14.2 5.4 -14.8C5 -12.4 6.6 -10.4 9.4 -10.2Z"
    />
    <circle className="rs-ld-white" cx="2.7" cy="-18.8" r="1" />
  </>
);

const ART = (
  <g className="rs-ld-go">
    <g className="rs-ld-a">
      {FRONT}
      {REAR}
      <g transform="scale(-1 1)">{MIDDLE}</g>
    </g>
    <g className="rs-ld-b">
      {MIDDLE}
      <g transform="scale(-1 1)">
        {FRONT}
        {REAR}
      </g>
    </g>
    <g className="rs-ld-trunk">
      <g className="rs-ld-abdomen">
        <path
          className="rs-ld-belly"
          d="M-8 -9H8C12 -2 12.6 6 10.4 12C8.4 17 4 19.6 0 19.6C-4 19.6 -8.4 17 -10.4 12C-12.6 6 -12 -2 -8 -9Z"
        />
        <path
          className="rs-ld-back"
          d="M-9 -9H9C9.6 -4 7.6 -2 7.6 4C7.6 12 5 18.8 0 18.8C-5 18.8 -7.6 12 -7.6 4C-7.6 -2 -9.6 -4 -9 -9Z"
        />
        <path
          className="rs-ld-l rs-ld-band"
          d="M-5.8 2Q0 3.4 5.8 2M-5.8 6.4Q0 7.8 5.8 6.4M-5 10.8Q0 12.2 5 10.8M-3.2 15Q0 16 3.2 15"
        />
      </g>
      {HIND}
      <g transform="scale(-1 1)">{HIND}</g>
      {ELYTRON}
      <g transform="scale(-1 1)">{ELYTRON}</g>
      <path className="rs-ld-l rs-ld-ant" d="M3 -20Q4 -24 7.4 -25.4" />
      <path className="rs-ld-l rs-ld-ant" d="M-3 -20Q-4 -24 -7.4 -25.4" />
      <ellipse className="rs-ld-dark" cy="-17.4" rx="6" ry="4.6" />
      <path
        className="rs-ld-dark"
        d="M-11 -8C-11.6 -13 -7 -16.8 0 -16.8C7 -16.8 11.6 -13 11 -8C6 -6.4 -6 -6.4 -11 -8Z"
      />
      {FACE}
      <g transform="scale(-1 1)">{FACE}</g>
    </g>
  </g>
);

/** Seven-spot ladybird spinner. You can pick a behavior (take off / walk). */
export function SevenSpotLadybirdSpinner(
  props: AnimalSpinnerProps<SevenSpotLadybirdMorph, SevenSpotLadybirdBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="seven-spot-ladybird"
      prefix="ld"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      <g className="rs-ld-land">
        {/* In mono only this outline: the animal would vanish on a filled leaf, which covers it in color */}
        <path className="rs-ld-l rs-ld-line" d={LEAF} />
        {props.variant !== "mono" && (
          <>
            <path className="rs-ld-l rs-ld-leaf" d={LEAF} />
            <path
              className="rs-ld-l rs-ld-rib"
              d="M50 14V89M50 86L24 72M50 86L76 72M50 67L18 49M50 67L82 49M50 48L25 28M50 48L75 28"
            />
          </>
        )}
      </g>
      {ART}
    </SpinnerFrame>
  );
}
