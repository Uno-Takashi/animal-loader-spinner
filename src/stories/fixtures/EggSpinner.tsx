import { SpinnerFrame } from "../../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps } from "../../core/types";

// 見本の絵（爬虫類の卵）。公開しない。共通の指定を、種に依らずに確かめる · 見せるために使う
// （テストと、カタログの「共通の指定」の story）。

const PALETTE: Palette<"shell" | "speck" | "shade"> = {
  color: { shell: "#f3ead7", speck: "#b89a6a", shade: "#d9c9a6" },
  mono: { shell: "ink", speck: "paper", shade: "ink" },
  primary: "shell",
  secondary: "speck",
};

const CSS = [
  ".rs-egg-body{transform-origin:50px 88px;animation:rs-egg-wobble calc(1.6s / var(--rs-speed)) ease-in-out infinite}",
  ".rs-egg-shell{fill:var(--rs-shell)}",
  ".rs-egg-shade{fill:var(--rs-shade)}",
  ".rs-egg-speck{fill:var(--rs-speck)}",
  "@keyframes rs-egg-wobble{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}",
].join("");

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

export function EggSpinner(props: ReptileSpinnerProps) {
  return (
    <SpinnerFrame {...props} species="egg" palette={PALETTE} css={CSS}>
      {ART}
    </SpinnerFrame>
  );
}
