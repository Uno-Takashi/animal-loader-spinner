import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// Green tree python (Morelia viridis). Spec: specs/025-green-tree-python/spec.md
//
// Seen from the side, at the height of the branch. The body is draped over a horizontal branch in
// three nested loops that hang below it (the saddle coil); the head lies in the middle of the
// loops, pointing down, and the thin tail hangs from the branch beside them.
// Behaviors: rest in the saddle coil (the loops rise and fall with the breathing, the head shifts
// once and settles) / lure with the tail tip (only the tail wriggles; the body stays still) /
// tongue flick (the forked tongue goes out and in).
// It has no eyelids, so it never blinks. No fangs, no open mouth, no rattle, no prey, and no
// regular white crossbars (that is the emerald tree boa).
// Morphs: life stages, not breeds. Juveniles are yellow or red with dark-edged white blotches.

/** Species metadata. */
export const GREEN_TREE_PYTHON_INFO = {
  id: "green-tree-python",
  nameJa: "ミドリニシキヘビ",
  nameEn: "Green tree python",
  scientificName: "Morelia viridis",
  behaviors: [
    {
      id: "perch",
      nameJa: "枝の上でとぐろを巻いて休む",
      nameEn: "Rest in a saddle coil",
      descriptionJa:
        "水平な枝に体を幾重にも掛けて鞍のような形のとぐろを作り、その真ん中に頭を載せて休む。待ち伏せ型の捕食者で、この姿勢のままほとんど動かない。",
      descriptionEn:
        "It drapes its body over a horizontal branch in loops, like a saddle, and rests with its head in the middle of the loops. It is an ambush predator and hardly moves from this posture.",
      cycleSeconds: 4,
    },
    {
      id: "caudal-lure",
      nameJa: "尾の先をくねらせて獲物を誘う",
      nameEn: "Lure with the tail tip",
      descriptionJa:
        "体は動かさず、垂らした尾の先だけを虫のようにくねらせて、小さな獲物をおびき寄せる（コーダル・ルアーリング）。とくに幼体でよく見られ、成長とともに減るとされる。",
      descriptionEn:
        "Keeping its body still, it dangles its tail and wriggles only the tip like a worm to draw small prey within reach (caudal luring). Reported especially in juveniles, and said to diminish with age.",
      cycleSeconds: 4,
    },
    {
      id: "tongue-flick",
      nameJa: "舌でにおいを確かめる",
      nameEn: "Tongue flick",
      descriptionJa:
        "とぐろの真ん中に頭を載せたまま、二叉の舌をすばやく出し入れして、においの粒子を集める。ヘビに共通する化学感覚の行動。",
      descriptionEn:
        "With its head resting in the middle of its coils, it flicks its forked tongue in and out to pick up scent particles, the chemical sense all snakes share.",
      cycleSeconds: 4,
    },
  ],
  // Life stages of the same wild animal, not breeds: every hatchling is yellow or red and turns
  // green within about a year.
  morphs: [
    { id: "normal", nameJa: "ノーマル（成体）", nameEn: "Normal (adult)" },
    { id: "yellow-juvenile", nameJa: "イエロー（幼体）", nameEn: "Yellow juvenile" },
    { id: "red-juvenile", nameJa: "レッド（幼体）", nameEn: "Red juvenile" },
  ],
  spec: "025-green-tree-python",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GreenTreePythonMorph = (typeof GREEN_TREE_PYTHON_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GreenTreePythonBehavior = (typeof GREEN_TREE_PYTHON_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "yellow-juvenile", "red-juvenile"] as const;
const BEHAVIORS = ["perch", "caudal-lure", "tongue-flick"] as const;

// body = the snake, seam = the darker line between neighboring loops and around the head (and the
// dark edge of the juvenile blotches), spot = the pale flecks along the back.
const PALETTE: Palette<"body" | "seam" | "spot" | "branch" | "eye" | "tongue"> = {
  color: {
    body: "#3fa63a",
    seam: "#256b2b",
    spot: "#f4f1c6",
    branch: "#8b5e3c",
    eye: "#1c2616",
    tongue: "#ffc9d3",
  },
  // The silhouette (branch and snake) is ink; the lines between the loops, the flecks, the eyes
  // and the tongue (it lies over the loops) are cut out.
  mono: {
    body: "ink",
    seam: "paper",
    spot: "paper",
    branch: "ink",
    eye: "paper",
    tongue: "paper",
  },
  primary: "body",
  secondary: "spot",
  morphs: {
    // Lemon yellow, with white blotches edged in dark brown. No green.
    "yellow-juvenile": {
      color: { body: "#f0c52c", seam: "#84502a", spot: "#fffaf0", tongue: "#c2506a" },
    },
    // Brick red, with white blotches edged in a darker red-brown. No green.
    "red-juvenile": { color: { body: "#c8482e", seam: "#641d19", spot: "#fff4e2" } },
  },
};

// The loops: three nested U shapes around x = 56 that hang from the branch (y 23) and turn around
// (56, 53). Each is one body width (9) outside the next, so the body is one green mass and the
// seams draw the lines between the loops.
// Pattern: on the center line of each loop lie the body (width 9), the dark edge of the juvenile
// blotches (rs-gt-rm, hidden in the adult) and the pale flecks (rs-gt-sp: irregular small dots in
// the adult, a row of larger dots in the juveniles). Never crossbars.
// Head and neck (rs-gt-hd): drawn last, on top of the loops; they turn around the point where the
// neck comes over the branch.
// Tongue (rs-gt-tg): squashed away by default, extended only in "tongue flick".
// Tail (rs-gt-t0 to rs-gt-t3): nested segments, each turning around its joint, so a swing delayed
// more toward the tip travels down the tail as a wave. It moves only in "lure with the tail tip".
// Do not embed expressions in the CSS (with a `${…}`, the consumer's bundler cannot drop the CSS
// of unused species).
const CSS = `
.rs-gt-body{fill:var(--rs-body)}
.rs-gt-branch{fill:var(--rs-branch)}
.rs-gt-eye{fill:var(--rs-eye)}
.rs-gt-ln{fill:none;stroke-linecap:round}
.rs-gt-tw{stroke:var(--rs-branch);stroke-width:3}
.rs-gt-bd{stroke:var(--rs-body);stroke-width:9}
.rs-gt-sm{stroke:var(--rs-seam);stroke-width:11.4}
.rs-gt-rm{stroke:var(--rs-seam);stroke-width:4.6;stroke-dasharray:0 13 0 18;opacity:0}
.rs-gt-sp{stroke:var(--rs-spot);stroke-width:2.2;stroke-dasharray:0 9 0 3.6 0 17 0 12.4}
.rs-gt-m-yellow-juvenile .rs-gt-rm,.rs-gt-m-red-juvenile .rs-gt-rm{opacity:1}
.rs-gt-m-yellow-juvenile .rs-gt-sp,.rs-gt-m-red-juvenile .rs-gt-sp{stroke-width:2.5;stroke-dasharray:0 13 0 18}
.rs-gt-ns{stroke:var(--rs-seam);stroke-width:8.8}
.rs-gt-nk{stroke:var(--rs-body);stroke-width:6.4}
.rs-gt-head{fill:var(--rs-body);stroke:var(--rs-seam);stroke-width:1.4}
.rs-gt-tg{stroke:var(--rs-tongue);stroke-width:1.8;stroke-linejoin:round;transform-origin:56px 67px;transform:scaleY(0)}
.rs-gt-w0{stroke:var(--rs-body);stroke-width:6.2}
.rs-gt-coil,.rs-gt-hd{transform-origin:56px 23px}
.rs-gt-t0{transform-origin:12px 31px}
.rs-gt-t1{transform-origin:11.4px 42px}
.rs-gt-t2{transform-origin:11.6px 52px}
.rs-gt-t3{transform-origin:13px 61px}
.rs-gt-b-perch .rs-gt-coil,.rs-gt-b-tongue-flick .rs-gt-coil{animation:rs-gt-breathe calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-gt-b-perch .rs-gt-hd{animation:rs-gt-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gt-b-tongue-flick .rs-gt-tg{animation:rs-gt-flick calc(4s / var(--rs-speed)) ease-out infinite}
.rs-gt-b-tongue-flick .rs-gt-hd{animation:rs-gt-nod calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gt-b-caudal-lure .rs-gt-t0{animation:rs-gt-dangle calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gt-b-caudal-lure .rs-gt-t1{animation:rs-gt-sway calc(1s / var(--rs-speed)) ease-in-out infinite}
.rs-gt-b-caudal-lure .rs-gt-t2{animation:rs-gt-wrig calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-0.75s / var(--rs-speed))}
.rs-gt-b-caudal-lure .rs-gt-t3{animation:rs-gt-tip calc(1s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-0.5s / var(--rs-speed))}
@keyframes rs-gt-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
@keyframes rs-gt-look{0%,18%,88%,100%{transform:rotate(0deg)}36%,52%{transform:rotate(7deg)}70%{transform:rotate(-4deg)}}
@keyframes rs-gt-flick{0%,15%,33%,55%,73%,100%{transform:scaleY(0)}19%,27%,59%,67%{transform:scaleY(1)}23%,63%{transform:scaleY(.5)}}
@keyframes rs-gt-nod{0%,13%,35%,53%,75%,100%{transform:translateY(0)}19%,29%,59%,69%{transform:translateY(1.6px)}}
@keyframes rs-gt-dangle{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rs-gt-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes rs-gt-wrig{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@keyframes rs-gt-tip{0%,100%{transform:rotate(-30deg)}50%{transform:rotate(30deg)}}
`;

const LOOP_OUTER = "M29 23V53A27 27 0 0 0 83 53V23";
const LOOP_MIDDLE = "M38 23V53A18 18 0 0 0 74 53V23";
const LOOP_INNER = "M47 23V53A9 9 0 0 0 65 53V23";

const ART = (
  <>
    {/* The branch: one horizontal bar across the frame, with a short twig at its end */}
    <path className="rs-gt-ln rs-gt-tw" d="M91.5 24L96 15.5" />
    <rect className="rs-gt-branch" x="2" y="21.5" width="96" height="7" rx="3.5" />

    {/* The tail: leaves the loops along the top of the branch, crosses it and hangs beside the
        loops, tapering to a point (no rattle) */}
    <path className="rs-gt-ln rs-gt-w0" d="M31 19.6H17Q12 19.6 12 25V31" />
    <g className="rs-gt-t0">
      <path className="rs-gt-body" d="M8.9 31L15.1 31L14 42L8.8 42Z" />
      <g className="rs-gt-t1">
        <path className="rs-gt-body" d="M8.8 42A2.6 2.6 0 0 1 14 42L13.7 52L9.5 52Z" />
        <g className="rs-gt-t2">
          <path className="rs-gt-body" d="M9.5 52A2.1 2.1 0 0 1 13.7 52L14.6 61L11.4 61Z" />
          <g className="rs-gt-t3">
            <path className="rs-gt-body" d="M11.4 61A1.6 1.6 0 0 1 14.6 61L15.6 72.5Z" />
          </g>
        </g>
      </g>
    </g>

    {/* The saddle coil: three loops hanging over the branch, outermost first */}
    <g className="rs-gt-coil">
      <path className="rs-gt-ln rs-gt-bd" d={LOOP_OUTER} />
      <path className="rs-gt-ln rs-gt-rm" d={LOOP_OUTER} strokeDashoffset="-3" />
      <path className="rs-gt-ln rs-gt-sp" d={LOOP_OUTER} strokeDashoffset="-3" />
      <path className="rs-gt-ln rs-gt-sm" d={LOOP_MIDDLE} />
      <path className="rs-gt-ln rs-gt-bd" d={LOOP_MIDDLE} />
      <path className="rs-gt-ln rs-gt-rm" d={LOOP_MIDDLE} strokeDashoffset="-12" />
      <path className="rs-gt-ln rs-gt-sp" d={LOOP_MIDDLE} strokeDashoffset="-12" />
      <path className="rs-gt-ln rs-gt-sm" d={LOOP_INNER} />
      <path className="rs-gt-ln rs-gt-bd" d={LOOP_INNER} />
      <path className="rs-gt-ln rs-gt-rm" d={LOOP_INNER} strokeDashoffset="-6" />
      <path className="rs-gt-ln rs-gt-sp" d={LOOP_INNER} strokeDashoffset="-6" />
    </g>

    {/* Neck and head, on top of the loops, in the middle. The head points down */}
    <g className="rs-gt-hd">
      <path className="rs-gt-ln rs-gt-ns" d="M56 23V45" />
      <path className="rs-gt-ln rs-gt-nk" d="M56 23V45" />
      {/* Forked tongue: one line that splits in two at its tip */}
      <path className="rs-gt-ln rs-gt-tg" d="M56 67v8l-3.2 4.2M56 75l3.2 4.2" />
      {/* The head is clearly wider than the neck, widest at the back, with a blunt snout; the
          mouth is closed */}
      <path
        className="rs-gt-head"
        d="M56 41C62.4 41 65.4 44.5 65.2 49.6C64.8 55.4 62.3 60.6 60.4 65.2C59.3 68.6 52.7 68.6 51.6 65.2C49.7 60.6 47.2 55.4 46.8 49.6C46.6 44.5 49.6 41 56 41Z"
      />
      {/* Round eyes on the sides of the head; nothing covers them (no eyelids) */}
      <circle className="rs-gt-eye" cx="50.9" cy="57.5" r="1.6" />
      <circle className="rs-gt-eye" cx="61.1" cy="57.5" r="1.6" />
    </g>
  </>
);

/**
 * Green tree python spinner. A behavior (rest in a saddle coil / lure with the tail tip / tongue
 * flick) and a morph (the green adult, or a yellow or red juvenile) can be chosen.
 */
export function GreenTreePythonSpinner(
  props: ReptileSpinnerProps<GreenTreePythonMorph, GreenTreePythonBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="green-tree-python"
      prefix="gt"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
