import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "../../src/spinners/LeopardGecko";
import type { LeopardGeckoBehavior, LeopardGeckoMorph } from "../../src/spinners/LeopardGecko";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/002-leopard-gecko/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof LeopardGeckoSpinner>[0] = {}) {
  render(<LeopardGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

describe("ヒョウモントカゲモドキ", () => {
  it("種の識別子は leopard-gecko で、仕様は 002", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.id).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.spec).toBe("002-leopard-gecko");
  });

  it("全種共通の書き方を守る（どの行動も 1 周期は 4 秒）", () => {
    expectSpinnerConventions(setup().css, "lg", LEOPARD_GECKO_INFO);
    expect(LEOPARD_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it("既定は、行動が「尾を振る」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-lg-b-tail-wave")).toBe(true);
    expect(svg?.classList.contains("rs-lg-m-normal")).toBe(true);
  });

  it.each(LEOPARD_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: LeopardGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-lg-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tail-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("行動: 尾を振る", () => {
    it("FR-005: 尾は入れ子の節で、根元から先へ遅れて揺れる（波が先へ伝わる）", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-lg-seg");
      expect(segments.length).toBeGreaterThanOrEqual(4);
      // 入れ子: どの節も、1 つ前の節の中にある
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      // 遅れ: 先の節ほど、位相が遅い（負の遅れの絶対値が小さい）
      const delays = [
        ...css.matchAll(/\.rs-lg-b-tail-wave \.rs-lg-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(segments.length - 1);
      expect([...delays].sort((a, b) => b - a)).toEqual(delays);
      expect(css).toContain(".rs-lg-b-tail-wave .rs-lg-seg{animation:rs-lg-wag ");
    });

    it("FR-007: 尾先の震えは、周期の終わり近くの短い間だけ", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(".rs-lg-rattle")).not.toBeNull();
      expect(css).toContain(".rs-lg-b-tail-wave .rs-lg-rattle{animation:rs-lg-rattle ");
      expect(keyframes(css, "rs-lg-rattle")).toMatch(
        /^0%,78%,94%,100%\{transform:rotate\(0deg\)\}/,
      );
    });

    it("舌は出さない", () => {
      expect(setup().css).not.toMatch(/\.rs-lg-b-tail-wave [^{]*\.rs-lg-tongue/);
    });
  });

  describe("行動: 舌でにおいを確かめる", () => {
    it("FR-012: 舌を 1 周期に 2 回出し入れし、出したままにしない", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      expect(frame.querySelectorAll(".rs-lg-tongue").length).toBe(1);
      expect(css).toContain(".rs-lg-b-tongue-flick .rs-lg-tongue{animation:rs-lg-flick ");
      const flick = keyframes(css, "rs-lg-flick");
      // 引っ込めている（scaleY(0)）時間が、出している時間より長い
      const hidden = /^([\d%,]+)\{transform:scaleY\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "18%", "30%", "58%", "70%", "100%"]);
      // 動きを止めたとき（アニメーション無し）は、舌を引っ込めている
      expect(css).toMatch(/\.rs-lg-tongue\{[^}]*transform:scaleY\(0\)\}/);
    });

    it("尾は波打たせず、ゆったり揺らす（尾先も震わせない）", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-lg-b-tongue-flick .rs-lg-seg{animation:rs-lg-sway ");
      expect(css).not.toMatch(/\.rs-lg-b-tongue-flick [^{]*\.rs-lg-rattle/);
    });
  });

  it("FR-006: 両眼にまぶたがあり、どの行動でも 1 周期に 1 回だけ閉じる", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-lg-lid").length).toBe(2);
    // 行動に依らないルール（行動のクラスが付いていない）
    expect(css).toMatch(
      /\n\.rs-lg-lid\{[^}]*animation:rs-lg-blink calc\(4s \/ var\(--rs-speed\)\)/,
    );
    // 閉じている（scaleX(1)）のは周期のごく一部
    const closed = /([\d%,]+)\{transform:scaleX\(1\)/.exec(keyframes(css, "rs-lg-blink"))?.[1];
    const [from = Number.NaN, to = Number.NaN] = (closed ?? "")
      .split(",")
      .map((v) => Number.parseFloat(v));
    expect(to - from).toBeGreaterThan(0);
    expect(to - from).toBeLessThanOrEqual(5);
    // 動きを止めたとき（アニメーション無し）は、眼を開けている
    expect(css).toMatch(/\.rs-lg-lid\{transform:scaleX\(0\)/);
  });

  it("FR-004: 指は細い線で描き、指先を広げない（趾下薄板を描かない）", () => {
    const { frame, css } = setup();
    const toes = frame.querySelectorAll(".rs-lg-toe");
    expect(toes.length).toBe(4);
    // 塗りの無い細い線だけ。指先に円や楕円（吸盤状の表現）を置かない
    expect(css).toMatch(/\.rs-lg-toe\{fill:none;[^}]*stroke-width:1\.5/);
    toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
  });

  describe("配色とモルフ", () => {
    it("FR-009: ノーマルは、黄色の体に暗色の斑", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#f0be3c");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#3a2a1c");
    });

    it("FR-010: 白黒は体と尾がインク、斑と眼が抜き", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tail")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(LEOPARD_GECKO_INFO.morphs.map((m) => [m.id] as const))(
      "モルフ %s を選べる",
      (morph: LeopardGeckoMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-lg-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("モルフごとに体の色が違う", () => {
      const colors = LEOPARD_GECKO_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-014: ブリザードは模様が無い（斑と尾の帯が、体と同じ色。白黒でも斑を抜かない）", () => {
      const color = setup({ morph: "blizzard" }).frame;
      expect(color.style.getPropertyValue("--rs-spot")).toBe(
        color.style.getPropertyValue("--rs-body"),
      );
      expect(color.style.getPropertyValue("--rs-tail")).toBe(
        color.style.getPropertyValue("--rs-body"),
      );
      document.body.innerHTML = "";
      const mono = setup({ morph: "blizzard", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-spot")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: アルビノは黒い色素を使わない（斑と眼が黒に近くない）", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of ["--rs-spot", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        const brightest = Math.max(
          ...[1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)),
        );
        expect(brightest, `${token} ${hex}`).toBeGreaterThan(0x90);
      }
    });

    it("color の指定は、どのモルフでも体の色を置き換える", () => {
      const { frame } = setup({ morph: "tangerine", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
