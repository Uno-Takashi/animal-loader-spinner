import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ocean sunfish (Mola mola). Spec: specs/108-ocean-sunfish/spec.md
//
// Seen from the side, facing right, turned about 35 degrees toward the viewer and from a little above: only so is it
// seen that the dorsal and the anal fin swing to the same side.
// Behaviors: swim (both fins swing together) / bask (it lies on its side at the surface, seen from above, in the sun; the
// dorsal fin comes out of the water and goes under it).
// Morph: normal, the wild type.

/** Species metadata. */
export const OCEAN_SUNFISH_INFO = {
  id: "ocean-sunfish",
  group: "fishes",
  nameJa: "マンボウ",
  nameEn: "Ocean sunfish",
  scientificName: "Mola mola",
  behaviors: [
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa:
        "背びれとしりびれを、同時に同じ側へ振って進む。尾びれはなく、体は「舵びれ」という波形のふちで終わる。",
      descriptionEn:
        "Swims by swinging its tall dorsal and anal fins to the same side at the same time. It has no tail fin: its body ends in a wavy edge, the clavus.",
      cycleSeconds: 3.2,
    },
    {
      id: "bask",
      nameJa: "海面で横になる",
      nameEn: "Basking on its side",
      descriptionJa:
        "海面で体を横にたおし、漂う。理由ははっきりしていない。冷たい深みで冷えた体を温め直すため、また寄生虫を取ってもらうためという説がある。",
      descriptionEn:
        "Lies on its side at the surface and drifts. Why is not settled: it may warm up again after dives into cold, deep water, or have parasites picked off.",
      cycleSeconds: 5,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "108-ocean-sunfish",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type OceanSunfishMorph = (typeof OCEAN_SUNFISH_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type OceanSunfishBehavior = (typeof OCEAN_SUNFISH_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["swim", "bask"] as const;

// edge: the groove in front of the clavus and the hem of the pectoral fin, paper lines in mono. ray: the rays of the fins
// and the gill opening, unseen in mono, where they would turn the fish gray at small sizes. beak: the two plates of teeth,
// and the glint in the eye.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "fin"
  | "ray"
  | "clavus"
  | "ring"
  | "edge"
  | "lip"
  | "mouth"
  | "beak"
  | "pupil"
  | "water"
  | "sun"
> = {
  color: {
    body: "#8596a8",
    belly: "#c3ced8",
    fin: "#62748a",
    clavus: "#728599",
    ring: "#fbf7ee",
    ray: "#4d5d71",
    edge: "#4d5d71",
    lip: "#a9a7ad",
    mouth: "#6b3a40",
    beak: "#fbf7ee",
    pupil: "#1b2632",
    water: "#6fb7dc",
    sun: "#eeb040",
  },
  mono: {
    body: "ink",
    belly: "ink",
    fin: "ink",
    clavus: "ink",
    ring: "paper",
    ray: "ink",
    edge: "paper",
    lip: "ink",
    mouth: "paper",
    beak: "ink",
    pupil: "ink",
    water: "ink",
    sun: "ink",
  },
  primary: "body",
  secondary: "belly",
};

// A fin that swings to one side is, seen from here, a slant (skewX, sway) and a change of length (scaleY, dorsal and anal)
// across its root, which stays where it is. At 0 % of their keyframes the fins are on the near side: their tips are to the
// left, the dorsal fin is short and the anal fin long, because the view is from above; at 50 % it is the reverse. The
// blade is a chain of three pieces that share the lines they are cut along; each is slanted a little later than the one
// below it, so the tip lags behind. The rear part of the outer two (fold) is narrowed across the line from its root to the
// tip: the blade is broad on the way to the far side and slim on the way back, when the view meets its edge.
//
// To bask, the same fish is turned in the plane of the water and flattened (lie), as its flank is seen from above; eye
// and mouth are stretched back. The slants and lengths of the fins under bask are those of a flat blade that turns about its
// root in this view. The fish lies between two layers of water (pool), seen from the side: the front one covers the belly
// side and the anal fin, and its edge (lap) runs over the body on the line that the water draws behind it (wave). The
// keyframes for the opacity of the dorsal fin set no transform: the fin would stop at each of them.
const CSS = `
.rs-sf-body{fill:var(--rs-body)}
.rs-sf-belly{fill:var(--rs-belly);stroke:var(--rs-belly);stroke-width:.5}
.rs-sf-spot{fill:none;stroke:var(--rs-belly);stroke-width:2.4;stroke-linecap:round}
.rs-sf-fin{fill:var(--rs-fin);stroke:var(--rs-fin);stroke-width:1.2;stroke-linejoin:round}
.rs-sf-ray{fill:none;stroke:var(--rs-ray);stroke-width:.8;stroke-linecap:round}
.rs-sf-clavus{fill:var(--rs-clavus);transform-origin:34px 50px}
.rs-sf-hem{fill:none;stroke:var(--rs-edge);stroke-width:1.3;stroke-linecap:round}
.rs-sf-groove{fill:none;stroke:var(--rs-edge);stroke-width:1.8;stroke-linecap:round}
.rs-sf-pec{fill:var(--rs-fin);transform-origin:53px 50.4px}
.rs-sf-gill{fill:var(--rs-ray)}
.rs-sf-lip{fill:var(--rs-lip)}
.rs-sf-mouth{fill:var(--rs-mouth)}
.rs-sf-beak{fill:var(--rs-beak)}
.rs-sf-ring{fill:var(--rs-ring)}
.rs-sf-pupil{fill:var(--rs-pupil)}
.rs-sf-sea{display:none}
.rs-sf-pool{fill:var(--rs-water);opacity:0}
[data-variant=color] .rs-sf-pool{opacity:.35}
[data-variant=color] .rs-sf-far{opacity:.2}
.rs-sf-sun{fill:none;stroke:var(--rs-sun);stroke-width:2}
.rs-sf-shine{stroke-width:3;stroke-dasharray:1.8 5.27;stroke-dashoffset:.9;transform-origin:85px 15px}
.rs-sf-lap{fill:none;stroke:var(--rs-ring);stroke-width:1.6;stroke-linecap:round}
.rs-sf-wave,.rs-sf-ripple{fill:none;stroke:var(--rs-water);stroke-width:1.8;stroke-linecap:round}
.rs-sf-ripple{stroke-dasharray:41 13 29 60;stroke-dashoffset:-60;transform-origin:34px 46px;transform:scale(.8);opacity:.7}
.rs-sf-inner{transform:scale(.5);opacity:1}
.rs-sf-dorsal,.rs-sf-anal,.rs-sf-sway{transform-origin:40px 36px}
.rs-sf-mid{transform-origin:36px 25px}
.rs-sf-tip{transform-origin:36px 13.6px}
.rs-sf-fish,.rs-sf-lie,.rs-sf-disc{transform-origin:52px 50px}
.rs-sf-disc{transform:scale(.9)}
.rs-sf-eye{transform-origin:66.4px 40.6px}
.rs-sf-snout{transform-origin:78px 46.4px}
.rs-sf-b-bask .rs-sf-lie{transform:translate(0,3px) scale(1.03,.8) rotate(-22deg)}
.rs-sf-b-bask .rs-sf-eye{transform:rotate(22deg) scale(.93,1.2)}
.rs-sf-b-bask .rs-sf-snout{transform:scale(.95,1.16)}
.rs-sf-b-bask .rs-sf-dorsal{transform:skewX(-9deg) scaleY(1.2)}
.rs-sf-b-bask .rs-sf-look{transform:translate(.2px,-.5px)}
.rs-sf-b-bask .rs-sf-sea{display:inline}
.rs-sf-b-swim .rs-sf-dorsal{animation:rs-sf-dorsal calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-swim .rs-sf-anal{animation:rs-sf-anal calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-swim .rs-sf-look{animation:rs-sf-look calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-swim .rs-sf-sway{animation:rs-sf-sway calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-swim .rs-sf-dorsal,.rs-sf-b-swim .rs-sf-anal,.rs-sf-b-swim .rs-sf-sway,.rs-sf-b-swim .rs-sf-look{animation-delay:calc(-.8s / var(--rs-speed))}
.rs-sf-b-swim .rs-sf-mid{animation:rs-sf-bend calc(3.2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.5s / var(--rs-speed))}
.rs-sf-b-swim .rs-sf-tip{animation:rs-sf-bend calc(3.2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.2s / var(--rs-speed))}
.rs-sf-b-swim .rs-sf-fold{animation:rs-sf-fold calc(3.2s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-swim .rs-sf-clavus{animation:rs-sf-steer calc(3.2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.3s / var(--rs-speed))}
.rs-sf-b-swim .rs-sf-fish{animation:rs-sf-yaw calc(3.2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.6s / var(--rs-speed))}
.rs-sf-b-swim .rs-sf-pec{animation:rs-sf-pec calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-dorsal{animation:rs-sf-up calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-anal{animation:rs-sf-down calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.4s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-sway{animation:rs-sf-idle calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1.6s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-mid{animation:rs-sf-idle calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-tip{animation:rs-sf-idle calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.8s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-fish{animation:rs-sf-rock calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-pec{animation:rs-sf-pec calc(2.5s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-look{animation:rs-sf-sky calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-ripple{animation:rs-sf-ring calc(5s / var(--rs-speed)) ease-out infinite;animation-delay:calc(-3.2s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-inner{animation-delay:calc(-1.9s / var(--rs-speed))}
.rs-sf-b-bask .rs-sf-lie{animation:rs-sf-drift calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-wave,.rs-sf-b-bask .rs-sf-lap{animation:rs-sf-lap calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sf-b-bask .rs-sf-shine{animation:rs-sf-shine calc(2.5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-sf-dorsal{0%,100%{transform:scaleY(.68)}28%,72%{transform:scaleY(1)}50%{transform:scaleY(.88)}}
@keyframes rs-sf-anal{0%,100%{transform:scaleY(.88)}22%,78%{transform:scaleY(1)}50%{transform:scaleY(.68)}}
@keyframes rs-sf-sway{0%,100%{transform:skewX(17deg)}50%{transform:skewX(-17deg)}}
@keyframes rs-sf-bend{0%,100%{transform:skewX(9deg)}50%{transform:skewX(-9deg)}}
@keyframes rs-sf-fold{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.15)}}
@keyframes rs-sf-steer{0%,100%{transform:scaleX(1.05)}50%{transform:scaleX(.9)}}
@keyframes rs-sf-yaw{0%,100%{transform:translateX(.9px) rotate(1.2deg) scaleX(.985)}50%{transform:translateX(-.9px) rotate(-1.2deg) scaleX(1.015)}}
@keyframes rs-sf-pec{0%,100%{transform:rotate(-8deg) scaleY(1)}50%{transform:rotate(14deg) scaleY(.5)}}
@keyframes rs-sf-look{0%,52%,100%{transform:translate(0,0)}62%,86%{transform:translate(-1.2px,.3px)}}
@keyframes rs-sf-sky{0%,48%,100%{transform:translate(.2px,-.6px)}58%,84%{transform:translate(-.8px,-.2px)}}
@keyframes rs-sf-up{0%,100%{transform:skewX(-9deg) scaleY(1.17)}22%{transform:skewX(-11deg) scaleY(1.2)}0%,37%,63%,100%{opacity:1}42%,58%{opacity:.55}50%{transform:skewX(6deg) scaleY(.76)}78%{transform:skewX(-6deg) scaleY(1.17)}}
@keyframes rs-sf-down{0%,22%,100%{transform:skewX(-4deg) scaleY(.92)}50%{transform:skewX(7deg) scaleY(.76)}}
@keyframes rs-sf-drift{0%,100%{transform:translate(0,3px) scale(1.03,.84) rotate(-28deg)}50%{transform:translate(0,3px) scale(1.03,.76) rotate(-15deg)}}
@keyframes rs-sf-shine{0%,100%{transform:scale(.9)}50%{transform:scale(1.08)}}
@keyframes rs-sf-idle{0%,100%{transform:skewX(-6deg)}50%{transform:skewX(8deg)}}
@keyframes rs-sf-rock{0%,100%{transform:translateY(-1.5px) rotate(-2deg)}50%{transform:translateY(1.5px) rotate(2deg)}}
@keyframes rs-sf-lap{0%,100%{transform:translateX(-2px)}50%{transform:translateX(2px)}}
@keyframes rs-sf-ring{0%{opacity:0;transform:scale(.15)}10%{opacity:1}60%{opacity:.8}90%,100%{opacity:0;transform:scale(1)}}
`;

// The dorsal fin; mirrored, it is the anal fin.
const BLADE = (
  <g className="rs-sf-sway">
    <path className="rs-sf-fin" d="M55 38C50 33 46.4 29 44.4 25H30.8L30 38Z" />
    <path className="rs-sf-ray" d="M36.6 31L36 25M41 31L39.8 25" />
    <g className="rs-sf-mid">
      <path className="rs-sf-fin" d="M44.4 25C42.6 21 41.4 17 40.6 13.6H33.78L30.8 25Z" />
      <path className="rs-sf-ray" d="M36 25.6V13.6M39.9 25.6L38 13.6" />
      <g transform="translate(30.8 25) rotate(14.7)">
        <path className="rs-sf-fin rs-sf-fold" d="M0 .4C-1.2 -3.8 -2.6 -7.5 -3.7 -10.8L0 -11.8Z" />
      </g>
      <g className="rs-sf-tip">
        <path className="rs-sf-fin" d="M40.6 13.6C40 9.6 39.4 4 36.4 3.5L33.78 13.6Z" />
        <path className="rs-sf-ray" d="M36 14.2V8M38.1 14.2L37.4 9.6" />
        <g transform="translate(33.78 13.6) rotate(14.7)">
          <path className="rs-sf-fin rs-sf-fold" d="M0 .3L-3.7 1C-4.3 -2.4 -3.3 -8.8 0 -10.4Z" />
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-sf-sea">
      <circle className="rs-sf-sun" cx="85" cy="15" r="4.6" />
      <circle className="rs-sf-sun rs-sf-shine" cx="85" cy="15" r="9" />
      <ellipse className="rs-sf-pool rs-sf-far" cx="50" cy="58" rx="49" ry="37.5" />
      <ellipse className="rs-sf-ripple" cx="34" cy="46" rx="28" ry="17" />
      <ellipse className="rs-sf-ripple rs-sf-inner" cx="34" cy="46" rx="28" ry="17" />
      <path
        className="rs-sf-wave"
        d="M5 65Q10.6 61 16.2 65T27.5 65T38.8 65T50 65T61.2 65T72.5 65T83.8 65T95 65"
      />
    </g>
    <g className="rs-sf-fish">
      <g className="rs-sf-lie">
        <g className="rs-sf-dorsal">{BLADE}</g>
        <g transform="matrix(1 0 0 -1 0 100)">
          <g className="rs-sf-anal">{BLADE}</g>
        </g>
        <g className="rs-sf-disc">
          <path
            className="rs-sf-clavus"
            d="M42 30C36 24.6 28 25 26 29.6C22.8 30.4 21 33 21 36.2C18.4 37.6 17.2 40.2 17.8 43.2C15.6 45 15 47.6 16 50C15 52.4 15.6 55 17.8 56.8C17.2 59.8 18.4 62.4 21 63.8C21 67 22.8 69.6 26 70.4C28 75 36 75.4 42 70Z"
          />
          <path
            className="rs-sf-body"
            d="M80.6 40C79 33 69 25 50 25C41 25 34.4 27.4 31.4 32.4C26 41.6 26 58.4 31.4 67.6C34.4 72.6 41 75 50 75C67 75 79 65 81 53Z"
          />
          <path
            className="rs-sf-belly"
            d="M80.4 52.6C79 65 67 75 50 75C44 75 38.6 74 35 71.8C38 66.6 44.4 67.4 48.4 63.4C52 59.8 57 61.4 61.4 57.4C65.6 53.8 71 56 76 52Z"
          />
          <path className="rs-sf-groove" d="M29.4 36C26 44 26 56 29.4 64" />
          <path
            className="rs-sf-spot"
            d="M44.4 62H44.8M55.6 55.6H56.2M37 60.4H37.6M62 52.6H62.2M34.6 54H34.7"
          />
          <g className="rs-sf-snout">
            <ellipse className="rs-sf-lip" cx="80.4" cy="46.4" rx="3.6" ry="4.8" />
            <ellipse className="rs-sf-beak" cx="81.3" cy="46.4" rx="2.2" ry="3.3" />
            <ellipse className="rs-sf-mouth" cx="81.6" cy="46.4" rx="2" ry="2.2" />
          </g>
          <g className="rs-sf-eye">
            <circle className="rs-sf-ring" cx="66.4" cy="40.6" r="4.4" />
            <g className="rs-sf-look">
              <circle className="rs-sf-pupil" cx="66.9" cy="40.6" r="3.4" />
              <circle className="rs-sf-beak" cx="68.2" cy="39.4" r="1.1" />
            </g>
          </g>
          <ellipse className="rs-sf-gill" cx="55.8" cy="49.4" rx="1.5" ry="2.3" />
          <g className="rs-sf-pec">
            <path d="M53 50.4C50 45.4 44.6 43.2 41 45.4C37.6 48.6 38 54.2 41.4 57C45.6 58.4 51 55.2 53 50.4Z" />
            <path className="rs-sf-hem" d="M42.6 44.6C37.6 47 37.4 54.6 41.6 57.1" />
            <path
              className="rs-sf-ray"
              d="M48 49.6L42.6 47.6M47.8 51.2L41.8 51.6M48 52.6L43.2 55"
            />
          </g>
        </g>
      </g>
    </g>
    <g className="rs-sf-sea">
      <path
        className="rs-sf-pool"
        d="M5 65Q10.6 61 16.2 65T27.5 65T38.8 65T50 65T61.2 65T72.5 65T83.8 65T95 65C92 83 73 93 50 93C27 93 8 83 5 65Z"
      />
      <path className="rs-sf-lap" d="M27.5 65Q33.2 61 38.8 65T50 65T61.2 65" />
    </g>
  </>
);

/** Ocean sunfish spinner. You can pick a behavior (swim / bask on its side). */
export function OceanSunfishSpinner(
  props: AnimalSpinnerProps<OceanSunfishMorph, OceanSunfishBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="ocean-sunfish"
      prefix="sf"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
