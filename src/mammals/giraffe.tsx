import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Giraffe (Giraffa camelopardalis). Spec: specs/062-giraffe/spec.md
//
// The whole animal from the side, facing right. The neck is three pieces, each turning on the one before it, and
// the head turns on the last. The trunk is drawn over the lowest piece, so neck and mane rise out of the withers.
// Behaviors: browse (the neck stretches up to a twig, the dark tongue takes a sprig, the neck comes down and the
// jaw chews) / drink (forelegs apart, the head at the water; it looks up once and goes down again).
// Morphs: three natural coats, which differ in the patches and the lower legs.

/** Species metadata. */
export const GIRAFFE_INFO = {
  id: "giraffe",
  group: "mammals",
  nameJa: "キリン",
  nameEn: "Giraffe",
  scientificName: "Giraffa camelopardalis",
  behaviors: [
    {
      id: "browse",
      nameJa: "舌で葉を食べる",
      nameEn: "Browse",
      descriptionJa:
        "高い枝の葉を食べる。長く黒っぽい舌は物をつかむことができ、枝に巻きつけて葉をむしり取る。",
      descriptionEn:
        "Eats leaves from a high branch. The long, dark tongue can grasp: it wraps around a twig and strips off the leaves.",
      cycleSeconds: 5,
    },
    {
      id: "drink",
      nameJa: "前足を開いて水を飲む",
      nameEn: "Drink",
      descriptionJa:
        "立ったままでは水面に頭が届かないので、前足を大きく開いて体を低くし、水を飲む。その姿勢のまま、頭を上げてまわりを見ることもできる。",
      descriptionEn:
        "Its head does not reach the water while it stands upright, so it spreads its forelegs wide and drinks. It can raise its head from this stance to look around.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    {
      id: "nubian",
      nameJa: "ヌビアキリン（ロスチャイルドキリン）",
      nameEn: "Nubian (Rothschild's)",
    },
    { id: "reticulated", nameJa: "アミメキリン", nameEn: "Reticulated" },
    { id: "masai", nameJa: "マサイキリン", nameEn: "Masai" },
  ],
  spec: "062-giraffe",
} as const satisfies SpeciesInfo;

