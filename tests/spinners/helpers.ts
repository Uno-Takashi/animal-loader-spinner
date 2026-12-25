import { cleanup, render } from "@testing-library/react";
import { createElement } from "react";
import type { ReactNode } from "react";
import { expect } from "vitest";
import { BASE_CSS } from "../../src/core/baseCss";
import type { ReptileSpinnerProps, SpeciesInfo } from "../../src/core/types";

/**
 * The `setup` of a species test: renders the spinner and returns its outer element, the svg and the
 * species CSS. What was rendered before is taken away first, so a test can call it several times;
 * an element from an earlier call can still be read.
 */
export function spinnerSetup<P extends ReptileSpinnerProps>(Spinner: (props: P) => ReactNode) {
  return (props: P = {} as P) => {
    cleanup();
    const frame = render(createElement(Spinner, props)).getByRole("status");
    return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
  };
}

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

/**
 * The % stops at which a keyframes body has the declaration and nothing else (`0%,6%{…}` → [0, 6]),
 * in the order written. Empty if there are none.
 */
export function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...body.matchAll(new RegExp(`([\\d.%,]+)\\{${escaped}\\}`, "g"))].flatMap((m) =>
    (m[1] ?? "").split(",").map((stop) => Number.parseFloat(stop)),
  );
}

/** The red, green and blue channels of a `#rrggbb` color. Fails for anything else. */
export function channels(hex: string): [number, number, number] {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return [r, g, b];
}

/** The sum of the channels of a `#rrggbb` color: larger is lighter. */
export function lightness(hex: string): number {
  return channels(hex).reduce((sum, channel) => sum + channel, 0);
}

