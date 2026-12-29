import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Mute swan (Cygnus olor). Spec: specs/124-mute-swan/spec.md
//
// Seen from the side at the waterline, against the lake. Behaviors: courtship (a pair breast to breast: the necks make a
// heart, are drawn up, bow to the water, rise and make the heart again; the left bird, a little larger, leads, so that one
// stands while the other bows) / carry-cygnets (one swan glides with two cygnets between its wings).

/** Species metadata. */
export const MUTE_SWAN_INFO = {
  id: "mute-swan",
  group: "birds",
  nameJa: "コブハクチョウ",
  nameEn: "Mute swan",
  scientificName: "Cygnus olor",
  behaviors: [
    {
      id: "courtship",
      nameJa: "求愛",
      nameEn: "Courtship",
      descriptionJa:
        "春になると、つがいの2羽が水の上で向かい合っておじぎをし、首を寄せ合う。2羽の首がハートの形になることも多い。",
      descriptionEn:
        "Each spring the two birds of a pair bow to each other on the water and bring their necks together, often in the shape of a heart.",
      cycleSeconds: 6,
    },
    {
      id: "carry-cygnets",
      nameJa: "ひなを背中に乗せて泳ぐ",
      nameEn: "Carrying cygnets",
      descriptionJa:
        "孵化したばかりのひなは、よく親の背中に乗る。暖かく、守られ、体力の節約にもなる。",
      descriptionEn:
        "Newly hatched cygnets often ride on a parent's back. It keeps them warm and protected, and saves them energy.",
      cycleSeconds: 5,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }],
  spec: "124-mute-swan",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type MuteSwanMorph = (typeof MUTE_SWAN_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type MuteSwanBehavior = (typeof MUTE_SWAN_INFO)["behaviors"][number]["id"];

const MORPHS = ["normal"] as const;
const BEHAVIORS = ["courtship", "carry-cygnets"] as const;

// rim: the line around every part that lies on another, paper in mono. mask: the black of the face, the knob and the tip of
// the bill. foam: the marks on the water and the reflection.
const PALETTE: Palette<"body" | "rim" | "bill" | "mask" | "glint" | "cygnet" | "water" | "foam"> = {
  color: {
    body: "#fdfdfb",
    rim: "#8aa6bd",
    bill: "#f5752a",
    mask: "#23232b",
    glint: "#ffffff",
    cygnet: "#c4c0be",
    water: "#3f8fb8",
    foam: "#a5d3e4",
  },
  mono: {
    body: "ink",
    rim: "paper",
    bill: "ink",
    mask: "ink",
    glint: "paper",
    cygnet: "ink",
    water: "paper",
    foam: "ink",
  },
  primary: "body",
  secondary: "bill",
};

// The neck is a chain of 16 links, each .978 of the one before: r at the root, then the groups a, b and c, whose links all
// bend alike, and h, the head at the nape. A pose is five angles. Without motion the necks make the heart.
// "courtship": the mate runs the same keyframes 1.2 s later. On the way up the neck unrolls from the top down: c and b first,
// the root last. s: the swimming apart and together, tipped forward in the bow, w: the wings, p: the ring where the bill
// touches the water.
// "carry-cygnets": k a cygnet that looks around and ducks, o the glide. d: the marks on the water, nearer to the smaller pair.
// wl breaks the reflection as ripples do. The lake and the reflection are not drawn in mono.
const CSS = `
.rs-sn-bo{fill:var(--rs-body)}
.rs-sn-bi{fill:var(--rs-bill)}
.rs-sn-ma{fill:var(--rs-mask)}
.rs-sn-gl{fill:var(--rs-glint)}
.rs-sn-cy{fill:var(--rs-cygnet)}
.rs-sn-hem path,.rs-sn-hem circle{fill:var(--rs-rim);stroke:var(--rs-rim);stroke-width:2.2;stroke-linejoin:round}
.rs-sn-ln,.rs-sn-fo{fill:none;stroke:var(--rs-rim);stroke-width:1;stroke-linecap:round}
.rs-sn-fo{stroke:var(--rs-foam);stroke-width:1.4}
.rs-sn-wa{fill:var(--rs-water);display:none}
[data-variant=color] .rs-sn-wa{display:inline}
.rs-sn-wl{stroke:var(--rs-water);stroke-width:1.2}
.rs-sn-re{opacity:.34}
.rs-sn-re path{fill:var(--rs-foam);stroke:none}
.rs-sn-re circle{fill:none;stroke:none}
.rs-sn-v{stroke-dasharray:12 18}
.rs-sn-v2{stroke-dasharray:7 23}
.rs-sn-w{transform-origin:-8px -8px;transform:rotate(5deg)}
.rs-sn-p{transform-origin:-7.4px 1.6px;opacity:0}
.rs-sn-kn{transform-origin:8px -2px}
.rs-sn-mate .rs-sn-kn{transform:scale(.7)}
.rs-sn-r{transform:rotate(-33.5deg)}
.rs-sn-a{transform:translateY(-4.1px) rotate(2.6deg) scale(.978)}
.rs-sn-b{transform:translateY(-4.1px) rotate(1.1deg) scale(.978)}
.rs-sn-c{transform:translateY(-4.1px) rotate(21deg) scale(.978)}
.rs-sn-h{transform:translateY(-4.1px) rotate(36.9deg) scale(.978)}
.rs-sn-b-courtship .rs-sn-d{transform:translateY(-3.4px)}
.rs-sn-b-carry-cygnets .rs-sn-w{transform:translateX(2.4px) rotate(5deg)}
.rs-sn-b-carry-cygnets .rs-sn-pair,.rs-sn-b-courtship .rs-sn-solo{display:none}
.rs-sn-b-carry-cygnets .rs-sn-r{transform:rotate(7deg)}
.rs-sn-b-carry-cygnets .rs-sn-a{transform:translateY(-4.1px) rotate(-12deg) scale(.978)}
.rs-sn-b-carry-cygnets .rs-sn-b{transform:translateY(-4.1px) rotate(6deg) scale(.978)}
.rs-sn-b-carry-cygnets .rs-sn-c{transform:translateY(-4.1px) rotate(16deg) scale(.978)}
.rs-sn-b-carry-cygnets .rs-sn-h{transform:translateY(-4.1px) rotate(30deg) scale(.978)}
.rs-sn-b-carry-cygnets .rs-sn-r{animation:rs-sn-g calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-carry-cygnets .rs-sn-h{animation:rs-sn-n calc(5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-4.4s / var(--rs-speed))}
.rs-sn-b-carry-cygnets .rs-sn-o{animation:rs-sn-o calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-carry-cygnets .rs-sn-v{animation:rs-sn-v calc(2.5s / var(--rs-speed)) linear infinite}
.rs-sn-b-carry-cygnets .rs-sn-k{animation:rs-sn-k calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-carry-cygnets .rs-sn-k2{animation-delay:calc(-3.4s / var(--rs-speed))}
.rs-sn-b-courtship .rs-sn-v{animation:rs-sn-v calc(6s / var(--rs-speed)) linear infinite}
.rs-sn-b-courtship .rs-sn-r{animation:rs-sn-r calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-a{animation:rs-sn-a calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-b{animation:rs-sn-b calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-c{animation:rs-sn-c calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-h{animation:rs-sn-h calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-s{animation:rs-sn-s calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-w{animation:rs-sn-w calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-sn-b-courtship .rs-sn-p{animation:rs-sn-p calc(6s / var(--rs-speed)) ease-out infinite}
.rs-sn-b-courtship .rs-sn-mate .rs-sn-r,.rs-sn-b-courtship .rs-sn-mate .rs-sn-a,.rs-sn-b-courtship .rs-sn-mate .rs-sn-b,.rs-sn-b-courtship .rs-sn-mate .rs-sn-c,.rs-sn-b-courtship .rs-sn-mate .rs-sn-h,.rs-sn-b-courtship .rs-sn-mate .rs-sn-s,.rs-sn-b-courtship .rs-sn-mate .rs-sn-w,.rs-sn-b-courtship .rs-sn-mate .rs-sn-p{animation-delay:calc(-4.8s / var(--rs-speed))}
@keyframes rs-sn-r{0%,7%,75%,100%{transform:rotate(-33.5deg)}17.5%{transform:rotate(-46.5deg)}29.5%,53%{transform:rotate(-74.7deg)}}
@keyframes rs-sn-a{0%,7.5%,75%,100%{transform:translateY(-4.1px) rotate(2.6deg) scale(.978)}18%,29%{transform:translateY(-4.1px) rotate(10deg) scale(.978)}43%,48.5%{transform:translateY(-4.1px) rotate(12.1deg) scale(.978)}}
@keyframes rs-sn-b{0%,7%,73%,100%{transform:translateY(-4.1px) rotate(1.1deg) scale(.978)}18%{transform:translateY(-4.1px) rotate(-0.5deg) scale(.978)}42%,43%{transform:translateY(-4.1px) rotate(25.4deg) scale(.978)}}
@keyframes rs-sn-c{0%,8.5%,65.5%,100%{transform:translateY(-4.1px) rotate(21deg) scale(.978)}18.5%{transform:translateY(-4.1px) rotate(7.5deg) scale(.978)}31%{transform:translateY(-4.1px) rotate(12.5deg) scale(.978)}42%{transform:translateY(-4.1px) rotate(12.6deg) scale(.978)}}
@keyframes rs-sn-h{0%,7.5%,74.5%,100%{transform:translateY(-4.1px) rotate(36.9deg) scale(.978)}18.5%,27.5%{transform:translateY(-4.1px) rotate(71.4deg) scale(.978)}42%,44%{transform:translateY(-4.1px) rotate(0deg) scale(.978)}}
@keyframes rs-sn-s{0%,7%,75%,100%{transform:translateX(0) rotate(0deg)}17.5%{transform:translateX(-5.7px) rotate(0deg)}39%,57%{transform:translateX(-6.7px) rotate(1.5deg)}}
@keyframes rs-sn-w{0%,100%{transform:rotate(5deg)}50%{transform:rotate(-5deg)}}
@keyframes rs-sn-p{0%,41.4%{transform:scale(.2);opacity:0}43%{opacity:1}67%,100%{transform:scale(1);opacity:0}}
@keyframes rs-sn-v{0%{stroke-dashoffset:0}100%{stroke-dashoffset:30}}
@keyframes rs-sn-g{0%,100%{transform:rotate(3deg)}50%{transform:rotate(12deg)}}
@keyframes rs-sn-n{0%,100%{transform:translateY(-4.1px) rotate(36deg) scale(.978)}50%{transform:translateY(-4.1px) rotate(20deg) scale(.978)}}
@keyframes rs-sn-o{0%,100%{transform:translateX(-1.5px) rotate(.7deg)}50%{transform:translateX(1.5px) rotate(-.7deg)}}
@keyframes rs-sn-k{0%,100%{transform:rotate(4deg)}16%{transform:rotate(-12deg)}34%{transform:rotate(8deg)}46%,52%{transform:translateY(12px) rotate(10deg)}66%,82%{transform:translateY(-1px) rotate(-6deg)}}
`;

const BILL = (
  <path className="rs-sn-bi" d="M8 -1.9C11 -1.5 15 0 17.6 1.9C18.6 2.9 18 3.7 16.8 3.7H7.4Z" />
);
const KNOB = <circle className="rs-sn-ma rs-sn-kn" cx="8.7" cy="-2.3" r="1.9" />;
// The head, bill to the right; 0 0 is the nape, where the neck ends. The bill has a rim of its own, for the bow over the breast.
const HEAD = (
  <g transform="rotate(-90) scale(1.3)">
    <g className="rs-sn-hem">
      {BILL}
      {KNOB}
    </g>
    {BILL}
    <path className="rs-sn-ma" d="M16.4 1C18.8 1.9 19.2 3.9 16.8 3.7Q15.8 2.5 16.4 1Z" />
    <path
      className="rs-sn-bo"
      d="M0 -3.4C2.6 -3.5 6 -4.2 7.8 -2.4C9 0 8.6 3.4 6.6 4C4 4.6 2 3.7 0 3.4A3.4 3.4 0 0 1 0 -3.4Z"
    />
    <path className="rs-sn-ma" d="M4 -2.5L8 -3.6L9 -.6L8.5 3.8L6.8 3.9C7 2.4 6 .6 4 -.4Z" />
    {KNOB}
    <circle className="rs-sn-ma" cx="4.2" cy="-1.2" r="1.3" />
    <circle className="rs-sn-gl" cx="4.5" cy="-1.6" r=".5" />
  </g>
);

// The links of the neck, and those of the crown, whose backs are rounder: the bends do not show them.
const LINK = (
  <path
    className="rs-sn-bo"
    d="M-4.4 0A4.4 4.4 0 0 0 4.4 0Q4.4 -2 4.3 -4.1H-4.3Q-4.56 -2 -4.4 0Z"
  />
);
const BEND = (
  <path className="rs-sn-bo" d="M-4.4 0A4.4 4.4 0 0 0 4.4 0Q4.4 -2 4.3 -4.1H-4.3Q-4.8 -2 -4.4 0Z" />
);

// Upright; 0 0 is the breast at the waterline.
const NECK = (
  <g transform="translate(-5.5 -7.5)">
    <g className="rs-sn-r">
      <path className="rs-sn-bo" d="M-6.4 0A6.4 6.4 0 0 0 6.4 0L5.2 -4.1H-5.2Z" />
      <g className="rs-sn-a">
        <path className="rs-sn-bo" d="M-5.3 0A5.3 5.3 0 0 0 5.3 0L4.3 -4.1H-4.3Z" />
        <g className="rs-sn-a">
          {LINK}
          <g className="rs-sn-a">
            {LINK}
            <g className="rs-sn-a">
              {LINK}
              <g className="rs-sn-b">
                {LINK}
                <g className="rs-sn-b">
                  {LINK}
                  <g className="rs-sn-b">
                    {LINK}
                    <g className="rs-sn-b">
                      {LINK}
                      <g className="rs-sn-b">
                        {LINK}
                        <g className="rs-sn-c">
                          {BEND}
                          <g className="rs-sn-c">
                            {BEND}
                            <g className="rs-sn-c">
                              {BEND}
                              <g className="rs-sn-c">
                                {BEND}
                                <g className="rs-sn-c">
                                  {BEND}
                                  <g className="rs-sn-c">
                                    {BEND}
                                    <g className="rs-sn-h">{HEAD}</g>
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
);

const BODY = (
  <path
    className="rs-sn-bo rs-sn-trunk"
    d="M-6 1C-1.6 .8 1 -3 .9 -7.5C0 -13 -6 -15 -13 -13C-20 -9 -28 -8 -33 -9.6L-39.4 -15C-40.4 -8 -38.4 -.6 -30 1Q-18 1.8 -6 1Z"
  />
);
const WING = (
  <g className="rs-sn-w">
    <path
      className="rs-sn-bo"
      d="M-8 -8.4C-10 -16 -18 -21.6 -27 -21C-31 -20.8 -34 -19.8 -36.6 -18.2C-35 -17.2 -34.4 -16.6 -33.6 -15.6C-34.8 -15.2 -35.6 -14.6 -36.2 -13.6C-34.4 -13 -33.4 -12.2 -32.6 -11C-33.6 -10.4 -34 -9.8 -34.2 -9C-28 -3.6 -14 -2 -8 -8.4Z"
    />
  </g>
);
const FAR_WING = (
  <g className="rs-sn-far" transform="translate(-3 -2.6)">
    <g className="rs-sn-hem">{WING}</g>
    {WING}
  </g>
);
const TRUNK = (
  <>
    <g className="rs-sn-hem">{BODY}</g>
    {BODY}
    <g className="rs-sn-hem">{WING}</g>
    <g className="rs-sn-near">{WING}</g>
    <g className="rs-sn-w">
      <path
        className="rs-sn-ln"
        d="M-14 -9C-19 -7.4 -25 -8 -30 -11M-15 -13C-20 -12 -26 -13 -31 -15.8"
      />
    </g>
  </>
);
// The breast once more, over the rim of the neck: the neck grows out of it.
const BREAST = (
  <path
    className="rs-sn-bo rs-sn-breast"
    d="M-6 1C-1.6 .8 1 -3 .9 -7.5C0 -13 -4 -14 -7 -11.6L-9.6 -8Q-10 -5.6 -13.4 -4.7V.6Z"
  />
);
// The breast of the single swan is higher: its neck stands up from it.
const CHEST = (
  <path
    className="rs-sn-bo rs-sn-breast"
    d="M-2 1.2C2.6 1 5.9 -3 5.8 -7.2C5.7 -9.6 5 -11.8 4 -14L-5 -8Q-5.8 -6 -8 -5V.6Z"
  />
);

const SWAN = (
  <g className="rs-sn-s">
    {FAR_WING}
    {TRUNK}
    <g className="rs-sn-hem">{NECK}</g>
    {BREAST}
    {NECK}
  </g>
);
const REFLECTION = (
  <g className="rs-sn-s">
    {BODY}
    {WING}
    {NECK}
  </g>
);
const RING = <ellipse className="rs-sn-fo rs-sn-p" cx="-7.4" cy="1.6" rx="13" ry="3.4" />;

const CYGNET = (
  <>
    <path className="rs-sn-ma" d="M3.4 -1.6C5.6 -1.8 7.4 -.4 7.6 .8C6.8 1.8 4.8 2 2.8 1.6Z" />
    <path
      className="rs-sn-cy"
      d="M-4.2 7C-5 3 -5.2 -1 -3 -3.4C-.4 -5.8 4 -4.8 4.4 -1C4.6 1.6 3.8 2.6 3.6 4L4.2 7Z"
    />
    <circle className="rs-sn-ma" cx="1.4" cy="-1" r="1.05" />
    <circle className="rs-sn-gl" cx="1.7" cy="-1.3" r=".4" />
  </>
);
const REAR = (
  <g transform="translate(-35.2 -26) rotate(-26)">
    <g className="rs-sn-k rs-sn-k2">
      <g transform="rotate(26) scale(.92)">{CYGNET}</g>
    </g>
  </g>
);
const FRONT = (
  <g transform="translate(-23.6 -28) scale(.92)">
    <g className="rs-sn-k">{CYGNET}</g>
  </g>
);

// The trunk of the single swan is longer than those of the pair, which are seen a little foreshortened.
const LONG = "translate(3.2) scale(1.3 1)";

const ART = (
  <>
    <rect className="rs-sn-wa" x="2" y="3" width="96" height="94" rx="16" />
    <g className="rs-sn-pair" transform="translate(50.8 74)">
      <g className="rs-sn-wa rs-sn-re" transform="translate(0 2)">
        <g transform="scale(1 -.32)">{REFLECTION}</g>
        <g className="rs-sn-mate" transform="scale(-.95 -.31)">
          {REFLECTION}
        </g>
      </g>
      {RING}
      {SWAN}
      <g className="rs-sn-mate" transform="scale(-.95 .95)">
        {RING}
        {SWAN}
      </g>
    </g>
    <g className="rs-sn-solo" transform="translate(68.5 78) scale(1.22)">
      <g className="rs-sn-o">
        <g className="rs-sn-wa rs-sn-re" transform="translate(0 2) scale(1 -.24)">
          <g transform={LONG}>
            {BODY}
            {WING}
          </g>
          <g transform="translate(4.6)">{NECK}</g>
        </g>
        <g transform={LONG}>{FAR_WING}</g>
        <g className="rs-sn-hem">{REAR}</g>
        {REAR}
        <g className="rs-sn-hem">{FRONT}</g>
        {FRONT}
        <g className="rs-sn-hem">{CHEST}</g>
        <g transform={LONG}>{TRUNK}</g>
        <g className="rs-sn-hem" transform="translate(4.6)">
          {NECK}
        </g>
        {CHEST}
        <g transform="translate(4.6)">{NECK}</g>
      </g>
    </g>
    <g className="rs-sn-d">
      <path className="rs-sn-wa rs-sn-wl" d="M8 85.4H92M8 92.4H92" />
      <path className="rs-sn-fo rs-sn-v" d="M10 82H90" />
      <path className="rs-sn-fo rs-sn-v rs-sn-v2" d="M18 89H82" />
    </g>
  </>
);

/** Mute swan spinner. */
export function MuteSwanSpinner(props: AnimalSpinnerProps<MuteSwanMorph, MuteSwanBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="mute-swan"
      prefix="sn"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
