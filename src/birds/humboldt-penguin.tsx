import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Humboldt penguin (Spheniscus humboldti). Spec: specs/035-humboldt-penguin/spec.md
//
// Seen from the side, facing right, on the path of a zoo; the view follows it. The path and the hurdle are seen
// slightly from above, so that the bar shows.
// Behaviors: hurdle (small steps, a crouch, a hop with both feet over a low hurdle) / bray (the ecstatic
// display: bill to the sky, flippers away from the body, calling) / waddle (small quick steps).
// Morphs: life stages. The adult, and the juvenile, which has no breast band.

/** Species metadata. */
export const HUMBOLDT_PENGUIN_INFO = {
  id: "humboldt-penguin",
  group: "birds",
  nameJa: "フンボルトペンギン",
  nameEn: "Humboldt penguin",
  scientificName: "Spheniscus humboldti",
  behaviors: [
    {
      id: "hurdle",
      nameJa: "ハードルをジャンプ",
      nameEn: "Hurdle",
      descriptionJa:
        "小さな歩幅で歩いてきて身をかがめ、両足をそろえて低いハードルを跳び越え、両足で着地して歩き続ける。日本の一部の水族館では、フンボルトペンギンがごほうびの魚をもらってハードルに挑戦している。",
      descriptionEn:
        "Walks up with small steps, crouches, clears a low hurdle with both feet together, lands on both feet and walks on. At some aquariums in Japan, Humboldt penguins do this for a reward of fish.",
      cycleSeconds: 3.8,
    },
    {
      id: "bray",
      nameJa: "上を向いて鳴く",
      nameEn: "Bray",
      descriptionJa:
        "首を伸ばしてくちばしを真上に向け、フリッパーを広げて、ロバのような大きな声で鳴く。繁殖期に相手を引きつけるためのディスプレイ。",
      descriptionEn:
        "Stretches its neck, points its bill at the sky, spreads its flippers and calls loudly, like a donkey. A display of the breeding season that attracts a mate.",
      cycleSeconds: 6,
    },
    {
      id: "waddle",
      nameJa: "よちよち歩き",
      nameEn: "Waddle",
      descriptionJa:
        "体を立てたまま、小さな歩幅でせかせかと歩く。翼（フリッパー）は体から少し離している。",
      descriptionEn:
        "Walks upright with small, quick steps. The flippers are held a little away from the body.",
      cycleSeconds: 3,
    },
  ],
  morphs: [
    { id: "normal", nameJa: "成鳥", nameEn: "Adult" },
    { id: "juvenile", nameJa: "幼鳥", nameEn: "Juvenile" },
  ],
  spec: "035-humboldt-penguin",
} as const satisfies SpeciesInfo;

