import { cleanup, render } from "@testing-library/react";
import { createElement } from "react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import type { AnimalSpinnerProps, SpeciesInfo } from "../src/core/types";
import { expectSpinnerConventions, speciesCss, spinnerSetup } from "./helpers";
import {
  type Pose,
  expectInFrame,
  expectSeamless,
  expectSeen,
  moments,
  poseOf,
  unseenColors,
} from "./pose";

/**
 * What a species' spec fixes and the contract cannot work out by itself. Written out in the species
 * test, not read from the component, so that a change to any of it shows up as a failing test.
 */
export interface SpeciesPin {
  /** The folder in `specs/`. The species id is the part after the number. */
  spec: string;
  scientificName: string;
  /** Behavior ids with the seconds of one cycle, in order: the first is the default. */
  behaviors: Record<string, number>;
  /** Morph ids, in order: the first is the default. */
  morphs: string[];
  /** The color token the `color` prop replaces. */
  primary: string;
  /** The color token the `secondaryColor` prop replaces. */
  secondary: string;
  /**
   * Morphs that keep the primary color of another morph and differ in something else (the pattern,
   * another color). Every other morph has a primary color of its own.
   */
  sameColorAs?: Record<string, string>;
  /**
   * Tokens that hold the same hex as the primary token on purpose, and so keep it when the `color`
   * prop replaces the primary color. Any other token of that color has to be `var(--rs-<primary>)`.
   */
  keepsPrimaryColor?: string[];
  /** The color tokens that are paper in mono, in every morph. Every other one has to be ink. */
  paper: string[];
  /** The morphs for which that is another list. */
  paperOf?: Record<string, string[]>;
  /**
   * Selects what may leave the frame, with everything in it: scenery that passes by or runs on, or a part
   * that is out of sight behind another. Begin with the class of a behavior (`.rs-lg-b-<id> .rs-lg-…`) for that
   * behavior only; that class alone is all of it. Say why next to it.
   */
  leavesFrame?: string;
  /**
   * Selects elements that may jump at the seam, without what is in them: a pattern that has moved on by whole
   * lengths, or a part that comes and goes unseen. Say why next to it.
   */
  jumps?: string;
  /**
   * Selects what tests/pose.ts cannot place (a part on an `offset-path`). It is not checked at the seam, nor are the
   * frame and the first look for it and everything in it.
   */
  unread?: string;
}

const HEX = /^#[0-9a-f]{6}$/;
/** Text in English: starts with a capital letter and stays within ASCII. */
const ENGLISH = /^[A-Z][\x20-\x7e]*$/;
const ENGLISH_SENTENCE = /^[A-Z][\x20-\x7e]*\.$/;

/** The color tokens (`--rs-<token>`) on the spinner, without the `--rs-`. */
function tokensOf(frame: HTMLElement): Map<string, string> {
  const shared = new Set(["speed", "ink", "paper"]);
  return new Map(
    [...frame.style]
      .filter((name) => name.startsWith("--rs-"))
      .map((name) => [name.slice(5), frame.style.getPropertyValue(name)] as const)
      .filter(([token]) => !shared.has(token)),
  );
}

/** The species' CSS prefix, read from the svg's class. */
function prefixOf(svg: Element | null): string {
  return /^rs-svg rs-([a-z]+)-m-/.exec(svg?.getAttribute("class") ?? "")?.[1] ?? "";
}

/** The markup inside the svg, without the `<style>`. */
function artwork(frame: HTMLElement): string {
  return [...(frame.querySelector("svg")?.children ?? [])]
    .filter((child) => child.tagName.toLowerCase() !== "style")
    .map((child) => child.outerHTML)
    .join("");
}

/**
 * Registers the tests every species has to pass (specs/001-spinner-core/). Every species test calls
 * it once, inside its own `describe`; tests/species.test.ts fails for a species file whose test does
 * not, registered or not.
 */
