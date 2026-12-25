import { SpinnerFrame } from "../core/SpinnerFrame.js";
import type { AnimalSpinnerProps, Palette, SpeciesInfo } from "../core/types.js";

export type { AnimalSpinnerProps } from "../core/types.js";

// Ezo flying squirrel (Pteromys volans orii, the subspecies of Hokkaido). Spec: specs/042-ezo-flying-squirrel/spec.md
//
// Seen from the front. Gliding, it is seen from below, as people see it in the forest: the white underside
// of the spread membrane, the round face with its large black eyes, four hands and feet, and the flat tail.
// Behaviors: glide (it sways from side to side, and the tail steers) / nibble (it sits on a branch and
// eats a catkin that it holds in its hands) / peek (it looks out of its hole in a trunk).
// Morphs: the two coats of the year, winter and summer.

/** Species metadata. */
export const EZO_FLYING_SQUIRREL_INFO = {
  id: "ezo-flying-squirrel",
  group: "mammals",
  nameJa: "エゾモモンガ",
  nameEn: "Ezo flying squirrel",
  scientificName: "Pteromys volans",
  behaviors: [
    {
      id: "glide",
      nameJa: "滑空する",
      nameEn: "Glide",
      descriptionJa:
        "前足と後ろ足のあいだの飛膜をいっぱいに広げて、木の高いところから別の木へ滑空する。平たい尾が舵になる。",
      descriptionEn:
        "Spreads the membrane between its fore and hind legs and glides from high in one tree to another. The flat tail is its rudder.",
      cycleSeconds: 4,
    },
    {
      id: "nibble",
      nameJa: "手に持って食べる",
      nameEn: "Nibble",
      descriptionJa: "枝の上で、木の花穂などを両手で持って食べる。",
      descriptionEn:
        "Holds food, such as the catkin of a tree, in both hands and eats it on a branch.",
      cycleSeconds: 3,
    },
    {
      id: "peek",
      nameJa: "巣穴から顔を出す",
      nameEn: "Peek out",
      descriptionJa: "木の穴の巣から出る前に、顔を出してまわりをうかがう。",
      descriptionEn: "Puts its face out of its hole in a tree and looks around before it leaves.",
      cycleSeconds: 5,
    },
  ],
  morphs: [
    { id: "winter", nameJa: "冬毛", nameEn: "Winter coat" },
    { id: "summer", nameJa: "夏毛", nameEn: "Summer coat" },
  ],
  spec: "042-ezo-flying-squirrel",
} as const satisfies SpeciesInfo;

/** Available morphs. */
export type EzoFlyingSquirrelMorph = (typeof EZO_FLYING_SQUIRREL_INFO)["morphs"][number]["id"];
/** Available behaviors. */
export type EzoFlyingSquirrelBehavior =
  (typeof EZO_FLYING_SQUIRREL_INFO)["behaviors"][number]["id"];

// Keep just the IDs separately (if the component referenced the metadata, even the descriptions
// would end up in the consumer's bundle).
const MORPHS = ["winter", "summer"] as const;
const BEHAVIORS = ["glide", "nibble", "peek"] as const;

// web: the membrane and chest: the belly of the sitting animal, which is cut out in mono. dark: the inside of
// the ears. mouth: the inside of the mouth, seen when it bites. fold: the edge of the torso in flight, and the folded membrane along the flank at rest.
// gap: parts the hands and the catkin from what lies under them in mono.
const PALETTE: Palette<
  | "body"
  | "belly"
  | "web"
  | "chest"
  | "dark"
  | "eye"
  | "glint"
  | "pink"
  | "mouth"
  | "line"
  | "fold"
  | "whisker"
  | "bark"
  | "groove"
  | "hole"
  | "food"
  | "gap"
> = {
  color: {
    body: "#a79c90",
    belly: "#fbf8f2",
    web: "#e6dfd5",
    chest: "var(--rs-belly)",
    dark: "#857a6e",
    eye: "#1d1916",
    glint: "#ffffff",
    pink: "#dda79a",
    mouth: "#b9655c",
    line: "#8a7c70",
    fold: "#d3c9bc",
    whisker: "#9b9187",
    bark: "#8b6a4f",
    groove: "#6d513b",
    hole: "#35261d",
    food: "#a67c35",
    gap: "transparent",
  },
  mono: {
    body: "ink",
    belly: "ink",
    web: "ink",
    chest: "paper",
    dark: "paper",
    eye: "paper",
    glint: "paper",
    pink: "ink",
    mouth: "paper",
    line: "paper",
    fold: "paper",
    whisker: "ink",
    bark: "ink",
    groove: "paper",
    hole: "paper",
    food: "ink",
    gap: "paper",
  },
  primary: "body",
  secondary: "belly",
  morphs: {
    summer: {
      color: {
        body: "#b08a63",
        belly: "#fbf5e9",
        web: "#ecdfca",
        dark: "#8a6746",
        line: "#94704e",
        fold: "#d9c6a9",
      },
    },
  },
};

