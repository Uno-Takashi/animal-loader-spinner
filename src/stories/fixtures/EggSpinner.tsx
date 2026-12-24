import { SpinnerFrame } from "../../core/SpinnerFrame.js";
import type { Palette, ReptileSpinnerProps } from "../../core/types.js";

// Sample artwork (a reptile egg). Not published. Used to check and to show the common props
// independently of any species (in the tests and in the catalog's "Common props" stories). Its
// morphs and behaviors are made up too, to check the mechanism.

export const EGG_MORPHS = ["cream", "plain", "green"] as const;
export const EGG_BEHAVIORS = ["wobble", "hop"] as const;
export type EggMorph = (typeof EGG_MORPHS)[number];
export type EggBehavior = (typeof EGG_BEHAVIORS)[number];

const PALETTE: Palette<"shell" | "speck" | "shade"> = {
  color: { shell: "#f3ead7", speck: "#b89a6a", shade: "#d9c9a6" },
  mono: { shell: "ink", speck: "paper", shade: "ink" },
  primary: "shell",
  secondary: "speck",
  morphs: {
    // An egg without specks: the specks point at the shell token (not its hex again), so they stay
    // hidden when the `color` prop replaces the shell.
    plain: { color: { speck: "var(--rs-shell)" }, mono: { speck: "ink" } },
    green: { color: { shell: "#cfe8d5", speck: "#2d6a4f", shade: "#a9d3b6" } },
  },
};

const CSS = `
.rs-egg-body{transform-origin:50px 88px}
.rs-egg-b-wobble .rs-egg-body{animation:rs-egg-wobble calc(1.6s / var(--rs-speed)) ease-in-out infinite}
.rs-egg-b-hop .rs-egg-body{animation:rs-egg-hop calc(1.2s / var(--rs-speed)) ease-in-out infinite}
.rs-egg-shell{fill:var(--rs-shell)}
.rs-egg-shade{fill:var(--rs-shade)}
.rs-egg-speck{fill:var(--rs-speck)}
@keyframes rs-egg-wobble{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
@keyframes rs-egg-hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
`;

const ART = (
  <g className="rs-egg-body">
    <path
      className="rs-egg-shell"
      d="M50 12C68 12 80 38 80 58C80 76 67 88 50 88C33 88 20 76 20 58C20 38 32 12 50 12Z"
    />
    <path
      className="rs-egg-shade"
      d="M72 34C77 42 80 50 80 58C80 76 67 88 50 88C41 88 33 85 28 79C52 82 70 64 72 34Z"
    />
    <circle className="rs-egg-speck" cx="42" cy="36" r="3" />
    <circle className="rs-egg-speck" cx="58" cy="50" r="2.4" />
    <circle className="rs-egg-speck" cx="38" cy="60" r="2" />
    <circle className="rs-egg-speck" cx="54" cy="72" r="2.6" />
  </g>
);

export function EggSpinner(props: ReptileSpinnerProps<EggMorph, EggBehavior>) {
  return (
    <SpinnerFrame
      {...props}
      species="egg"
      prefix="egg"
      morphs={EGG_MORPHS}
      behaviors={EGG_BEHAVIORS}
      palette={PALETTE}
      css={CSS}
    >
      {ART}
    </SpinnerFrame>
  );
}
