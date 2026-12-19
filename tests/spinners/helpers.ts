import { expect } from "vitest";
import { BASE_CSS } from "../../src/core/baseCss";
import type { SpeciesInfo } from "../../src/core/types";

/** 描画されたスピナーから、種の CSS（共通の CSS を除いたもの）を取り出す。 */
export function speciesCss(frame: HTMLElement): string {
  const css = frame.querySelector("style")?.textContent ?? "";
  expect(css.startsWith(BASE_CSS)).toBe(true);
  return css.slice(BASE_CSS.length);
}

/** keyframes の中身（`@keyframes <名前>{…}` の `…`）。無ければ空文字。 */
export function keyframes(css: string, name: string): string {
  return new RegExp(`@keyframes ${name}\\{((?:[^{}]*\\{[^{}]*\\})*)\\}`).exec(css)?.[1] ?? "";
}

interface AnimatedRule {
  selector: string;
  seconds: number;
  /** このルールが効く行動。空なら、すべての行動で効く。 */
  behaviors: string[];
}

/** 動きを持つルール。長さは `animation:<名前> calc(<秒>s / var(--rs-speed))` の形だけを認める。 */
function animatedRules(css: string, prefix: string): AnimatedRule[] {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  const found: AnimatedRule[] = [];
  for (const [, selector = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const declared = [...body.matchAll(/animation:/g)].length;
    const timed = [...body.matchAll(/animation:[\w-]+ calc\(([\d.]+)s \/ var\(--rs-speed\)\)/g)];
    // 速さの倍率で割っていない動きが無い（FR-005）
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
 * すべての種が守る書き方（.claude/skills/add-species の「CSS の決まり」）。
 *
 * - クラス名と keyframes 名に、種ごとの接頭辞を付ける（文書全体で共有されるため）。
 * - 動きの長さと遅れは、速さの倍率で割る。
 * - 行動（`rs-<略号>-b-<行動>`）とモルフ（`rs-<略号>-m-<モルフ>`）のクラスは、メタデータにある名前だけ。
 * - 行動ごとに、すべての動きの周期がその行動の 1 周期の約数（周期の継ぎ目で姿が飛ばない）で、
 *   いちばん長い周期が 1 周期と同じ。1 周期は 2〜6 秒。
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
    expect(behaviorIds, `行動 ${id}`).toContain(id);
  }
  for (const [, id = ""] of css.matchAll(new RegExp(`\\.rs-${prefix}-m-([a-z-]+)`, "g"))) {
    expect(morphIds, `モルフ ${id}`).toContain(id);
  }

  const rules = animatedRules(css, prefix);
  for (const behavior of info.behaviors) {
    expect(behavior.cycleSeconds).toBeGreaterThanOrEqual(2);
    expect(behavior.cycleSeconds).toBeLessThanOrEqual(6);
    const active = rules.filter(
      (r) => r.behaviors.length === 0 || r.behaviors.includes(behavior.id),
    );
    expect(active.length, `行動 ${behavior.id} の動き`).toBeGreaterThan(0);
    for (const rule of active) {
      const ratio = Math.round((behavior.cycleSeconds / rule.seconds) * 1e6) / 1e6;
      expect(Number.isInteger(ratio), `${behavior.id}: ${rule.selector} ${rule.seconds}s`).toBe(
        true,
      );
    }
    expect(Math.max(...active.map((r) => r.seconds)), `行動 ${behavior.id} の 1 周期`).toBe(
      behavior.cycleSeconds,
    );
  }
  // 2 つ以上の行動があるなら、行動ごとに違う動きを持つ
  if (info.behaviors.length > 1) {
    for (const behavior of info.behaviors) {
      expect(
        rules.some((r) => r.behaviors.includes(behavior.id)),
        `行動 ${behavior.id} だけの動き`,
      ).toBe(true);
    }
  }
}