export function describeSpinnerContract<P extends AnimalSpinnerProps>(
  Component: (props: P) => ReactNode,
  info: SpeciesInfo,
  pin: SpeciesPin,
): void {
  // The names here are plain strings: the contract also passes ones the species does not have
  const Spinner = Component as unknown as (props: AnimalSpinnerProps) => ReactNode;
  const setup = spinnerSetup(Spinner);
  const id = pin.spec.replace(/^\d{3}-/, "");
  const behaviors = Object.keys(pin.behaviors);
  const [defaultBehavior] = behaviors;
  const [defaultMorph] = pin.morphs;

  /** The spinner shows this behavior and this morph, in its attributes and in the svg's classes. */
  function expectShown(props: AnimalSpinnerProps, behavior?: string, morph?: string): void {
    const { frame, svg } = setup(props);
    expect(frame.getAttribute("data-behavior")).toBe(behavior);
    expect(frame.getAttribute("data-morph")).toBe(morph);
    const prefix = prefixOf(svg);
    expect(svg?.getAttribute("class")).toBe(
      `rs-svg rs-${prefix}-m-${morph} rs-${prefix}-b-${behavior}`,
    );
  }

  describe("Contract shared by every species", () => {
    it(`is ${id} (${pin.scientificName}), with the behaviors, cycles and morphs of specs/${pin.spec}`, () => {
      expect(setup().frame.getAttribute("data-species")).toBe(id);
      expect(info.id).toBe(id);
      expect(info.spec).toBe(pin.spec);
      expect(info.scientificName).toBe(pin.scientificName);
      expect(info.behaviors.map((b) => [b.id, b.cycleSeconds])).toEqual(
        Object.entries(pin.behaviors),
      );
      expect(info.morphs.map((m) => m.id)).toEqual(pin.morphs);
    });

    it("follows the conventions for the CSS and the cycles", () => {
      const { svg, css } = setup();
      expectSpinnerConventions(css, prefixOf(svg), info);
    });

    it("has a Japanese and an English name for everything, and a description in both of every behavior", () => {
      for (const { nameJa, nameEn } of [info, ...info.behaviors, ...info.morphs]) {
        expect(nameJa.trim(), nameEn).not.toBe("");
        expect(nameEn).toMatch(ENGLISH);
      }
      for (const { nameEn, descriptionJa, descriptionEn } of info.behaviors) {
        expect(descriptionJa.trim(), nameEn).not.toBe("");
        expect(descriptionEn).toMatch(ENGLISH_SENTENCE);
      }
    });

    it(`shows ${defaultBehavior} and ${defaultMorph} by default and for names it does not have`, () => {
      expectShown({}, defaultBehavior, defaultMorph);
      expectShown(
        { behavior: "no-such-behavior", morph: "no-such-morph" },
        defaultBehavior,
        defaultMorph,
      );
    });

    it.each(behaviors)("behavior %s can be selected", (behavior) => {
      expectShown({ behavior }, behavior, defaultMorph);
    });

    it.each(pin.morphs)("morph %s can be selected", (morph) => {
      expectShown({ morph }, defaultBehavior, morph);
    });

    /** The default morph, and each that has rules of its own: other parts, or another size of them. */
    const looks = (css: string) =>
      pin.morphs.filter(
        (morph) => morph === defaultMorph || new RegExp(`-m-${morph}(?![\\w-])`).test(css),
      );
    const color = "#123456";
    const either = (...selectors: (string | undefined)[]) =>
      selectors.filter(Boolean).join() || undefined;

    /** Every look of a behavior. */
    const posesOf = (behavior: string) =>
      looks(setup({ behavior }).css).map((morph) =>
        poseOf(setup({ behavior, morph, color }).frame),
      );

    it.each(Object.entries(pin.behaviors))(
      "%s: nothing jumps at the seam, and nothing that is painted leaves the frame",
      (behavior, seconds) => {
        const except = either(pin.leavesFrame, pin.unread);
        const all = except && setup({ behavior }).svg?.matches(except);
        for (const pose of posesOf(behavior)) {
          expectSeamless(pose, either(pin.jumps, pin.unread));
          if (!all) expectInFrame(pose, seconds, { except });
        }
      },
    );

    it.each(behaviors)("%s: the animal is seen in the frame at 0 s and at rest", (behavior) => {
      for (const pose of posesOf(behavior)) expectSeen(pose, color, pin.unread);
    });

    it("every color token paints a part that is seen, in some behavior and morph at some time", () => {
      const { frame, css } = setup();
      const tokens = [...tokensOf(frame).keys()];
      // A color of its own for each. On a circle, so that no color on the way between two is that of a third
      const marks = tokens.map((_, i) => {
        const turn = (2 * Math.PI * i) / tokens.length;
        const channels = [Math.cos(turn), Math.sin(turn), 0].map((n) => Math.round(128 + 127 * n));
        return `#${channels.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
      });
      let unseen = marks;
      for (const morph of looks(css))
        for (const [behavior, seconds] of Object.entries(pin.behaviors)) {
          if (unseen.length === 0) break;
          const { frame } = setup({ behavior, morph });
          tokens.forEach((token, i) =>
            frame.style.setProperty(`--rs-${token}`, marks[i] as string),
          );
          unseen = unseenColors(poseOf(frame), unseen, moments(seconds, 0.1));
        }
      expect(unseen.map((mark) => tokens[marks.indexOf(mark)])).toEqual([]);
    });

    // One that is not would hide a mistake made later
    it("every exception for the seam and the frame is needed", () => {
      /** Fails unless the check of what each selector finds fails with this message in some behavior. */
      const expectNeeded = (
        selectors: string | undefined,
        message: string,
        check: (pose: Pose, selector: string, seconds: number) => void,
      ) => {
        for (const selector of selectors?.split(",") ?? []) {
          const failures: string[] = [];
          for (const [behavior, seconds] of Object.entries(pin.behaviors))
            for (const pose of posesOf(behavior)) {
              try {
                check(pose, selector, seconds);
              } catch (error) {
                failures.push(String(error));
              }
            }
          expect(failures.join("\n"), selector).toContain(message);
        }
      };
      expectNeeded(pin.leavesFrame, "over the edge of the frame", (pose, parts, seconds) =>
        expectInFrame(pose, seconds, { parts, except: pin.unread }),
      );
      expectNeeded(pin.jumps, "the seam of", (pose, selector) =>
        expectSeamless(pose, `:not(${selector})`),
      );
      expectNeeded(pin.unread, "cannot be read", (pose, selector) => {
        for (const part of pose.all(selector)) pose.own(part, 0);
      });
    });

    it("takes the common props", () => {
      const { frame } = setup({
        variant: "mono",
        size: 40,
        speedMultiplier: 2,
        label: "待機中",
        className: "x",
        id: "y",
      });
      expect(frame.getAttribute("data-variant")).toBe("mono");
      expect(frame.style.width).toBe("40px");
      expect(frame.style.getPropertyValue("--rs-speed")).toBe("2");
      expect(frame.textContent).toMatch(/待機中$/);
      expect(frame.className).toBe("animal-loader-spinner x");
      expect(frame.id).toBe("y");

      cleanup();
      const { container } = render(createElement(Spinner, { loading: false }));
      expect(container.firstChild).toBeNull();
    });

    it("a morph changes neither the artwork nor the motion", () => {
      const normal = setup();
      for (const morph of pin.morphs) {
        const { frame, css } = setup({ morph });
        expect(artwork(frame), morph).toBe(artwork(normal.frame));
        // With the same CSS for every morph, what is left is a rule under a morph's class;
        // `expectSpinnerConventions` lets none of those set an animation
        expect(css, morph).toBe(normal.css);
      }
    });

    it.each(pin.morphs)("morph %s has a value for every color token the CSS uses", (morph) => {
      const { frame } = setup({ morph });
      const color = tokensOf(frame);
      const used = [...speciesCss(frame).matchAll(/var\(--rs-([a-z]+)\)/g)].map((m) => m[1]);
      expect([...color.keys()].sort()).toEqual(
        [...new Set(used)].filter((token) => token !== "speed").sort(),
      );
      expect(color.get(pin.primary)).toMatch(HEX);
      for (const [token, value] of color) {
        // A color, nothing at all, or the color of another token
        const other = /^var\(--rs-([a-z]+)\)$/.exec(value)?.[1];
        if (other !== undefined) expect(color.get(other), token).toMatch(HEX);
        else if (value !== "transparent") expect(value, token).toMatch(HEX);
      }

      // Mono: every token is one of the two colors, and those two are what the color props set
      const mono = setup({ morph, variant: "mono", color: "#123456", secondaryColor: "#654321" });
      expect([...tokensOf(mono.frame).keys()].sort()).toEqual([...color.keys()].sort());
      for (const [token, value] of tokensOf(mono.frame)) {
        expect(value, token).toMatch(/^var\(--rs-(?:ink|paper)\)$/);
      }
      expect(mono.frame.style.getPropertyValue("--rs-ink")).toBe("#123456");
      expect(mono.frame.style.getPropertyValue("--rs-paper")).toBe("#654321");
    });

    const { paper, paperOf = {} } = pin;
    it(`mono paints ${paper.join(", ")} in paper and everything else in ink`, () => {
      expect(pin.morphs).toEqual(expect.arrayContaining(Object.keys(paperOf)));
      for (const morph of pin.morphs) {
        const mono = tokensOf(setup({ morph, variant: "mono" }).frame);
        const pinned = new Map([...mono.keys()].map((token) => [token, "var(--rs-ink)"]));
        for (const token of paperOf[morph] ?? paper) pinned.set(token, "var(--rs-paper)");
        expect(mono, morph).toEqual(pinned);
      }
    });

    it(`each morph has a ${pin.primary} color of its own`, () => {
      const colors = pin.morphs.map((morph) => tokensOf(setup({ morph }).frame).get(pin.primary));
      pin.morphs.forEach((morph, i) => {
        const first = pin.morphs[colors.indexOf(colors[i])];
        expect(first, `the first morph with the color of ${morph}`).toBe(
          pin.sameColorAs?.[morph] ?? morph,
        );
      });
    });

    it(`color replaces ${pin.primary} and secondaryColor ${pin.secondary}, and nothing else, in every morph`, () => {
      const kept = new Set<string>();
      for (const morph of pin.morphs) {
        const own = tokensOf(setup({ morph }).frame);
        const color = tokensOf(setup({ morph, color: "#123456" }).frame);
        expect(color, morph).toEqual(new Map(own).set(pin.primary, "#123456"));
        for (const [token, value] of color) if (value === own.get(pin.primary)) kept.add(token);
        const secondary = tokensOf(setup({ morph, secondaryColor: "#654321" }).frame);
        expect(secondary, morph).toEqual(new Map(own).set(pin.secondary, "#654321"));
      }
      // A token that is the primary color points at the primary token: a repeated hex would stay
      // behind when the prop replaces the color
      expect([...kept], `tokens that repeat the hex of ${pin.primary}`).toEqual(
        pin.keepsPrimaryColor ?? [],
      );
    });
  });
}
