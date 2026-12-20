import { expect } from "vitest";
import { BASE_CSS } from "../../src/core/baseCss";
import type { SpeciesInfo } from "../../src/core/types";

/** Extracts the species CSS (everything except the common CSS) from a rendered spinner. */
export function speciesCss(frame: HTMLElement): string {
  const css = frame.querySelector("style")?.textContent ?? "";
  expect(css.startsWith(BASE_CSS)).toBe(true);
  return css.slice(BASE_CSS.length);
}

/** The body of a keyframes rule (the `…` in `@keyframes <name>{…}`). Empty string if none. */
export function keyframes(css: string, name: string): string {
  return new RegExp(`@keyframes ${name}\\{((?:[^{}]*\\{[^{}]*\\})*)\\}`).exec(css)?.[1] ?? "";
}

interface AnimatedRule {
  selector: string;
  seconds: number;
  /** The behaviors this rule applies to. If empty, it applies to every behavior. */
  behaviors: string[];
}

/**
 * Rules that have motion. The only form accepted for the duration is
 * `animation:<name> calc(<seconds>s / var(--rs-speed))`.
 */
function animatedRules(css: string, prefix: string): AnimatedRule[] {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  const found: AnimatedRule[] = [];
  for (const [, selector = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const declared = [...body.matchAll(/animation:/g)].length;
    const timed = [...body.matchAll(/animation:[\w-]+ calc\(([\d.]+)s \/ var\(--rs-speed\)\)/g)];
    // No motion is left undivided by the speed multiplier (FR-005)
    expect(timed.length, selector).toBe(declared);
    const behaviors = [...selector.matchAll(new RegExp(`\\.rs-${prefix}-b-([a-z-]+)`, "g"))].map(
      (m) => m[1] ?? "",
    );
    for (const match of timed) {
      found.push({ selector: selector.trim(), seconds: Number(match[1]), behaviors });
    }
  }
  return found;
}

/**
 * The conventions every species follows ("CSS rules" in .claude/skills/add-species).
 *
 * - Class names and keyframes names carry a per-species prefix (they are shared across the whole
 *   document).
 * - The duration and delay of motion are divided by the speed multiplier.
 * - Behavior classes (`rs-<abbreviation>-b-<behavior>`) and morph classes
 *   (`rs-<abbreviation>-m-<morph>`) use only names that are in the metadata.
 * - For each behavior, the period of every motion divides that behavior's cycle evenly (the pose
 *   does not jump at the seam between cycles), and the longest period equals the cycle. A cycle is
 *   2 to 6 seconds.
 */
export function expectSpinnerConventions(css: string, prefix: string, info: SpeciesInfo): void {
  expect(css).not.toMatch(/[<>&]/);

  const classes = [...css.matchAll(/\.([a-z][\w-]*)/gi)].map((m) => m[1] ?? "");
  expect(classes.length).toBeGreaterThan(0);
  for (const name of classes) expect(name.startsWith(`rs-${prefix}-`), name).toBe(true);

  const names = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1] ?? "");
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) expect(name.startsWith(`rs-${prefix}-`), name).toBe(true);

  for (const delay of css.matchAll(/animation-delay:([^;}]+)/g)) {
    expect(delay[1]).toMatch(/^calc\(-?[\d.]+s \/ var\(--rs-speed\)\)$/);
  }

  const behaviorIds = info.behaviors.map((b) => b.id);
  const morphIds = info.morphs.map((m) => m.id);
  expect(behaviorIds.length).toBeGreaterThan(0);
  expect(morphIds.length).toBeGreaterThan(0);
  expect(new Set(behaviorIds).size).toBe(behaviorIds.length);
  expect(new Set(morphIds).size).toBe(morphIds.length);
  for (const [, id = ""] of css.matchAll(new RegExp(`\\.rs-${prefix}-b-([a-z-]+)`, "g"))) {
    expect(behaviorIds, `behavior ${id}`).toContain(id);
  }
  for (const [, id = ""] of css.matchAll(new RegExp(`\\.rs-${prefix}-m-([a-z-]+)`, "g"))) {
    expect(morphIds, `morph ${id}`).toContain(id);
  }

  const rules = animatedRules(css, prefix);
  for (const behavior of info.behaviors) {
    expect(behavior.cycleSeconds).toBeGreaterThanOrEqual(2);
    expect(behavior.cycleSeconds).toBeLessThanOrEqual(6);
    const active = rules.filter(
      (r) => r.behaviors.length === 0 || r.behaviors.includes(behavior.id),
    );
    expect(active.length, `motion of behavior ${behavior.id}`).toBeGreaterThan(0);
    for (const rule of active) {
      const ratio = Math.round((behavior.cycleSeconds / rule.seconds) * 1e6) / 1e6;
      expect(Number.isInteger(ratio), `${behavior.id}: ${rule.selector} ${rule.seconds}s`).toBe(
        true,
      );
    }
    expect(Math.max(...active.map((r) => r.seconds)), `cycle of behavior ${behavior.id}`).toBe(
      behavior.cycleSeconds,
    );
  }
  // With two or more behaviors, each behavior has motion of its own
  if (info.behaviors.length > 1) {
    for (const behavior of info.behaviors) {
      expect(
        rules.some((r) => r.behaviors.includes(behavior.id)),
        `motion specific to behavior ${behavior.id}`,
      ).toBe(true);
    }
  }
}
