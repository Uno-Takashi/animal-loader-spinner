import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Four-toed hedgehog (Atelerix albiventris), the hedgehog that is kept in Japan. Spec: specs/041-hedgehog/spec.md
//
// Seen from the side, on the ground: a low oval under a mantle of spines, with a white face, belly and legs.
// Behaviors: rolling up (the spines rise, the head tucks in and the mantle closes to a ball) / self-anointing
// (it turns its head back and puts froth on its spines with its tongue) / foraging (it walks with its nose
// near the ground).
// Morphs: colors of the hedgehogs that are kept. The outline is the same for all.

/** Species metadata. */
export const HEDGEHOG_INFO = {
  id: "hedgehog",
  group: "mammals",
  nameJa: "ヨツユビハリネズミ",
  nameEn: "Four-toed hedgehog",
  scientificName: "Atelerix albiventris",
  behaviors: [
    {
      id: "curl",
      nameJa: "丸まる",
      nameEn: "Rolling up",
      descriptionJa:
        "こわいと感じると、針を立てて身を低くし、背中のゆるい皮を体のまわりに引き寄せて針の玉になる。",
      descriptionEn:
        "When frightened, it raises its spines, crouches, and pulls the loose spiny skin around its body until it is a ball of spines.",
      cycleSeconds: 4.8,
    },
    {
      id: "anoint",
      nameJa: "泡つけ（アンティング）",
      nameEn: "Self-anointing",
      descriptionJa:
        "においの強いものなどを口にすると、泡立った唾液を作り、長い舌で自分の針に塗りつける。理由はわかっていない。",
      descriptionEn:
        "After licking or biting something, often with a strong smell, it makes a frothy saliva and puts it on its own spines with its long tongue. The purpose is unknown.",
      cycleSeconds: 4,
    },
    {
      id: "forage",
      nameJa: "食べ物探し",
      nameEn: "Foraging",
      descriptionJa: "夜、鼻をふんふん鳴らしながら、食べ物を探して長い距離を歩く。",
      descriptionEn: "At night it walks long distances in search of food, snuffling as it goes.",
      cycleSeconds: 2.4,
    },
  ],
  morphs: [
    { id: "salt-and-pepper", nameJa: "ソルト&ペッパー（スタンダード）", nameEn: "Salt & pepper" },
    { id: "cinnamon", nameJa: "シナモン", nameEn: "Cinnamon" },
    { id: "albino", nameJa: "アルビノ", nameEn: "Albino" },
    { id: "pinto", nameJa: "パイド", nameEn: "Pinto" },
  ],
  spec: "041-hedgehog",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type HedgehogMorph = (typeof HEDGEHOG_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type HedgehogBehavior = (typeof HEDGEHOG_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["salt-and-pepper", "cinnamon", "albino", "pinto"] as const;
const BEHAVIORS = ["curl", "anoint", "forage"] as const;
// spine: the dark band of the spines. tip: their pale end; fleck: the same end where it lies over the mantle, which
// is cut out in mono. mantle: what shows between the spines. rim: the line around the white parts; hem: the
// lines that part the head from the body, cut out in mono. patch and patchb: the spines and the skin of the white
// patch of a pinto; other morphs have them in the usual colors.
const PALETTE: Palette<
  | "spine"
  | "tip"
  | "fleck"
  | "foam"
  | "hem"
  | "mantle"
  | "fur"
  | "rim"
  | "ear"
  | "inner"
  | "line"
  | "skin"
  | "far"
  | "muzzle"
  | "nose"
  | "eye"
  | "shine"
  | "tongue"
  | "patch"
  | "patchb"
> = {
  color: {
    spine: "#463b37",
    tip: "#efe6d6",
    fleck: "var(--rs-tip)",
    foam: "#ffffff",
    hem: "var(--rs-rim)",
    mantle: "#6b5c53",
    fur: "#fbf4e8",
    rim: "#b7a797",
    ear: "#a08b82",
    inner: "#dcb3a8",
    line: "#8a736a",
    skin: "#c99a90",
    far: "#a67d75",
    muzzle: "#b9a69b",
    nose: "#2f2725",
    eye: "#221b1a",
    shine: "#ffffff",
    tongue: "#e58a8f",
    patch: "var(--rs-spine)",
    patchb: "var(--rs-mantle)",
  },
  mono: {
    spine: "ink",
    tip: "ink",
    fleck: "paper",
    foam: "paper",
    hem: "paper",
    mantle: "ink",
    fur: "ink",
    rim: "ink",
    ear: "paper",
    inner: "ink",
    line: "paper",
    skin: "ink",
    far: "ink",
    muzzle: "ink",
    nose: "ink",
    eye: "paper",
    shine: "ink",
    tongue: "ink",
    patch: "ink",
    patchb: "ink",
  },
  primary: "spine",
  secondary: "fur",
  morphs: {
    cinnamon: {
      color: {
        spine: "#a9764c",
        mantle: "#cda47e",
        muzzle: "#e3c3b2",
        nose: "#c97f78",
        ear: "#d3a593",
        inner: "#efc6ba",
        rim: "#c0a68d",
        line: "#b0806c",
        skin: "#e0aa9e",
        far: "#c98f84",
      },
    },
    albino: {
      color: {
        spine: "#cbbba9",
        tip: "#fffdf8",
        mantle: "#efe5d8",
        fur: "#fffaf2",
        muzzle: "#f3d3cb",
        nose: "#df8f8b",
        ear: "#e6b3aa",
        inner: "#f4d0c8",
        eye: "#bf3347",
        skin: "#eebcb4",
        far: "#d9a097",
        rim: "#c4b3a4",
        line: "#cf9a92",
      },
    },
    pinto: { color: { patch: "#fffaf0", patchb: "#e8d0c2" } },
  },
};
// The mantle is two half discs of spines: the back, and a hem that is pressed flat along its lower edge at rest.
// Rolling up, both become halves of one disc: the back is squeezed together, and the hem slides forward and down
// over the head and the feet. The spines on the crown are a third piece, which slides over the brow.
// Every spine turns around its root: it lies backward at rest and stands when the animal is frightened.
//
// For self-anointing the head turns past the viewer to the other side. It is a ball with a cone (the snout), and
// every part keeps the place it has on a turning ball: the cone gets shorter and longer again, the eyes and the
// ears come around the edge. The turn there and the turn back share their keyframes. In that behavior the head is
// drawn over the mantle, in the others under its hem.
//
// Keyframes without 0% and 100% begin and end in the pose of the static rules, which is the rest pose.
const CSS = `
.rs-hh-t{fill:var(--rs-tip)}
.rs-hh-q{fill:var(--rs-fleck)}
.rs-hh-d{fill:var(--rs-spine)}
.rs-hh-p{fill:var(--rs-patch)}
.rs-hh-pb{fill:var(--rs-patchb)}
.rs-hh-m{fill:var(--rs-mantle)}
.rs-hh-w{fill:var(--rs-fur);stroke:var(--rs-rim);stroke-width:1.2}
.rs-hh-c{fill:var(--rs-fur)}
.rs-hh-ear{fill:var(--rs-ear)}
.rs-hh-z{fill:var(--rs-muzzle)}
.rs-hh-n{fill:var(--rs-nose)}
.rs-hh-e{fill:var(--rs-eye)}
.rs-hh-h{fill:var(--rs-shine)}
.rs-hh-l{fill:var(--rs-skin)}
.rs-hh-fl{fill:var(--rs-far)}
.rs-hh-i{fill:var(--rs-inner)}
.rs-hh-tg,.rs-hh-jaw,.rs-hh-ln{fill:none;stroke-linecap:round}
.rs-hh-v{stroke:var(--rs-hem)}
.rs-hh-jaw{stroke:var(--rs-hem);stroke-width:1.2}
.rs-hh-foam{fill:var(--rs-foam);stroke:var(--rs-hem);stroke-width:.7;transform:scale(0)}
.rs-hh-tg{stroke:var(--rs-tongue);stroke-width:2.8;transform:scaleX(0);transform-origin:42px 67px}
.rs-hh-ln{stroke:var(--rs-line);stroke-width:.9}
.rs-hh-s{transform:rotate(58deg)}
.rs-hh-dome{transform:translate(60px,62px) skewX(-12deg) scale(1.3,1.25)}
.rs-hh-skirt{transform:translate(69px,62px) rotate(0deg) scale(.98,.13)}
.rs-hh-cap{transform:translate(34px,49px) rotate(-8deg)}
.rs-hh-head,.rs-hh-nod{transform-origin:40px 62px}
.rs-hh-under{transform-origin:55px 80px}
.rs-hh-all{transform-origin:52px 82px}
.rs-hh-cone,.rs-hh-turn{transform-origin:29px 60px}
.rs-hh-yf,.rs-hh-af{transform:scaleX(0)}
.rs-hh-out,.rs-hh-b-anoint .rs-hh-in{display:none}
.rs-hh-b-anoint .rs-hh-out{display:inline}
.rs-hh-b-curl .rs-hh-all{animation:rs-hh-breathe calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-s{animation:rs-hh-up calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-dome{animation:rs-hh-dome calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-skirt{animation:rs-hh-skirt calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-cap{animation:rs-hh-brow calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-head{animation:rs-hh-tuck calc(4.8s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-curl .rs-hh-under{animation:rs-hh-under calc(4.8s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hh-breathe{37%,51%,65%{transform:scale(1)}44%,58%{transform:scale(1.025)}}
@keyframes rs-hh-up{14%,97%{transform:rotate(58deg)}25%,78%{transform:rotate(0deg)}}
@keyframes rs-hh-dome{14%,94%{transform:translate(60px,62px) skewX(-12deg) scale(1.3,1.25)}22%{transform:translate(59px,64px) skewX(-10deg) scale(1.26,1.22)}36%,74%{transform:translate(52px,51px) skewX(0) scale(1)}}
@keyframes rs-hh-skirt{14%,94%{transform:translate(69px,62px) rotate(0deg) scale(.98,.13)}22%{transform:translate(63px,63px) rotate(-9deg) scale(1.12,.3)}36%,74%{transform:translate(52px,51px) rotate(0deg) scale(1)}}
@keyframes rs-hh-brow{14%,94%{transform:translate(34px,49px) rotate(-8deg)}22%{transform:translate(29px,53px) rotate(-24deg)}36%,74%{transform:translate(43px,46px) rotate(-52deg)}}
@keyframes rs-hh-tuck{14%,94%{transform:none}22%{transform:translate(1px,4px) rotate(-16deg)}37%,63%{transform:translate(14px,-6px) rotate(-50deg) scale(.5)}69%,76%{transform:translate(9px,1.6px) rotate(-46deg) scale(.54)}}
@keyframes rs-hh-under{14%,94%{transform:none}22%{transform:translate(0px,1px) scale(1,.9)}36%,74%{transform:translate(-3px,-10px) scale(.4)}}
.rs-hh-b-anoint .rs-hh-cone{animation:rs-hh-cone calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-n{animation:rs-hh-nose calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-mz{animation:rs-hh-muz calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-ye{animation:rs-hh-ye calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-yf{animation:rs-hh-yf calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-ae{animation:rs-hh-ae calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-af{animation:rs-hh-af calc(4s / var(--rs-speed)) linear infinite}
.rs-hh-b-anoint .rs-hh-cap .rs-hh-s{animation:rs-hh-xa calc(4s / var(--rs-speed)) linear infinite}
@keyframes rs-hh-cone{18%,94%{transform:scaleX(1)}25%,87%{transform:scaleX(.7)}29%,83%{transform:scaleX(0)}34%,78%{transform:scaleX(-.7)}38%,74%{transform:scaleX(-.87)}}
@keyframes rs-hh-nose{18%,94%{transform:translateX(0px)}25%,87%{transform:translateX(7px)}29%,83%{transform:translateX(23px)}34%,78%{transform:translateX(40px)}38%,74%{transform:translateX(43px)}}
@keyframes rs-hh-muz{18%,94%{transform:translateX(0px)}25%,87%{transform:translateX(5px)}29%,83%{transform:translateX(17px)}34%,78%{transform:translateX(29px)}38%,74%{transform:translateX(32px)}}
@keyframes rs-hh-ye{18%,94%{transform:translateX(0px) scaleX(1)}25%,87%{transform:translateX(8px) scaleX(1)}29%,83%{transform:translateX(15px) scaleX(1)}34%,38%,74%,78%{transform:translateX(19px) scaleX(0)}}
@keyframes rs-hh-yf{18%,94%{transform:translateX(-3px) scaleX(0)}25%,87%{transform:translateX(-3px) scaleX(0)}29%,83%{transform:translateX(1px) scaleX(1)}34%,78%{transform:translateX(9px) scaleX(1)}38%,74%{transform:translateX(12px) scaleX(1)}}
@keyframes rs-hh-ae{18%,94%{transform:translateX(0px) scaleX(1)}25%,87%{transform:translateX(6px) scaleX(.85)}29%,83%{transform:translateX(8px) scaleX(.6)}34%,78%{transform:translateX(5px) scaleX(0)}38%,74%{transform:translateX(4px) scaleX(0)}}
@keyframes rs-hh-af{18%,94%{transform:translateX(-14px) scaleX(0)}25%,87%{transform:translateX(-19px) scaleX(0)}29%,83%{transform:translateX(-21px) scaleX(.6)}34%,78%{transform:translateX(-17px) scaleX(.8)}38%,74%{transform:translateX(-15px) scaleX(.9)}}
@keyframes rs-hh-xa{18%,94%{transform:rotate(58deg)}25%,87%{transform:rotate(30deg)}29%,83%{transform:rotate(0deg)}34%,78%{transform:rotate(-38deg)}38%,74%{transform:rotate(-48deg)}}
.rs-hh-b-anoint .rs-hh-turn{animation:rs-hh-turn calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-cap{animation:rs-hh-capa calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-dome{animation:rs-hh-bend calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-tg{animation:rs-hh-lick calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-f1{animation:rs-hh-fa calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-f2{animation:rs-hh-fb calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-anoint .rs-hh-f3{animation:rs-hh-fc calc(4s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-hh-turn{0%,94%,100%{transform:none}4%,10%{transform:translate(0px,4px) rotate(-10deg)}7%,13%{transform:translate(0px,3px) rotate(-6deg)}18%{transform:translate(0px,2px) rotate(-6deg)}38%{transform:translate(16px,-6px) rotate(6deg)}44%{transform:translate(18px,-7px) rotate(-1deg)}50%{transform:translate(17px,-7px) rotate(5deg)}56%{transform:translate(19px,-9px) rotate(-3deg)}62%{transform:translate(17px,-9px) rotate(4deg)}68%{transform:translate(16px,-11px) rotate(-5deg)}74%{transform:translate(16px,-7px) rotate(4deg)}}
@keyframes rs-hh-capa{18%,94%{transform:translate(34px,49px) rotate(-8deg)}38%,74%{transform:translate(24px,48.5px) rotate(-22deg)}}
@keyframes rs-hh-bend{18%,94%{transform:translate(60px,62px) skewX(-12deg) scale(1.3,1.25)}38%,74%{transform:translate(66px,61px) skewX(-6deg) scale(1.07,1.3)}}
@keyframes rs-hh-lick{38%,74%,50%,62%{transform:scaleX(0)}44%,56%,68%{transform:scaleX(1)}}
@keyframes rs-hh-fa{42%,90%{transform:scale(0)}48%,78%{transform:scale(1)}}
@keyframes rs-hh-fb{54%,92%{transform:scale(0)}60%,80%{transform:scale(1)}}
@keyframes rs-hh-fc{66%,94%{transform:scale(0)}72%,82%{transform:scale(1)}}
.rs-hh-b-forage .rs-hh-nod{animation:rs-hh-sniff calc(2.4s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-forage .rs-hh-n{animation:rs-hh-twitch calc(.6s / var(--rs-speed)) ease-in-out infinite}
.rs-hh-b-forage .rs-hh-leg{animation:rs-hh-step calc(.8s / var(--rs-speed)) linear infinite}
.rs-hh-b-forage .rs-hh-g2{animation-delay:calc(-.4s / var(--rs-speed))}
@keyframes rs-hh-sniff{0%,100%{transform:translate(0px,2px) rotate(-8deg)}30%{transform:translate(-1px,3.6px) rotate(-13deg)}60%{transform:translate(0px,1px) rotate(-4deg)}80%{transform:translate(-1px,3px) rotate(-10deg)}}
@keyframes rs-hh-twitch{0%,50%,100%{transform:translateY(0px)}25%{transform:translateY(-.7px)}75%{transform:translateY(.4px)}}
@keyframes rs-hh-step{0%,100%{transform:translate(-3.6px,0px)}60%{transform:translate(3.6px,0px)}70%{transform:translate(2.6px,-2.4px)}88%{transform:translate(-2.8px,-2.4px)}}
`;
/**
 * A row of `n` spines on a circle around the origin, `step` degrees apart. Each turns around its root, and
 * none stands exactly like the one beside it. `inner`: over the mantle, not on its edge.
 */
function Row(props: {
  from: number;
  step: number;
  n: number;
  r: number;
  inner?: boolean;
  back?: boolean;
}) {
  return Array.from({ length: props.n }, (_, i) => {
    const angle = props.from + i * props.step;
    const patched = props.back && angle > 14 && angle < 80;
    return (
      <g
        key={i}
        transform={"rotate(" + (angle + ((i * 5) % 7) - 3) + ")translate(0 -" + props.r + ")"}
      >
        <g className="rs-hh-s">
          <path className={props.inner ? "rs-hh-q" : "rs-hh-t"} d="M-.9 -4L0 -8.8L.9 -4Z" />
          <path
            className={patched ? "rs-hh-d rs-hh-p" : "rs-hh-d"}
            d="M-1.5 1L-.72 -4.6H.72L1.5 1Z"
          />
        </g>
      </g>
    );
  });
}

// Facing left. The far eye and the far ear are hidden until the head turns.
const HEAD = (
  <>
    <path className="rs-hh-tg" d="M42 67Q51 69.6 57.4 64.6" />
    <ellipse className="rs-hh-w" cx="29" cy="59.5" rx="14.5" ry="15" />
    <path
      className="rs-hh-w rs-hh-v rs-hh-cone"
      d="M29 44.5C22 45 19 50 15 55C12 59 9 62 6 63C3 65 4 69 8 70C14 71.5 19 74.5 29 74.5Z"
    />
    <ellipse className="rs-hh-c" cx="29" cy="59.5" rx="14.5" ry="15" />
    <path className="rs-hh-jaw" d="M43 62C42 69 36.6 73.8 30 74.2" />
    <ellipse className="rs-hh-z rs-hh-mz" cx="12" cy="65.4" rx="4.4" ry="5.2" />
    <g className="rs-hh-cone">
      <path
        className="rs-hh-z"
        d="M14 56.5C11.5 60 9 62 6 63C3 65 4 69 8 70L13 71C17 68 17 60 14 56.5Z"
      />
      <path className="rs-hh-ln" d="M8.4 69.2C11 69.6 14 69.6 16.4 67.6" />
    </g>
    <ellipse className="rs-hh-n" cx="5.8" cy="64.4" rx="3.2" ry="2.7" />
    <g transform="translate(20.8 58)">
      <g className="rs-hh-ye">
        <circle className="rs-hh-e" r="3.1" />
        <circle className="rs-hh-h" cx="-1" cy="-1.1" r="1" />
      </g>
      <g className="rs-hh-yf">
        <circle className="rs-hh-e" r="3.1" />
        <circle className="rs-hh-h" cx="-1" cy="-1.1" r="1" />
      </g>
    </g>
    <g transform="translate(35.4 55.5)">
      <g className="rs-hh-af">
        <ellipse className="rs-hh-ear" rx="4.8" ry="5.8" />
        <ellipse className="rs-hh-i" cx="-.6" cy="1.1" rx="3.5" ry="4.6" />
      </g>
      <g className="rs-hh-ae">
        <ellipse className="rs-hh-ear" rx="4.8" ry="5.8" />
        <ellipse className="rs-hh-i" cx=".6" cy="1.1" rx="3.5" ry="4.6" />
      </g>
    </g>
  </>
);
// The spines on the crown of the head.
const CAP = (
  <g className="rs-hh-cap">
    <g transform="translate(0 9)">
      <Row from={-46} step={13} n={7} r={14} />
      <path
        className="rs-hh-m"
        d="M-12 -5C-13 -12 -6 -16 1 -16C9 -16 13 -11 13 -5C10 -4 7 -7.6 4 -9.2C0 -11 -8 -9 -12 -5Z"
      />
      <Row inner from={-54} step={18} n={6} r={10.6} />
    </g>
  </g>
);
const ART = (
  <g className="rs-hh-all">
    <g className="rs-hh-under">
      <path className="rs-hh-l" d="M90 65C94 64 96.4 66 95.6 68.4C95 70 92 70.4 90 70Z" />
      <path
        className="rs-hh-fl rs-hh-leg rs-hh-g2"
        d="M34 70H40V78.6Q40 82 37 82H30C27 82 27 78.6 31 78.4Q34 78 34 76Z"
      />
      <path
        className="rs-hh-fl rs-hh-leg"
        d="M71 70H77.6V78.6Q77.6 82 75 82H67C64 82 64 78.6 68 78.4Q71 78 71 76Z"
      />
      <g className="rs-hh-leg">
        <path
          className="rs-hh-l"
          d="M44 70H50.4V78.6Q50.4 82 47.4 82H40C37 82 37 78.6 41 78.4Q44 78 44 76Z"
        />
        <path className="rs-hh-ln" d="M39.6 81.2V80M41.6 81.2V79.8M43.6 81.2V79.8M45.6 81.2V80" />
      </g>
      <g className="rs-hh-leg rs-hh-g2">
        <path
          className="rs-hh-l"
          d="M81.6 70H88.6V78Q88.6 82 85.4 82H76C73 82 73 78.6 77 78.4Q81 78 81.6 76Z"
        />
        <path className="rs-hh-ln" d="M75.8 81.2V80M78 81.2V79.8M80.2 81.2V80" />
      </g>
      <path
        className="rs-hh-w"
        d="M24 62C24 54 40 50 60 52C82 52 93 56 92.4 65C92 71 90 76 84 77C79 77.8 77 76 73 76.4C66 77.4 58 77.6 52 76.6C48 76 44 78.4 39 77C30 76.4 24 71 24 62Z"
      />
    </g>
    <g className="rs-hh-dome">
      <Row back from={-86} step={11} n={17} r={23} />
      <path className="rs-hh-m" d="M-25 2C-25 -33.3 25 -33.3 25 2Z" />
      <path
        className="rs-hh-pb"
        d="M3 -9C3 -16 10 -23 15 -20C21 -16 24 -9 24.6 -3C20 -1 7 -1 3 -9Z"
      />
      <Row back inner from={-78} step={15} n={12} r={17} />
      <Row back inner from={-74} step={19} n={9} r={11} />
      <Row back inner from={-60} step={30} n={5} r={5} />
    </g>
    <g className="rs-hh-in rs-hh-nod">
      <g className="rs-hh-head">{HEAD}</g>
    </g>
    <g className="rs-hh-skirt">
      <g transform="scale(-1 1)">
        <Row from={92} step={11} n={17} r={23} />
        <path className="rs-hh-m" d="M-25 -2C-25 33.3 25 33.3 25 -2Z" />
        <Row inner from={98} step={15} n={12} r={17} />
        <Row inner from={106} step={19} n={9} r={11} />
        <Row inner from={120} step={30} n={5} r={5} />
      </g>
    </g>
    <g className="rs-hh-in rs-hh-nod">{CAP}</g>
    <g transform="translate(76 56)">
      <circle className="rs-hh-foam rs-hh-f1" r="2.2" />
    </g>
    <g transform="translate(79 51)">
      <circle className="rs-hh-foam rs-hh-f2" r="1.8" />
    </g>
    <g transform="translate(73 49)">
      <circle className="rs-hh-foam rs-hh-f3" r="2.4" />
    </g>
    <g className="rs-hh-out rs-hh-turn">
      {HEAD}
      {CAP}
    </g>
  </g>
);
/**
 * Four-toed hedgehog spinner. You can pick a behavior (rolling up / self-anointing / foraging) and a morph
 * (salt & pepper / cinnamon / albino / pinto).
 */
export function HedgehogSpinner(props: AnimalSpinnerProps<HedgehogMorph, HedgehogBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="hedgehog"
      prefix="hh"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
