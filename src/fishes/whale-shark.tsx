import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Whale shark (Rhincodon typus). Spec: specs/082-whale-shark/spec.md
//
// Seen from its back, from a little in front and to one side: the wide head is nearest, the body tapers away.
// Behaviors: vertical feeding (hangs head up in the water; the mouth opens and draws water in, then it leaves
// through the gill slits) / swim (slow waves of the body, the tail beating from side to side).
// Morphs: only the wild type.

/** Species metadata. */
export const WHALE_SHARK_INFO = {
  id: "whale-shark",
  group: "fishes",
  nameJa: "ジンベエザメ",
  nameEn: "Whale shark",
  scientificName: "Rhincodon typus",
  behaviors: [
    {
      id: "vertical-feeding",
      nameJa: "立ち泳ぎで食事",
      nameEn: "Vertical feeding",
      descriptionJa:
        "頭を上にして立ったまま、大きな口を開けて水ごとプランクトンを吸い込み、水をえらから出す。",
      descriptionEn:
        "Hangs upright in one place, opens its huge mouth to suck in water with plankton, and lets the water out through its gill slits.",
      cycleSeconds: 3.6,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swim",
      descriptionJa: "体を左右にくねらせ、尾びれをゆっくり振って進む。",
      descriptionEn:
        "Cruises along with slow waves of its body, beating its tail from side to side.",
      cycleSeconds: 3,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "082-whale-shark",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type WhaleSharkMorph = (typeof WHALE_SHARK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type WhaleSharkBehavior = (typeof WHALE_SHARK_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["vertical-feeding", "swim"] as const;

// fin: the fins under the body. back: the two dorsal fins, which lie over it. edge: only for mono, the line that
// parts the first dorsal fin from the body; it ends at the outline, so that it does not show on the page.
const PALETTE: Palette<
  | "body"
  | "spot"
  | "fin"
  | "back"
  | "lip"
  | "mouth"
  | "gill"
  | "eye"
  | "glint"
  | "edge"
  | "food"
  | "water"
> = {
  color: {
    body: "#4d7390",
    spot: "#e6f1f4",
    fin: "#3c5d77",
    back: "#345167",
    lip: "#a9c3d1",
    mouth: "#6b4354",
    gill: "#2c475c",
    eye: "#15212b",
    glint: "#ffffff",
    edge: "transparent",
    food: "#f0935a",
    water: "#7cc4e6",
  },
  mono: {
    body: "ink",
    spot: "paper",
    fin: "ink",
    back: "ink",
    lip: "ink",
    mouth: "paper",
    gill: "paper",
    eye: "paper",
    glint: "ink",
    edge: "paper",
    food: "ink",
    water: "ink",
  },
  primary: "body",
  secondary: "spot",
};

// The body is one smooth outline cut across into pieces (head, j1 to j4). A piece slants (skewX) around the cut in
// front of it and carries what follows along: cuts stay level, so the outline has no steps. In a swim every
// piece moves a little later than the one before it, the tail fin last (it turns the other way round: a positive
// skewX moves what lies below to the right, a positive rotate to the left).
// The food sinks into the mouth and disappears under the edge of the upper jaw, which is painted after it.
// A stream is one dash; out of sight, it runs on to where the pattern starts again.
const CSS = `
.rs-wk-body{fill:var(--rs-body)}
.rs-wk-fin{fill:var(--rs-fin)}
.rs-wk-back{fill:var(--rs-back)}
.rs-wk-lip{fill:var(--rs-lip)}
.rs-wk-mouth{fill:var(--rs-mouth)}
.rs-wk-eye{fill:var(--rs-eye)}
.rs-wk-glint{fill:var(--rs-glint)}
.rs-wk-food{fill:var(--rs-food)}
.rs-wk-dots,.rs-wk-bars,.rs-wk-slits,.rs-wk-edge,.rs-wk-out{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-wk-dots{stroke:var(--rs-spot)}
.rs-wk-small{stroke-width:1.7;stroke-dasharray:0 4}
.rs-wk-large{stroke-width:2.4;stroke-dasharray:0 5}
.rs-wk-bars{stroke:var(--rs-spot);stroke-width:.5;opacity:.7}
.rs-wk-slits{stroke:var(--rs-gill);stroke-width:.8}
.rs-wk-edge{stroke:var(--rs-edge);stroke-width:1.6}
.rs-wk-out{stroke:var(--rs-water);stroke-width:1.5;stroke-dasharray:8 70;stroke-dashoffset:9}
.rs-wk-b-swim .rs-wk-feed,.rs-wk-pass{display:none}
.rs-wk-pass{fill:none;stroke:var(--rs-water);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:4 46}
[data-variant=color] .rs-wk-b-swim .rs-wk-pass{display:inline}
.rs-wk-r{transform:translate(50px,1px)}
.rs-wk-b-swim .rs-wk-r{transform:translate(51.5px,49px) rotate(52deg) scale(.9) translate(0,-55px)}
.rs-wk-in{transform:translate(0,9px)}
.rs-wk-jaw{transform-origin:0px 23px}
.rs-wk-b-swim .rs-wk-jaw{transform:scaleY(.42)}
.rs-wk-j1{transform-origin:0px 54px}
.rs-wk-j2{transform-origin:0px 62px}
.rs-wk-j3{transform-origin:0px 69px}
.rs-wk-j4{transform-origin:0px 76px}
.rs-wk-tail{transform-origin:0px 83px}
.rs-wk-p{transform-origin:14px 47px}
.rs-wk-h{transform-origin:0px 40px}
.rs-wk-g{transform-origin:20px 33px}
.rs-wk-b-vertical-feeding .rs-wk-bob{animation:rs-wk-bob calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-vertical-feeding .rs-wk-jaw{animation:rs-wk-gape calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-vertical-feeding .rs-wk-g{animation:rs-wk-flare calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-vertical-feeding .rs-wk-out{animation:rs-wk-out calc(3.6s / var(--rs-speed)) linear infinite}
.rs-wk-b-vertical-feeding .rs-wk-draw{animation:rs-wk-draw calc(3.6s / var(--rs-speed)) linear infinite}
.rs-wk-b-vertical-feeding .rs-wk-p{animation:rs-wk-scull calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-vertical-feeding .rs-wk-j{animation:rs-wk-hang calc(3.6s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-vertical-feeding .rs-wk-in{animation:rs-wk-in calc(3.6s / var(--rs-speed)) ease-in infinite}
.rs-wk-b-vertical-feeding .rs-wk-late{animation-delay:calc(-3.3s / var(--rs-speed))}
.rs-wk-b-swim .rs-wk-pass{animation:rs-wk-pass calc(3s / var(--rs-speed)) linear infinite}
.rs-wk-b-swim .rs-wk-p{animation:rs-wk-scull calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-swim .rs-wk-h{animation:rs-wk-yaw calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-swim .rs-wk-j{animation:rs-wk-bend calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-wk-b-swim .rs-wk-j2{animation-delay:calc(-2.65s / var(--rs-speed))}
.rs-wk-b-swim .rs-wk-j3{animation-delay:calc(-2.3s / var(--rs-speed))}
.rs-wk-b-swim .rs-wk-j4{animation-delay:calc(-1.95s / var(--rs-speed))}
.rs-wk-b-swim .rs-wk-tail{animation:rs-wk-beat calc(3s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1.8s / var(--rs-speed))}
@keyframes rs-wk-bob{0%,100%{transform:translateY(1.5px)}35%{transform:translateY(-1px)}}
@keyframes rs-wk-gape{0%,68%,100%{transform:scaleY(.42)}24%,46%{transform:scaleY(1)}}
@keyframes rs-wk-flare{0%,46%,100%{transform:none}16%{transform:rotate(3deg)}70%{transform:rotate(-10deg)}}
@keyframes rs-wk-out{0%,52%{stroke-dashoffset:9}92%{stroke-dashoffset:-22}100%{stroke-dashoffset:-69}}
@keyframes rs-wk-scull{0%,100%{transform:rotate(3deg)}60%{transform:rotate(-6deg)}}
@keyframes rs-wk-hang{0%,100%{transform:skewX(-2.4deg)}50%{transform:skewX(2.4deg)}}
@keyframes rs-wk-in{0%{transform:none;opacity:0}10%{transform:translate(0,2px);opacity:1}40%{transform:translate(0,24px);opacity:1}41%,100%{transform:translate(0,24px);opacity:0}}
@keyframes rs-wk-draw{0%,8%{stroke-dashoffset:9}38%{stroke-dashoffset:-30}100%{stroke-dashoffset:-69}}
@keyframes rs-wk-pass{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-50}}
@keyframes rs-wk-yaw{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rs-wk-bend{0%,100%{transform:skewX(-11deg)}50%{transform:skewX(11deg)}}
@keyframes rs-wk-beat{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}
`;

// The pectoral fin and the gill slits of the right side; the left side is their mirror image.
const PECTORAL = (
  <g className="rs-wk-p">
    <path
      className="rs-wk-fin rs-wk-pectoral"
      d="M13 43C22 45 32 53 36 65.6Q36.4 68.4 34 67.2C27.6 62 20 58 12 56.4Z"
    />
    <path
      className="rs-wk-dots rs-wk-small"
      d="M21.4 50.8Q27.6 54.6 31.8 61.2M20.6 55q4 1.4 7.2 4.2"
    />
  </g>
);
const GILLS = (
  <g className="rs-wk-g">
    <path
      className="rs-wk-body"
      d="M12 31H20C20.4 32 20.4 33 20.4 34C19.7 40 18.2 47 16.4 50H12Z"
    />
    <path
      className="rs-wk-slits"
      d="M20 35.4Q17.4 34.6 14.6 36M19.4 38.6Q16.8 37.8 14 39.2M18.7 41.8Q16.2 41 13.6 42.2M17.9 44.8Q15.6 44.2 13.2 45.2M16.9 47.8Q15 47.2 12.8 48"
    />
  </g>
);
const STREAMS = (
  <path
    className="rs-wk-out"
    d="M23.6 34C28 33.6 32.6 34.8 36.6 38M23 38C27.6 38.4 32 40.8 35 45M22 42C25.6 43 29 45.8 31.4 49.6"
  />
);

const ART = (
  <>
    <path className="rs-wk-pass" d="M62 5L13 43M82 16L6 76M94 40L28 92M95 66L62 92" />
    <g className="rs-wk-r">
      <g className="rs-wk-bob">
        <g transform="translate(0 2) scale(-.92 .96)">{PECTORAL}</g>
        {PECTORAL}
        <g className="rs-wk-j rs-wk-j1">
          <path
            className="rs-wk-body"
            d="M-14.4 53H14.4L14.8 54C13.8 56.7 12.5 59.3 11.4 62H-11.4C-12.5 59.3 -13.8 56.7 -14.8 54Z"
          />
          <g className="rs-wk-j rs-wk-j2">
            <path
              className="rs-wk-fin rs-wk-pelvic"
              d="M8 66.6C10.6 67.4 12.4 69.6 12.6 73.4C10.4 72.4 8 72.2 5 73ZM-8 66.6C-10.6 67.4 -12.4 69.6 -12.6 73.4C-10.4 72.4 -8 72.2 -5 73Z"
            />
            <path
              className="rs-wk-body"
              d="M-11.1 61H11.1L11.4 62C10.4 64.3 9.4 66.7 8.5 69H-8.5C-9.4 66.7 -10.4 64.3 -11.4 62Z"
            />
            <g className="rs-wk-j rs-wk-j3">
              <path
                className="rs-wk-body"
                d="M-8.2 68H8.2L8.5 69C7.5 71.3 6.6 73.7 5.7 76H-5.7C-6.6 73.7 -7.5 71.3 -8.5 69Z"
              />
              <path className="rs-wk-dots rs-wk-large" d="M.6 72h5.2" />
              <g className="rs-wk-j rs-wk-j4">
                <g className="rs-wk-tail">
                  <path
                    className="rs-wk-fin rs-wk-caudal"
                    d="M-3 80C-5.4 86.6 -11 91.4 -18.4 94.4Q-20 95.6 -18 96C-11 96.4 -5 94.6 -.8 90.4C1 92.4 3.4 93.8 6.2 94.4Q7.8 94.4 7 93C4.8 89.4 3.4 85 3 80Z"
                  />
                </g>
                <path
                  className="rs-wk-body"
                  d="M-5.5 75H5.5L5.7 76C5 78 4.2 80 3.7 82C3.3 83.7 3 85.3 0 88C-3 85.3 -3.3 83.7 -3.7 82C-4.2 80 -5 78 -5.7 76Z"
                />
                <path className="rs-wk-dots rs-wk-large" d="M2.8 78.4h0" />
                <path
                  className="rs-wk-back rs-wk-dorsal2"
                  d="M.8 73.6C-3 74.4 -7.4 75.6 -9.4 78.4Q-9.8 79.8 -8.4 79.6C-5 78.8 -2 79.6 .4 78.6Z"
                />
              </g>
            </g>
            <path className="rs-wk-dots rs-wk-large" d="M-6.5 67.4q7 1.6 13 0" />
          </g>
          <path className="rs-wk-dots rs-wk-large" d="M5.2 60.2h5.2" />
          <path
            className="rs-wk-edge"
            d="M-11.6 58.2C-8 56 -4 55 .8 54.4C1.2 57.6 1 61 .2 63.6Q-.6 66.4 -3.4 65.4C-5.4 64.6 -7.4 64.3 -9.6 64.3"
          />
          <path
            className="rs-wk-back rs-wk-dorsal"
            d="M.8 54.4C-5 55.2 -12.6 57.8 -17 63.4Q-17.8 65.4 -15.8 65.2C-11 64 -7 64 -3.4 65.4Q-.6 66.4 .2 63.6C1 61 1.2 57.6 .8 54.4Z"
          />
        </g>
        <g className="rs-wk-h">
          <g className="rs-wk-feed">
            {STREAMS}
            <g transform="scale(-1 1)">{STREAMS}</g>
          </g>
          <g className="rs-wk-jaw">
            <path className="rs-wk-lip" d="M-19.4 25C-21 12 -14 6 0 6S21 12 19.4 25Z" />
            <path className="rs-wk-mouth" d="M-16.4 25C-17.4 14 -12 9.2 0 9.2S17.4 14 16.4 25Z" />
          </g>
          <g className="rs-wk-feed">
            <path
              className="rs-wk-out rs-wk-draw"
              d="M-37 21C-37 10 -30 2.6 -21 7M37 21C37 10 30 2.6 21 7"
            />
            <circle className="rs-wk-food rs-wk-in" cx="-8" cy="4" r="1.3" />
            <circle className="rs-wk-food rs-wk-in" cx="1" cy="2.6" r="1.3" />
            <circle className="rs-wk-food rs-wk-in" cx="9" cy="4.4" r="1.3" />
            <circle className="rs-wk-food rs-wk-in rs-wk-late" cx="-3.4" cy="4.6" r="1.1" />
            <circle className="rs-wk-food rs-wk-in rs-wk-late" cx="5.2" cy="3.4" r="1.1" />
          </g>
          <path
            className="rs-wk-body rs-wk-head"
            d="M0 18C10 18 19 18.6 19.8 24C20.2 27 20.6 31 20.4 34C19.7 37.3 19.1 40.7 18.2 44C17.3 47.3 16.1 50.7 14.8 54H-14.8C-16.1 50.7 -17.3 47.3 -18.2 44C-19.1 40.7 -19.7 37.3 -20.4 34C-20.6 31 -20.2 27 -19.8 24C-19 18.6 -10 18 0 18Z"
          />
          {GILLS}
          <g transform="scale(-1 1)">{GILLS}</g>
          <path
            className="rs-wk-dots rs-wk-small"
            d="M-14 21.4q14 -1.6 28.2 0M-12 25.2q12 -1 24.2 0M-14 29q14 -1 28.2 0M-12 32.8h24.2"
          />
          <path
            className="rs-wk-dots rs-wk-large"
            d="M-7.5 37.6q7.5 1 15.2 0M-10 43q10 1.6 20.4 0M-7.5 48.4q7.5 1.6 15.2 0M5.4 54.4h5.3"
          />
          <path
            className="rs-wk-bars"
            d="M-11 40.6q11 1.6 22 0M-11 46.2q11 1.8 22 0M-11 51.8q11 2 22 0"
          />
          <circle className="rs-wk-eye" cx="18" cy="26" r="1.9" />
          <circle className="rs-wk-eye" cx="-18" cy="26" r="1.9" />
          <circle className="rs-wk-glint" cx="18.5" cy="25.4" r=".6" />
          <circle className="rs-wk-glint" cx="-17.5" cy="25.4" r=".6" />
        </g>
      </g>
    </g>
  </>
);

/** Whale shark spinner. You can pick a behavior (vertical feeding / swim). */
export function WhaleSharkSpinner(props: AnimalSpinnerProps<WhaleSharkMorph, WhaleSharkBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="whale-shark"
      prefix="wk"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
