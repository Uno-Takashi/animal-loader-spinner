import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HERMANN_TORTOISE_INFO, HermannTortoiseSpinner } from "../../src/spinners/HermannTortoise";
import type { HermannTortoiseBehavior } from "../../src/spinners/HermannTortoise";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/006-hermann-tortoise/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof HermannTortoiseSpinner>[0] = {}) {
  render(<HermannTortoiseSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** keyframes の中で、その宣言を持つ % の一覧（`0%,6%{…}` → [0, 6]）。 */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const found = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return found
    .split(",")
    .filter(Boolean)
    .map((v) => Number.parseFloat(v));
}

/** 歩くときの、肢が着く時刻（1 周期を 1 とした位相）。遅れ（負）が無ければ 0。 */
function footfall(css: string, limb: string, cycle: number): number {
  const delay = new RegExp(
    `\\.rs-ht-b-walk \\.rs-ht-${limb}\\{animation-delay:calc\\(-([\\d.]+)s`,
  ).exec(css)?.[1];
  return delay === undefined ? 0 : Math.round((1 - Number(delay) / cycle) * 100) / 100;
}

describe("ヘルマンリクガメ", () => {
  it("種の識別子は hermann-tortoise で、仕様は 006", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("hermann-tortoise");
    expect(HERMANN_TORTOISE_INFO.id).toBe("hermann-tortoise");
    expect(HERMANN_TORTOISE_INFO.spec).toBe("006-hermann-tortoise");
  });

  it("全種共通の書き方を守る（1 周期は、引き込むが 6 秒、歩くが 3 秒）", () => {
    expectSpinnerConventions(setup().css, "ht", HERMANN_TORTOISE_INFO);
    expect(HERMANN_TORTOISE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 3]);
  });

  it("既定は、行動が「甲羅に引き込む」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("retreat");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-ht-b-retreat")).toBe(true);
    expect(svg?.classList.contains("rs-ht-m-normal")).toBe(true);
  });

  it.each(HERMANN_TORTOISE_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: HermannTortoiseBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-ht-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "swim" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("retreat");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("行動: 甲羅に引き込む", () => {
    it("FR-003 · FR-004: 頭が先に、途中で一度止まりながら出て、その後で四肢と尾が出る", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-ht-neck").length).toBe(1);
      // 四肢 4 本と尾
      expect(frame.querySelectorAll(".rs-ht-part").length).toBe(5);
      expect(frame.querySelectorAll(".rs-ht-part.rs-ht-limb").length).toBe(4);
      expect(frame.querySelectorAll(".rs-ht-part.rs-ht-tail").length).toBe(1);
      expect(css).toContain(".rs-ht-b-retreat .rs-ht-neck{animation:rs-ht-peek ");
      expect(css).toContain(".rs-ht-b-retreat .rs-ht-part{animation:rs-ht-tuck ");

      const peek = keyframes(css, "rs-ht-peek");
      const tuck = keyframes(css, "rs-ht-tuck");
      // 頭: 隠れている → 半分出して止まる → 出しきる
      expect(stops(peek, "transform:translateY(17px)")).toEqual([0, 6, 96, 100]);
      expect(stops(peek, "transform:translateY(7px)")).toEqual([16, 26]);
      expect(stops(peek, "transform:translateY(0)")).toEqual([38, 92]);
      // 四肢と尾: 頭が出しきった（38 %）後で出はじめる（40 %）
      expect(stops(tuck, "transform:translate(var(--rs-ht-x),var(--rs-ht-y))")).toEqual([
        0, 40, 96, 100,
      ]);
      expect(stops(tuck, "transform:translate(0,0)")).toEqual([54, 92]);
    });

    it("FR-005: 引き込みは頭 · 四肢 · 尾が同時で、出すのに掛かる時間の 4 分の 1 以下", () => {
      const { css } = setup();
      const peek = keyframes(css, "rs-ht-peek");
      const tuck = keyframes(css, "rs-ht-tuck");
      const [, startOut = Number.NaN, endIn = Number.NaN] = stops(
        peek,
        "transform:translateY(17px)",
      );
      const [, startIn = Number.NaN] = stops(peek, "transform:translateY(0)");
      const [allOut = Number.NaN, partsStartIn = Number.NaN] = stops(
        tuck,
        "transform:translate(0,0)",
      );
      const partsEndIn = stops(tuck, "transform:translate(var(--rs-ht-x),var(--rs-ht-y))")[2];
      // 同時: 頭と、四肢 · 尾の引き込みが、同じ時刻に始まり、同じ時刻に終わる
      expect(partsStartIn).toBe(startIn);
      expect(partsEndIn).toBe(endIn);
      expect((endIn - startIn) * 4).toBeLessThanOrEqual(allOut - startOut);
    });

    it("FR-006: 首は前後にまっすぐ出入りする（横にずらさない。首を振るのは、出しきっている間だけ）", () => {
      const { css } = setup();
      const peek = keyframes(css, "rs-ht-peek");
      expect(peek).not.toMatch(/translateX|translate\(|rotate|skew/);
      const look = keyframes(css, "rs-ht-look");
      const still = stops(look, "transform:rotate(0deg)");
      expect(still).toEqual([0, 56, 86, 100]);
      const [outFrom = Number.NaN, outTo = Number.NaN] = stops(peek, "transform:translateY(0)");
      expect(still[1]).toBeGreaterThanOrEqual(outFrom);
      expect(still[2]).toBeLessThanOrEqual(outTo);
    });

    it("隠れきっている時間は、周期のごく一部（15 % 以下）", () => {
      const [a = 0, b = 0, c = 0, d = 0] = stops(
        keyframes(setup().css, "rs-ht-peek"),
        "transform:translateY(17px)",
      );
      expect(b - a + (d - c)).toBeLessThanOrEqual(15);
    });

    it("FR-014: 歩く動き（肢の前後の振り · 甲羅の振れ）を混ぜない", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-ht-b-retreat [^{]*\.rs-ht-(limb|all)\{/);
    });
  });

  describe("行動: 歩く", () => {
    it("FR-012: 着く順は 左後 → 左前 → 右後 → 右前で、対角の 2 本がほぼ同時", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).toContain(".rs-ht-b-walk .rs-ht-limb{animation:rs-ht-step calc(3s / ");
      const phase = {
        fl: footfall(css, "fl", 3),
        fr: footfall(css, "fr", 3),
        hl: footfall(css, "hl", 3),
        hr: footfall(css, "hr", 3),
      };
      expect(phase).toEqual({ fl: 0, hr: 0.1, fr: 0.5, hl: 0.6 });
      // 側対の順（後肢の次に、同じ側の前肢が着く）: 左後 0.6 → 左前 1.0（= 0）→ 右後 0.1 → 右前 0.5
      const order = (["hl", "fl", "hr", "fr"] as const).map((k) => (phase[k] + 0.4) % 1);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
      // 対角の 2 本（左前と右後 · 右前と左後）の差は、周期の 4 分の 1 より小さい
      expect(phase.hr - phase.fl).toBeLessThan(0.25);
      expect(phase.hl - phase.fr).toBeLessThan(0.25);
      // 左右は半周期ずれる
      expect(phase.fr - phase.fl).toBe(0.5);
    });

    it("FR-012: 肢が着いている時間（後ろへ送る）が、浮いている時間（前へ戻す）より長い", () => {
      const step = keyframes(setup({ behavior: "walk" }).css, "rs-ht-step");
      expect(stops(step, "transform:rotate(var(--rs-ht-f))")).toEqual([0, 100]);
      const [back = 0] = stops(step, "transform:rotate(var(--rs-ht-r))");
      expect(back).toBeGreaterThan(50);
      expect(back).toBeLessThan(100);
    });

    it("FR-013: 頭 · 四肢 · 尾を引き込まない", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).not.toMatch(/\.rs-ht-b-walk [^{]*\.rs-ht-(neck|part)\{/);
      expect(css).not.toMatch(/\.rs-ht-b-walk [^{]*\{animation:rs-ht-(peek|tuck|look) /);
    });
  });

  describe("形態", () => {
    it("FR-002: 椎甲板 5 枚と肋甲板 4 対に模様があり、縁は 25 枚（項甲板 1 + 縁甲板 12 対）で、尾の真上で分かれる", () => {
      const { frame, css } = setup();
      const marks = [...frame.querySelectorAll(".rs-ht-mark")];
      expect(marks.length).toBe(13);
      expect(marks.filter((m) => m.getAttribute("cx") === "50").length).toBe(5);
      expect(marks.filter((m) => Number(m.getAttribute("cx")) < 50).length).toBe(4);
      expect(marks.filter((m) => Number(m.getAttribute("cx")) > 50).length).toBe(4);

      // 縁の継ぎ目: 楕円の周を、破線で 25 等分する
      const rim = frame.querySelector(".rs-ht-rim");
      const a = Number(rim?.getAttribute("ry"));
      const b = Number(rim?.getAttribute("rx"));
      const h = ((a - b) / (a + b)) ** 2;
      const perimeter = Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
      const dash =
        /\.rs-ht-rim\{[^}]*stroke-dasharray:([\d.]+) ([\d.]+);stroke-dashoffset:([\d.]+)\}/
          .exec(css)
          ?.slice(1)
          .map(Number) ?? [0, 0, 0];
      const [tick = 0, gap = 0, offset = 0] = dash;
      const pitch = tick + gap;
      expect(perimeter / pitch).toBeCloseTo(25, 2);
      // 楕円の線は右の中央から始まり、下（尾）→ 左 → 上（頭）へ回る。破線の中での位置（0〜tick が継ぎ目）
      const at = (turn: number) => (perimeter * turn + offset) % pitch;
      // 尾の真上（4 分の 1 周）は、継ぎ目の中心 = 臀甲板が 2 枚に分かれる
      expect(at(0.25)).toBeCloseTo(tick / 2, 1);
      // 頭の真上（4 分の 3 周）は、板の中央 = 項甲板
      expect(at(0.75)).toBeCloseTo((tick + pitch) / 2, 1);
    });

    it("FR-007: 四肢は太い 1 本の線と短い爪だけ（前肢は 5 本）。水かきと、腿の突起を描かない", () => {
      const { frame, css } = setup();
      const claws = (limb: string) =>
        (frame.querySelector(`.rs-ht-${limb} .rs-ht-claw`)?.getAttribute("d")?.match(/M/g) ?? [])
          .length;
      expect([claws("fl"), claws("fr")]).toEqual([5, 5]);
      // 後肢の爪の本数は、出典で確かめられなかった（仕様の「出典」）。左右が同じで、前肢より多くないことだけを見る
      expect(claws("hl")).toBe(claws("hr"));
      expect(claws("hl")).toBeGreaterThan(0);
      expect(claws("hl")).toBeLessThanOrEqual(5);
      // 爪は塗りの無い細い線（指の間を塗らない = 水かきが無い）で、肢の太さの半分より短い
      expect(css).toMatch(/\.rs-ht-claw\{fill:none;[^}]*stroke-width:2;/);
      for (const claw of frame.querySelectorAll(".rs-ht-claw")) {
        const d = claw.getAttribute("d") ?? "";
        for (const [, x1, y1, x2, y2] of d.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)) {
          expect(Math.hypot(Number(x2) - Number(x1), Number(y2) - Number(y1))).toBeLessThan(3);
        }
      }
      // 肢の中は、肢の線と爪の 2 つだけ（腿の突起などを足していない）
      for (const limb of frame.querySelectorAll(".rs-ht-limb")) {
        expect([...limb.children].map((c) => c.getAttribute("class"))).toEqual([
          "rs-ht-leg",
          "rs-ht-claw",
        ]);
      }
    });

    it("FR-008: 甲羅は頭 · 四肢 · 尾の上に重ねて描き、透けない。形を変えない", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-ht-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(".rs-ht-neck,.rs-ht-part")) {
        // 文書の順で、甲羅が後（= 上に描かれる）
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(css).not.toMatch(/opacity/);
      // 甲羅（塗り · 模様 · 継ぎ目）を動かすルールが無く、伸び縮み（scale）がどこにも無い
      expect(css).not.toMatch(/\.rs-ht-(shell|mark|seam|rim)\{[^}]*animation/);
      expect(css).not.toMatch(/scale/);
    });

    it("FR-016: アニメーション無しの絵は、頭 · 四肢 · 尾をすべて出した姿勢（動きを減らす設定で止まる姿勢）", () => {
      const { css } = setup();
      // 行動のクラスの無いルールには、transform の指定が無い（transform-origin だけ）
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-ht-") && !line.startsWith(".rs-ht-b-"));
      for (const rule of base) expect(rule).not.toMatch(/[;{]transform:/);
    });
  });

  describe("配色とモルフ", () => {
    it("FR-009: 黄色の甲羅に黒い模様、灰色がかった黄褐色の頭と四肢", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#e2b23a");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("#33271b");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#a8975c");
    });

    it("FR-010: 白黒は甲羅 · 頭 · 四肢がインク、継ぎ目と眼が抜き（模様は甲羅に溶かす）", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: モルフは野生型の 1 つだけ", () => {
      expect(HERMANN_TORTOISE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-ht-m-/);
    });

    it("color の指定は甲羅の色を、secondaryColor の指定は模様の色を置き換える", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("#654321");
    });
  });
});
