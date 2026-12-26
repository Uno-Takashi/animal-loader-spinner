import { cleanup, render } from "@testing-library/react";
import { createElement } from "react";
import type { ReactNode } from "react";
import { expect } from "vitest";
import { BASE_CSS } from "../src/core/baseCss";
import type { AnimalSpinnerProps, SpeciesInfo } from "../src/core/types";

/**
 * The `setup` of a species test: renders the spinner and returns its outer element, the svg and the
 * species CSS. What was rendered before is taken away first, so a test can call it several times;
 * an element from an earlier call can still be read.
 */
export function spinnerSetup<P extends AnimalSpinnerProps>(Spinner: (props: P) => ReactNode) {
  return (props: P = {} as P) => {
    cleanup();
    const frame = render(createElement(Spinner, props)).getByRole("status");
    return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
  };
}

/** Mono in colors a test can read: `color` is the ink, `secondaryColor` the paper. */
export const MONO = { variant: "mono", color: "#123456", secondaryColor: "#654321" } as const;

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

/**
 * What a rendered spinner sets a color token (`--rs-<name>`) to: a color, `var(--rs-<other>)` or `transparent`.
 * Fails if it has no such token. The color a part is painted with is `paintOf` its pose.
 */
export function tokenOf(frame: HTMLElement, name: string): string {
  const value = frame.style.getPropertyValue(`--rs-${name}`);
  expect(value, `--rs-${name}`).not.toBe("");
  return value;
}

/** The red, green and blue channels of a `#rrggbb` color. Fails for anything else. */
export function channels(hex: string): [number, number, number] {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return [r, g, b];
}

/** The sum of the channels of a `#rrggbb` color, 0 to 765: larger is lighter. For 0 to 1 see `luminance`. */
export function channelSum(hex: string): number {
  return channels(hex).reduce((sum, channel) => sum + channel, 0);
}

/** @deprecated The old name of `channelSum`, for branches that began with it. To be removed after them. */
export const lightness = channelSum;

/** How vivid a `#rrggbb` color is: its largest channel less the smallest; 0 for a gray. */
export function chroma(hex: string): number {
  return Math.max(...channels(hex)) - Math.min(...channels(hex));
}

/** How bright a `#rrggbb` color looks (its relative luminance), 0 to 1: green counts most, blue least. */
export function luminance(hex: string): number {
  const [red = 0, green = 0, blue = 0] = channels(hex).map((channel) => {
    const v = channel / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast ratio of WCAG between two `#rrggbb` colors, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [high = 0, low = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

/** Fails unless every value is smaller than the one before it (equal values fail too). */
export function expectStrictlyDecreasing(values: number[]): void {
  expect(values.length).toBeGreaterThan(1);
  values.slice(1).forEach((value, i) => {
    expect(value, `value ${i + 2} of ${values.join(", ")}`).toBeLessThan(values[i] ?? NaN);
  });
}

export type Declaration = [property: string, value: string];

/** The declarations of a rule or a keyframe, in the order written. */
export function declarations(body: string): Declaration[] {
  return body
    .split(";")
    .filter((declaration) => declaration.trim() !== "")
    .map((declaration) => {
      const colon = declaration.indexOf(":");
      return [declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim()];
    });
}

export interface StyleRule {
  selectors: string[];
  declarations: Declaration[];
}

/** The rules outside keyframes, in source order. */
export function styleRules(css: string): StyleRule[] {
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
  /^([\w-]+) calc\(([\d.]+)s \/ var\(--rs-speed\)\) (linear|ease|ease-in|ease-out|ease-in-out|cubic-bezier\([\d., -]+\)) infinite$/;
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

/** Element name, classes and `[data-name=value]`, all of them optional. */
const COMPOUND = String.raw`(?! |$)(?:[a-z]+)?(?:\.[\w-]+|\[data-\w+=\w+\])*`;
const SELECTOR = new RegExp(`^${COMPOUND}(?: ${COMPOUND})*$`);

/**
 * How specific a rule is for an element: of its selectors that match, the most classes and attributes, plus
 * a hundredth for each element name; 0 if none matches. Fails for a selector made of anything else or with a
 * combinator other than the descendant one.
 */
export function specificity(element: Element, rule: StyleRule): number {
  let weight = 0;
  for (const selector of rule.selectors) {
    expect(selector, "a selector the cascade check cannot weigh").toMatch(SELECTOR);
    const names = selector.match(/(?:^| )[a-z]/g)?.length ?? 0;
    const own = (selector.match(/[.[]/g)?.length ?? 0) + names / 100;
    if (own > weight && element.matches(selector)) weight = own;
  }
  return weight;
}

/**
 * The motion the cascade leaves on an element: of the rules that select it, the most specific
 * wins, and among equally specific ones the last. `undefined` if no `animation` selects it.
 *
 * The `animation` shorthand sets every animation property, the delay included. So an
 * `animation-delay` applies only if it comes after the shorthand in that order; one that comes
 * before it is reset to 0 although it is there in the CSS text. That fails here, naming both rules.
 *
 * A selector `specificity` cannot weigh fails too.
 */
export function appliedMotion(element: Element, css: string): AppliedMotion | undefined {
  const motion = easedMotion(element, css);
  return motion && { name: motion.name, seconds: motion.seconds, delay: motion.delay };
}

/** `appliedMotion` with the easing of the shorthand. */
export function easedMotion(
  element: Element,
  css: string,
): (AppliedMotion & { easing: string }) | undefined {
  const cascade: { selector: string; weight: number; property: string; value: string }[] = [];
  for (const rule of styleRules(css)) {
    const motion = rule.declarations.filter(
      ([property]) => property === "animation" || property === "animation-delay",
    );
    if (motion.length === 0) continue;
    const weight = specificity(element, rule);
    if (weight === 0) continue;
    const selector = rule.selectors.join(",");
    // Inside one rule the declarations apply in the order they are written
    for (const [property, value] of motion) cascade.push({ selector, weight, property, value });
  }
  // The sort is stable, so declarations of the same specificity stay in source order
  cascade.sort((a, b) => a.weight - b.weight);

  let applied: (AppliedMotion & { easing: string }) | undefined;
  let pending: { selector: string; seconds: number } | undefined;
  for (const { selector, property, value } of cascade) {
    if (property === "animation") {
      expect(
        pending?.selector,
        `animation-delay reset by the animation shorthand of ${selector}`,
      ).toBeUndefined();
      const [, name, seconds, easing] = MOTION.exec(value) ?? [];
      if (!name || !easing) throw new Error(`an animation that cannot be read: ${value}`);
      applied = { name, seconds: Number(seconds), delay: 0, easing };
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
