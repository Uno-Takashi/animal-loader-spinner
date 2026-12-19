import { expect } from "vitest";
import { BASE_CSS } from "../../src/core/baseCss";

/** 描画されたスピナーから、種の CSS（共通の CSS を除いたもの）を取り出す。 */
export function speciesCss(frame: HTMLElement): string {
  const css = frame.querySelector("style")?.textContent ?? "";
  expect(css.startsWith(BASE_CSS)).toBe(true);
  return css.slice(BASE_CSS.length);
}

/** CSS の中の動きの長さ（秒）。`animation:<名前> calc(<秒>s / var(--rs-speed))` の形だけを認める。 */
export function animationSeconds(css: string): number[] {
  return [...css.matchAll(/animation:[\w-]+ calc\(([\d.]+)s \/ var\(--rs-speed\)\)/g)].map((m) =>
    Number(m[1]),
  );
}

/**
 * すべての種が守る書き方（specs/001-spinner-core/research.md §2）。
 *
 * - クラス名と keyframes 名に、種ごとの接頭辞を付ける（文書全体で共有されるため）。
 * - 動きの長さと遅れは、速さの倍率で割る（FR-005）。
 * - すべての動きの周期が 1 周期の約数（周期の継ぎ目で姿が飛ばない。FR-012）。
 * - 1 周期は 2〜6 秒（種ごとの仕様）。
 */
export function expectSpinnerConventions(css: string, prefix: string, cycleSeconds: number): void {
  expect(css).not.toMatch(/[<>&]/);

  const classes = [...css.matchAll(/\.([a-z][\w-]*)/gi)].map((m) => m[1] ?? "");
  expect(classes.length).toBeGreaterThan(0);
  for (const name of classes) expect(name.startsWith(`rs-${prefix}-`), name).toBe(true);

  const keyframes = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1] ?? "");
  expect(keyframes.length).toBeGreaterThan(0);
  for (const name of keyframes) expect(name.startsWith(`rs-${prefix}-`), name).toBe(true);

  // animation の数と、速さの倍率で割った長さの数が同じ（割っていない動きが無い）
  const declared = [...css.matchAll(/animation:/g)].length;
  const seconds = animationSeconds(css);
  expect(seconds.length).toBe(declared);
  for (const s of seconds) {
    expect(Number.isInteger(Math.round((cycleSeconds / s) * 1e6) / 1e6), `${s}s`).toBe(true);
  }
  expect(Math.max(...seconds)).toBe(cycleSeconds);

  for (const delay of css.matchAll(/animation-delay:([^;}]+)/g)) {
    expect(delay[1]).toMatch(/^calc\(-?[\d.]+s \/ var\(--rs-speed\)\)$/);
  }

  expect(cycleSeconds).toBeGreaterThanOrEqual(2);
  expect(cycleSeconds).toBeLessThanOrEqual(6);
}
