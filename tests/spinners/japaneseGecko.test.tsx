import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { JAPANESE_GECKO_INFO, JapaneseGeckoSpinner } from "../../src/spinners/JapaneseGecko";
import type { JapaneseGeckoBehavior } from "../../src/spinners/JapaneseGecko";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/007-japanese-gecko/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof JapaneseGeckoSpinner>[0] = {}) {
  render(<JapaneseGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** 部位ごとの振れ幅（`--rs-jg-a`）。符号が、振る向き。 */
function swing(css: string, part: string): number {
  const value = new RegExp(`\\.rs-jg-${part}\\{[^}]*--rs-jg-a:(-?[\\d.]+)deg`).exec(css)?.[1];
  return Number(value ?? Number.NaN);
}

/** 色の鮮やかさの目安（RGB の最大と最小の差）。 */
function chroma(hex: string): number {
  const channels = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return Math.max(...channels) - Math.min(...channels);
}

describe("ニホンヤモリ", () => {
  it("種の識別子は japanese-gecko で、仕様は 007", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-gecko");
    expect(JAPANESE_GECKO_INFO.id).toBe("japanese-gecko");
    expect(JAPANESE_GECKO_INFO.spec).toBe("007-japanese-gecko");
  });

  it("FR-011: 全種共通の書き方を守る（どの行動も 1 周期は 4 秒）", () => {
    expectSpinnerConventions(setup().css, "jg", JAPANESE_GECKO_INFO);
    expect(JAPANESE_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 4]);
  });

  it("既定は、行動が「壁を歩く」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("wall-walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-jg-b-wall-walk")).toBe(true);
    expect(svg?.classList.contains("rs-jg-m-normal")).toBe(true);
  });

  it.each(JAPANESE_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: JapaneseGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-jg-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("wall-walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("行動: 壁を歩く", () => {
    it("FR-004: 1 周期に、円を 1 周する（等速）", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-jg-orbit").length).toBe(1);
      expect(css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-orbit{animation:rs-jg-lap calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-jg-lap")).toBe(
        "0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}",
      );
      // 回す中心は、枠の中心
      expect(css).toMatch(/\.rs-jg-orbit\{transform-origin:50px 50px\}/);
    });

    it("FR-005 · FR-008: 対角の肢がそろい、同じ側の前後の肢は逆に動く", () => {
      const { frame, css } = setup();
      for (const limb of ["fl", "fr", "hl", "hr"]) {
        const group = frame.querySelector(`.rs-jg-${limb}`);
        expect(group?.classList.contains("rs-jg-sw"), limb).toBe(true);
        expect(group?.querySelectorAll(".rs-jg-leg").length, limb).toBe(1);
      }
      const [fl, fr, hl, hr] = ["fl", "fr", "hl", "hr"].map((limb) => swing(css, limb));
      expect(Math.abs(fl ?? 0)).toBeGreaterThan(0);
      // 体の左右にある肢を同じ向きに回すと、片方は前へ、もう片方は後ろへ出る。
      // 左右の前肢は同じ向き、後肢はその逆 → 左前と右後、右前と左後がそろう。
      expect(fr).toBe(fl);
      expect(hr).toBe(hl);
      expect(hl).toBe(-(fl ?? 0));
    });

    it("SC-001: 1 周に 4 歩（歩みの周期は 1 秒）", () => {
      expect(setup().css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-sw{animation:rs-jg-step calc(1s / var(--rs-speed)) ease-in-out infinite}",
      );
    });

    it("FR-006: 前半身と後半身を逆に振り（胴のくねり）、尾は入れ子の節で先ほど遅れる", () => {
      const { frame, css } = setup();
      expect(swing(css, "front")).toBe(-swing(css, "rear"));
      const segments = ["t1", "t2", "t3"].map((name) => frame.querySelector(`.rs-jg-${name}`));
      segments.forEach((segment, i) => {
        expect(segment?.classList.contains("rs-jg-sw")).toBe(true);
        if (i > 0) expect(segments[i - 1]?.contains(segment ?? null)).toBe(true);
      });
      const delays = [
        ...css.matchAll(/\.rs-jg-b-wall-walk \.rs-jg-t\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(3);
      expect([...delays].sort((a, b) => b - a)).toEqual(delays);
    });

    it("FR-015: 舌も獲物も見せない", () => {
      expect(setup().css).not.toMatch(/\.rs-jg-b-wall-walk [^{]*\.rs-jg-(tongue|moth|wing)/);
    });
  });

  describe("行動: 舌で眼を舐める", () => {
    it("FR-012: 左右の眼を 1 回ずつ、半周期ずらして舐め、舌を出したままにしない", () => {
      const { frame, css } = setup({ behavior: "eye-lick" });
      expect(frame.querySelectorAll(".rs-jg-tongue").length).toBe(2);
      expect(frame.querySelectorAll(".rs-jg-tongue-l, .rs-jg-tongue-r").length).toBe(2);
      expect(css).toContain(".rs-jg-b-eye-lick .rs-jg-tongue{animation:rs-jg-lick calc(4s / ");
      expect(css).toContain(
        ".rs-jg-b-eye-lick .rs-jg-tongue-l{animation-delay:calc(-2s / var(--rs-speed))}",
      );
      // 舌が出ているのは 12〜34 %（周期の半分より短い）
      const hidden =
        /^([\d%,]+)\{transform:scale\(0\)\}/.exec(keyframes(css, "rs-jg-lick"))?.[1]?.split(",") ??
        [];
      expect(hidden).toEqual(["0%", "12%", "34%", "100%"]);
      // 動きを止めたとき（アニメーション無し）は、舌を引っ込めている
      expect(css).toMatch(/\.rs-jg-tongue\{[^}]*transform:scale\(0\)\}/);
    });

    it("FR-012 · FR-015: 円を回らず、肢を動かさず、獲物を見せない", () => {
      const { css } = setup({ behavior: "eye-lick" });
      expect(css).not.toMatch(/\.rs-jg-b-eye-lick [^{]*\.rs-jg-(orbit|sw|moth|wing)/);
      expect(css).not.toMatch(/\.rs-jg-b-eye-lick [^{]*\.rs-jg-(fl|fr|hl|hr)\b/);
    });

    it("FR-012: 舐める側へ向けるのは首から先だけ（肢を載せた前半身 · 後半身を回さない）", () => {
      const { frame, css } = setup({ behavior: "eye-lick" });
      // 動かすのは、舌と頭だけ
      const animated = [...css.matchAll(/\.rs-jg-b-eye-lick ([^{]+)\{animation:/g)].flatMap((m) =>
        (m[1] ?? "").split(",").map((selector) => selector.replace(".rs-jg-b-eye-lick ", "")),
      );
      expect(animated.sort()).toEqual([".rs-jg-head", ".rs-jg-tongue"]);
      // 頭の節の中に、肢は無い（頭を回しても、足は壁の上を滑らない）
      expect(frame.querySelectorAll(".rs-jg-head .rs-jg-leg, .rs-jg-head .rs-jg-pad").length).toBe(
        0,
      );
      expect(css).toContain(
        ".rs-jg-b-eye-lick .rs-jg-head{animation:rs-jg-turn calc(4s / var(--rs-speed)) ease-in-out infinite}",
      );
    });
  });

  describe("行動: 虫を待ち伏せる", () => {
    it("FR-013: 周期の 7 割以上を動かずに待ち、終わり近くに 1 回だけ飛びつく", () => {
      const { css } = setup({ behavior: "ambush" });
      expect(css).toContain(".rs-jg-b-ambush .rs-jg-orbit{animation:rs-jg-pounce calc(4s / ");
      const pounce = keyframes(css, "rs-jg-pounce");
      expect(pounce).toMatch(/^0%,72%,96%,100%\{transform:rotate\(0deg\)\}/);
      // 飛びついた姿勢は 1 か所だけ
      expect([...pounce.matchAll(/rotate\((?!0deg)/g)].length).toBe(1);
      // 待つ間に歩かない
      expect(css).not.toMatch(/\.rs-jg-b-ambush [^{]*\.rs-jg-sw/);
    });

    it("FR-013: 獲物のガは、この行動のときだけ出て、飛びついたときに消える", () => {
      const { frame, css } = setup({ behavior: "ambush" });
      expect(frame.querySelectorAll(".rs-jg-moth").length).toBe(1);
      // 動きを止めたとき（アニメーション無し）は、ガを出さない
      expect(css).toMatch(/\.rs-jg-moth\{opacity:0\}/);
      expect(css).toContain(".rs-jg-b-ambush .rs-jg-moth{animation:rs-jg-flit calc(4s / ");
      const flit = keyframes(css, "rs-jg-flit");
      expect(flit).toMatch(/74%\{opacity:1;/);
      expect(flit).toMatch(/76%,90%\{opacity:0;/);
    });

    it("FR-014: 舌を伸ばして捕らない", () => {
      expect(setup({ behavior: "ambush" }).css).not.toMatch(/\.rs-jg-b-ambush [^{]*\.rs-jg-tongue/);
    });
  });

  it("FR-007: まぶたが無く、まばたきをしない（眼は 2 つの円のままで、動かさない）", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll("circle.rs-jg-eye").length).toBe(2);
    expect(frame.querySelectorAll("[class*='lid']").length).toBe(0);
    expect(css).not.toMatch(/lid|blink/);
    // 眼そのものに動きのルールを付けない
    expect(css).not.toMatch(/\.rs-jg-eye\{[^}]*animation/);
    expect(css).not.toMatch(/\.rs-jg-b-[a-z-]+ [^{]*\.rs-jg-eye/);
  });

  it("FR-002 · FR-016: 指は、幅の広い 5 本の線を扇形に開く（吸盤のような円盤を置かない）", () => {
    const { frame, css } = setup();
    const pads = frame.querySelectorAll(".rs-jg-pad");
    expect(pads.length).toBe(4);
    pads.forEach((pad) => {
      expect(pad.tagName.toLowerCase()).toBe("path");
      expect((pad.getAttribute("d") ?? "").match(/M/g)?.length).toBe(5);
    });
    expect(css).toMatch(/\.rs-jg-pad\{fill:none;[^}]*stroke-width:2\.2/);
    // 円は、眼とその膨らみだけ（頭の中にある）。肢に円や楕円を置かない
    const circles = frame.querySelectorAll("svg circle");
    expect(circles.length).toBe(4);
    circles.forEach((circle) => expect(circle.closest(".rs-jg-head")).not.toBeNull());
    expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
  });

  it("FR-016: 壁 · 窓 · 明かりを描かない（体と獲物のほかに、絵が無い）", () => {
    const { frame } = setup();
    const outside = [...frame.querySelectorAll("svg path, svg circle, svg rect, svg line")].filter(
      (el) => !el.closest(".rs-jg-orbit") && !el.closest(".rs-jg-moth"),
    );
    expect(outside).toEqual([]);
  });

  describe("配色とモルフ", () => {
    it("FR-009: 灰褐色の体に、やや濃い色の模様（鮮やかな色を使わない）", () => {
      const { frame } = setup();
      const body = frame.style.getPropertyValue("--rs-body");
      const spot = frame.style.getPropertyValue("--rs-spot");
      expect(body).toBe("#a09382");
      expect(spot).toBe("#7d7162");
      expect(chroma(body)).toBeLessThan(0x30);
      expect(chroma(spot)).toBeLessThan(0x30);
    });

    it("FR-010: 白黒は体がインク、模様と眼が抜き", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-017: モルフは野生型の 1 つだけ（モルフごとのルールを持たない）", () => {
      const { frame, svg, css } = setup({ morph: "normal" });
      expect(JAPANESE_GECKO_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(frame.getAttribute("data-morph")).toBe("normal");
      expect(svg?.classList.contains("rs-jg-m-normal")).toBe(true);
      expect(css).not.toContain(".rs-jg-m-");
    });

    it("color の指定は、体の色を置き換える", () => {
      const { frame } = setup({ color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
