import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Capybara (Hydrochoerus hydrochaeris). Spec: specs/048-capybara/spec.md
//
// Seen from the side, facing right, with the eye of the viewer at the surface of the water, as people see it
// over the edge of its pool: the long box of a head above the water, the barrel of a body dimly below.
// Behaviors: hot-spring soak (the eyes close, the ears turn back, the head sinks until the chin touches the
// water; yuzu float around it) / swimming (all four legs paddle) / peeking out (eyes, ears and nostrils rise
// out of the water, look around and go down again).
// One morph, the wild type.

/** Species metadata. */
export const CAPYBARA_INFO = {
  id: "capybara",
  group: "mammals",
  nameJa: "カピバラ",
  nameEn: "Capybara",
  scientificName: "Hydrochoerus hydrochaeris",
  behaviors: [
    {
      id: "soak",
      nameJa: "温泉につかる",
      nameEn: "Hot-spring soak",
      descriptionJa:
        "日本の動物園で冬におなじみの露天風呂。湯につかると、まぶたが下りて目が細くなり、ほとんど閉じる。",
      descriptionEn:
        "The open-air bath that zoos in Japan prepare for it in winter. In the hot water its eyelids come down until the eyes are almost closed.",
      cycleSeconds: 6,
    },
    {
      id: "swim",
      nameJa: "泳ぐ",
      nameEn: "Swimming",
      descriptionJa: "鼻、目、耳を水の上に出し、4本の足すべてで水をかいて泳ぐ。",
      descriptionEn:
        "Swims by paddling with all four legs, its nostrils, eyes and ears above the water.",
      cycleSeconds: 2.4,
    },
    {
      id: "peek",
      nameJa: "水からのぞく",
      nameEn: "Peeking out",
      descriptionJa:
        "体を水に隠したまま、目と耳と鼻だけを水の上に出して、まわりのようすをうかがう。",
      descriptionEn:
        "Lifts just its eyes, ears and nostrils out of the water to learn what is around it, while the rest of its body stays hidden.",
      cycleSeconds: 5,
    },
  ],
  morphs: [{ id: "normal", nameJa: "ノーマル（野生型）", nameEn: "Normal (wild type)" }],
  spec: "048-capybara",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type CapybaraMorph = (typeof CAPYBARA_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type CapybaraBehavior = (typeof CAPYBARA_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["normal"] as const;
const BEHAVIORS = ["soak", "swim", "peek"] as const;

// far: the legs and the ear of the far side. edge: in mono, parts what overlaps under the water. mark: the
// dark muzzle, the inside of the ear, the coarse hair. foam: the surface and the waves. glint: the light in the
// eye, which is dark in the cut-out eye of mono. rind: in mono, the outline of the yuzu, which are cut out there.
const PALETTE: Palette<
  | "body"
  | "far"
  | "edge"
  | "mark"
  | "line"
  | "eye"
  | "water"
  | "foam"
  | "glint"
  | "yuzu"
  | "rind"
  | "leaf"
  | "steam"
> = {
  color: {
    body: "#a87849",
    far: "#85592f",
    edge: "transparent",
    mark: "#7a5233",
    line: "#5a3b24",
    eye: "#2a1a11",
    water: "#6db3bd",
    foam: "#d3eef0",
    glint: "#fff3e2",
    yuzu: "#f4b930",
    rind: "transparent",
    leaf: "#6f8a3a",
    steam: "#9fb6bd",
  },
  mono: {
    body: "ink",
    far: "ink",
    edge: "paper",
    mark: "ink",
    line: "paper",
    eye: "paper",
    water: "ink",
    foam: "paper",
    glint: "ink",
    yuzu: "paper",
    rind: "ink",
    leaf: "paper",
    steam: "ink",
  },
  primary: "body",
  secondary: "mark",
};

// The water is drawn twice, behind the animal and, half transparent, in front of it. What is under the surface
// is dimmed by that alone, wherever the animal moves. The slab of water stands on (50, 96); the bath is the same
// slab, squashed to a lower surface.
// The edges of the parts are drawn as strokes before the parts themselves, so that no line runs through a joint.
// In mono the front water is left out: there the outline of what is under the surface is all that is seen of it.
// The eye narrows to a slit, and only then the lid, which has the color of the head and a rounded edge, comes over
// it from above. What it leaves of the slit is the line of the closed eye.
// The rules without a behavior class hold the pose of the bath.
const CSS = `
.rs-cb-f{fill:var(--rs-body)}
.rs-cb-far{fill:var(--rs-far)}
.rs-cb-rim{fill:none;stroke:var(--rs-edge);stroke-width:4.2;stroke-linejoin:round}
.rs-cb-mk{fill:var(--rs-mark)}
.rs-cb-ln,.rs-cb-foam,.rs-cb-steam,.rs-cb-leg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-cb-ln{stroke:var(--rs-line);stroke-width:1.5}
.rs-cb-fur{stroke:var(--rs-mark)}
.rs-cb-leg path{stroke:var(--rs-body);stroke-width:7}
.rs-cb-leg .rs-cb-hip{stroke-width:11}
.rs-cb-leg .rs-cb-toe{stroke-width:2.6}
.rs-cb-far path{stroke:var(--rs-far)}
.rs-cb-out path{stroke:var(--rs-edge);stroke-width:11}
.rs-cb-out .rs-cb-hip{stroke-width:15}
.rs-cb-out .rs-cb-toe{stroke-width:6}
.rs-cb-eye{fill:var(--rs-eye)}
.rs-cb-dot{fill:var(--rs-glint)}
.rs-cb-water{fill:var(--rs-water);transform-origin:50px 96px}
.rs-cb-veil{opacity:0}
[data-variant=color] .rs-cb-veil{opacity:.5}
.rs-cb-foam{stroke:var(--rs-foam);stroke-width:1.6}
.rs-cb-yuzu{fill:var(--rs-yuzu);stroke:var(--rs-rind);stroke-width:1.2}
.rs-cb-leaf{fill:var(--rs-leaf)}
.rs-cb-steam{stroke:var(--rs-steam);stroke-width:2.6;opacity:0}
.rs-cb-dot{transform-origin:67.1px 35.5px}
.rs-cb-wink{transform-origin:66px 39.7px}
.rs-cb-lid{transform-origin:66px 38.3px;transform:translateY(-5px) scale(.8)}
.rs-cb-ear{transform-origin:55px 32px}
.rs-cb-head{transform-origin:54px 50px}
.rs-cb-fore{transform-origin:61px 70px;transform:rotate(12deg)}
.rs-cb-arm{transform-origin:61px 79px;transform:rotate(-86deg)}
.rs-cb-hind{transform-origin:22px 68px;transform:rotate(-50deg)}
.rs-cb-shin{transform-origin:22px 78px;transform:rotate(110deg)}
.rs-cb-foot{transform-origin:22px 87px;transform:rotate(-60deg)}
.rs-cb-paw{transform-origin:61px 87px;transform:rotate(66deg)}
.rs-cb-bath,.rs-cb-flow,.rs-cb-wave,.rs-cb-far.rs-cb-leg{display:none}
.rs-cb-b-soak .rs-cb-bath,.rs-cb-b-swim .rs-cb-flow,.rs-cb-b-swim .rs-cb-wave,.rs-cb-b-peek .rs-cb-wave,.rs-cb-b-swim .rs-cb-far.rs-cb-leg{display:inline}
.rs-cb-b-soak .rs-cb-water{transform:scaleY(.594)}
.rs-cb-b-soak .rs-cb-top{transform:translateY(26px)}
.rs-cb-b-soak .rs-cb-steam{opacity:.35}
.rs-cb-b-soak .rs-cb-head{transform:translateY(-3px)}
.rs-cb-b-swim .rs-cb-head{transform:rotate(-5deg)}
.rs-cb-b-swim .rs-cb-all{transform:translateY(-11px) rotate(-3deg)}
.rs-cb-b-peek .rs-cb-all{transform:translateY(-9px)}
.rs-cb-b-swim .rs-cb-fore,.rs-cb-b-peek .rs-cb-fore{transform:rotate(0deg)}
.rs-cb-b-swim .rs-cb-arm,.rs-cb-b-peek .rs-cb-arm{transform:rotate(-38deg)}
.rs-cb-b-swim .rs-cb-hind,.rs-cb-b-peek .rs-cb-hind{transform:rotate(-16deg)}
.rs-cb-b-swim .rs-cb-shin,.rs-cb-b-peek .rs-cb-shin{transform:rotate(44deg)}
.rs-cb-b-swim .rs-cb-foot,.rs-cb-b-peek .rs-cb-foot{transform:rotate(10deg)}
.rs-cb-b-peek .rs-cb-paw{transform:rotate(45deg)}
.rs-cb-b-soak .rs-cb-all{animation:rs-cb-breath calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-wink{animation:rs-cb-wink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-dot{animation:rs-cb-glint calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-lid{animation:rs-cb-lid calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-ear{animation:rs-cb-ear calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-head{animation:rs-cb-sink calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-y1{animation:rs-cb-float calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-y2{animation:rs-cb-drift calc(6s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-soak .rs-cb-steam{animation:rs-cb-steam calc(3s / var(--rs-speed)) linear infinite}
.rs-cb-b-soak .rs-cb-s2{animation-delay:calc(-1.5s / var(--rs-speed))}
.rs-cb-b-soak .rs-cb-ring{animation:rs-cb-ring calc(6s / var(--rs-speed)) ease-out infinite}
.rs-cb-ring{transform-origin:84px 60px;transform:scaleX(0)}
.rs-cb-b-swim .rs-cb-fore{animation:rs-cb-row calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-swim .rs-cb-arm{animation:rs-cb-elbow calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-swim .rs-cb-hind{animation:rs-cb-kick calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-swim .rs-cb-shin{animation:rs-cb-knee calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-swim .rs-cb-foot{animation:rs-cb-ankle calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-swim .rs-cb-far .rs-cb-fore,.rs-cb-b-swim .rs-cb-far .rs-cb-arm,.rs-cb-b-swim .rs-cb-near .rs-cb-hind,.rs-cb-b-swim .rs-cb-near .rs-cb-shin,.rs-cb-b-swim .rs-cb-near .rs-cb-heel,.rs-cb-b-swim .rs-cb-far .rs-cb-paw{animation-delay:calc(-.6s / var(--rs-speed))}
.rs-cb-b-swim .rs-cb-all{animation:rs-cb-bob calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-flow{stroke-dasharray:9 35}
.rs-cb-b-swim .rs-cb-flow{animation:rs-cb-flow calc(2.4s / var(--rs-speed)) linear infinite}
.rs-cb-wave{fill:var(--rs-water);transform:scale(0)}
.rs-cb-b-swim .rs-cb-wave{animation:rs-cb-wake calc(2.4s / var(--rs-speed)) linear infinite}
.rs-cb-b-swim .rs-cb-w2{animation-delay:calc(-1.2s / var(--rs-speed))}
.rs-cb-b-peek .rs-cb-all{animation:rs-cb-rise calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-peek .rs-cb-fore{animation:rs-cb-reach calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-peek .rs-cb-hind{animation:rs-cb-hang calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-peek .rs-cb-ear{animation:rs-cb-listen calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-cb-b-peek .rs-cb-w1{animation:rs-cb-left calc(5s / var(--rs-speed)) ease-out infinite}
.rs-cb-b-peek .rs-cb-w2{animation:rs-cb-right calc(5s / var(--rs-speed)) ease-out infinite}
@keyframes rs-cb-breath{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes rs-cb-wink{0%,14%{transform:scale(1)}33%{transform:scale(1.06,.5)}42%,78%{transform:scale(1.1,.45)}84%{transform:scale(1.06,.5)}95%,100%{transform:scale(1)}}
@keyframes rs-cb-glint{0%,14%{transform:scale(1)}26%,86%{transform:scale(0)}95%,100%{transform:scale(1)}}
@keyframes rs-cb-lid{0%,30%{transform:translateY(-5px) scale(.8)}42%,78%{transform:translateY(0) scale(1)}86%,100%{transform:translateY(-5px) scale(.8)}}
@keyframes rs-cb-ear{0%,20%{transform:rotate(0deg)}42%,78%{transform:rotate(-34deg)}91%{transform:rotate(0deg)}94%{transform:rotate(-14deg)}97%,100%{transform:rotate(0deg)}}
@keyframes rs-cb-sink{0%,16%{transform:translateY(-3px)}44%,76%{transform:translateY(3px)}96%,100%{transform:translateY(-3px)}}
@keyframes rs-cb-float{0%,100%{transform:translateY(-.6px)}50%{transform:translateY(1.2px)}}
@keyframes rs-cb-drift{0%,30%{transform:translate(0,0)}46%{transform:translate(.3px,-1px)}58%{transform:translate(.4px,1px)}70%{transform:translate(.2px,-.5px)}100%{transform:translate(0,0)}}
@keyframes rs-cb-steam{0%{transform:translateY(7px);opacity:0}30%,60%{opacity:.4}100%{transform:translateY(-7px);opacity:0}}
@keyframes rs-cb-ring{0%,34%{transform:scaleX(0);opacity:0}40%{opacity:.9}70%,100%{transform:scaleX(1);opacity:0}}
@keyframes rs-cb-row{0%,100%{transform:rotate(-45deg)}52%{transform:rotate(32deg)}76%{transform:rotate(0deg)}}
@keyframes rs-cb-elbow{0%,100%{transform:rotate(-20deg)}30%{transform:rotate(-5deg)}52%{transform:rotate(-12deg)}76%{transform:rotate(-85deg)}}
@keyframes rs-cb-kick{0%,100%{transform:rotate(-48deg)}52%{transform:rotate(26deg)}76%{transform:rotate(-8deg)}}
@keyframes rs-cb-knee{0%,100%{transform:rotate(38deg)}30%{transform:rotate(24deg)}52%{transform:rotate(22deg)}76%{transform:rotate(86deg)}}
@keyframes rs-cb-ankle{0%,100%{transform:rotate(-10deg)}30%{transform:rotate(0deg)}52%{transform:rotate(38deg)}76%{transform:rotate(24deg)}}
@keyframes rs-cb-bob{0%,100%{transform:translateY(-12px) rotate(-3deg)}50%{transform:translateY(-10.2px) rotate(-3deg)}}
@keyframes rs-cb-flow{0%{stroke-dashoffset:0}100%{stroke-dashoffset:88px}}
@keyframes rs-cb-wake{0%{transform:translate(52px,32px) scale(0)}25%{transform:translate(41px,32px) scale(1)}70%{transform:translate(20px,32px) scale(1)}100%{transform:translate(4px,32px) scale(0)}}
@keyframes rs-cb-rise{0%,6%{transform:translateY(1.5px)}30%,76%{transform:translateY(-9px)}98%,100%{transform:translateY(1.5px)}}
@keyframes rs-cb-reach{0%,8%{transform:rotate(-50deg)}34%{transform:rotate(6deg)}48%,64%{transform:rotate(-4deg)}80%{transform:rotate(2deg)}96%,100%{transform:rotate(-50deg)}}
@keyframes rs-cb-hang{0%,8%{transform:rotate(-86deg)}34%{transform:rotate(-8deg)}48%,64%{transform:rotate(-20deg)}80%{transform:rotate(-14deg)}96%,100%{transform:rotate(-86deg)}}
@keyframes rs-cb-listen{0%,44%{transform:rotate(0deg)}50%,58%{transform:rotate(-30deg)}66%,100%{transform:rotate(0deg)}}
@keyframes rs-cb-left{0%,14%{transform:translate(44px,32px) scale(0)}24%{transform:translate(38px,32px) scale(1)}50%,100%{transform:translate(6px,32px) scale(0)}}
@keyframes rs-cb-right{0%,12%{transform:translate(91px,32px) scale(0)}24%{transform:translate(93px,32px) scale(.45,.6)}42%,100%{transform:translate(96px,32px) scale(0)}}
`;

const SLAB = "M3 32H97V80Q97 96 81 96H19Q3 96 3 80Z";

// Drawn hanging straight down. Forefoot with four toes, hind foot with three.
const LEGS = (
  <>
    <g className="rs-cb-hind">
      <path className="rs-cb-hip" d="M22 68V78" />
      <g className="rs-cb-shin">
        <g className="rs-cb-foot rs-cb-heel">
          <path d="M22 87L25 88" />
          <path className="rs-cb-toe" d="M26 86.6L31 87.4M26 88L31 89.8M25 89.4L29.4 92" />
        </g>
        <path d="M22 78V87" />
      </g>
    </g>
    <g className="rs-cb-fore">
      <path className="rs-cb-hip" d="M61 70V78" />
      <g className="rs-cb-arm">
        <g className="rs-cb-foot rs-cb-paw">
          <path d="M61 87L62.6 87.6" />
          <path
            className="rs-cb-toe"
            d="M64 85.6L67.6 86.4M64 87L68.4 88.2M63.6 88.4L67.8 90M62.6 89.6L66 91.6"
          />
        </g>
        <path d="M61 79V87" />
      </g>
    </g>
  </>
);

const HEAD =
  "M50.6 40C49.6 32 54 28 61 28.2L82 30.8Q87.8 31.6 88.2 37L88.6 46.6Q88.6 51 85.2 51.8L84.4 54.4Q82.6 57.4 77 57.4L64 58C55 58 51 50 50.6 40Z";
const EAR = "M52.4 34C48 28.6 50.2 23 54.4 23C58.8 23 60.6 27.8 58.6 33Z";
const FAR_EAR = "M59.6 29C59 24.4 61 22.6 63 22.8C65.4 23.2 65.8 26.4 64.4 29.6Z";
const TRUNK =
  "M7 62C6 48 16 41 30 41C41 41 47 40.4 53 32L72 54C74 66 68 75 58 77C46 79.6 32 79.4 20 77.6C11 76 7.4 70 7 62Z";

const ART = (
  <>
    <path className="rs-cb-water" d={SLAB} />
    <path className="rs-cb-foam rs-cb-flow" d="M8 44H92M22 90H88M30 66H94" />
    {/* The animal: far legs, near legs, head, trunk */}
    <g className="rs-cb-all">
      <g transform="translate(6 -1)">
        <g className="rs-cb-far rs-cb-leg rs-cb-out">{LEGS}</g>
        <g className="rs-cb-far rs-cb-leg">{LEGS}</g>
      </g>
      <g className="rs-cb-near rs-cb-leg rs-cb-out">{LEGS}</g>
      <g className="rs-cb-near rs-cb-leg">{LEGS}</g>
      <g className="rs-cb-head">
        <path className="rs-cb-rim" d={HEAD} />
        <path className="rs-cb-rim" d={FAR_EAR} />
        <path className="rs-cb-rim rs-cb-ear" d={EAR} />
      </g>
      <path className="rs-cb-rim" d={TRUNK} />
      <path className="rs-cb-f" d={TRUNK} />
      <path
        className="rs-cb-ln rs-cb-fur"
        d="M15 52L12.8 55M22 47L19.4 49.4M33 53L30.6 55M35 46L32 48M40 52L37 54.4"
      />
      <g className="rs-cb-head">
        <path className="rs-cb-far" d={FAR_EAR} />
        <path className="rs-cb-f" d={HEAD} />
        <path
          className="rs-cb-mk"
          d="M80.6 30.6L82 30.8Q87.8 31.6 88.2 37L88.6 46.6Q88.6 51 85.2 51.8C81.6 49.4 82.6 45 82 41C81.6 37.6 79.4 34.4 80.6 30.6Z"
        />
        <path className="rs-cb-ln" d="M85.2 51.8Q80.6 52.2 77.4 50" />
        <ellipse className="rs-cb-eye" cx="84.8" cy="35.6" rx="1.7" ry="1.3" />
        <g className="rs-cb-wink">
          <circle className="rs-cb-eye" cx="66" cy="36.6" r="3.1" />
          <circle className="rs-cb-dot" cx="67.1" cy="35.5" r="1" />
        </g>
        <path className="rs-cb-f rs-cb-lid" d="M62 33.4H70V36.6Q66 40 62 36.6Z" />
        <g className="rs-cb-ear">
          <path className="rs-cb-f" d={EAR} />
          <path
            className="rs-cb-mk"
            d="M53 31C51.6 27.6 52.8 25.2 54.8 25.2C57 25.4 57.8 28 56.8 31Z"
          />
        </g>
      </g>
    </g>
    <g className="rs-cb-bath">
      <g className="rs-cb-y1">
        <circle className="rs-cb-yuzu" cx="26" cy="58" r="5.4" />
        <path
          className="rs-cb-yuzu rs-cb-leaf"
          d="M25.4 54.8Q25.4 49.4 32 49.4Q32 54.8 25.4 54.8Z"
        />
      </g>
      <g className="rs-cb-y2">
        <circle className="rs-cb-yuzu" cx="91.8" cy="57.7" r="3.9" />
        <path className="rs-cb-yuzu rs-cb-leaf" d="M91.4 55Q91.4 50.4 96.6 50.4Q96.6 55 91.4 55Z" />
      </g>
    </g>
    {/* The water in front of it, the surface and what is on it */}
    <path className="rs-cb-water rs-cb-veil" d={SLAB} />
    <path className="rs-cb-foam rs-cb-top" d="M4 32H96" />
    <path className="rs-cb-foam rs-cb-wave rs-cb-w1" d="M-7 0Q0 -8 7 0" />
    <path className="rs-cb-foam rs-cb-wave rs-cb-w2" d="M-7 0Q0 -8 7 0" />
    <g className="rs-cb-bath">
      <path className="rs-cb-foam rs-cb-ring" d="M79 63.4H89M75.4 67.8H92.6" />
      <path className="rs-cb-steam" d="M22 34C18 30 26 26 22 21" />
      <path className="rs-cb-steam rs-cb-s2" d="M37 31C33 27 41 23 37 18" />
    </g>
  </>
);

/**
 * Capybara spinner. You can pick a behavior (hot-spring soak / swimming / peeking out).
 */
export function CapybaraSpinner(props: AnimalSpinnerProps<CapybaraMorph, CapybaraBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="capybara"
      prefix="cb"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