// The head is one drawing, placed in each of three pictures (in flight, on the branch, in the hole); the behavior
// shows one of them. In flight the whole animal sways, and hangs level in the middle. The head turns back a part
// of the way, and the tail swings against the body and a little later. Each half of the membrane is drawn
// in on the side that is down, half a cycle apart.
// On the branch the mouth opens for every bite, and chews in the pause.
// In the hole the animal ducks behind the rim until only the ears and the crown show, looks over it with its eyes, and
// comes up. The hands leave the rim before the face goes and are laid on it after the face has come up. They are drawn
// twice, in the same place all the time: behind the trunk, and over it. The one over the trunk is shown only while the
// hands reach out of the hole; it goes when they are wholly inside, where both look the same.
const CSS = `
.rs-ef-f{fill:var(--rs-body)}
.rs-ef-web{fill:var(--rs-web);stroke:var(--rs-body);stroke-width:3}
.rs-ef-w{fill:var(--rs-belly)}
.rs-ef-ch{fill:var(--rs-chest)}
.rs-ef-limb,.rs-ef-arm,.rs-ef-toe,.rs-ef-hem,.rs-ef-ln,.rs-ef-hr,.rs-ef-fold,.rs-ef-gr{fill:none;stroke-linecap:round;stroke-linejoin:round}
.rs-ef-limb{stroke:var(--rs-belly);stroke-width:7}
.rs-ef-arm{stroke:var(--rs-body);stroke-width:8}
.rs-ef-toe{stroke:var(--rs-pink);stroke-width:2.2}
.rs-ef-hem{stroke:var(--rs-gap);stroke-width:4}
.rs-ef-pk{fill:var(--rs-pink)}
.rs-ef-ln{stroke:var(--rs-line);stroke-width:1.2}
.rs-ef-hr{stroke:var(--rs-whisker);stroke-width:.8}
.rs-ef-fold{stroke:var(--rs-fold);stroke-width:1.6}
.rs-ef-jaw{fill:var(--rs-mouth);transform:scaleY(0);transform-origin:50px 37px}
.rs-ef-in{fill:var(--rs-dark)}
.rs-ef-eye{fill:var(--rs-eye)}
.rs-ef-gl{fill:var(--rs-glint)}
.rs-ef-gr{stroke:var(--rs-groove);stroke-width:1.8}
.rs-ef-bark{fill:var(--rs-bark)}
.rs-ef-food .rs-ef-gr{stroke-width:1.1}
.rs-ef-hole{fill:var(--rs-hole)}
.rs-ef-food{fill:var(--rs-food);stroke:var(--rs-gap);stroke-width:1.6;transform-origin:50px 48px}
.rs-ef-me{transform-origin:50px 60px}
.rs-ef-sit,.rs-ef-den{display:none}
.rs-ef-b-nibble .rs-ef-sit,.rs-ef-b-peek .rs-ef-den{display:inline}
.rs-ef-b-nibble .rs-ef-fly,.rs-ef-b-peek .rs-ef-fly{display:none}
.rs-ef-sway,.rs-ef-half{transform-origin:50px 48px}
.rs-ef-tail{transform-origin:50px 71px}
.rs-ef-face{transform-origin:50px 40px}
.rs-ef-lids{transform-origin:50px 28px}
.rs-ef-paw{transform-origin:34px 71px}
.rs-ef-b-glide .rs-ef-sway{animation:rs-ef-sway calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-bob{animation:rs-ef-bob calc(2s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-tail{animation:rs-ef-steer calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.7s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-face{animation:rs-ef-level calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-half{animation:rs-ef-trim calc(4s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-1s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-r .rs-ef-half{animation-delay:calc(-3s / var(--rs-speed))}
.rs-ef-b-glide .rs-ef-lids{animation:rs-ef-blink calc(4s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-glide .rs-ef-gl{animation:rs-ef-glint calc(4s / var(--rs-speed)) linear infinite}
.rs-ef-b-nibble .rs-ef-gl{animation:rs-ef-glint calc(3s / var(--rs-speed)) linear infinite}
.rs-ef-b-peek .rs-ef-gl{animation:rs-ef-glint calc(5s / var(--rs-speed)) linear infinite}
.rs-ef-b-nibble .rs-ef-bite{animation:rs-ef-bite calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-nibble .rs-ef-food{animation:rs-ef-turn calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-nibble .rs-ef-jaw{animation:rs-ef-chew calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-nibble .rs-ef-face{animation:rs-ef-nod calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-nibble .rs-ef-lids{animation:rs-ef-blink calc(3s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-me{animation:rs-ef-out calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-face{animation:rs-ef-tilt calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-look{animation:rs-ef-look calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-tuck{animation:rs-ef-tuck calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-paw{animation:rs-ef-grip calc(5s / var(--rs-speed)) ease-in-out infinite}
.rs-ef-b-peek .rs-ef-over{animation:rs-ef-over calc(5s / var(--rs-speed)) linear infinite}
.rs-ef-b-peek .rs-ef-lids{animation:rs-ef-blink calc(5s / var(--rs-speed)) ease-in-out infinite}
@keyframes rs-ef-sway{0%,100%{transform:translateX(3.5px) rotate(9deg)}50%{transform:translateX(-3.5px) rotate(-9deg)}}
@keyframes rs-ef-bob{0%,100%{transform:translateY(-1.5px)}50%{transform:translateY(1px)}}
@keyframes rs-ef-steer{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(11deg)}}
@keyframes rs-ef-level{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes rs-ef-trim{0%,100%{transform:scale(1)}25%,75%{transform:scale(1.03,1)}50%{transform:scale(.93,.98)}}
@keyframes rs-ef-blink{0%,57%,63%,100%{transform:scaleY(1)}60%{transform:scaleY(.1)}}
@keyframes rs-ef-glint{0%,57%,63%,100%{opacity:1}58.5%,61.5%{opacity:0}}
@keyframes rs-ef-bite{0%,10%,20%,30%,40%,50%,100%{transform:translateY(2.4px)}5%,15%,25%,35%,45%{transform:translateY(0)}58%,88%{transform:translateY(5px)}}
@keyframes rs-ef-chew{0%,10%,20%,30%,40%,50%,64%,70%,76%,82%,100%{transform:scaleY(0)}3.5%,13.5%,23.5%,33.5%,43.5%{transform:scaleY(1)}6.5%,16.5%,26.5%,36.5%,46.5%{transform:scaleY(.6)}67%,73%,79%{transform:scaleY(.4)}}
@keyframes rs-ef-turn{0%,18%{transform:rotate(-8deg)}28%,60%{transform:rotate(10deg)}84%,100%{transform:rotate(-8deg)}}
@keyframes rs-ef-nod{0%,10%,20%,30%,40%,50%,100%{transform:translateY(0) rotate(0deg)}5%,15%,25%,35%,45%{transform:translateY(1px) rotate(0deg)}62%,82%{transform:translateY(-1px) rotate(-5deg)}}
@keyframes rs-ef-out{0%,62%,91%,100%{transform:translateY(0) scale(1)}70%,75%{transform:translateY(33px) scale(.9)}80%,85%{transform:translateY(19px) scale(.9)}}
@keyframes rs-ef-tuck{0%,62%,91%,100%{transform:translateY(0)}70%,85%{transform:translateY(18px)}}
@keyframes rs-ef-tilt{0%,10%,56%,100%{transform:rotate(0deg)}17%,28%{transform:rotate(-5deg)}37%,48%{transform:rotate(5deg)}}
@keyframes rs-ef-look{0%,10%,56%,100%{transform:translateX(0)}17%,28%{transform:translateX(-2.6px)}37%,48%{transform:translateX(2.6px)}}
@keyframes rs-ef-grip{0%,57%,99%,100%{transform:translate(0,0) scaleY(1)}62%,94%{transform:translate(6px,-6px) scaleY(.6)}68%,88%{transform:translate(6px,16px) scaleY(.6)}}
@keyframes rs-ef-over{0%,62%,94%,100%{opacity:1}62.01%,93.99%{opacity:0}}
`;

