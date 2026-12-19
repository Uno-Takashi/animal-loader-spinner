import { describe, expect, it } from "vitest";
import { BASE_CSS } from "../src/core/baseCss";

// 動きを減らす設定（FR-016）: 絵の各部の動きを止め、ゆるやかな明暗の変化だけを残す。

describe("全種共通の CSS", () => {
  const reduced = BASE_CSS.slice(BASE_CSS.indexOf("@media (prefers-reduced-motion:reduce)"));

  it("動きを減らす設定の規則がある", () => {
    expect(BASE_CSS).toContain("@media (prefers-reduced-motion:reduce)");
  });

  it("絵の各部のアニメーションを止める", () => {
    expect(reduced).toContain(".rs-svg *{animation:none!important}");
    expect(reduced.indexOf(".rs-svg *{animation:none")).toBeGreaterThan(0);
  });

  it("全体の明暗の変化だけを残す（2 秒以上の周期で、消えきらない）", () => {
    expect(reduced).toContain(".rs-svg{animation:rs-pulse 2.4s ease-in-out infinite}");
    expect(BASE_CSS).toContain("@keyframes rs-pulse{0%,100%{opacity:1}50%{opacity:.55}}");
  });

  it("HTML として解釈される位置に入るので、不等号とアンパサンドを含まない", () => {
    expect(BASE_CSS).not.toMatch(/[<>&]/);
  });
});
