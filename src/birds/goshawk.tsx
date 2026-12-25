import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Eurasian goshawk (Astur gentilis). Spec: specs/054-goshawk/spec.md
//
// Seen from below in flight, flying up the frame, the head turned to the side so that the hooked bill shows.
// Behaviors: flap-glide (a burst of three beats, then a glide) / soar (circles on spread wings) / sky-dance
// (the display: white undertail coverts spread over the closed tail, slow deep beats).
// Morphs: the adult, the bird in its first year, and the white form of the northern subspecies.

/** Species metadata. */
export const GOSHAWK_INFO = {
  id: "goshawk",
  group: "birds",
  nameJa: "オオタカ",
  nameEn: "Eurasian goshawk",
  scientificName: "Astur gentilis",
  behaviors: [
    {
      id: "flap-glide",
      nameJa: "羽ばたきと滑翔",
      nameEn: "Flap and glide",
      descriptionJa: "数回すばやく羽ばたいては、翼を広げたまま滑る。これを繰り返して飛ぶ。",
      descriptionEn:
        "Beats its wings a few times, then glides on spread wings, and beats again. This is how it usually flies.",
      cycleSeconds: 3,
    },
    {
      id: "soar",
      nameJa: "旋回",
      nameEn: "Soar",
      descriptionJa: "翼と尾を広げ、羽ばたかずに輪を描いて空を舞う。",
      descriptionEn: "Circles in the sky on spread wings and tail, without beating its wings.",
      cycleSeconds: 6,
    },
    {
      id: "sky-dance",
      nameJa: "ディスプレイ飛行",
      nameEn: "Sky dance",
      descriptionJa:
        "閉じた尾の両わきに下尾筒の白い羽を広げ、ゆっくりと深く羽ばたいては長く滑翔する。なわばりを示し、相手を引きつける飛び方。",
      descriptionEn:
        "Spreads its white undertail coverts on both sides of the closed tail and alternates slow, deep beats with long glides. A flight of territory and courtship.",
      cycleSeconds: 4,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
    { id: "white", nameJa: "白色型", nameEn: "White form" },
  ],
  spec: "054-goshawk",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type GoshawkMorph = (typeof GOSHAWK_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type GoshawkBehavior = (typeof GOSHAWK_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "juvenile", "white"] as const;
const BEHAVIORS = ["flap-glide", "soar", "sky-dance"] as const;

// wing, edge and bar: the flight feathers and tail, their outlines, and the dark bars on the fingers. tail: the
// bars of the tail, which mono cuts out. cap, brow, throat: the head. covert: the white undertail coverts.
// hem: the edge of the body, which parts it from the wings.
const PALETTE: Palette<
  | "body"
  | "mark"
  | "wing"
  | "edge"
  | "bar"
  | "cap"
  | "brow"
  | "throat"
  | "tail"
  | "covert"
  | "hem"
  | "iris"
  | "gold"
  | "bill"
> = {
  color: {
    body: "#dfded6",
    mark: "#6d7276",
    wing: "#a2a6a8",
    edge: "#757a7e",
    bar: "#5c6165",
    cap: "#3d444c",
    brow: "#f4f3ee",
    throat: "#f4f3ee",
    tail: "#5c6165",
    covert: "#fbfaf6",
    hem: "#8b9093",
    iris: "#f3a72a",
    gold: "#e8b923",
    bill: "#555b67",
  },
  mono: {
    body: "ink",
    mark: "paper",
    wing: "ink",
    edge: "ink",
    bar: "ink",
    cap: "ink",
    brow: "paper",
    throat: "ink",
    tail: "paper",
    covert: "paper",
    hem: "paper",
    iris: "paper",
    gold: "ink",
    bill: "ink",
  },
  primary: "body",
  secondary: "mark",
  morphs: {
    juvenile: {
      color: {
        body: "#e8cfa6",
        mark: "#7d5632",
        wing: "#c3ab8a",
        edge: "#8d7355",
        bar: "#705437",
        cap: "#7a5636",
        brow: "#f3e4c8",
        throat: "#f3e4c8",
        tail: "#6b4d32",
        covert: "#f6ead4",
        hem: "#a98b66",
        iris: "#ebd96a",
      },
    },
    white: {
      color: {
        body: "#f8f8f5",
        mark: "#d0cdc4",
        wing: "#c4c1b5",
        edge: "#827e72",
        bar: "#aca89b",
        cap: "#e2dfd7",
        brow: "#fdfdfb",
        throat: "#fbfbf8",
        tail: "#a9a598",
        covert: "#fdfdfb",
        hem: "#948f83",
        iris: "#e8c330",
      },
    },
  },
};

const CSS = `
.rs-gk-line,.rs-gk-hem,.rs-gk-b,.rs-gk-bars,.rs-gk-l,.rs-gk-m{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-gk-q{fill:var(--rs-wing)}
.rs-gk-q,.rs-gk-line,.rs-gk-bend,.rs-gk-cov{stroke:var(--rs-edge);stroke-width:.6;stroke-linejoin:round}
.rs-gk-b{stroke:var(--rs-bar);stroke-width:2.3;stroke-linecap:butt;stroke-dasharray:1.4 2.6}
.rs-gk-bars{stroke:var(--rs-tail);stroke-width:1.7;stroke-linecap:butt}
.rs-gk-body,.rs-gk-bend{fill:var(--rs-body)}
.rs-gk-hem{stroke:var(--rs-hem);stroke-width:.8}
.rs-gk-m{stroke:var(--rs-mark);stroke-width:1}
.rs-gk-streak,.rs-gk-m-juvenile .rs-gk-cross{display:none}
.rs-gk-m-juvenile .rs-gk-streak{display:inline;stroke-width:1.4}
.rs-gk-cov{fill:var(--rs-covert);stroke-width:.7}
.rs-gk-foot{fill:var(--rs-gold)}
.rs-gk-cap{fill:var(--rs-cap)}
.rs-gk-throat{fill:var(--rs-throat);stroke:var(--rs-edge);stroke-width:.7}
.rs-gk-l{stroke:var(--rs-brow);stroke-width:1.1}
.rs-gk-iris{fill:var(--rs-iris)}
.rs-gk-bill{fill:var(--rs-bill)}
.rs-gk-f{transform-origin:72px 35px;transform:rotate(-10.5deg)}
.rs-gk-tail{transform-origin:50px 54px}
.rs-gk-hand{transform-origin:72px 35px;transform:rotate(84deg)}
.rs-gk-lift{transform-origin:53px 42px}
.rs-gk-puff{transform-origin:50px 56px;transform:scale(.2,.5)}
.rs-gk-m-white .rs-gk-q,.rs-gk-m-white .rs-gk-bend,.rs-gk-m-white .rs-gk-hem{stroke-width:1.2}
.rs-gk-bird{transform-origin:50px 50px}
.rs-gk-head{transform-origin:50px 36px}
.rs-gk-b-flap-glide .rs-gk-bird{animation:rs-gk-bob calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-flap-glide .rs-gk-lift{animation:rs-gk-stroke calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-flap-glide .rs-gk-hand{animation:rs-gk-sweep calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-flap-glide .rs-gk-f{animation:rs-gk-fan calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-flap-glide .rs-gk-tail{animation:rs-gk-rudder calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-flap-glide .rs-gk-head,.rs-gk-b-soar .rs-gk-head{animation:rs-gk-look calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-bird{animation:rs-gk-circle calc(6s / var(--rs-speed)) linear infinite}
.rs-gk-b-soar .rs-gk-lift{animation:rs-gk-inner calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-left .rs-gk-lift{animation:rs-gk-outer calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-hand{animation:rs-gk-tuck calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-left .rs-gk-hand{animation:rs-gk-reach calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-left .rs-gk-f{animation:rs-gk-splay calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-soar .rs-gk-tail{animation:rs-gk-steer calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-bird{animation:rs-gk-sway calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-lift{animation:rs-gk-deep calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-hand{animation:rs-gk-row calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-f{animation:rs-gk-fold calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-tail{animation:rs-gk-close calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-head{animation:rs-gk-look calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-gk-b-sky-dance .rs-gk-puff{animation:rs-gk-show calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-gk-bob{0%,100%{transform:translateY(0) rotate(0deg)}7%{transform:translateY(1px) rotate(0deg)}17%,33%{transform:translateY(-1.6px) rotate(0deg)}24%,40%{transform:translateY(.8px) rotate(0deg)}50%{transform:translateY(-2px) rotate(0deg)}76%{transform:translateY(-.6px) rotate(4deg)}}
@keyframes rs-gk-stroke{0%,60%,100%{transform:rotate(0deg) scaleX(1)}7%,23.5%,40%{transform:rotate(-22deg) scaleX(.9)}12.5%,29%,45.5%{transform:rotate(2deg) scaleX(1.02)}17%,33.5%,50%{transform:rotate(-10deg) scaleX(.92)}}
@keyframes rs-gk-fan{0%,58%,100%{transform:rotate(-10.5deg)}7%,23.5%,40%{transform:rotate(-4deg)}12.5%,29%,45.5%{transform:rotate(-11deg)}17%,33.5%,50%{transform:rotate(-9.5deg)}}
@keyframes rs-gk-sweep{0%,59%,100%{transform:rotate(84deg)}7%,23.5%,40%{transform:rotate(110deg)}12.5%,29%,45.5%{transform:rotate(83deg)}17%,33.5%,50%{transform:rotate(88deg)}}
@keyframes rs-gk-tuck{0%,100%{transform:rotate(90deg)}50%{transform:rotate(98deg)}}
@keyframes rs-gk-reach{0%,100%{transform:rotate(85deg)}50%{transform:rotate(82deg)}}
@keyframes rs-gk-splay{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(-11.8deg)}}
@keyframes rs-gk-rudder{0%,100%{transform:scaleX(.9)}10%,49%{transform:scaleX(.68)}68%,86%{transform:scaleX(1.1)}}
@keyframes rs-gk-look{0%,60%,100%{transform:rotate(0deg)}72%,86%{transform:rotate(-10deg)}}
@keyframes rs-gk-circle{0%{transform:rotate(0deg) translate(-10px,3px) scale(.8)}100%{transform:rotate(360deg) translate(-10px,3px) scale(.8)}}
@keyframes rs-gk-outer{0%,100%{transform:rotate(1deg) scaleX(1)}50%{transform:rotate(-7deg) scaleX(1.02)}}
@keyframes rs-gk-inner{0%,100%{transform:rotate(-3deg) scaleX(.88)}50%{transform:rotate(4deg) scaleX(.82)}}
@keyframes rs-gk-steer{0%,100%{transform:rotate(-9deg) scaleX(1.5)}50%{transform:rotate(11deg) scaleX(1.65)}}
@keyframes rs-gk-sway{0%,100%{transform:translateY(0)}20%{transform:translateY(1.4px)}37%{transform:translateY(-2.4px)}46%{transform:translateY(1px)}62%{transform:translateY(-2.6px)}}
@keyframes rs-gk-deep{0%,10%,73%,100%{transform:rotate(0deg) scaleX(1)}21%,46%{transform:rotate(-30deg) scaleX(.88)}30%,55%{transform:rotate(3deg) scaleX(1.03)}37%,62%{transform:rotate(-15deg) scaleX(.86)}}
@keyframes rs-gk-row{0%,10%,72%,100%{transform:rotate(84deg)}21%,46%{transform:rotate(117deg)}30%,55%{transform:rotate(82deg)}37%,62%{transform:rotate(90deg)}}
@keyframes rs-gk-fold{0%,10%,72%,100%{transform:rotate(-10.5deg)}21%,46%{transform:rotate(-3.4deg)}30%,55%{transform:rotate(-11.2deg)}37%,62%{transform:rotate(-9.5deg)}}
@keyframes rs-gk-close{0%,100%{transform:scaleX(1)}12%,88%{transform:scaleX(.5)}}
@keyframes rs-gk-show{0%,2%,98%,100%{transform:scale(.2,.5)}14%,86%{transform:scale(1.05,.78)}}
`;

// The right wing. The left one is its mirror image. It has two joints: the arm turns at the shoulder, the hand at
// the wrist. The nine flight feathers of the hand are nested, so that one small turn, repeated in each, folds and
// opens them like a fan. They lie below those of the arm, as in life, and slide over them when the wing folds.
const WING = (
  <g className="rs-gk-lift">
    {/* The bend of the wing, round in every pose */}
    <circle className="rs-gk-bend" cx="72" cy="35" r="2.4" />
    <path
      className="rs-gk-q"
      d="M50 38C56 38.5 60 34.6 66 32.9C68 32.3 70 32.6 72 32.6L74 36L74.6 50C74.2 52.8 71.8 54 69.6 53.2C67.8 55.8 65.4 56.4 63 55C61.4 57.2 59 57.4 57 55.4L50 53Z"
    />
    <path className="rs-gk-m" d="M58 51.4C62 52.2 67 51.8 72 49.4" strokeDasharray="1.6 3" />
    <g className="rs-gk-hand">
      <path
        className="rs-gk-q"
        d="M72 32.4H85.4C87.4 32.4 88.4 33.6 88.4 35C88.4 36.4 87.4 37.6 85.4 37.6H72Z"
      />
      <g className="rs-gk-f">
        <path
          className="rs-gk-q"
          d="M72 32.4H86C88 32.4 89 33.6 89 35C89 36.4 88 37.6 86 37.6H72Z"
        />
        <g className="rs-gk-f">
          <path
            className="rs-gk-q"
            d="M72 32.4H87.4C89.4 32.4 90.4 33.6 90.4 35C90.4 36.4 89.4 37.6 87.4 37.6H72Z"
          />
          <g className="rs-gk-f">
            <path
              className="rs-gk-q"
              d="M72 32.8H82C83.5 32.8 84 33.5 86 33.5C91 33.5 94 34 94 35.2C94 36.4 91 36.6 86 36.6C84 36.6 83.5 37.6 82 37.6H72Z"
            />
            <path className="rs-gk-b" d="M84.4 35.1H91.6" />
            <g className="rs-gk-f">
              <path
                className="rs-gk-q"
                d="M72 32.8H84C85.5 32.8 86 33.5 88 33.5C93 33.5 96 34 96 35.2C96 36.4 93 36.6 88 36.6C86 36.6 85.5 37.6 84 37.6H72Z"
              />
              <path className="rs-gk-b" d="M86.4 35.1H93.6" />
              <g className="rs-gk-f">
                <path
                  className="rs-gk-q"
                  d="M72 32.8H85.4C86.9 32.8 87.4 33.5 89.4 33.5C94.4 33.5 97.4 34 97.4 35.2C97.4 36.4 94.4 36.6 89.4 36.6C87.4 36.6 86.9 37.6 85.4 37.6H72Z"
                />
                <path className="rs-gk-b" d="M87.8 35.1H95" />
                <g className="rs-gk-f">
                  <path
                    className="rs-gk-q"
                    d="M72 32.8H85.4C86.9 32.8 87.4 33.5 89.4 33.5C94.4 33.5 97.4 34 97.4 35.2C97.4 36.4 94.4 36.6 89.4 36.6C87.4 36.6 86.9 37.6 85.4 37.6H72Z"
                  />
                  <path className="rs-gk-b" d="M87.8 35.1H95" />
                  <g className="rs-gk-f">
                    <path
                      className="rs-gk-q"
                      d="M72 32.8H84.4C85.9 32.8 86.4 33.5 88.4 33.5C93.4 33.5 96.4 34 96.4 35.2C96.4 36.4 93.4 36.6 88.4 36.6C86.4 36.6 85.9 37.6 84.4 37.6H72Z"
                    />
                    <path className="rs-gk-b" d="M86.8 35.1H94" />
                    <g className="rs-gk-f">
                      <path
                        className="rs-gk-q"
                        d="M72 32.8H81.6C83.1 32.8 83.6 33.5 85.6 33.5C90.6 33.5 93.6 34 93.6 35.2C93.6 36.4 90.6 36.6 85.6 36.6C83.6 36.6 83.1 37.6 81.6 37.6H72Z"
                      />
                      <path className="rs-gk-b" d="M84 35.1H91.2" />
                      <path
                        className="rs-gk-body"
                        d="M72 33.2H79C82 33.4 82.6 35.4 81 38C79 41.4 75 43.6 70 43.6Z"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
    <circle className="rs-gk-body" cx="72" cy="35" r="2" />
    <path
      className="rs-gk-body"
      d="M50 38.4C56 38.9 60 35 66 33.3C68 32.8 70 32.9 72 32.9C73.4 33.2 74.1 34.2 74.1 35.4C74.2 39 73 43 70 44.6C67 46.2 64 47 61 47.4C57 47.8 54 47.5 50 47.5Z"
    />
    <path
      className="rs-gk-m"
      d="M57 41.5C62 41 67 39 70.6 36.8M57.5 44.6C63 44 68 42.6 71.8 40.6"
    />
  </g>
);

const ART = (
  <g className="rs-gk-bird">
    <g className="rs-gk-tail">
      <path
        className="rs-gk-q"
        d="M46.6 52H53.4L58.4 74.6C58.6 77 55 78.6 50 78.6C45 78.6 41.4 77 41.6 74.6Z"
      />
      <path className="rs-gk-line" d="M49 54L46.8 78M51 54L53.2 78" />
      <path
        className="rs-gk-bars"
        d="M45.5 63.8C48 64.7 52 64.7 54.5 63.8M44.6 67.4C47.6 68.4 52.4 68.4 55.4 67.4M43.8 71C47 72.1 53 72.1 56.2 71M43 74.6C46.6 75.8 53.4 75.8 57 74.6"
      />
    </g>
    <g className="rs-gk-left" transform="matrix(-1 0 0 1 100 0)">
      {WING}
    </g>
    {WING}
    {/* The undertail coverts: a wedge that opens into the tail, and the long feathers that spread over the tail in
        the sky dance. The feet lie on them, and the body over all */}
    <path
      className="rs-gk-cov rs-gk-puff"
      d="M50 53C55.6 53.6 59.8 56.6 61.6 61.8C60.8 62 60.2 61.9 59.6 61.6C60.3 63 60.6 64.4 60.6 66C59.6 65.8 58.8 65.4 58 64.8C58.4 66.4 58.4 67.8 58 69.2C57 68.8 56.2 68.2 55.4 67.4C55.4 68.8 55 70.2 54.2 71.4C52.4 70.6 51 69.6 50 68.4C49 69.6 47.6 70.6 45.8 71.4C45 70.2 44.6 68.8 44.6 67.4C43.8 68.2 43 68.8 42 69.2C41.6 67.8 41.6 66.4 42 64.8C41.2 65.4 40.4 65.8 39.4 66C39.4 64.4 39.7 63 40.4 61.6C39.8 61.9 39.2 62 38.4 61.8C40.2 56.6 44.4 53.6 50 53ZM55.6 58.2C57.2 59 58.6 60.2 59.6 61.6M44.4 58.2C42.8 59 41.4 60.2 40.4 61.6M54.8 59.6C56.2 61 57.4 62.8 58 64.8M45.2 59.6C43.8 61 42.6 62.8 42 64.8M53.4 61.6C54.4 63.4 55.2 65.4 55.4 67.4M46.6 61.6C45.6 63.4 44.8 65.4 44.6 67.4"
    />
    <path className="rs-gk-cov" d="M46 56C46.6 60 47.8 64 50 66C52.2 64 53.4 60 54 56Z" />
    <path
      className="rs-gk-foot"
      d="M47.7 58C48.7 57.6 49.7 58 49.7 59.2L49.6 61.6C49.3 62.8 48.6 62.6 48.3 61.6ZM52.3 58C51.3 57.6 50.3 58 50.3 59.2L50.4 61.6C50.7 62.8 51.4 62.6 51.7 61.6Z"
    />
    <path
      className="rs-gk-body"
      d="M50 32C54 33 56.6 37 56.6 43C56.6 50 55 55 53.6 58.4C51.6 59.6 48.4 59.6 46.4 58.4C45 55 43.4 50 43.4 43C43.4 37 46 33 50 32Z"
    />
    <path
      className="rs-gk-hem"
      d="M46 34.6C44.2 36.6 43.4 39.6 43.4 43C43.4 50 45 55 46.4 58.4M54 34.6C55.8 36.6 56.6 39.6 56.6 43C56.6 50 55 55 53.6 58.4"
    />
    <path
      className="rs-gk-m rs-gk-cross"
      d="M46.6 39.6C48.4 41 51.6 41 53.4 39.6M45.6 42.8C48.4 44.2 51.6 44.2 54.4 42.8M45.6 46C48.4 47.4 51.6 47.4 54.4 46M46.2 49.2C48.4 50.6 51.6 50.6 53.8 49.2M47 52.4C48.6 53.6 51.4 53.6 53 52.4"
    />
    <path
      className="rs-gk-m rs-gk-streak"
      d="M46.4 40V43.4M50 39.4V42.4M53.6 40V43.4M45.4 46V49M48.2 44.8V48.2M51.8 44.8V48.2M54.6 46V49M46.8 51.4V54M50 50V53.4M53.2 51.4V54"
    />
    <g className="rs-gk-head">
      <g transform="rotate(-42 50 31)">
        <path
          className="rs-gk-bill"
          d="M57 27.1C60.4 26.8 62.6 28.6 62.3 32.8C61.2 31.4 59.8 31.2 57 31.8Z"
        />
        <path
          className="rs-gk-throat"
          d="M43 32C42.6 28 45.6 25.2 50 25C53.6 24.8 56.4 25.6 58.4 27.2C58.6 29 58.6 30.4 58.2 31.8C57 34.8 53.6 36.8 49.6 37.2C46 37.4 43.4 35.4 43 32Z"
        />
        <path
          className="rs-gk-foot"
          d="M57.2 26.6L58.8 27.2C59.6 28 59.6 29.2 59.2 30.2C58.4 30.2 57.4 29.4 56.8 28.4Z"
        />
        <path
          className="rs-gk-cap"
          d="M43 32C42.6 28 45.6 25.2 50 25C53.6 24.8 56 25.6 57.6 26.8C57.4 28.8 56.4 30.4 54.6 31.4C51 31.4 48.4 34.8 44.6 35.6C43.6 34.6 43.1 33.4 43 32Z"
        />
        <circle className="rs-gk-iris" cx="54" cy="30.2" r="1.7" />
        <circle className="rs-gk-bill" cx="54.3" cy="30.2" r=".95" />
        <path className="rs-gk-l" d="M56.4 27.4C53 26.4 48.4 27 45.2 30.4" />
      </g>
    </g>
  </g>
);

/**
 * Eurasian goshawk spinner. You can pick a behavior (flap-glide / soar / sky-dance) and a morph (adult /
 * juvenile / white form).
 */
export function GoshawkSpinner(props: AnimalSpinnerProps<GoshawkMorph, GoshawkBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="goshawk"
      prefix="gk"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