const HEAD = (
  <g className="rs-ef-face">
    <g transform="rotate(-24 37 16)">
      <ellipse className="rs-ef-f" cx="37" cy="15" rx="4.6" ry="5.6" />
      <ellipse className="rs-ef-in" cx="37" cy="15.6" rx="2.5" ry="3.5" />
    </g>
    <g transform="rotate(24 63 16)">
      <ellipse className="rs-ef-f" cx="63" cy="15" rx="4.6" ry="5.6" />
      <ellipse className="rs-ef-in" cx="63" cy="15.6" rx="2.5" ry="3.5" />
    </g>
    <path
      className="rs-ef-f"
      d="M50 12.6C61 12.6 69 19 69 28.6C69 38 61 43.4 50 43.4C39 43.4 31 38 31 28.6C31 19 39 12.6 50 12.6Z"
    />
    <g className="rs-ef-look">
      <path
        className="rs-ef-w"
        d="M32.8 30C37 37 44 35.6 46.8 30.6C48 28.4 52 28.4 53.2 30.6C56 35.6 63 37 67.2 30C66.6 37.4 59.6 41.8 50 41.8C40.4 41.8 33.4 37.4 32.8 30Z"
      />
      <g className="rs-ef-lids">
        <ellipse className="rs-ef-eye" cx="40" cy="28" rx="5.1" ry="5.5" />
        <ellipse className="rs-ef-eye" cx="60" cy="28" rx="5.1" ry="5.5" />
        <circle className="rs-ef-gl" cx="41.4" cy="26" r="1.5" />
        <circle className="rs-ef-gl" cx="61.4" cy="26" r="1.5" />
      </g>
      <path className="rs-ef-hr" d="M37 36L22 34M37.4 38L23 40.4M63 36L78 34M62.6 38L77 40.4" />
      <path
        className="rs-ef-pk"
        d="M47.8 32.4Q50 31.2 52.2 32.4Q51.6 34.6 50 35Q48.4 34.6 47.8 32.4Z"
      />
      <path
        className="rs-ef-jaw"
        d="M45.8 36.8Q50 36 54.2 36.8Q53.6 41.4 50 41.4Q46.4 41.4 45.8 36.8Z"
      />
      <path className="rs-ef-ln" d="M50 35V36.2M46.8 36.6Q48.6 38.6 50 36.4Q51.4 38.6 53.2 36.6" />
    </g>
  </g>
);

