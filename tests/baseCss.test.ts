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
  });

  it("keeps only the overall change in brightness (a cycle of 2 seconds or more, never fading out fully)", () => {
    expect(reduced).toContain(".rs-svg{animation:rs-pulse 2.4s ease-in-out infinite}");
    expect(BASE_CSS).toContain("@keyframes rs-pulse{0%,100%{opacity:1}50%{opacity:.55}}");
  });

  it("cuts off what leaves the frame or an inner svg, whatever the page says about svg elements", () => {
    // As strong as a class, and stronger than a type selector of the page
    expect(BASE_CSS).toContain(".rs-svg,.rs-svg svg{overflow:hidden}");
  });

  it("contains no angle brackets or ampersands, because it is placed where it is parsed as HTML", () => {
    expect(BASE_CSS).not.toMatch(/[<>&]/);
  });
});
