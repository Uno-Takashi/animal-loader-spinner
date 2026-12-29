import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Plains zebra (Equus quagga). Spec: specs/123-plains-zebra/spec.md
//
// A pair seen from the side, head to tail: chest beside chest, necks crossed, rumps and tails at the outer ends.
// Behaviors: chin resting (each has its chin on the other's back, and the tails swish in turn) / mutual grooming
// (both nibble at the other's coat). Morphs: black and white, and the rare golden coloring.

/** Species metadata. */
export const PLAINS_ZEBRA_INFO = {
  id: "plains-zebra",
  group: "mammals",
  nameJa: "サバンナシマウマ",
  nameEn: "Plains zebra",
  scientificName: "Equus quagga",
  behaviors: [
    {
      id: "chin-rest",
      nameJa: "あごを乗せ合って休む",
      nameEn: "Chin resting",
      descriptionJa:
        "2頭が頭と尾を互い違いにして並び、相手の背中にあごを乗せて休む。しっぽを振って、相手に寄ってくるハエも追い払う。",
      descriptionEn:
        "Two stand head to tail and rest, each with its chin on the other's back. Their swishing tails keep flies off the partner too.",
      cycleSeconds: 6,
    },
    {
      id: "groom",
      nameJa: "毛づくろいし合う",
      nameEn: "Mutual grooming",
      descriptionJa: "2頭で並び、前歯で相手の首や背中の毛をこすって、互いに手入れをする。",
      descriptionEn:
        "Two stand side by side and groom each other, scraping the coat of the partner's neck and back with their front teeth.",
      cycleSeconds: 6,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "ノーマル", nameEn: "Normal" },
    { id: "golden", nameJa: "金色", nameEn: "Golden" },
  ],
  spec: "123-plains-zebra",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type PlainsZebraMorph = (typeof PLAINS_ZEBRA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type PlainsZebraBehavior = (typeof PLAINS_ZEBRA_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal", "golden"] as const;
const BEHAVIORS = ["chin-rest", "groom"] as const;

// stripe: also mane, muzzle, hooves and tuft. shade: the coat of the far animal and of the legs on the far side.
// rim: the outline, which holds the dark parts on a dark page. hem: only for mono, the line that parts the near
// animal, and a tail, from the stripes behind them.
const PALETTE: Palette<"stripe" | "coat" | "shade" | "rim" | "hem" | "eye" | "glint"> = {
  color: {
    stripe: "#38353d",
    coat: "#f8f4ec",
    shade: "#dfd8cd",
    rim: "#77717c",
    hem: "transparent",
    eye: "#17141a",
    glint: "#ffffff",
  },
  mono: {
    stripe: "ink",
    coat: "paper",
    shade: "paper",
    rim: "ink",
    hem: "paper",
    eye: "ink",
    glint: "paper",
  },
  primary: "stripe",
  secondary: "coat",
  morphs: {
    golden: { color: { stripe: "#a87a52", coat: "#fbf3e2", shade: "#e6d9c2", rim: "#8a6748" } },
  },
};

// Both animals are one drawing, the far one (fr) mirrored, a little higher and half a cycle behind. The bodies keep still.
// Joints: neck (q places it, n moves it), head (d), ears (e), dock (t), tuft (u). Paint: f coat with outline, p neck
// and c pale block without, b and w dark, r throat, o far legs, he and ha paper lines, l the lid, always there under the
// open eye (ey). The tuft and its paper line are two groups u with the dock between them: a line over the dock would cut
// the tail in two where the tuft folds back.
// will-change: without it, Chromium draws each moving part as a layer at full size and scales it down, which blurs the
// stripes at 32 px and below.
// The tuft turns a full circle in each stroke; at 21 and 42 % it goes back to 0, the same pose, without a move.
// Without motion both rest, or both groom, awake.
const CSS = `
.rs-zb-f,.rs-zb-b,.rs-zb-r{fill:var(--rs-coat);stroke:var(--rs-rim);stroke-width:1.5;stroke-linejoin:round}
.rs-zb-r{fill:none;stroke-linecap:round}
.rs-zb-p,.rs-zb-c{fill:var(--rs-coat)}
.rs-zb-fr .rs-zb-f,.rs-zb-fr .rs-zb-p,.rs-zb-fr .rs-zb-c,.rs-zb-o .rs-zb-f{fill:var(--rs-shade)}
.rs-zb-b,.rs-zb-w{fill:var(--rs-stripe)}
.rs-zb-l{fill:none;stroke:var(--rs-eye);stroke-width:1.1;stroke-linecap:round}
.rs-zb-he,.rs-zb-ha{fill:none;stroke:var(--rs-hem);stroke-width:5;stroke-linejoin:round}
.rs-zb-fr .rs-zb-he{display:none}
.rs-zb-ey{fill:var(--rs-eye)}
.rs-zb-gl{fill:var(--rs-glint)}
.rs-zb-b-chin-rest,.rs-zb-b-groom{will-change:contents}
.rs-zb-q,.rs-zb-n{transform-origin:46px 54px}
.rs-zb-d{transform-origin:65.6px 29.9px}
.rs-zb-e{transform-origin:-2px -4px}
.rs-zb-t{transform-origin:12.6px 46.6px}
.rs-zb-u{transform-origin:8.4px 55px}
.rs-zb-b-chin-rest .rs-zb-n{animation:rs-zb-neck calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-chin-rest .rs-zb-d{animation:rs-zb-head calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-chin-rest .rs-zb-e{animation:rs-zb-ear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-chin-rest .rs-zb-t{animation:rs-zb-dock calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-chin-rest .rs-zb-u{animation:rs-zb-tuft calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-chin-rest .rs-zb-ey{animation:rs-zb-doze calc(6s / var(--rs-speed)) linear infinite}
.rs-zb-b-chin-rest .rs-zb-fr g{animation-delay:calc(-3s / var(--rs-speed))}
.rs-zb-b-groom .rs-zb-n{transform:rotate(7deg);animation:rs-zb-shift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-groom .rs-zb-d{transform:rotate(14deg);animation:rs-zb-nod calc(.5s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-groom .rs-zb-t{animation:rs-zb-hang calc(2s / var(--rs-speed)) ease-in-out infinite}
.rs-zb-b-groom .rs-zb-u{animation:rs-zb-hang calc(2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1.7s / var(--rs-speed))}
.rs-zb-b-groom .rs-zb-fr .rs-zb-n{animation-delay:calc(-3s / var(--rs-speed))}
.rs-zb-b-groom .rs-zb-fr .rs-zb-d{animation-delay:calc(-.2s / var(--rs-speed))}
.rs-zb-b-groom .rs-zb-fr .rs-zb-t{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-zb-b-groom .rs-zb-fr .rs-zb-u{animation-delay:calc(-.9s / var(--rs-speed))}
.rs-zb-nr .rs-zb-q{transform:rotate(-4deg)}
.rs-zb-b-groom .rs-zb-nr .rs-zb-q{transform:rotate(-7deg)}
.rs-zb-b-groom .rs-zb-fr .rs-zb-q{transform:rotate(-15deg)}
@keyframes rs-zb-neck{0%,52%,100%{transform:rotate(0)}40%{transform:rotate(2.5deg)}62%{transform:rotate(-5deg)}74%{transform:rotate(-4deg)}84%{transform:rotate(1deg)}}
@keyframes rs-zb-head{0%,52%,100%{transform:rotate(0)}40%{transform:rotate(-1deg)}62%{transform:rotate(-9deg)}74%{transform:rotate(-6deg)}84%{transform:rotate(1deg)}}
@keyframes rs-zb-ear{0%,8%,14%,54%,66%,78%,100%{transform:rotate(0)}11%{transform:rotate(-24deg)}58%,62%,82%{transform:rotate(-34deg)}}
@keyframes rs-zb-dock{0%,21%,42%,100%{transform:rotate(0)}8%,29%{transform:rotate(62deg)}15%,36%{transform:rotate(-4deg)}70%{transform:rotate(6deg)}}
@keyframes rs-zb-tuft{0%,21.01%,42.01%,100%{transform:rotate(0)}9%,30%{transform:rotate(-230deg)}13%,34%{transform:rotate(-200deg) scaleY(.7);animation-timing-function:ease-in}16%,37%{transform:rotate(-290deg) scaleY(.5);animation-timing-function:ease-out}19%,40%{transform:rotate(-370deg)}21%,42%{transform:rotate(-360deg);animation-timing-function:steps(1)}74%{transform:rotate(7deg)}}
@keyframes rs-zb-doze{0%,16%,46%,64%,68%,100%{opacity:1}16.01%,45.99%,64.01%,67.99%{opacity:0}}
@keyframes rs-zb-shift{0%,100%{transform:rotate(7deg)}50%{transform:rotate(12deg)}}
@keyframes rs-zb-nod{0%,100%{transform:rotate(6deg)}50%{transform:rotate(20deg)}}
@keyframes rs-zb-hang{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(8deg)}}
`;

const EAR = (
  <>
    <path className="rs-zb-f" d="M-5.4 -4C-7 -8 -6.6 -12 -4.6 -14.6C-1.4 -13 .8 -9 .6 -4.4Z" />
    <path
      className="rs-zb-w"
      d="M-6.2 -9.4C-6.2 -11.6 -5.6 -13.2 -4.6 -14.6C-2.6 -13.6 -1.2 -12 -.2 -9.6C-2 -11 -4.6 -11 -6.2 -9.4Z"
    />
  </>
);

const Z = (
  <g className="rs-zb-z">
    <g className="rs-zb-o">
      <path
        className="rs-zb-f"
        d="M20 60C20 64 19 68 19 72L19.2 79L18.6 84H24.4L23.4 79L23.8 71.4C24.6 68 28 66 28 60ZM32 60C32 64 32.8 68 32.6 70L32.8 79L32.2 84H38L37 79L37.2 72C37.6 68 40 64 40 60Z"
      />
      <path
        className="rs-zb-w"
        d="M18.6 84L19.2 80H23.6L24.4 84ZM19 72.6H23.8V75.6H19.1ZM32.2 84L32.8 80H37.2L38 84ZM32.7 72.6H37.2V75.6H32.8Z"
      />
    </g>
    <path className="rs-zb-he" d="M34 46.3C31 46.6 29 47 26 46C23 44.6 20 43.6 17 44" />
    <path
      className="rs-zb-f"
      d="M36 46C32 46.6 29 47 26 46C23 44.6 20 43.6 17 44C12.6 44.6 10.4 48 10.6 53C10.8 58 12.4 62 12 65.6C11.6 68 9.8 69.4 10 72C10.1 74 11.2 75.4 11.2 80L10.6 85H16.4L15.4 80L15.2 75C15 71.6 17 68.4 19.6 66.4C21.6 64.8 23 63.6 24.6 63.4C30 65.4 35 65.8 40 65.2C40.6 67 40.7 68 40.6 69.4C40.3 71 40.3 72 40.8 74L40.8 80L40.2 85H46L45 80L45.2 74.6C45.6 72 45.6 70.6 45.4 69C46.6 64.6 52 62 54.4 56C56 51 52 45 44 44.4C41 44.2 39 45.4 36 46Z"
    />
    <path
      className="rs-zb-w"
      d="M31.6 46.8C31 53 31.4 59 32.8 65.2L38 65.5C36.8 59 36.6 52 37.4 45.8ZM15.6 44.2C19.4 49.4 20.6 56 20.6 65.4L25.8 63.7C25.8 56 24.6 49.8 21.8 44.5ZM11 49.4Q16.6 51.6 18.9 63.6Q14.8 57 10.7 54.8ZM11.8 61.2Q16 61.8 19.4 66.6L16.8 69.4Q14.4 66.8 11.9 66.4ZM10.1 73H15.3V76.6H11ZM10.6 85L11.2 81H15.6L16.4 85ZM40.8 73.6H45.2V77H40.8ZM40.2 85L40.8 81H45.2L46 85ZM40.6 66.4L46.6 65.4L45.4 69.8L40.6 70.2Z"
    />
    <g className="rs-zb-t">
      <g className="rs-zb-u">
        <path
          className="rs-zb-ha"
          d="M10.7 57C12 61 11.2 64 9.8 66.4C9 68.4 8 70 6 71.6C6.2 70 6 69 5.6 67.6C4.6 64 4.8 60 5.9 57"
        />
      </g>
      <path
        className="rs-zb-b"
        d="M14 46.4C12 44 9 45.6 8 49C7.4 51 7 53 6.8 55.4L10 55.6C10.2 52 11 49.4 14 46.4Z"
      />
      <path className="rs-zb-c" d="M9 47.6L11.6 48.6L10 52.6L7.4 51.6Z" />
      <g className="rs-zb-u rs-zb-end">
        <path
          className="rs-zb-b"
          d="M6.8 54.6A1.7 1.7 0 0 1 10 54.8C12 58.6 11.4 63 9.8 66.4C9 68.4 8 70 6 71.6C6.2 70 6 69 5.6 67.6C4.4 63 4.8 58.6 6.8 54.6Z"
        />
      </g>
    </g>
    <g className="rs-zb-q">
      <g className="rs-zb-n">
        <path
          className="rs-zb-he"
          d="M34.6 46.2C38.6 40 44.4 32.8 51.6 24.4M66.4 40.4C62.6 44 60.4 47 59.2 50.4C58.2 53.4 59 56.6 51.6 62"
        />
        <path
          className="rs-zb-b"
          d="M34.6 46.2C38.6 40 44.4 32.8 51.6 24.4C55.4 19.6 61.8 17.2 67 20.4L67 26L59.8 28.3C49.8 37.3 43.1 43.6 38.6 47.6Z"
        />
        <path
          className="rs-zb-p"
          d="M36.5 46.4C42.1 43.1 48.8 37.2 57.8 27.5C61.2 23.8 67.1 25.4 69 30.3C69.7 34 68.4 36.8 66.4 40.4C62.6 44 60.4 47 59.2 50.4C58.2 53.4 59 56.6 51.6 62C49 60.6 45 59.4 41.3 56.5C38 53.8 36.4 50 36.5 46.4Z"
        />
        <path
          className="rs-zb-w"
          d="M35 53.4Q42.3 54.9 45.2 61.6L48.2 57.9Q45.6 50.7 38.3 49.5ZM39.9 43.8Q50.6 47.2 55.6 55.6L58.7 51.7Q54.1 42.9 43.6 39.6ZM48.2 35.6Q57.8 38.3 61.8 46L64.9 42.3Q61.2 34.2 51.4 31.6Z"
        />
        <path
          className="rs-zb-r"
          d="M66.4 40.4C62.6 44 60.4 47 59.2 50.4C58.2 53.4 59 56.6 51.6 62"
        />
        <path
          className="rs-zb-c"
          d="M45.6 40.4L42 36.8L45.6 32.6L49.8 36.2ZM53.4 32.2L51.6 28.8L54 26.4L57.6 29.4Z"
        />
        <g className="rs-zb-d">
          <g transform="translate(65.6 29.9) rotate(40) scale(1.1)">
            <path
              className="rs-zb-he"
              d="M-4.6 -1C-4.4 -5.4 0 -7 5 -6.2L13.6 -4.2C18 -3.2 20.6 -1.4 20.6 1.6C20.6 4.6 18.8 6.2 16 5.8C13.4 5.4 12 5.6 10 6.6C6.5 8.4 0 8.6 -3 6C-4.6 4.2 -5 2 -4.6 -1Z"
            />
            <g className="rs-zb-e">
              <g transform="translate(4 .8) rotate(8)">{EAR}</g>
              {EAR}
            </g>
            <path
              className="rs-zb-f"
              d="M-4.6 -1C-4.4 -5.4 0 -7 5 -6.2L13.6 -4.2C18 -3.2 20.6 -1.4 20.6 1.6C20.6 4.6 18.8 6.2 16 5.8C13.4 5.4 12 5.6 10 6.6C6.5 8.4 0 8.6 -3 6C-4.6 4.2 -5 2 -4.6 -1Z"
            />
            <path
              className="rs-zb-w"
              d="M12.6 -4.4L13.6 -4.2C18 -3.2 20.6 -1.4 20.6 1.6C20.6 4.6 18.8 6.2 16 5.8C14.6 5.5 13.4 5.5 12.4 5.7C11.4 2.6 11.4 -1 12.6 -4.4ZM-2.4 -5C-4 -1 -3.6 4 -1.6 7L1.4 7.8C-1 4 -1.2 -2 .8 -6.4Z"
            />
            <path className="rs-zb-l" d="M3.2 -.6Q5 .4 5.7 -1.6" />
            <g className="rs-zb-ey">
              <circle cx="4.4" cy="-1.4" r="2" />
              <circle className="rs-zb-gl" cx="5.2" cy="-2.2" r=".7" />
            </g>
            <circle className="rs-zb-gl" cx="18" cy="-.4" r=".6" />
          </g>
        </g>
      </g>
    </g>
  </g>
);

const ART = (
  <>
    <g className="rs-zb-fr" transform="matrix(-.96 0 0 .96 97.7 2.2)">
      {Z}
    </g>
    <g className="rs-zb-nr" transform="translate(2.3 3.8) scale(.96)">
      {Z}
    </g>
  </>
);

/**
 * Plains zebra spinner: a pair. You can pick a behavior (chin resting / mutual grooming) and a morph (normal /
 * golden).
 */
export function PlainsZebraSpinner(
  props: AnimalSpinnerProps<PlainsZebraMorph, PlainsZebraBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="plains-zebra"
      prefix="zb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