/** Fails unless every value is smaller than the one before it (equal values fail too). */
export function expectStrictlyDecreasing(values: number[]): void {
  expect(values.length).toBeGreaterThan(1);
  values.slice(1).forEach((value, i) => {
    expect(value, `value ${i + 2} of ${values.join(", ")}`).toBeLessThan(values[i] ?? NaN);
  });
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

/** Every selector of the rules outside keyframes (a selector list counts once per selector). */
export function styleSelectors(css: string): string[] {
  return styleRules(css).flatMap((rule) => rule.selectors);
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
        // Negative, so that the motion is already under way at the start (`-0s` is no delay)
        expect(value, `animation-delay of ${selector}`).toMatch(DELAY);
        expect(Number(DELAY.exec(value)?.[1]), `animation-delay of ${selector}`).toBeGreaterThan(0);
      } else {
        // Any other longhand could undo what the shorthand is checked for (the iteration count,
        // the direction, the duration). A property name counts in any case and with a vendor
        // prefix (`ANIMATION-ITERATION-COUNT`, `-webkit-animation-direction`).
        expect(property, `${property} of ${selector}`).not.toMatch(/animation/i);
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
 * - Keyframes hold at least one keyframe; each keyframe is at percentages (or `from` / `to`) and
 *   sets something, and only `transform`, `opacity`, `stroke-dashoffset`, `offset-distance`, `fill`
 *   and `stroke` (and `animation-timing-function`, the easing of that keyframe).
 * - `transform-origin` is two lengths in px (viewBox coordinates).
 * - Behavior classes (`rs-<abbreviation>-b-<behavior>`) and morph classes
 *   (`rs-<abbreviation>-m-<morph>`) use only names that are in the metadata.
 * - No rule under a morph class has motion (a morph changes the colors and the pattern).
 * - For each behavior, the period of every motion divides that behavior's cycle evenly (the pose
 *   does not jump at the seam between cycles), and the longest period equals the cycle. A cycle is
 *   2 to 6 seconds.
 *
 * What needs the rendered artwork (a selector that selects nothing, a delay that loses the cascade)
 * is checked for every species file in tests/species.test.ts, with `styleSelectors` and
 * `expectDelaysApply`.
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
    // Keyframes that hold no keyframe, or only ones the browser drops (`0{…}` for `0%{…}`) or
    // that set nothing, animate nothing although the name is defined
    const frames = [...body.matchAll(BLOCK)];
    expect(frames.length, `keyframes in @keyframes ${name}`).toBeGreaterThan(0);
    for (const [, at = "", keyframe = ""] of frames) {
      expect(at, `a keyframe of @keyframes ${name}`).toMatch(
        /^(?:[\d.]+%|from|to)(?:,(?:[\d.]+%|from|to))*$/,
      );
      const set = declarations(keyframe);
      expect(set.length, `${at} of @keyframes ${name}`).toBeGreaterThan(0);
      for (const [property] of set) {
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
  for (const { selector } of rules) {
    expect(selector, "motion under a morph class").not.toContain(`.rs-${prefix}-m-`);
  }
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

/** The motion that applies to an element. */
export interface AppliedMotion {
  /** The keyframes name. */
  name: string;
  /** The period in seconds at speed 1. */
  seconds: number;
  /** The delay in seconds at speed 1 (negative: that far into the motion at the start); 0 if none. */
  delay: number;
}

/**
 * The motion the cascade leaves on an element: of the rules that select it, the most specific
 * wins, and among equally specific ones the last. `undefined` if no `animation` selects it.
 *
 * The `animation` shorthand sets every animation property, the delay included. So an
 * `animation-delay` applies only if it comes after the shorthand in that order; one that comes
 * before it is reset to 0 although it is there in the CSS text. That fails here, naming both rules.
 *
 * Specificity is taken as the number of classes, so a selector made of anything but classes and
 * the descendant combinator fails too (teach this function before using one in a rule with motion).
 */
export function appliedMotion(element: Element, css: string): AppliedMotion | undefined {
  const cascade: { selector: string; classes: number; property: string; value: string }[] = [];
  for (const rule of styleRules(css)) {
    const motion = rule.declarations.filter(
      ([property]) => property === "animation" || property === "animation-delay",
    );
    if (motion.length === 0) continue;
    // Of a selector list, the most specific selector that matches is the one that counts
    let selector: string | undefined;
    let classes = 0;
    for (const candidate of rule.selectors) {
      expect(candidate, "a selector the cascade check cannot weigh").toMatch(
        /^\.[\w-]+(\.[\w-]+)*( \.[\w-]+(\.[\w-]+)*)*$/,
      );
      const count = candidate.split(".").length - 1;
      if (count > classes && element.matches(candidate)) [selector, classes] = [candidate, count];
    }
    if (selector === undefined) continue;
    // Inside one rule the declarations apply in the order they are written
    for (const [property, value] of motion) cascade.push({ selector, classes, property, value });
  }
  // The sort is stable, so declarations of the same specificity stay in source order
  cascade.sort((a, b) => a.classes - b.classes);

  let applied: AppliedMotion | undefined;
  let pending: { selector: string; seconds: number } | undefined;
  for (const { selector, property, value } of cascade) {
    if (property === "animation") {
      expect(
        pending?.selector,
        `animation-delay reset by the animation shorthand of ${selector}`,
      ).toBeUndefined();
      const [, name = "", seconds = ""] = MOTION.exec(value) ?? [];
      applied = { name, seconds: Number(seconds), delay: 0 };
    } else {
      pending = { selector, seconds: -Number(DELAY.exec(value)?.[1]) };
    }
  }
  if (applied && pending) applied.delay = pending.seconds;
  return applied;
}

/**
 * No element of the rendered spinner has an `animation-delay` that the `animation` shorthand
 * resets (see `appliedMotion`). Depends on the behavior and the morph, so call it for each.
 */
export function expectDelaysApply(frame: HTMLElement): void {
  const css = speciesCss(frame);
  for (const element of frame.querySelectorAll("svg, svg *")) appliedMotion(element, css);
}
