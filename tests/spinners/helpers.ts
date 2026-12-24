import { expect } from "vitest";
import { BASE_CSS } from "../../src/core/baseCss";
import type { SpeciesInfo } from "../../src/core/types";

/** Extracts the species CSS (everything except the common CSS) from a rendered spinner. */
export function speciesCss(frame: HTMLElement): string {
  const css = frame.querySelector("style")?.textContent ?? "";
  expect(css.startsWith(BASE_CSS)).toBe(true);
  return css.slice(BASE_CSS.length);
}

const KEYFRAMES = /@keyframes ([\w-]+)\{((?:[^{}]*\{[^{}]*\})*)\}/g;
const BLOCK = /([^{}]+)\{([^{}]*)\}/g;

/**
 * The body of a keyframes rule (the `…` in `@keyframes <name>{…}`). Throws when the CSS has no
 * keyframes of that name, so that asserting something is absent from the body cannot pass on
 * keyframes that were renamed or removed.
 */
export function keyframes(css: string, name: string): string {
  const body = new RegExp(`@keyframes ${name}\\{((?:[^{}]*\\{[^{}]*\\})*)\\}`).exec(css)?.[1];
  if (body === undefined) throw new Error(`@keyframes ${name} is not in the species CSS`);
  return body;
}

type Declaration = [property: string, value: string];

function declarations(body: string): Declaration[] {
  return body
    .split(";")
    .filter((declaration) => declaration.trim() !== "")
    .map((declaration) => {
      const colon = declaration.indexOf(":");
      return [declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim()];
    });
}

interface StyleRule {
  selectors: string[];
  declarations: Declaration[];
}

/** The rules outside keyframes, in source order. */
function styleRules(css: string): StyleRule[] {
  return [...css.replace(KEYFRAMES, "").matchAll(BLOCK)].map(([, selectors = "", body = ""]) => ({
    selectors: selectors.split(",").map((selector) => selector.trim()),
    declarations: declarations(body),
  }));
}

/**
 * The only form accepted for motion: the duration divided by the speed multiplier, one of the
 * easing keywords (or a cubic-bezier) and `infinite`, with nothing after it. Motion that plays a
 * set number of times stops while the consumer is still loading; `alternate` doubles the period,
 * so the pose jumps at the seam of the cycle.
 */
const MOTION =
  /^([\w-]+) calc\(([\d.]+)s \/ var\(--rs-speed\)\) (?:linear|ease|ease-in|ease-out|ease-in-out|cubic-bezier\([\d., -]+\)) infinite$/;
const DELAY = /^calc\(-([\d.]+)s \/ var\(--rs-speed\)\)$/;

interface AnimatedRule {
  selector: string;
  name: string;
  seconds: number;
  /** The behaviors this rule applies to. If empty, it applies to every behavior. */
  behaviors: string[];
}

/**
 * Rules that have motion. Motion is written with the `animation` shorthand in the form of
 * `MOTION`; the only longhand a rule may add is `animation-delay`, negative and divided by the
 * speed multiplier too.
 */
function animatedRules(css: string, prefix: string): AnimatedRule[] {
  const found: AnimatedRule[] = [];
  for (const rule of styleRules(css)) {
    const selector = rule.selectors.join(",");
    const behaviors = [...selector.matchAll(new RegExp(`\\.rs-${prefix}-b-([a-z-]+)`, "g"))].map(
      (m) => m[1] ?? "",
    );
    for (const [property, value] of rule.declarations) {
      if (property === "animation") {
        // No motion is left undivided by the speed multiplier (FR-005), and none stops
        expect(value, `animation of ${selector}`).toMatch(MOTION);
        const [, name = "", seconds = ""] = MOTION.exec(value) ?? [];
        found.push({ selector, name, seconds: Number(seconds), behaviors });
      } else if (property === "animation-delay") {
        // Negative, so that the motion is already under way at the start
        expect(value, `animation-delay of ${selector}`).toMatch(DELAY);
      } else {
        // Any other longhand could undo what the shorthand is checked for (the iteration count,
        // the direction, the duration)
        expect(property.startsWith("animation"), `${property} of ${selector}`).toBe(false);
      }
    }
  }
  return found;
}

/** What a keyframe may set: the properties that are cheap to animate, and its own easing. */
const KEYFRAME_PROPERTIES = [
  "transform",
  "opacity",
  "stroke-dashoffset",
  "offset-distance",
  "fill",
  "stroke",
  "animation-timing-function",
];

/**
 * The conventions every species follows ("Rules for CSS" in .claude/skills/add-species).
 *
 * - Class names and keyframes names carry a per-species prefix (they are shared across the whole
 *   document).
 * - Motion loops: every `animation` is `<name> calc(<seconds>s / var(--rs-speed)) <easing>
 *   infinite` and nothing else, and `animation-delay` is the only `animation-*` longhand in a rule.
 * - The duration and delay of motion are divided by the speed multiplier, and a delay is negative.
 * - Every keyframes name an `animation` uses is defined, once, and every keyframes defined is used.
 * - Keyframes set only `transform`, `opacity`, `stroke-dashoffset`, `offset-distance`, `fill` and
 *   `stroke` (and `animation-timing-function`, the easing of that keyframe).
 * - `transform-origin` is two lengths in px (viewBox coordinates).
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

  // Every @keyframes is closed and holds nothing but keyframes (so that it is read as one below)
  const defined = [...css.matchAll(KEYFRAMES)];
  expect(defined.map((m) => m[1])).toEqual(names);
  for (const [, name = "", body = ""] of defined) {
    for (const [, , keyframe = ""] of body.matchAll(BLOCK)) {
      for (const [property] of declarations(keyframe)) {
        expect(KEYFRAME_PROPERTIES, `${property} in @keyframes ${name}`).toContain(property);
      }
    }
  }

  for (const rule of styleRules(css)) {
    for (const [property, value] of rule.declarations) {
      if (property !== "transform-origin") continue;
      expect(value, `transform-origin of ${rule.selectors.join(",")}`).toMatch(
        /^-?[\d.]+px -?[\d.]+px$/,
      );
    }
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
  // A name without keyframes animates nothing; keyframes without a name using them are dead, and
  // of two keyframes with one name the first is
  expect(
    [...new Set(rules.map((r) => r.name))].sort(),
    "keyframes used by an animation = keyframes defined",
  ).toEqual([...names].sort());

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
