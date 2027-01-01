import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Freshwater angelfish (Pterophyllum scalare). Spec: specs/134-freshwater-angelfish/spec.md
//
// Seen from the side, facing right.
// Behaviors: turn (it turns to face the other way and back, each time through the front view) / tend-eggs (it fans the
// eggs on an upright leaf with a pectoral fin and stays at them with its mouth).
// Morphs: silver (the wild type: dark bars, one of them through the red eye), gold (no bars), black (the bars barely seen),
// marble (streaks instead of bars), koi (an orange head and back, black patches).
//
// The turn: the upright axis of the body is x = 0. The front half, the rear half and the tail fin are separate groups that
// are scaled along x from 1 to -1, one after the other, so the body is bent while it turns. What the scale cannot show
// opens only for the front view: the thickness of the body (core), the edge of the sails (mast) and the face. What the two
// sides have of their own (bars of the front half, eye, pectoral fin, thread) is drawn once and used twice; the second side
// is mirrored and runs half a cycle later. Eye and fin are there once more behind the head (back), for the time in which
// their side is the far one.

/** Species metadata. */
export const FRESHWATER_ANGELFISH_INFO = {
  id: "freshwater-angelfish",
  group: "fishes",
  nameJa: "エンゼルフィッシュ",
  nameEn: "Freshwater angelfish",
  scientificName: "Pterophyllum scalare",
  behaviors: [
    {
      id: "turn",
      nameJa: "向きを変える",
      nameEn: "Turn around",
      descriptionJa:
        "その場で反対側へ向きを変える。体が左右にとても平たいので、正面からは細い帯のように見える。頭が先に回り、尾びれは最後に開く。",
      descriptionEn:
        "Turns on the spot to face the other way. Its body is so flat that from the front it looks like a narrow strip. The head leads, and the tail fin opens last.",
      cycleSeconds: 6,
    },
    {
      id: "tend-eggs",
      nameJa: "卵の世話",
      nameEn: "Tend the eggs",
      descriptionJa:
        "立った葉に産みつけた卵を胸びれであおいで酸素を送り、口でそっと触れて、汚れや死んだ卵を取りのぞく。親は交代で世話をする。",
      descriptionEn:
        "Fans the eggs on an upright leaf with its pectoral fins, which brings them oxygen, and touches them gently with its mouth to take away dirt and dead eggs. The parents take turns.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "silver", nameJa: "並エンゼル", nameEn: "Silver" },
    { id: "gold", nameJa: "ゴールデンエンゼル", nameEn: "Gold" },
    { id: "black", nameJa: "ブラックエンゼル", nameEn: "Black" },
    { id: "marble", nameJa: "マーブルエンゼル", nameEn: "Marble" },
    { id: "koi", nameJa: "コイエンゼル", nameEn: "Koi" },
  ],
  spec: "134-freshwater-angelfish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type FreshwaterAngelfishMorph = (typeof FRESHWATER_ANGELFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type FreshwaterAngelfishBehavior =
  (typeof FRESHWATER_ANGELFISH_INFO)["behaviors"][number]["id"];

const MORPHS = ["silver", "gold", "black", "marble", "koi"] as const;
const BEHAVIORS = ["turn", "tend-eggs"] as const;

// crown: the back and the top of the head. hem: the edge of the pectoral fin and the mouth, paper lines in mono, and in
// color the rays of the fins. bar: bars, streaks and patches; black hides them in mono. In color only: the bars through the
// eye and at the tail (mask), and the streaks of marble on the fins (dab), which would break the outline in mono.
const PALETTE: Palette<
  | "body"
  | "crown"
  | "bar"
  | "fin"
  | "pec"
  | "thread"
  | "iris"
  | "pupil"
  | "glint"
  | "hem"
  | "leaf"
  | "rib"
  | "egg"
> = {
  color: {
    body: "#aab8bf",
    crown: "#a19e7e",
    bar: "#2b2c3a",
    fin: "#8095a5",
    pec: "#d3dfe4",
    thread: "#7d9dbb",
    iris: "#e5502c",
    pupil: "#15151c",
    glint: "#ffffff",
    hem: "#5b7083",
    leaf: "#63a052",
    rib: "#3f7a3c",
    egg: "#f3cf7a",
  },
  mono: {
    body: "ink",
    crown: "ink",
    bar: "paper",
    fin: "ink",
    pec: "ink",
    thread: "ink",
    iris: "paper",
    pupil: "ink",
    glint: "paper",
    hem: "paper",
    leaf: "ink",
    rib: "ink",
    egg: "ink",
  },
  primary: "body",
  secondary: "bar",
  morphs: {
    gold: {
      color: {
        body: "#e9a93a",
        crown: "#e2761f",
        fin: "#d9a04a",
        pec: "#f8dc9a",
        thread: "#c99a4c",
        hem: "#a8671a",
        iris: "#f6d860",
      },
    },
    black: {
      color: {
        body: "#4a4a5c",
        crown: "var(--rs-body)",
        bar: "#2a2a36",
        fin: "#5b5b70",
        pec: "#77778c",
        thread: "#6a6a80",
        hem: "#2f2f3c",
        iris: "#c4452c",
      },
      mono: { bar: "ink" },
    },
    marble: { color: { crown: "#c0974a", iris: "#d9b04a" } },
    koi: {
      color: {
        body: "#b9b6b3",
        crown: "#ee6a1e",
        fin: "#a5a4a8",
        thread: "#9a9db2",
        hem: "#777a8e",
        iris: "#f0c04a",
      },
    },
  },
};

const CSS = `
.rs-an-body{fill:var(--rs-body)}
.rs-an-crown{fill:var(--rs-crown)}
.rs-an-fin{fill:var(--rs-fin);stroke:var(--rs-fin);stroke-width:.8;stroke-linejoin:round}
.rs-an-bar,.rs-an-vein,.rs-an-blot,.rs-an-dab{fill:var(--rs-bar)}
.rs-an-mask{fill:none}
[data-variant=color] .rs-an-mask{fill:var(--rs-bar)}
.rs-an-vein,.rs-an-blot,.rs-an-dab,.rs-an-m-gold .rs-an-bar,.rs-an-m-marble .rs-an-bar,.rs-an-m-koi .rs-an-bar{display:none}
.rs-an-m-marble .rs-an-vein,.rs-an-m-koi .rs-an-blot,[data-variant=color] .rs-an-m-marble .rs-an-dab{display:inline}
.rs-an-ray,.rs-an-lip,.rs-an-rib,.rs-an-egg,.rs-an-leaf{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-an-ray{stroke-width:.9}
[data-variant=color] .rs-an-ray{stroke:var(--rs-hem)}
.rs-an-pec{fill:var(--rs-pec);stroke:var(--rs-hem);stroke-width:1.1;stroke-linejoin:round;stroke-linecap:round}
.rs-an-thread{fill:var(--rs-thread)}
.rs-an-iris{fill:var(--rs-iris)}
.rs-an-pupil{fill:var(--rs-pupil)}
.rs-an-glint{fill:var(--rs-glint)}
.rs-an-lip{stroke:var(--rs-hem);stroke-width:1.2}
.rs-an-back{opacity:0}
.rs-an-core,.rs-an-face,.rs-an-mast,.rs-an-far .rs-an-coat,.rs-an-far .rs-an-oar,.rs-an-far .rs-an-eye{transform:scale(0)}
.rs-an-eye{transform:translateX(16.4px)}
.rs-an-oar{transform:translateX(8px) scaleX(.85)}
.rs-an-root{transform:translateX(7px)}
.rs-an-ped{transform:translateX(-18px)}
.rs-an-sway{transform:skewX(-9deg)}
.rs-an-far .rs-an-root{transform:translateX(-7px)}
.rs-an-far .rs-an-sway{transform:skewX(2deg)}
.rs-an-b-turn .rs-an-fish{transform:translateX(6px);animation:rs-an-drift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-turn .rs-an-head,.rs-an-b-turn .rs-an-rear{animation:rs-an-flip calc(6s / var(--rs-speed)) ease-in infinite}
.rs-an-b-turn .rs-an-ped{animation:rs-an-ped calc(6s / var(--rs-speed)) ease-in infinite}
.rs-an-b-turn .rs-an-rear,.rs-an-b-turn .rs-an-ped{animation-delay:calc(-5.72s / var(--rs-speed))}
.rs-an-b-turn .rs-an-tail{animation:rs-an-fold calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-turn .rs-an-core{animation:rs-an-core calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-turn .rs-an-mast{animation:rs-an-mast calc(6s / var(--rs-speed)) linear infinite}
.rs-an-b-turn .rs-an-face{animation:rs-an-face calc(6s / var(--rs-speed)) linear infinite}
.rs-an-b-turn .rs-an-side{animation:rs-an-side calc(6s / var(--rs-speed)) linear infinite}
.rs-an-b-turn .rs-an-coat{animation:rs-an-coat calc(6s / var(--rs-speed)) ease-in infinite}
.rs-an-b-turn .rs-an-eye{animation:rs-an-eye calc(6s / var(--rs-speed)) linear infinite}
.rs-an-b-turn .rs-an-oar{animation:rs-an-oar calc(6s / var(--rs-speed)) linear infinite}
.rs-an-b-turn .rs-an-blade{animation:rs-an-fan calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-turn .rs-an-root{animation:rs-an-root calc(6s / var(--rs-speed)) ease-in infinite}
.rs-an-b-turn .rs-an-sway{animation:rs-an-sway calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-turn .rs-an-t2{animation-delay:calc(-5.83s / var(--rs-speed))}
.rs-an-b-turn .rs-an-t3{animation-delay:calc(-5.66s / var(--rs-speed))}
.rs-an-b-turn .rs-an-t4{animation-delay:calc(-5.5s / var(--rs-speed))}
.rs-an-b-turn .rs-an-late,.rs-an-b-turn .rs-an-far .rs-an-coat,.rs-an-b-turn .rs-an-far .rs-an-eye,.rs-an-b-turn .rs-an-far .rs-an-oar,.rs-an-b-turn .rs-an-far .rs-an-root,.rs-an-b-turn .rs-an-far .rs-an-sway{animation-delay:calc(-3s / var(--rs-speed))}
.rs-an-b-turn .rs-an-far .rs-an-blade{animation-delay:calc(-.3s / var(--rs-speed))}
.rs-an-b-turn .rs-an-far .rs-an-t2{animation-delay:calc(-2.83s / var(--rs-speed))}
.rs-an-b-turn .rs-an-far .rs-an-t3{animation-delay:calc(-2.66s / var(--rs-speed))}
.rs-an-b-turn .rs-an-far .rs-an-t4{animation-delay:calc(-2.5s / var(--rs-speed))}
@keyframes rs-an-drift{0%,8%,92%,100%{transform:translateX(6px)}42%,58%{transform:translateX(-6px)}}
@keyframes rs-an-flip{0%,8%,92%,100%{transform:scaleX(1)}22%,72%{transform:scaleX(0);animation-timing-function:ease-out}42%,58%{transform:scaleX(-1)}}
@keyframes rs-an-ped{0%,8%,92%,100%{transform:translateX(-18px)}22%,72%{transform:translateX(0);animation-timing-function:ease-out}42%,58%{transform:translateX(18px)}}
@keyframes rs-an-root{0%,8%,92%,100%{transform:translateX(7px)}22%,72%{transform:translateX(-2px);animation-timing-function:ease-out}42%,58%{transform:translateX(-7px)}}
@keyframes rs-an-coat{0%,8%,92%,100%{transform:translateX(0) scaleX(1)}22%,72%{transform:translateX(-2.5px) scaleX(0);animation-timing-function:ease-out}}
@keyframes rs-an-eye{0%,8%,92%,100%{transform:translateX(16.4px);animation-timing-function:ease-in}22%{transform:translateX(-5.4px) scaleX(.55)}24.8%,69.2%{transform:translateX(-6.2px) scaleX(0)}72%{transform:translateX(-5.4px) scaleX(.55);animation-timing-function:ease-out}}
@keyframes rs-an-oar{0%,8%,92%,100%{transform:translateX(8px) scaleX(.85);animation-timing-function:ease-in}22%{transform:translateX(-4.6px)}27.5%{transform:translateX(-8px)}31%,63%{transform:translateX(-3px) scaleX(0)}66.5%{transform:translateX(-8px)}72%{transform:translateX(-4.6px);animation-timing-function:ease-out}}
@keyframes rs-an-side{0%,24%{opacity:1}24.01%,70%{opacity:0}70.01%,100%{opacity:1}}
@keyframes rs-an-fold{0%,19%,99%,100%{transform:scaleX(1)}28.7%,37.5%,78.7%,87.5%{transform:scaleX(0)}49%,69%{transform:scaleX(-1)}}
@keyframes rs-an-core{0%,20%{transform:scaleX(0)}42%,58%{transform:scaleX(1)}90%,100%{transform:scaleX(0)}}
@keyframes rs-an-mast{0%,23.5%{transform:skewX(20deg) scaleY(0)}25%{transform:skewX(12deg) scaleY(1)}28.5%{transform:skewX(-10deg) scaleY(1)}30.5%,73.5%{transform:skewX(-20deg) scaleY(0)}75%{transform:skewX(-12deg) scaleY(1)}78.5%{transform:skewX(10deg) scaleY(1)}80.5%,100%{transform:skewX(20deg) scaleY(0)}}
@keyframes rs-an-face{0%,19.5%{transform:skewX(17deg) scaleX(0)}21.5%{transform:skewX(3deg) scaleX(1)}22.5%{transform:skewX(-3deg) scaleX(1)}25%,69.5%{transform:skewX(-17deg) scaleX(0)}71.5%{transform:skewX(-3deg) scaleX(1)}72.5%{transform:skewX(3deg) scaleX(1)}75%,100%{transform:skewX(17deg) scaleX(0)}}
@keyframes rs-an-sway{0%,8%,100%{transform:skewX(-9deg)}24%{transform:skewX(-5deg)}38%{transform:skewX(-3deg)}55%,62%{transform:skewX(2deg)}76%{transform:skewX(-3deg)}92%{transform:skewX(-11deg)}}
@keyframes rs-an-fan{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
.rs-an-plant{display:none}
.rs-an-leaf{stroke:var(--rs-leaf);stroke-width:2}
[data-variant=color] .rs-an-leaf{fill:var(--rs-leaf)}
.rs-an-rib{stroke:var(--rs-rib);stroke-width:1.2}
.rs-an-egg{stroke:var(--rs-egg);stroke-width:3.2;stroke-dasharray:0 5.2}
.rs-an-b-tend-eggs .rs-an-plant{display:inline}
.rs-an-b-tend-eggs .rs-an-fish{transform:translate(-9px,7px) scale(.88);animation:rs-an-tend calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-tend-eggs .rs-an-near .rs-an-oar{animation:rs-an-row calc(.75s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-tend-eggs .rs-an-tail{animation:rs-an-wag calc(1.5s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-tend-eggs .rs-an-sway{animation:rs-an-hang calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-an-b-tend-eggs .rs-an-far .rs-an-sway{animation:rs-an-trail calc(3s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-an-tend{0%,100%{transform:translate(-9px,7px) scale(.88)}14%{transform:translate(-11px,5px) scale(.88)}29%{transform:translate(3px,1px) scale(.88)}35%{transform:translate(2px,2px) scale(.88)}41%{transform:translate(3px,4px) scale(.88)}47%{transform:translate(2px,5px) scale(.88)}57%{transform:translate(-5px,6px) scale(.88)}66%{transform:translate(3px,8px) scale(.88)}72%{transform:translate(2px,9px) scale(.88)}78%{transform:translate(3px,10px) scale(.88)}84%{transform:translate(2px,11px) scale(.88)}}
@keyframes rs-an-row{0%,100%{transform:translateX(8px) rotate(12deg) scaleX(1)}50%{transform:translateX(8px) rotate(-118deg) scaleX(.9)}}
@keyframes rs-an-wag{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.72)}}
@keyframes rs-an-hang{0%,100%{transform:skewX(-11deg)}50%{transform:skewX(-7deg)}}
@keyframes rs-an-trail{0%,100%{transform:skewX(-1deg)}50%{transform:skewX(4deg)}}
`;

// A ventral fin: four pieces, each hung on the one before and smaller than it, so that the tip comes last.
const PIECE = <path className="rs-an-thread" d="M-1.5 -.4H1.5L.9 13H-1.5Z" />;
const THREAD = (
  <g transform="translate(0 57)">
    <g className="rs-an-root">
      <g className="rs-an-sway">
        {PIECE}
        <g transform="translate(-.3 13) scale(.8)">
          <g className="rs-an-sway rs-an-t2">
            {PIECE}
            <g transform="translate(-.3 13) scale(.8)">
              <g className="rs-an-sway rs-an-t3">
                {PIECE}
                <g transform="translate(-.3 13) scale(.8)">
                  <g className="rs-an-sway rs-an-t4">{PIECE}</g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

// The edge of the dorsal or of the anal fin, seen while the rear half is edge-on.
const MAST = <path className="rs-an-fin rs-an-mast" d="M-1.4 0L0 -22L1.4 0Z" />;

// The eye and the pectoral fin of one side.
const FLANK = (
  <>
    <g transform="translate(0 47.6)">
      <g className="rs-an-oar">
        <g className="rs-an-blade">
          <path
            className="rs-an-pec"
            d="M0 -1C-4 -4 -9 -5 -13 -5C-15 -1 -14 3 -11 5C-7 5 -3 3 0 1"
          />
        </g>
      </g>
    </g>
    <g transform="translate(0 40.6)">
      <g className="rs-an-eye">
        <circle className="rs-an-iris" r="4.3" />
        <circle className="rs-an-pupil" r="2.7" />
        <circle className="rs-an-glint" cy="-1.5" r="1.1" />
      </g>
    </g>
  </>
);

// One side of the front half, with its markings. They go to the edge of the body before the fish faces the viewer.
const SIDE = (
  <>
    <g className="rs-an-coat">
      <path
        className="rs-an-bar"
        d="M1.2 23.2C-.6 33 -.2 49 2.4 60.8L6 59.6C3.9 49 3.7 35 5.4 24.8Z"
      />
      <path
        className="rs-an-bar rs-an-mask"
        d="M9 27C12.6 31 14.2 37 13.8 43L14.8 52.6L18.8 48.2C18.2 42.6 18.4 37.6 16.6 33.8L11 28.8Z"
      />
      <path
        className="rs-an-blot"
        d="M4 50C9 48 10 60 4 60C0 58 1 51 4 50ZM6 31C10 33 8 39 4 38C1 35 3 31 6 31Z"
      />
      <path
        className="rs-an-vein"
        d="M3 24C8 28 3 33 7 38C10 43 5 47 7 52C8 56 5 58 3 60.6L0 61C-2 56 3 52 1 47C-1 42 4 39 2 34C0 30 0 27 3 24Z"
      />
      <path
        className="rs-an-dab"
        d="M6 25C12 29 9 33 14 36C10 38 8 36 5 37ZM6 44C10 42 12 46 17 47L12 55C9 54 8 50 6 50Z"
      />
    </g>
    {FLANK}
  </>
);

const ART = (
  <g transform="translate(50 0)">
    <g className="rs-an-plant">
      <path className="rs-an-leaf" d="M30 97.6L30.6 88C19 68 18 30 38.6 4C47 30 45 68 30.6 88" />
      <path className="rs-an-rib" d="M30.2 90C31 60 33 30 38 8" />
      <path
        className="rs-an-egg"
        d="M27.6 30C24.6 38 23.8 50 25.6 63M32 27C28.8 38 27.8 54 29 70"
      />
    </g>
    <g className="rs-an-fish">
      <g className="rs-an-far" transform="scale(-1 1)">
        {THREAD}
      </g>
      {THREAD}
      <g className="rs-an-ped">
        <g className="rs-an-tail">
          <path
            className="rs-an-fin"
            d="M1 37.4C-5 35.6 -12 29.4 -22 26.6C-18 36 -18 47 -22 57C-12 54 -5 48 1 46Z"
          />
          <path className="rs-an-ray" d="M-6 39L-14 34M-6 42H-16M-6 45L-14 50" />
          <path className="rs-an-bar rs-an-mask" d="M1 36.6V46.6L-3 48V35.4Z" />
          <path className="rs-an-dab" d="M0 38L-14 35C-10 42 -12 45 -17 49L0 45Z" />
        </g>
      </g>
      <g className="rs-an-core">
        <path className="rs-an-fin" d="M-4 30L0 16L4 30ZM-4 54L0 70.9L4 54Z" />
      </g>
      <g transform="translate(0 26)">{MAST}</g>
      <g transform="translate(0 58) scale(1 -1.63)">{MAST}</g>
      <g className="rs-an-rear">
        <path
          className="rs-an-fin"
          d="M1 16.4C-8 9.4 -18 4.6 -33 3.6C-23 11 -17.4 20 -18 35L1 36ZM1 70.2C-6 80.6 -15 89 -28 94C-20 82 -16.6 70 -18 49L1 48Z"
        />
        <path className="rs-an-ray" d="M-16 13L-25 7M-17 20L-21 12M-17 66L-20 80M-16 75L-21 87" />
        <path
          className="rs-an-body"
          d="M1 22.5C-7 23.6 -14 30 -19 37.4V46C-14 53.6 -7 60.6 1 61.5Z"
        />
        <path
          className="rs-an-crown"
          d="M1 22.5C-7 23.6 -12.4 28.2 -15.6 32.6C-11.4 30.4 -6 30 1 30.6Z"
        />
        <path
          className="rs-an-bar"
          d="M-6.6 13C-10.4 32 -10.4 52 -7.4 78L-13 83C-14.8 60 -15.4 30 -13 10.6Z"
        />
        <path
          className="rs-an-blot"
          d="M-3 31C-8 29 -12 34 -9 38C-13 42 -8 47 -5 43C0 43 2 33 -3 31ZM-13 49C-4 50 -8 60 -8 64C-8 70 -10 75 -14 78C-16 68 -18 54 -13 49Z"
        />
        <path
          className="rs-an-vein"
          d="M-7 25.6C-11 30 -7 35 -11 39C-8 43 -12 47 -9 51C-11 55 -8 57 -7 59.4L-2 61C-3 57 -5 54 -3 51C1 51 4 46 1 42C-2 43 -6 41 -4 37C-2 32 -4 29 -2 23.4Z"
        />
        <path
          className="rs-an-dab"
          d="M-3 14C-10 13 -16 8 -24 7C-16 13 -14 20 -14 30L-3 26C-1 22 -4 18 -3 14ZM-9 58C-14 64 -10 74 -15 82C-8 78 -4 68 -2 60ZM-10 37L-19 39V45L-10 47Z"
        />
      </g>
      <g className="rs-an-far" transform="scale(-1 1)">
        <g className="rs-an-back rs-an-side">{FLANK}</g>
      </g>
      <g className="rs-an-back rs-an-side rs-an-late">{FLANK}</g>
      <g className="rs-an-core">
        <path className="rs-an-body" d="M0 22.5C8.3 34 8.3 50 0 61.5C-8.3 50 -8.3 34 0 22.5Z" />
        <path className="rs-an-crown" d="M0 22.5Q3 26 4.6 31H-4.6Q-3 26 0 22.5Z" />
      </g>
      <g className="rs-an-head">
        <path
          className="rs-an-fin"
          d="M.4 16C4.8 18.8 8.8 23 12.4 30L.4 33ZM.4 70.9C3.4 68.4 6.4 64.6 9 58L.4 54Z"
        />
        <path
          className="rs-an-body"
          d="M0 22.5C4 23 8 25.6 11 28.4L23.8 40.2C25.3 41.6 25.1 43.2 23.4 44.4C18 48.6 12.6 55.6 7.4 59C5 60.8 2 61.4 0 61.5Z"
        />
        <path
          className="rs-an-crown"
          d="M0 22.5C4 23 8 25.6 11 28.4L23.8 40.2C20 40.4 15 39.6 11 36.4C8 33.6 4 31 0 30.6Z"
        />
        <path className="rs-an-lip" d="M22 43H23.6" />
      </g>
      <g transform="translate(0 22.5)">
        <g className="rs-an-face">
          <path className="rs-an-crown" d="M0 0C7 8 7 15 0 18.4C-7 15 -7 8 0 0Z" />
          <path className="rs-an-lip" d="M-1.2 20.5H1.2" />
        </g>
      </g>
      <g className="rs-an-far" transform="scale(-1 1)">
        <g className="rs-an-side rs-an-late">{SIDE}</g>
      </g>
      <g className="rs-an-near rs-an-side">{SIDE}</g>
    </g>
  </g>
);

/** A freshwater angelfish that turns around in place. */
export function FreshwaterAngelfishSpinner(
  props: AnimalSpinnerProps<FreshwaterAngelfishMorph, FreshwaterAngelfishBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="freshwater-angelfish"
      prefix="an"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