// The left half of the spread membrane with its arm, hand, leg and foot.
const HALF = (
  <g className="rs-ef-half">
    <path className="rs-ef-toe" d="M18 28L11.6 23.4M18 28L13.6 20M18 28L17 18.6M18 28L20.4 19.6" />
    <path
      className="rs-ef-toe"
      d="M20 68L11.6 69.4M20 68L11.4 73M20 68L13.4 76.4M20 68L16.8 78.6M20 68L20.8 78.6"
    />
    <path
      className="rs-ef-web"
      d="M50 34H40C33 31 27 27.6 20 26C14 24.8 6.6 28 5 34C4.2 37.6 7.4 38.6 9.4 41C16 48 19 55 17.6 64C17.2 68.4 19.6 70.6 24 70.6C32 69.6 40 70.6 44.6 76H50.8"
    />
    <path className="rs-ef-limb" d="M42 40L20 31M44 64L23 65.8" />
    <path className="rs-ef-fold" d="M33.2 44.6C31 50 31.2 55.4 33.4 60.4" />
  </g>
);

// The left hand on the rim of the hole, with the wrist.
const PAW = (
  <g className="rs-ef-paw">
    <path className="rs-ef-arm" d="M35 69L34.8 70" />
    <path className="rs-ef-hem" d="M34 71L29 77M34 71L32.6 80M34 71L36.4 80M34 71L40 77.6" />
    <path className="rs-ef-toe" d="M34 71L29 77M34 71L32.6 80M34 71L36.4 80M34 71L40 77.6" />
  </g>
);
const PAWS = (
  <>
    {PAW}
    <g transform="matrix(-1 0 0 1 100 0)">{PAW}</g>
  </>
);

