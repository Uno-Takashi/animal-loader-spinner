import { describe, expect, it } from "vitest";
import { BASE_CSS } from "../src/core/baseCss";

// Reduced motion (FR-016): stops the motion of each part of the artwork and keeps only a gentle
// change in brightness.

describe("CSS shared by all species", () => {
  const reduced = BASE_CSS.slice(BASE_CSS.indexOf("@media (prefers-reduced-motion:reduce)"));

  it("has a rule for reduced motion", () => {
    expect(BASE_CSS).toContain("@media (prefers-reduced-motion:reduce)");
  });

  it("stops the animation of each part of the artwork", () => {
    expect(reduced).toContain(".rs-svg *{animation:none!important}");
    expect(reduced.indexOf(".rs-svg *{animation:none")).toBeGreaterThan(0);
  });

  it("keeps only the overall change in brightness (a cycle of 2 seconds or more, never fading out fully)", () => {
    expect(reduced).toContain(".rs-svg{animation:rs-pulse 2.4s ease-in-out infinite}");
    expect(BASE_CSS).toContain("@keyframes rs-pulse{0%,100%{opacity:1}50%{opacity:.55}}");
  });

  it("contains no angle brackets or ampersands, because it is placed where it is parsed as HTML", () => {
    expect(BASE_CSS).not.toMatch(/[<>&]/);
  });
});
