/**
 * 全種共通の CSS。種ごとの CSS の前に、同じ `<style>` に入る。
 *
 * 動きを減らす設定では、絵の各部のアニメーションを止め（アニメーション無しの絵 = 種ごとの仕様が定める
 * 「止まったときの姿勢」になる）、表示中であることは全体のゆるやかな明暗の変化だけで示す。
 *
 * HTML として解釈される位置（SVG の中の style）に入るので、不等号とアンパサンドを書かない。
 */
export const BASE_CSS = [
  ".rs-svg{display:block}",
  "@keyframes rs-pulse{0%,100%{opacity:1}50%{opacity:.55}}",
  "@media (prefers-reduced-motion:reduce){",
  ".rs-svg *{animation:none!important}",
  ".rs-svg{animation:rs-pulse 2.4s ease-in-out infinite}",
  "}",
].join("");