const ART = (
  <>
    <g className="rs-ef-fly" transform="translate(2.7 1.6) scale(.95)">
      <g className="rs-ef-bob">
        <g className="rs-ef-sway">
          <g className="rs-ef-tail">
            <path className="rs-ef-f" d="M45.6 69C41.6 80 41 97 50 99C59 97 58.4 80 54.4 69Z" />
            <path className="rs-ef-ln" d="M50 80V92" />
          </g>
          {HALF}
          <g className="rs-ef-r" transform="matrix(-1 0 0 1 100 0)">
            {HALF}
          </g>
          <ellipse className="rs-ef-w" cx="50" cy="53.4" rx="14" ry="21.2" />
          {HEAD}
          <path className="rs-ef-fold" d="M42 45Q50 48 58 45" />
        </g>
      </g>
    </g>

    <g className="rs-ef-sit">
      <path
        className="rs-ef-f"
        d="M62 84C80 84 90 72 89 54C88.6 46 84 40 80 38C76 40 74.6 46 76 54C77 62 74 70 62 74Z"
      />
      <path className="rs-ef-fold" d="M81.6 48C83.4 58 81 68 76 74" />
      <rect className="rs-ef-bark" x="4" y="84" width="92" height="9" rx="4.5" />
      <path
        className="rs-ef-f"
        d="M50 38C66 38 78 50 78 67C78 81 67 88 50 88C33 88 22 81 22 67C22 50 34 38 50 38Z"
      />
      <path
        className="rs-ef-ch"
        d="M50 46C61 46 68 56 68 68C68 80 61 86 50 86C39 86 32 80 32 68C32 56 39 46 50 46Z"
      />
      <path className="rs-ef-fold" d="M26.6 64C25.4 72 28 78 33 81M73.4 64C74.6 72 72 78 67 81" />
      <path
        className="rs-ef-toe"
        d="M36 83L29 88.6M36 83L32 90.6M36 83L35.8 91.4M36 83L39.6 90.8M36 83L42.6 89M64 83L71 88.6M64 83L68 90.6M64 83L64.2 91.4M64 83L60.4 90.8M64 83L57.4 89"
      />
      <g transform="translate(-7.5 -3) scale(1.15)">{HEAD}</g>
      <g className="rs-ef-bite">
        <path className="rs-ef-arm" d="M33 57L37 64L42 57M67 57L63 64L58 57" />
        <g className="rs-ef-food">
          <path d="M50 41.4C53.4 41.4 54 45 54 51C54 60 53 66 50 66C47 66 46 60 46 51C46 45 46.6 41.4 50 41.4Z" />
          <path className="rs-ef-gr" d="M48 45.2L52 46.6M48 48.6L52 50M48.6 62L51.4 63" />
        </g>
        <path
          className="rs-ef-hem"
          d="M42 55L47.4 52.4M42 55L48.6 55M42 55L48.2 57.6M42 55L46.6 60M58 55L52.6 52.4M58 55L51.4 55M58 55L51.8 57.6M58 55L53.4 60"
        />
        <path
          className="rs-ef-toe"
          d="M42 55L47.4 52.4M42 55L48.6 55M42 55L48.2 57.6M42 55L46.6 60M58 55L52.6 52.4M58 55L51.4 55M58 55L51.8 57.6M58 55L53.4 60"
        />
      </g>
    </g>

    <g className="rs-ef-den">
      <circle className="rs-ef-hole" cx="50" cy="47" r="29.6" />
      <g className="rs-ef-tuck">
        <path className="rs-ef-f" d="M28 78C28 64 38 58 50 58S72 64 72 78Z" />
        <path className="rs-ef-w" d="M35 78C35 67 42 62 50 62S65 67 65 78Z" />
      </g>
      {PAWS}
      <g className="rs-ef-me">
        <g transform="translate(-7.5 13) scale(1.15)">{HEAD}</g>
      </g>
      <path
        className="rs-ef-bark"
        fillRule="evenodd"
        d="M14 3H86Q89 3 89 6C89 20 86 26 87 38C88 54 91 64 90 94Q90 97 87 97H13Q10 97 10 94C9 80 13 68 12 54C11 40 10 26 11 6Q11 3 14 3ZM50 18A29 29 0 0 0 50 76A29 29 0 0 0 50 18Z"
      />
      <circle className="rs-ef-gr" cx="50" cy="47" r="29.4" />
      <path className="rs-ef-gr" d="M17 14V30M83 66V86M22 80V90M77 9V16" />
      <g className="rs-ef-over">{PAWS}</g>
    </g>
  </>
);

/**
 * Ezo flying squirrel spinner. You can pick a behavior (glide / nibble / peek) and a coat (winter /
 * summer).
 */
export function EzoFlyingSquirrelSpinner(
  props: AnimalSpinnerProps<EzoFlyingSquirrelMorph, EzoFlyingSquirrelBehavior>,
) {
  return (
    <SpinnerFrame
      {...props}
      species="ezo-flying-squirrel"
      prefix="ef"
      morphs={MORPHS}
      behaviors={BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