/** Available morphs (coats). */
export type GiraffeMorph = (typeof GIRAFFE_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GiraffeBehavior = (typeof GIRAFFE_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["nubian", "reticulated", "masai"] as const;
const BEHAVIORS = ["browse", "drink"] as const;

// rim: the edge of a patch. In color it has the color of the patch, so that a wider edge leaves narrower lines between
// the patches (reticulated) and a dashed one a jagged outline (Masai). In mono it is ink and keeps the paper patches
// apart. far, shin: the legs and the ossicone of the far side. leg: the lower legs, which have no patches in the Nubian
// giraffe. wave: the ripple in the water. lip: the edge of muzzle and jaw, which parts them from tongue and sprig in mono.
const PALETTE: Palette<
  | "body"
  | "patch"
  | "rim"
  | "lip"
  | "far"
  | "leg"
  | "shin"
  | "mane"
  | "dark"
  | "ear"
  | "eye"
  | "glint"
  | "tongue"
  | "leaf"
  | "bark"
  | "water"
  | "wave"
> = {
  color: {
    body: "#f0cc8c",
    patch: "#c2712f",
    rim: "var(--rs-patch)",
    lip: "var(--rs-body)",
    far: "#cf9f62",
    leg: "#f3dfb8",
    shin: "#d6bd90",
    mane: "#a4542a",
    dark: "#664638",
    ear: "#d99a78",
    eye: "#2a1a14",
    glint: "#fff6e4",
    tongue: "#584a74",
    leaf: "#6ea33a",
    bark: "#8d6644",
    water: "#6fb0d6",
    wave: "#d3ebf6",
  },
  mono: {
    body: "ink",
    patch: "paper",
    rim: "ink",
    lip: "paper",
    far: "ink",
    leg: "ink",
    shin: "ink",
    mane: "ink",
    dark: "ink",
    ear: "paper",
    eye: "paper",
    glint: "ink",
    tongue: "ink",
    leaf: "ink",
    bark: "ink",
    water: "ink",
    wave: "paper",
  },
  primary: "body",
  secondary: "patch",
  morphs: {
    reticulated: {
      color: {
        body: "#f3dcb2",
        patch: "#ac4a22",
        far: "#c98d5e",
        shin: "var(--rs-far)",
        leg: "var(--rs-body)",
        mane: "#94421f",
      },
    },
    masai: {
      color: {
        body: "#e8bf7c",
        patch: "#7d4a29",
        far: "#bf9159",
        shin: "var(--rs-far)",
        leg: "var(--rs-body)",
        mane: "#6f4226",
      },
    },
  },
};

// The artwork stands with the neck forward (browse); drink has its own stance, set by static rules: the trunk (k) turns
// about the hips, and the forelegs (fn, ff) are slanted apart, which keeps the soles level.
// In browse the sprig is drawn twice: on the twig (s) and in the head (q). They change places while head and twig
// hold still, where both are in the same position. The held one lies behind the lip and the lower jaw: each chew pulls it
// further in, until the head covers it.
const CSS = `
.rs-gc-f{fill:var(--rs-body)}
.rs-gc-lg{fill:var(--rs-leg)}
.rs-gc-fa .rs-gc-f{fill:var(--rs-far)}
.rs-gc-fa .rs-gc-lg{fill:var(--rs-shin)}
.rs-gc-p{fill:var(--rs-patch);stroke:var(--rs-rim);stroke-width:.8;stroke-linejoin:round}
.rs-gc-fa .rs-gc-p,.rs-gc-m-nubian .rs-gc-lo{display:none}
.rs-gc-m-reticulated .rs-gc-p{stroke-width:1.5}
.rs-gc-m-masai .rs-gc-p{stroke-width:2;stroke-dasharray:1.1 1.5}
.rs-gc-ma{fill:var(--rs-mane);stroke:var(--rs-mane);stroke-width:.8;stroke-linejoin:round}
.rs-gc-dk{fill:var(--rs-dark)}
.rs-gc-ea{fill:var(--rs-ear)}
.rs-gc-ey{fill:var(--rs-eye)}
.rs-gc-gl{fill:var(--rs-glint)}
.rs-gc-le{fill:var(--rs-leaf)}
.rs-gc-wa{fill:var(--rs-water)}
.rs-gc-mo,.rs-gc-li,.rs-gc-to,.rs-gc-ba,.rs-gc-tl,.rs-gc-ri{fill:none;stroke-linecap:round}
.rs-gc-mo{stroke:var(--rs-dark);stroke-width:.9}
.rs-gc-j,.rs-gc-li{stroke:var(--rs-lip);stroke-width:1.2}
.rs-gc-tl{stroke:var(--rs-body);stroke-width:1.7}
.rs-gc-ba{stroke:var(--rs-bark);stroke-width:2}
.rs-gc-ri{stroke:var(--rs-wave);stroke-width:.8;opacity:0}
.rs-gc-to{stroke:var(--rs-tongue);stroke-width:2.8;stroke-dasharray:25 40;stroke-dashoffset:25}
.rs-gc-n1{transform:rotate(42deg)}
.rs-gc-n2,.rs-gc-n3{transform:rotate(4deg)}
.rs-gc-h{transform:rotate(-34deg)}
.rs-gc-dr{opacity:0}
.rs-gc-b-drink .rs-gc-dr{animation:rs-gc-dr calc(5s / var(--rs-speed)) linear infinite}
.rs-gc-q,.rs-gc-pd{transform:scale(0)}
.rs-gc-k,.rs-gc-hd{transform-origin:20px 57px}
.rs-gc-fn,.rs-gc-ff{transform-origin:38px 57px}
.rs-gc-tw{transform-origin:98px 3.4px}
.rs-gc-s{transform-origin:10px -4px}
.rs-gc-q{transform-origin:-1px 1px}
.rs-gc-ta{transform-origin:15px 54px}
.rs-gc-j{transform-origin:-2px -1px}
.rs-gc-e{transform-origin:-1px -3px}
.rs-gc-wa,.rs-gc-ri{transform-origin:81px 94.6px}
.rs-gc-b-browse .rs-gc-k{animation:rs-gc-k calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-n1{animation:rs-gc-n1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-n2,.rs-gc-b-browse .rs-gc-n3{animation:rs-gc-n2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-h{animation:rs-gc-h calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-j{animation:rs-gc-j calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-to{animation:rs-gc-to calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-q{animation:rs-gc-q calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-s{animation:rs-gc-s calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-browse .rs-gc-tw{animation:rs-gc-tw calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-ta{animation:rs-gc-ta calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-e{animation:rs-gc-e calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-tw{display:none}
.rs-gc-b-drink .rs-gc-pd{transform:scale(1)}
.rs-gc-b-drink .rs-gc-k{transform:rotate(25deg);animation:rs-gc-dk calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-hd{transform:skewX(-10deg)}
.rs-gc-b-drink .rs-gc-fn{transform:translate(2px,6.8px) skewX(-22deg) scaleY(.82)}
.rs-gc-b-drink .rs-gc-ff{transform:translate(-1px,6.8px) skewX(29deg) scaleY(.82)}
.rs-gc-b-drink .rs-gc-n1{transform:rotate(86deg);animation:rs-gc-d1 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-n2,.rs-gc-b-drink .rs-gc-n3{transform:rotate(6deg);animation:rs-gc-d2 calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-h{transform:rotate(-64deg);animation:rs-gc-dh calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-j{animation:rs-gc-dj calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-gc-b-drink .rs-gc-ri{animation:rs-gc-ri calc(5s / var(--rs-speed)) linear infinite}
@keyframes rs-gc-k{0%,12%,74%,100%{transform:rotate(0deg)}33%,45%{transform:rotate(-1.5deg)}53%{transform:rotate(-2deg)}}
@keyframes rs-gc-n1{0%,12%,82%,100%{transform:rotate(42deg)}34%,45%{transform:rotate(22.5deg)}53%{transform:rotate(26deg)}72%{transform:rotate(43.5deg)}78%,90%{transform:rotate(41.4deg)}}
@keyframes rs-gc-n2{0%,14%,74%,100%{transform:rotate(4deg)}35%,45%{transform:rotate(2deg)}54%{transform:rotate(3deg)}}
@keyframes rs-gc-h{0%,10%,100%{transform:rotate(-34deg)}20%{transform:rotate(-30deg)}35%,45%{transform:rotate(-39deg)}53%{transform:rotate(-33deg)}66%{transform:rotate(-38deg)}74%{transform:rotate(-34deg)}}
@keyframes rs-gc-j{0%,8%,30%,60%,68%,76%,84%,92%,100%{transform:rotate(0deg)}4%,64%,72%,80%,88%,96%{transform:rotate(8deg)}35%,54%{transform:rotate(6deg)}}
@keyframes rs-gc-to{0%,28%,58%,100%{stroke-dashoffset:25}41%,45%{stroke-dashoffset:0}}
@keyframes rs-gc-q{0%,44.99%,86.01%,100%{transform:translate(6.5px,-3.4px) rotate(0deg) scale(0)}45%{transform:translate(6.5px,-3.4px) rotate(0deg) scale(1)}54%,64%{transform:translate(-3px,.2px) rotate(28deg) scale(1)}69%,71%{transform:translate(-6px,0) rotate(24deg) scale(1)}77%,79%{transform:translate(-10px,-.6px) rotate(24deg) scale(.9)}86%{transform:translate(-15px,-1.6px) rotate(24deg) scale(.7)}}
@keyframes rs-gc-s{0%,44.99%{transform:scale(1)}45%,86%{transform:scale(0)}100%{transform:scale(1)}}
@keyframes rs-gc-tw{0%,39%,86%,100%{transform:rotate(0deg)}45%{transform:rotate(0deg)}51%{transform:rotate(-14deg)}58%{transform:rotate(9deg)}66%{transform:rotate(-5deg)}75%{transform:rotate(2deg)}}
@keyframes rs-gc-ta{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg)}}
@keyframes rs-gc-e{0%,72%,84%,100%{transform:rotate(0deg)}76%{transform:rotate(-20deg)}80%{transform:rotate(6deg)}}
@keyframes rs-gc-dk{0%,52%,100%{transform:rotate(25deg)}67%,80%{transform:rotate(22deg)}}
@keyframes rs-gc-d1{0%,13%,26%,39%,52%,100%{transform:rotate(86deg)}6%,19%,32%,45%{transform:rotate(84deg)}67%,80%{transform:rotate(32deg)}}
@keyframes rs-gc-d2{0%,52%,100%{transform:rotate(6deg)}67%,80%{transform:rotate(3deg)}}
@keyframes rs-gc-dh{0%,50%,100%{transform:rotate(-64deg)}60%{transform:rotate(-52deg)}69%,80%{transform:rotate(-62deg)}90%{transform:rotate(-70deg)}}
@keyframes rs-gc-dj{0%,13%,26%,39%,52%,100%{transform:rotate(0deg)}6%,19%,32%,45%{transform:rotate(8deg)}}
@keyframes rs-gc-dr{0%,70%{transform:translateY(0);opacity:0}70.01%{transform:translateY(0);opacity:1;animation-timing-function:ease-in}82%{transform:translateY(49px);opacity:1}82.01%,100%{transform:translateY(49px);opacity:0}}
@keyframes rs-gc-ri{0%,26%{transform:scale(.2);opacity:0}4%,30%{transform:scale(.3);opacity:1}18%,44%{transform:scale(.72);opacity:1}25%,51%,100%{transform:scale(.8);opacity:0}80%{transform:scale(.2);opacity:0}83%{transform:scale(.3);opacity:1}94%{transform:scale(.72);opacity:1}}
`;

const HIND = (
  <>
    <path
      className="rs-gc-lg"
      d="M16.4 70L21.6 72C20.4 75 19.9 78 19.9 81L20.2 92H16L15.7 81C15.4 77 15 73 16.4 70Z"
    />
    <path
      className="rs-gc-f"
      d="M14 55C12.6 61 13.6 65.6 16 69.4C16.6 71 16.2 72.6 15.6 74.4L20.6 75.8C22.2 71.4 26.6 67 28 58Z"
    />
    <path className="rs-gc-p" d="M16 64.8L22.4 65L20 69.4L17.8 70Z" />
    <path
      className="rs-gc-p rs-gc-lo"
      d="M17 74.6L19.8 75L18.8 79.4H17.4ZM17.6 82H18.8V86.4H17.6Z"
    />
    <path className="rs-gc-dk" d="M15.8 91H20.4L21.6 95H15.2Z" />
  </>
);
const FORE = (
  <>
    <path
      className="rs-gc-lg"
      d="M36 74H41.4C40.8 77 40.4 79 40.4 82L40.6 92H36.4L36.3 82C36.3 79 36 77 36 74Z"
    />
    <path
      className="rs-gc-f"
      d="M32 55C32.4 61 35 65 35.6 69.4C35.1 72 35.3 74.6 36.1 76.6H41.2C42.1 74.6 42.3 72 41.8 69.4C42 65 42.4 61 41 55Z"
    />
    <path className="rs-gc-p" d="M36.6 64.8L40.6 65L40 70.6L37.8 71Z" />
    <path className="rs-gc-p rs-gc-lo" d="M37.6 74.4H39.8L39.4 79H37.8ZM37.9 82H39V86.4H37.9Z" />
    <path className="rs-gc-dk" d="M36.2 91H40.8L42 95H35.6Z" />
  </>
);

const ART = (
  <>
    <g className="rs-gc-tw">
      <path className="rs-gc-ba" d="M98 3.4C94 2.6 89.6 5.4 85.4 4.6" />
      <path
        className="rs-gc-le"
        d="M96.6 3.4C98.2 7.4 97 11 94.2 13.6C91.6 10.6 92.4 6 96.6 3.4ZM90.6 4.6C91.8 8.6 90.6 12.4 87.8 15C85.2 11.8 86.2 7.2 90.6 4.6Z"
      />
      <g transform="translate(77.13 9.43) rotate(-14) scale(.9)">
        <g className="rs-gc-s">
          <path className="rs-gc-le" d="M-1 1C2 -4 6 -5 10 -4C8 1 4 3 -1 1Z" />
        </g>
      </g>
    </g>
    <ellipse className="rs-gc-wa rs-gc-pd" cx="81" cy="94.6" rx="15" ry="2.4" />
    <ellipse className="rs-gc-ri" cx="81" cy="94.6" rx="15" ry="2" />
    <circle className="rs-gc-wa rs-gc-dr" cx="90" cy="44" r="1.3" />
    <g className="rs-gc-fa">
      <g transform="translate(5.6 -.6)">
        <g className="rs-gc-hd">{HIND}</g>
      </g>
      <g className="rs-gc-ff">
        <g transform="translate(5.6 -.6)">{FORE}</g>
      </g>
    </g>
    <g className="rs-gc-hd">{HIND}</g>
    <g className="rs-gc-fn">{FORE}</g>
    <g className="rs-gc-k">
      <g className="rs-gc-ta">
        <path className="rs-gc-tl" d="M15 53C11.6 56 10.6 61 10.8 67" />
        <path className="rs-gc-dk" d="M10 65.6C7.8 70 8.4 74 10.4 77C12.8 74 13.4 70 11.6 65.6Z" />
      </g>
      <g transform="translate(38 50)">
        <g className="rs-gc-n1">
          <path className="rs-gc-ma" d="M-8 2C-8.4 -4 -7.9 -9 -7.4 -13H-3V2Z" />
          <path className="rs-gc-f" d="M-8 2C-7 -4 -6 -9 -5.4 -12.5H5.4C6 -9 7 -4 9 2Z" />
          <path
            className="rs-gc-p"
            d="M-4.8 -5.6L-1 -6.8L.2 -11.4L-3.6 -12.4ZM.8 -8.6L4.8 -8.4L6.4 -2.4L1.6 -3.4Z"
          />
          <g transform="translate(0 -12.5)">
            <g className="rs-gc-n2">
              <path
                className="rs-gc-ma"
                d="M-7.4 0L-6.4 -13H-3V0H-5.2L-6.6 3A7.4 7.4 0 0 1 -7.4 0Z"
              />
              <path className="rs-gc-f" d="M-5.4 0L-4.4 -12.5H4.4L5.4 0A5.4 2 0 0 1 -5.4 0Z" />
              <path
                className="rs-gc-p"
                d="M1.8 2.4L4.4 2.6L4 -2.8L1.4 -3.2ZM-3.8 -.4L-3.4 -5.4L-.4 -6.2L.2 -2.4L-1 -.2ZM1.6 -5.2L3.6 -5L3.2 -10.4L1.2 -10ZM-3.2 -7.6L-.6 -8.2L-.6 -11.6H-2.8Z"
              />
              <g transform="translate(0 -12.5)">
                <g className="rs-gc-n3">
                  <path
                    className="rs-gc-ma"
                    d="M-6.4 0C-6.2 -7 -5.6 -11 -4 -15L0 -12L-3 0H-4.2L-5.6 3A6.4 6.4 0 0 1 -6.4 0Z"
                  />
                  <path className="rs-gc-f" d="M-4.4 0L-4 -12.5H4L4.4 0A4.4 1.6 0 0 1 -4.4 0Z" />
                  <path
                    className="rs-gc-p"
                    d="M1.2 .4L3.2 0L3 -5L1 -5.4ZM-2.8 -.6L-.8 -.8L-.6 -4.8L-2.6 -5ZM-2.4 -7.2L-.2 -7.2L0 -10H-2.2ZM1.4 -7.4L2.8 -7.2L2.6 -10H1.6Z"
                  />
                  <g transform="translate(0 -12.5) scale(.9)">
                    <g className="rs-gc-h">
                      <g className="rs-gc-fa">
                        <path className="rs-gc-f" d="M4.6 -6L5.2 -11.6H7.6L8.4 -6Z" />
                      </g>
                      <circle className="rs-gc-dk" cx="6.4" cy="-11.8" r="1.7" />
                      <path className="rs-gc-ea" d="M11 2H20L18.6 7H11Z" />
                      <g transform="translate(21.6 4)">
                        <g className="rs-gc-q">
                          <path className="rs-gc-le" d="M-1 1C2 -4 6 -5 10 -4C8 1 4 3 -1 1Z" />
                        </g>
                      </g>
                      <path
                        className="rs-gc-to"
                        d="M14 3.6C22 4.4 28.8 5.8 30.6 2.2C32 -1.2 28.8 -3 27.4 -.8"
                      />
                      <path
                        className="rs-gc-li"
                        d="M21.4 -1C22.7 .4 22.8 2.4 21.8 4C21 5.2 19 5.4 17 5.2"
                      />
                      <path
                        className="rs-gc-f rs-gc-j"
                        d="M0 1L12 2.4L15.4 4.8L19 4.6C21 6.6 19.4 8.8 16.4 8.4C11 7.6 5 8.6 0 5Z"
                      />
                      <path
                        className="rs-gc-f"
                        d="M-4.6 -1C-4.4 -5.6 -.6 -8.4 4 -8.2C9 -8 13 -4 18.4 -2.6C22.4 -1.6 23.2 1.6 21.8 4C20.4 5.8 17 5.4 14 5C8 5.6 3 7.4 -.6 5.6C-3.4 4.4 -4.8 2 -4.6 -1Z"
                      />
                      <path className="rs-gc-mo" d="M21 4.4C19 5.4 16.4 5 14 4.6" />
                      <circle className="rs-gc-dk" cx="20.2" cy="-.2" r=".7" />
                      <g className="rs-gc-e">
                        <path
                          className="rs-gc-f"
                          d="M-.6 -4C-5 -9 -10 -9.4 -12.4 -8C-11.4 -4.4 -7 -1.4 -2 -1.6Z"
                        />
                        <path
                          className="rs-gc-ea"
                          d="M-3 -4C-5.6 -6.6 -8.6 -7.4 -10.6 -7C-9.4 -4.8 -6.4 -3 -3.4 -3Z"
                        />
                      </g>
                      <path className="rs-gc-f" d="M.2 -6L1.2 -12.4H4L5 -6Z" />
                      <ellipse className="rs-gc-dk" cx="2.6" cy="-12.6" rx="2.2" ry="1.8" />
                      <circle className="rs-gc-ey" cx="6.6" cy="-2.6" r="2.3" />
                      <circle className="rs-gc-gl" cx="7.4" cy="-3.4" r=".7" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <path
        className="rs-gc-f"
        d="M13.6 55C13.6 50 16.4 48.4 21 47C26 45 29 40.4 33.6 40.4C41 40.4 48.4 46 48 53C47.6 59.4 44 64 38.6 64.4C30 65 22 64.6 17 63.4C14 62 13.6 58 13.6 55Z"
      />
      <path
        className="rs-gc-p"
        d="M16 53L17.6 50.2L21.4 48.8L22.8 52.6L19.6 55ZM23.6 48L28 45.4L29.4 49.6L27 52.4L24.8 51.8ZM15.6 56L19.2 57.2L19.8 61.8L16.8 60.8ZM21.4 56.4L24.6 54L27.2 55L27 60L22 61.4ZM29.4 54.4L31.2 51.4L35.4 51.8L36 56.4L32.6 59L29.4 58ZM38 57L43.6 56.6L45.4 54.6L43.8 59.6L39.6 61.4ZM29 60.6L32.6 61.6L37 58.8L37.4 62.6L29.6 63ZM32 48.6L33 43.4L37.8 43L40.6 47L37.8 50.6ZM42.4 47L46 50.6L45.2 53.2L41 54L40 51.4Z"
      />
    </g>
  </>
);

/**
 * Giraffe spinner. You can pick a behavior (browse / drink) and a morph (the coat of the Nubian, the
 * reticulated or the Masai giraffe).
 */
export function GiraffeSpinner(props: AnimalSpinnerProps<GiraffeMorph, GiraffeBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="giraffe"
      prefix="gc"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
