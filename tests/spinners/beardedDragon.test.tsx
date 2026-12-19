import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BEARDED_DRAGON_INFO, BeardedDragonSpinner } from "../../src/spinners/BeardedDragon";
import type { BeardedDragonBehavior, BeardedDragonMorph } from "../../src/spinners/BeardedDragon";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/003-bearded-dragon/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof BeardedDragonSpinner>[0] = {}) {
  render(<BeardedDragonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** 色（#rrggbb）の明るさの目安（3 つの成分の和）。 */
function brightness(hex: string): number {
  return [1, 3, 5].reduce((sum, i) => sum + Number.parseInt(hex.slice(i, i + 2), 16), 0);
}

/** path の d に並ぶ点（x, y）。この種の絵は、絶対座標の M · L · C · Z だけで描いている。 */
function points(d: string | null | undefined): [number, number][] {
  const values = (d ?? "").match(/-?[\d.]+/g)?.map(Number) ?? [];
  const result: [number, number][] = [];
  for (let i = 0; i + 1 < values.length; i += 2) result.push([values[i] ?? 0, values[i + 1] ?? 0]);
  return result;
}

/** 動きを止めたときの姿勢を決める、行動のクラスの無いルールの中身。 */
function baseRule(css: string, name: string): string {
  return new RegExp(`\\n\\.${name}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
}

describe("フトアゴヒゲトカゲ", () => {
  it("種の識別子は bearded-dragon で、仕様は 003", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("bearded-dragon");
    expect(BEARDED_DRAGON_INFO.id).toBe("bearded-dragon");
    expect(BEARDED_DRAGON_INFO.spec).toBe("003-bearded-dragon");
  });

  it("全種共通の書き方を守る（FR-009: どの行動も 1 周期は 4 秒）", () => {
    expectSpinnerConventions(setup().css, "bd", BEARDED_DRAGON_INFO);
    expect(BEARDED_DRAGON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 4]);
  });

  it("既定は、行動が「アームウェービング」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("arm-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-bd-b-arm-wave")).toBe(true);
    expect(svg?.classList.contains("rs-bd-m-normal")).toBe(true);
  });

  it.each(BEARDED_DRAGON_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: BeardedDragonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-bd-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "frill" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("arm-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("形", () => {
    it("FR-002 · FR-013: 「ひげ」は 1 つで、下あごと一緒に動く喉の下の部位（首の周りの襟ではない）", () => {
      const { frame } = setup();
      const beards = frame.querySelectorAll(".rs-bd-beard");
      expect(beards.length).toBe(1);
      expect(frame.querySelector(".rs-bd-head .rs-bd-jaw .rs-bd-beard")).not.toBeNull();
      // 膨らませる中心は、下あごの下（頭の中）。首や胴の側には置かない
      expect(frame.querySelector(".rs-bd-torso .rs-bd-beard")).toBeNull();
    });

    it("FR-017: 尾は、頭と胴を合わせた長さとほぼ同じ（0.85 倍以上）で、長すぎない", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-bd-tail").length).toBe(1);
      const tail = points(frame.querySelector(".rs-bd-tail")?.getAttribute("d"));
      // 尾の付け根（腰）は、path の始点と終点の真ん中。尾の先は、いちばん左の点
      const first = tail[0] ?? [0, 0];
      const last = tail[tail.length - 1] ?? [0, 0];
      const hip: [number, number] = [(first[0] + last[0]) / 2, (first[1] + last[1]) / 2];
      const tip = tail.reduce((a, b) => (b[0] < a[0] ? b : a), first);
      // 鼻先は、頭の部位のいちばん右の点
      const snout = [...frame.querySelectorAll(".rs-bd-head path.rs-bd-body")]
        .flatMap((path) => points(path.getAttribute("d")))
        .reduce((a, b) => (b[0] > a[0] ? b : a), hip);
      const tailLength = Math.hypot(hip[0] - tip[0], hip[1] - tip[1]);
      const headAndBody = Math.hypot(snout[0] - hip[0], snout[1] - hip[1]);
      // 枠（0〜100）の中に収まっている
      expect(tip[0]).toBeGreaterThanOrEqual(0);
      expect(snout[0]).toBeLessThanOrEqual(100);
      expect(tailLength / headAndBody).toBeGreaterThanOrEqual(0.85);
      expect(tailLength / headAndBody).toBeLessThanOrEqual(1.3);
    });

    it("FR-004: 肢は 4 本で、回すのは手前の前肢の 1 本だけ", () => {
      const { frame, css } = setup();
      // 手前の前肢は、上腕と、ひじから先の 2 つの線。ほかの 3 本は 1 つずつ
      expect(frame.querySelectorAll(".rs-bd-limb").length).toBe(5);
      expect(frame.querySelectorAll(".rs-bd-arm").length).toBe(1);
      expect(frame.querySelectorAll(".rs-bd-arm .rs-bd-limb").length).toBe(2);
      expect(frame.querySelectorAll(".rs-bd-arm .rs-bd-fore .rs-bd-limb").length).toBe(1);
      // 肢そのもの（ほかの 3 本）を動かすルールが無い
      expect(css).not.toMatch(/\.rs-bd-limb\{[^}]*animation/);
    });

    it("FR-012: 動きを止めた姿は、四肢を地面につけ、口を閉じ、「ひげ」が淡い色でしぼんでいる", () => {
      const { css } = setup();
      // 動かす部位の既定のルールは、回す中心だけを持つ（回転 · 拡大を持たない）
      for (const part of ["rs-bd-arm", "rs-bd-fore", "rs-bd-head", "rs-bd-jaw"]) {
        expect(baseRule(css, part), part).toMatch(/^transform-origin:[\d.]+px [\d.]+px$/);
      }
      expect(baseRule(css, "rs-bd-beard")).toMatch(
        /^fill:var\(--rs-beard\);transform-origin:[\d.]+px [\d.]+px$/,
      );
    });
  });

  describe("行動: アームウェービング", () => {
    it("FR-003: 手前の前肢を、肩を中心に 1 周期で 2 回転させる", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(4s / ");
      expect(keyframes(css, "rs-bd-wave")).toBe(
        "0%{transform:rotate(0deg)}32%{transform:rotate(360deg)}64%,100%{transform:rotate(720deg)}",
      );
    });

    it("FR-003: ひじを曲げるのは回している間だけで、地面に下ろすときは伸びている", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-fore{animation:rs-bd-flex calc(4s / ");
      // 1 回転の始めと終わり（0 · 32 · 64 %）で伸び、その真ん中（16 · 48 %）でいちばん曲がる
      expect(keyframes(css, "rs-bd-flex")).toBe(
        "0%,32%,64%,100%{transform:rotate(0deg)}16%,48%{transform:rotate(-40deg)}",
      );
    });

    it("FR-005: 前肢を下ろしてから、頭をゆっくり 1 回だけ下げて戻す", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-head{animation:rs-bd-bow calc(4s / ");
      const bow = keyframes(css, "rs-bd-bow");
      // 頭が動き始めるのは 68 %（前肢が下りる 64 % より後）
      expect(bow).toMatch(/^0%,68%,100%\{transform:rotate\(0deg\)\}/);
      // 下げるのは 1 回だけ（0 以外の角度の区切りが 1 つ）
      expect([...bow.matchAll(/\{transform:rotate\(([\d.-]+)deg\)\}/g)].map((m) => m[1])).toEqual([
        "0",
        "10",
      ]);
    });

    it("FR-006: 速いヘッドボビングをせず、「ひげ」を黒くも膨らませもしない", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-bd-b-arm-wave [^{]*\.rs-bd-beard/);
      expect(css).not.toMatch(/\.rs-bd-b-arm-wave [^{]*\{[^}]*rs-bd-(bob|flare)/);
      expect(keyframes(css, "rs-bd-bow")).not.toContain("--rs-flare");
    });
  });

  describe("行動: ヘッドボビング", () => {
    it("FR-010: 頭を素早く上下に振る（3 回ずつ、2 度）", () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).toContain(".rs-bd-b-head-bob .rs-bd-head{animation:rs-bd-bob calc(4s / ");
      const bob = keyframes(css, "rs-bd-bob");
      const down = /([\d%,]+)\{transform:rotate\(9deg\)\}/.exec(bob)?.[1]?.split(",") ?? [];
      expect(down).toEqual(["6%", "18%", "30%", "56%", "68%", "80%"]);
      // 1 回の上下は 12 %（4 秒の周期で 0.48 秒）。アームウェービングの会釈（下げて戻すのに 1 秒以上）より速い
      expect(bob).toContain("12%,24%,62%,74%{transform:rotate(-5deg)}");
    });

    it("FR-010: 振っている間、「ひげ」を膨らませて黒くする", () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).toContain(".rs-bd-b-head-bob .rs-bd-beard{animation:rs-bd-flare calc(2s / ");
      const stops = [...keyframes(css, "rs-bd-flare").matchAll(/\{([^}]*)\}/g)].map((m) => m[1]);
      expect(stops.length).toBeGreaterThan(0);
      for (const stop of stops) {
        // どの時点でも黒く、もとより大きい
        expect(stop).toContain("fill:var(--rs-flare)");
        const [x = 0, y = 0] = (/scale\(([\d.,]+)\)/.exec(stop ?? "")?.[1] ?? "")
          .split(",")
          .map(Number);
        expect(x).toBeGreaterThan(1);
        expect(y).toBeGreaterThan(1);
      }
    });

    it("FR-010: 前肢を回さない · 口を開けない", () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).not.toMatch(/\.rs-bd-b-head-bob [^{]*\.rs-bd-(arm|fore|jaw)/);
    });
  });

  describe("行動: 口を開けて体温調節", () => {
    it("FR-011: 口を開け、1 周期の 3 割以上を開けたままにして、閉じる", () => {
      const { frame, css } = setup({ behavior: "gaping" });
      expect(frame.querySelectorAll(".rs-bd-jaw").length).toBe(1);
      expect(frame.querySelectorAll(".rs-bd-mouth").length).toBeGreaterThan(0);
      expect(css).toContain(".rs-bd-b-gaping .rs-bd-jaw{animation:rs-bd-gape calc(4s / ");
      const gape = keyframes(css, "rs-bd-gape");
      expect(gape).toMatch(/^0%,8%,84%,100%\{transform:rotate\(0deg\)\}/);
      const [from = Number.NaN, to = Number.NaN] = (
        /([\d%,]+)\{transform:rotate\(27deg\)\}/.exec(gape)?.[1] ?? ""
      )
        .split(",")
        .map((v) => Number.parseFloat(v));
      expect(to - from).toBeGreaterThanOrEqual(30);
    });

    it("FR-011: 「ひげ」を膨らませず黒くもしない · 頭を振らない · 前肢を回さない", () => {
      const { css } = setup({ behavior: "gaping" });
      expect(css).not.toMatch(/\.rs-bd-b-gaping [^{]*\.rs-bd-(beard|head|arm|fore)/);
      expect(keyframes(css, "rs-bd-gape")).not.toContain("--rs-flare");
    });
  });

  describe("配色とモルフ", () => {
    it("FR-007: ノーマルは、砂色の体に濃い色の模様、淡い色の喉", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#c9a063");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#8f6a3e");
      expect(frame.style.getPropertyValue("--rs-beard")).toBe("#dfc38c");
    });

    it("FR-008: 白黒は体と「ひげ」がインク、模様 · 前肢の縁 · 眼 · 口の中が抜き", () => {
      const { frame, css } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-beard")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-flare")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("var(--rs-paper)");
      // 回す前肢の下に、模様と同じ色（白黒では抜き）の太い線を敷いて、胴と見分ける
      expect(frame.querySelector(".rs-bd-arm .rs-bd-rim")).not.toBeNull();
      expect(css).toMatch(/\.rs-bd-rim\{fill:none;stroke:var\(--rs-spot\)/);
    });

    it.each(BEARDED_DRAGON_INFO.morphs.map((m) => [m.id] as const))(
      "モルフ %s を選べる（「ひげ」は、どのモルフでも既定では淡い色）",
      (morph: BeardedDragonMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-bd-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
        expect(brightness(frame.style.getPropertyValue("--rs-beard"))).toBeGreaterThan(
          brightness(frame.style.getPropertyValue("--rs-body")),
        );
      },
    );

    it("モルフごとに体の色が違う", () => {
      const colors = BEARDED_DRAGON_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-014: ゼロは背の模様が無い（模様を体と同じ色で塗る。白黒でも抜かない）", () => {
      const { frame, css } = setup({ morph: "zero" });
      expect(frame.querySelectorAll(".rs-bd-pat").length).toBeGreaterThanOrEqual(4);
      expect(css).toContain(".rs-bd-m-zero .rs-bd-pat{fill:var(--rs-body)}");
      // ほかのモルフには、模様を消すルールが無い
      expect([...css.matchAll(/\.rs-bd-m-([a-z-]+)/g)].map((m) => m[1])).toEqual(["zero"]);
    });

    it("FR-015: ハイポは、体と模様がノーマルより明るい", () => {
      const normal = setup().frame;
      const body = normal.style.getPropertyValue("--rs-body");
      const spot = normal.style.getPropertyValue("--rs-spot");
      document.body.innerHTML = "";
      const hypo = setup({ morph: "hypo" }).frame;
      expect(brightness(hypo.style.getPropertyValue("--rs-body"))).toBeGreaterThan(
        brightness(body),
      );
      expect(brightness(hypo.style.getPropertyValue("--rs-spot"))).toBeGreaterThan(
        brightness(spot),
      );
    });

    it("color の指定は、どのモルフでも体の色を置き換える", () => {
      const { frame } = setup({ morph: "red", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