/** Available morphs (life stages). */
export type HumboldtPenguinMorph = (typeof HUMBOLDT_PENGUIN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HumboldtPenguinBehavior = (typeof HUMBOLDT_PENGUIN_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal", "juvenile"] as const;
const BEHAVIORS = ["hurdle", "bray", "waddle"] as const;

// band: the breast band. rim: the line along the white front, which would be lost on a white page.
// throat: the front of the neck, white like the belly in the adult, gray-brown in the juvenile.
// skin: the bare skin at the base of the bill and around the eye, and the inside of the mouth.
// pale: what lies on the dark parts (the border of the face, the edge of the flipper, the bar on the bill).
const PALETTE: Palette<
  | "body"
  | "belly"
  | "throat"
  | "band"
  | "rim"
  | "pale"
  | "skin"
  | "eye"
  | "foot"
  | "far"
  | "path"
  | "fence"
  | "mark"
  | "post"
  | "stripe"
> = {
  color: {
    body: "#434d60",
    belly: "#f7f5ee",
    throat: "var(--rs-belly)",
    band: "var(--rs-body)",
    rim: "#aab4c3",
    pale: "#f7f5ee",
    skin: "#ee97a2",
    eye: "#2a1f22",
    foot: "#6d5f69",
    far: "#574b55",
    path: "#e6cfa3",
    fence: "#a9cbb0",
    mark: "#cdb07c",
    post: "#2fa9cf",
    stripe: "#ffd34d",
  },
  mono: {
    body: "ink",
    belly: "paper",
    throat: "paper",
    band: "ink",
    rim: "ink",
    pale: "paper",
    skin: "paper",
    eye: "ink",
    foot: "ink",
    far: "ink",
    path: "paper",
    fence: "paper",
    mark: "ink",
    post: "ink",
    stripe: "paper",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    juvenile: {
      color: {
        body: "#7a7269",
        throat: "#91887c",
        band: "var(--rs-belly)",
        pale: "#a0978b",
        skin: "#cfa9a4",
        foot: "#5f5658",
        far: "#4e4648",
      },
      mono: { throat: "ink", band: "paper" },
    },
  },
};

// Without motion the bird stands on both feet in front of the hurdle.
// Trunk (k), neck (n), head (d), lower bill (j) and flippers (l near, r far) turn around their joints. The feet
// (p near, q far) are not part of the body (b): one that carries weight has keyframes at the times of the
// ground's (g), and so exactly its speed. The hop (h) lifts them all.
// The numbers of the hurdle are not round because they were solved from the timetable in the plan.
const CSS = `
.rs-hp-f{fill:var(--rs-body)}
.rs-hp-w{fill:var(--rs-belly)}
.rs-hp-throat{fill:var(--rs-throat)}
.rs-hp-band{fill:var(--rs-band);stroke:var(--rs-band);stroke-width:.8}
.rs-hp-skin{fill:var(--rs-skin)}
.rs-hp-eye{fill:var(--rs-eye);transform-origin:51.9px 25.4px}
.rs-hp-foot{fill:var(--rs-foot)}
.rs-hp-q .rs-hp-foot{fill:var(--rs-far)}
.rs-hp-rim,.rs-hp-pale,.rs-hp-post,.rs-hp-bar{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-hp-rim{stroke:var(--rs-rim);stroke-width:1.3}
.rs-hp-r .rs-hp-pale,.rs-hp-m-juvenile .rs-hp-edge{display:none}
.rs-hp-dots{stroke:var(--rs-body)}
.rs-hp-pale{stroke:var(--rs-pale);stroke-width:2.2}
.rs-hp-thin{stroke-width:1.3}
.rs-hp-rail,.rs-hp-picket{fill:none;stroke:var(--rs-fence);stroke-width:2.4}
.rs-hp-picket{stroke-width:24;stroke-dasharray:2.6 26.4}
.rs-hp-path{fill:var(--rs-path)}
.rs-hp-mark{fill:none;stroke:var(--rs-mark);stroke-width:4;stroke-dasharray:2 27}
.rs-hp-post{stroke:var(--rs-post);stroke-width:3.4}
.rs-hp-bar{stroke:var(--rs-stripe);stroke-width:3.4;stroke-linecap:butt;stroke-dasharray:3 3}
.rs-hp-k{transform-origin:40px 76px;transform:rotate(4deg)}
.rs-hp-n{transform-origin:48px 41px}
.rs-hp-d{transform-origin:49.5px 27px}
.rs-hp-j{transform-origin:55.5px 28.4px}
.rs-hp-l,.rs-hp-r{transform-origin:43.5px 49px}
.rs-hp-l{transform:rotate(14deg)}
.rs-hp-r{transform:rotate(-36deg)}
.rs-hp-p,.rs-hp-q{transform-origin:40px 87px}
.rs-hp-b-bray .rs-hp-hu,.rs-hp-b-waddle .rs-hp-hu{display:none}
.rs-hp-b-bray .rs-hp-h{transform:translateX(6px)}
.rs-hp-b-hurdle .rs-hp-g{animation:rs-hp-h-g calc(3.8s / var(--rs-speed)) linear infinite}
.rs-hp-b-hurdle .rs-hp-h{animation:rs-hp-h-h calc(3.8s / var(--rs-speed)) linear infinite}
.rs-hp-b-hurdle .rs-hp-b{animation:rs-hp-h-b calc(3.8s / var(--rs-speed)) linear infinite}
.rs-hp-b-hurdle .rs-hp-p{animation:rs-hp-h-n calc(3.8s / var(--rs-speed)) linear infinite}
.rs-hp-b-hurdle .rs-hp-q{animation:rs-hp-h-f calc(3.8s / var(--rs-speed)) linear infinite}
.rs-hp-b-hurdle .rs-hp-k{animation:rs-hp-h-k calc(3.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-hurdle .rs-hp-n{animation:rs-hp-h-d calc(3.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-hurdle .rs-hp-l{animation:rs-hp-h-l calc(3.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-hurdle .rs-hp-r{animation:rs-hp-h-r calc(3.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-hurdle .rs-hp-l,.rs-hp-b-hurdle .rs-hp-r{animation-delay:calc(-3.73s / var(--rs-speed))}
.rs-hp-b-hurdle .rs-hp-eye{animation:rs-hp-blink calc(3.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-g{animation:rs-hp-w-g calc(.75s / var(--rs-speed)) linear infinite}
.rs-hp-b-waddle .rs-hp-b{animation:rs-hp-w-b calc(.375s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-p,.rs-hp-b-waddle .rs-hp-q{animation:rs-hp-w-n calc(.75s / var(--rs-speed)) linear infinite}
.rs-hp-b-waddle .rs-hp-q{animation-delay:calc(-.375s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-k{animation:rs-hp-w-k calc(.375s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-l{animation:rs-hp-w-l calc(.375s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-r{animation:rs-hp-w-r calc(.375s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-waddle .rs-hp-b,.rs-hp-b-waddle .rs-hp-k{animation-delay:calc(-.33s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-l,.rs-hp-b-waddle .rs-hp-r{animation-delay:calc(-.26s / var(--rs-speed))}
.rs-hp-b-waddle .rs-hp-eye{animation:rs-hp-blink calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-k{animation:rs-hp-b-k calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-n{animation:rs-hp-b-n calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-d{animation:rs-hp-b-d calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-j{animation:rs-hp-b-j calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-l{animation:rs-hp-b-l calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-r{animation:rs-hp-b-r calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-hp-b-bray .rs-hp-eye{animation:rs-hp-blink calc(6s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hp-blink{0%,12%,18%,100%{transform:scaleY(1)}15%{transform:scaleY(.12)}}
@keyframes rs-hp-h-g{0%{transform:translateX(72.9px)}52.6%{transform:translateX(-4.4px)}60.5%{transform:translateX(-12.1px)}71.6%{transform:translateX(-20.5px)}75.5%{transform:translateX(-25.5px)}85.5%{transform:translateX(-53.1px)}100%{transform:translateX(-72.1px)}}
@keyframes rs-hp-h-b{0%,8.8%,18.6%,28.5%,38.4%,48.2%,100%{transform:translate(3px,-1.6px);animation-timing-function:ease-in-out}3.8%,13.7%,23.6%,33.4%,43.3%{transform:translate(3px,.4px);animation-timing-function:ease-in-out}53.2%{transform:translate(2.8px,.4px)}60.5%{transform:translate(-.1px,.5px)}65.8%{transform:translate(-4.5px,3px)}71.6%{transform:translate(-9.1px,3.4px)}75.5%{transform:translate(-4px,-6px)}85.5%{transform:translate(17.4px,-1px)}89.5%{transform:translate(15.7px,3.6px)}94.7%{transform:translate(9.6px,.3px)}}
@keyframes rs-hp-h-n{0%,100%{transform:translate(13.7px,-3.1px) rotate(-2.4deg)}.7%{transform:translate(14.3px,-2.2px) rotate(-8deg)}2.6%,22.4%{transform:translate(13px,0)}12.2%,32%{transform:translate(-1.1px,0)}14.9%{transform:translate(-3.2px,-4.1px) rotate(20deg)}17.5%,37.2%{transform:translate(-.1px,-6.4px) rotate(19deg)}20.5%{transform:translate(11.7px,-2.2px) rotate(-8deg)}34.6%{transform:translate(-3.1px,-4.1px) rotate(20deg)}40.2%{transform:translate(11.8px,-2.2px) rotate(-8deg)}42.1%{transform:translate(13.1px,0)}51.7%{transform:translate(-1px,0)}52.6%{transform:translate(-1.9px,-1.5px) rotate(7deg)}54.3%{transform:translate(-2.3px,-4.1px) rotate(20deg)}56.5%{transform:translate(-2.7px,-6.4px) rotate(19deg)}59%{transform:translate(1.3px,-2.2px) rotate(-8deg)}60.5%{transform:translate(1.4px,0)}71.6%{transform:translate(-7px,0)}73.9%{transform:translate(-8px,-4.5px) rotate(22deg)}74.7%{transform:translate(-6.4px,-7.2px) rotate(38.5deg)}75.5%{transform:translate(-4.2px,-9px) rotate(55deg)}77.5%{transform:translate(-6.7px,-5px) rotate(62deg)}80%{transform:translate(4.6px,-5.5px) rotate(32deg)}82.7%{transform:translate(17.4px,-3.5px)}85.5%{transform:translate(23.9px,0)}92.1%{transform:translate(15.3px,0)}94.7%{transform:translate(13.6px,-4.1px) rotate(20deg)}97.5%{transform:translate(11.8px,-6.4px) rotate(19deg)}}
@keyframes rs-hp-h-f{0%,100%{transform:translate(4.9px,0)}2.4%,60.5%{transform:translate(1.4px,0)}5%{transform:translate(-.7px,-4.1px) rotate(20deg)}7.6%{transform:translate(1.7px,-6.4px) rotate(19deg)}10.6%{transform:translate(12.1px,-2.2px) rotate(-8deg)}12.5%{transform:translate(13px,0)}22.1%,41.8%{transform:translate(-1.1px,0)}24.7%,44.5%{transform:translate(-3.1px,-4.1px) rotate(20deg)}27.4%{transform:translate(-.1px,-6.4px) rotate(19deg)}30.4%{transform:translate(11.7px,-2.2px) rotate(-8deg)}32.2%{transform:translate(13.1px,0)}47.1%{transform:translate(-1px,-6.4px) rotate(19deg)}50.1%{transform:translate(9.2px,-2.2px) rotate(-8deg)}52%{transform:translate(10.1px,0)}52.6%{transform:translate(9.1px,0)}71.6%{transform:translate(-7px,0)}73.9%{transform:translate(-8px,-4.5px) rotate(22deg)}74.7%{transform:translate(-6.4px,-7.2px) rotate(38.5deg)}75.5%{transform:translate(-4.2px,-9px) rotate(55deg)}77.5%{transform:translate(-6.7px,-5px) rotate(62deg)}80%{transform:translate(4.6px,-5.5px) rotate(32deg)}82.7%{transform:translate(17.4px,-3.5px)}85.5%{transform:translate(23.9px,0)}}
@keyframes rs-hp-h-h{0%,75.5%,85.5%,100%{transform:translateY(0);animation-timing-function:cubic-bezier(.33,.67,.67,1)}80.5%{transform:translateY(-26px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}}
@keyframes rs-hp-h-k{0%,8.8%,18.6%,28.5%,38.4%,48.2%,100%{transform:rotate(4.5deg)}3.8%,13.7%,23.6%,33.4%,43.3%,53.2%{transform:rotate(9.5deg)}60%{transform:rotate(12deg)}67%,71%{transform:rotate(34deg)}75.5%{transform:rotate(30deg)}85.5%{transform:rotate(20deg)}90%{transform:rotate(24deg)}95%{transform:rotate(8deg)}}
@keyframes rs-hp-h-d{0%,50%,100%{transform:rotate(3deg)}59%{transform:rotate(10deg)}67%,71%{transform:rotate(-14deg)}75.5%{transform:rotate(-21deg)}83%{transform:rotate(9deg)}89%{transform:rotate(2deg)}94%{transform:rotate(-4deg)}}
@keyframes rs-hp-h-l{0%,8.8%,18.6%,28.5%,38.4%,48.2%,100%{transform:rotate(12deg)}3.8%,13.7%,23.6%,33.4%,43.3%,53.2%{transform:rotate(19deg)}65%,85%{transform:rotate(23deg)}}
@keyframes rs-hp-h-r{0%,8.8%,18.6%,28.5%,38.4%,48.2%,100%{transform:rotate(-34deg)}3.8%,13.7%,23.6%,33.4%,43.3%,53.2%{transform:rotate(-42deg)}65%,85%{transform:rotate(-33deg)}}
@keyframes rs-hp-w-g{0%{transform:translateX(0)}100%{transform:translateX(-29px)}}
@keyframes rs-hp-w-n{0%,100%{transform:translate(-1.3px,-.4px) rotate(2deg)}12%{transform:translate(-3.2px,-4.1px) rotate(20deg)}25.3%{transform:translate(-.1px,-6.4px) rotate(19deg)}40.5%{transform:translate(11.7px,-2.2px) rotate(-8deg)}50%{transform:translate(13px,0)}98.7%{transform:translate(-1.1px,0)}}
@keyframes rs-hp-w-b{0%,100%{transform:translate(3px,.4px)}50%{transform:translate(3px,-1.6px)}}
@keyframes rs-hp-w-k{0%,100%{transform:rotate(9.5deg)}50%{transform:rotate(4.5deg)}}
@keyframes rs-hp-w-l{0%,100%{transform:rotate(19deg)}50%{transform:rotate(12deg)}}
@keyframes rs-hp-w-r{0%,100%{transform:rotate(-42deg)}50%{transform:rotate(-34deg)}}
@keyframes rs-hp-b-k{0%,8%,97%,100%{transform:rotate(4deg)}25%,82%{transform:rotate(9deg)}}
@keyframes rs-hp-b-n{0%,8%,97%,100%{transform:rotate(0) scale(1)}25%,82%{transform:rotate(-10deg) scale(1,1.12)}}
@keyframes rs-hp-b-d{0%,8%,97%,100%{transform:rotate(0)}25%,82%{transform:rotate(-72deg)}}
@keyframes rs-hp-b-j{0%,30%,43%,46%,57%,60%,72%,100%{transform:rotate(0)}35%,40%,50%,54%,64%,69%{transform:rotate(32deg)}}
@keyframes rs-hp-b-l{0%,22%,84%,100%{transform:rotate(14deg)}32%,44%,58%,74%{transform:rotate(50deg)}37%,52%,66%{transform:rotate(36deg)}}
@keyframes rs-hp-b-r{0%,22%,84%,100%{transform:rotate(-36deg)}32%,44%,58%,74%{transform:rotate(-84deg)}37%,52%,66%{transform:rotate(-70deg)}}
`;

const FOOT = (
  <path
    className="rs-hp-foot"
    d="M37.4 74H42.6V84.6C45.6 84.8 48.6 85.5 50.6 86.7C51.6 87.4 50.8 87.8 50.4 87.8C52 87.9 53.4 88.5 53.2 89.2C53 90 52 90 51 90H38.6C36.8 90 36.6 88.4 37 87Z"
  />
);

const FLIPPER = (
  <>
    <path
      className="rs-hp-f"
      d="M40 50C39.6 45 47 45 47.6 50C49.4 60 48.6 70 43 78.6C41 80.4 40 80 39.6 78C37.6 68 38.6 58 40 50Z"
    />
    <path className="rs-hp-pale rs-hp-thin" d="M39.6 52C38.2 60 37.6 69 39.8 78.2" />
  </>
);

const NEAR_POST = <path className="rs-hp-post" d="M78 82V96M73 96H83" />;

const FAR_POST = (
  <>
    <path className="rs-hp-post" d="M90 85V70L78 82M85 85H95" />
    <path className="rs-hp-bar" d="M79.4 80.6L88.6 71.4" />
  </>
);

// Left out in mono: a slab in the paper color would show on every page of another color.
const SCENERY = (
  <g transform="translate(4 8) scale(.92)">
    <path className="rs-hp-rail" d="M-5 62H105M-5 73H105" />
    <g className="rs-hp-g">
      <path className="rs-hp-picket" d="M-109 71H190" />
    </g>
    <path className="rs-hp-path" d="M-5 81.5H105V98.5H-5Z" />
  </g>
);

const ART = (
  <g transform="translate(4 8) scale(.92)">
    <g className="rs-hp-g">
      <path className="rs-hp-mark" d="M-41 94.5H340" transform="skewX(-45)" />
      <g className="rs-hp-hu">
        {FAR_POST}
        <g transform="translate(-145)">{FAR_POST}</g>
      </g>
    </g>
    <g className="rs-hp-h">
      <g transform="translate(1.6 -1.8)">
        <g className="rs-hp-q">{FOOT}</g>
      </g>
      <g className="rs-hp-p">{FOOT}</g>
      <g className="rs-hp-b">
        <g className="rs-hp-k">
          <g className="rs-hp-r">{FLIPPER}</g>
          <path
            className="rs-hp-f"
            d="M42 33C39 40 34 43 31 50C27 57 26 66 26 74L21 84C20 86 21 87 23 86.6L34 83.4C38 85 44 85 47 82C54.6 76.6 60 63 61 53C61.4 48 61 45 60 42L55 35Z"
          />
          <path
            className="rs-hp-w"
            d="M44 33C45 41 42 47 40 53C37 62 35 72 38.6 84C42 85 45 84 47 82C54.6 76.6 60 63 61 53C61.4 48 61 45 60 42L55 35Z"
          />
          <g className="rs-hp-n">
            {/* The back of the head lies behind the white throat, the face in front of it */}
            <g className="rs-hp-d">
              <path
                className="rs-hp-f"
                d="M48 17C53 17 57 20 58 25C59 31 56 35.6 50 35.6C44 35.6 40.4 32 40.4 26C40.4 21 44 17 48 17Z"
              />
            </g>
            <path className="rs-hp-f" d="M42 26C42 32 41 36 39.6 40C40 46 43 49 47 50L52 42V28Z" />
            <path
              className="rs-hp-throat"
              d="M45.6 28C46 34 45 37 43.6 41C44 45 47 48 50 47C53 46 57 44 60 42.7C60 38 57.6 35 57.4 28Z"
            />
            <path className="rs-hp-rim rs-hp-edge" d="M57 28C57 35 60 38 60 42.7" />
            <g className="rs-hp-d">
              <g transform="translate(-6 -3.6) scale(1.12)">
                <g className="rs-hp-j">
                  <path className="rs-hp-skin" d="M55 28L61.3 24.6L62.4 29.8L55 31Z" />
                  <path
                    className="rs-hp-f"
                    d="M54.6 29.4C58 29 62 29 65 29C66 29.6 65.6 30.4 65 30.8C62 32.4 58 33 54.6 33Z"
                  />
                </g>
                <path
                  className="rs-hp-f"
                  d="M53.6 21.4C48.6 19.6 44.2 22.6 44.2 27.4C44.2 30.8 46 33.6 49 34.9C54.6 35.6 58.4 31 57.4 25.6C57 23.6 56 21.6 53.6 21.4Z"
                />
                <path
                  className="rs-hp-pale"
                  d="M53.6 21.4C48.6 19.6 44.2 22.6 44.2 27.4C44.2 30.6 45.4 32.8 47.4 34"
                />
                <path
                  className="rs-hp-f"
                  d="M54.6 22.6C59 22 64 24 66.6 28.4C67 30 66 31 65 30C62 28.6 58 29 54.6 29Z"
                />
                <path
                  className="rs-hp-skin"
                  d="M50 23.4C52 22 55.4 22 57 23C56.6 25 57 27 59 28.4C59 30.6 57 31.4 55 30.4C54 29.6 53.6 29 52.6 28.4C49.6 28.6 48 25 50 23.4Z"
                />
                <path className="rs-hp-pale rs-hp-thin" d="M62 25.4L61.2 28" />
                <g className="rs-hp-eye">
                  <circle cx="51.9" cy="25.4" r="1.8" />
                  <circle className="rs-hp-w" cx="52.5" cy="24.8" r=".6" />
                </g>
              </g>
            </g>
          </g>
          <path
            className="rs-hp-band"
            d="M59.6 38C53 38 49 43 46.4 49C42.6 58 39.4 70 41 82.6C42 83.4 43.4 83 43.4 81.6C43 72 45 62 49.4 53C52 48 55 45.4 61.3 45.2Z"
          />
          <path className="rs-hp-rim" d="M59.2 37C61.4 41 61.4 48 61 53C60 63 54.6 76.6 47 82" />
          <path
            className="rs-hp-rim rs-hp-dots"
            d="M55.4 50V50.1M53.2 57.6V57.7M56.2 61V61.1M50.4 65V65.1M52 71.4V71.5"
          />
          <g className="rs-hp-l">{FLIPPER}</g>
        </g>
      </g>
    </g>
    <g className="rs-hp-g">
      <g className="rs-hp-hu">
        {NEAR_POST}
        <g transform="translate(-145)">{NEAR_POST}</g>
      </g>
    </g>
  </g>
);

/**
 * Humboldt penguin spinner. You can pick a behavior (hurdle / bray / waddle) and a life stage (adult /
 * juvenile).
 */
export function HumboldtPenguinSpinner(
  props: AnimalSpinnerProps<HumboldtPenguinMorph, HumboldtPenguinBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="humboldt-penguin"
      prefix="hp"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {props.variant !== "mono" && SCENERY}
      {ART}
    </SpinnerFrame>
  );
}
