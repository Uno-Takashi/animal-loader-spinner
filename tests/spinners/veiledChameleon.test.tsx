import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VEILED_CHAMELEON_INFO, VeiledChameleonSpinner } from "../../src/spinners/VeiledChameleon";
import type {
  VeiledChameleonBehavior,
  VeiledChameleonMorph,
} from "../../src/spinners/VeiledChameleon";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/004-veiled-chameleon/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof VeiledChameleonSpinner>[0] = {}) {
  render(<VeiledChameleonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** keyframes の中で、ある変形 · 値になっている時刻（%）。 */
function stops(css: string, name: string, value: string): number[] {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(keyframes(css, name));
  return (match?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
}

describe("エボシカメレオン", () => {
  it("種の識別子は veiled-chameleon で、仕様は 004", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("veiled-chameleon");
    expect(VEILED_CHAMELEON_INFO.id).toBe("veiled-chameleon");
    expect(VEILED_CHAMELEON_INFO.spec).toBe("004-veiled-chameleon");
  });

  it("全種共通の書き方を守る（1 周期は、見回す 4 秒 · 舌を撃ち出す 3 秒 · 体色で誇示する 4 秒）", () => {
    expectSpinnerConventions(setup().css, "vc", VEILED_CHAMELEON_INFO);
    expect(VEILED_CHAMELEON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 3, 4]);
  });

  it("既定は、行動が「見回す」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("look-around");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-vc-b-look-around")).toBe(true);
    expect(svg?.classList.contains("rs-vc-m-normal")).toBe(true);
  });

  it.each(VEILED_CHAMELEON_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: VeiledChameleonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-vc-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "camouflage" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("look-around");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("形", () => {
    it("FR-003: 足は、2 つの束に分かれて枝をまたぐ（指をばらばらに広げない）。揺れても動かない", () => {
      const { frame } = setup();
      const feet = frame.querySelectorAll(".rs-vc-foot");
      expect(feet.length).toBe(1);
      // 足 2 つ × 束 2 つ = 線 4 本
      expect(feet[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(4);
      expect(frame.querySelector(".rs-vc-branch")).not.toBeNull();
      // 足と枝は、揺れる部分の外にある
      const rock = frame.querySelector(".rs-vc-rock");
      expect(rock?.contains(feet[0] ?? null)).toBe(false);
      expect(rock?.contains(frame.querySelector(".rs-vc-branch"))).toBe(false);
    });

    it("FR-004: 尾は入れ子の節の渦巻きで、先ほど細い。止まったときは巻いている", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-vc-t");
      expect(segments.length).toBe(3);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      const widths = [...segments].map((s) =>
        Number(s.querySelector("path")?.getAttribute("stroke-width")),
      );
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      // アニメーション無しの節には、回転が無い（描いたままの渦巻き）
      expect(css).not.toMatch(/\n\.rs-vc-t\d?\{[^}]*transform:rotate/);
    });

    it("FR-005: 眼は、縁（抜き）· まぶた（体の色）· 小さな瞳の 3 つで、瞳は 1 つ（真横なので片側の眼だけ）", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-vc-ring").length).toBe(1);
      const pupils = frame.querySelectorAll(".rs-vc-pupil");
      expect(pupils.length).toBe(1);
      const ring = Number(frame.querySelector(".rs-vc-ring")?.getAttribute("r"));
      expect(Number(pupils[0]?.getAttribute("r"))).toBeLessThan(ring / 3);
    });
  });

  describe("行動: 見回す", () => {
    it("FR-005: 瞳だけが眼の縁に沿って一回りし、途中で止まる。頭は回さない", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-pupil{animation:rs-vc-look ");
      const look = keyframes(css, "rs-vc-look");
      expect(look).toMatch(/^0%,10%\{transform:rotate\(0deg\)\}/);
      expect(look).toMatch(/90%,100%\{transform:rotate\(360deg\)\}$/);
      // 止まる所（同じ角度が 2 つの時刻に続く）が 4 つ以上
      expect([...look.matchAll(/[\d.]+%,[\d.]+%\{/g)].length).toBeGreaterThanOrEqual(4);
      // 回るのは瞳だけ（頭や眼の全体を回すルールが無い）
      expect([...css.matchAll(/animation:rs-vc-look /g)].length).toBe(1);
    });

    it("FR-006: 尾の渦巻きは、1 周期に 1 回ゆるんで（負の角度）巻き直す", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-t{animation:rs-vc-loosen ");
      const loosen = keyframes(css, "rs-vc-loosen");
      expect(loosen).toMatch(/^0%,15%,85%,100%\{transform:rotate\(0deg\)\}/);
      expect(loosen).toMatch(/50%\{transform:rotate\(-\d+deg\)\}/);
    });

    it("FR-007: 体は、枝の高さを軸に前後に揺れる（1 周期に 2 往復）", () => {
      const { css } = setup();
      expect(css).toMatch(
        /\.rs-vc-b-look-around \.rs-vc-rock\{animation:rs-vc-rock calc\(2s \/ var\(--rs-speed\)\)/,
      );
      expect(css).toContain(".rs-vc-rock{transform-origin:50px 80px}");
      expect(keyframes(css, "rs-vc-rock")).toMatch(/skewX\(-[\d.]+deg\).*skewX\([\d.]+deg\)/);
    });

    it("FR-008 · FR-009: 帯の色は、なめらかに少しだけ変わって戻る（点滅しない）", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-glow{animation:rs-vc-tint ");
      expect(keyframes(css, "rs-vc-tint")).toBe("0%,100%{opacity:0}50%{opacity:.3}");
    });

    it("FR-012: 舌を出さない。胴も高く見せない", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-vc-b-look-around [^{]*\.rs-vc-(tongue|tip)/);
      expect(css).not.toMatch(/\.rs-vc-b-look-around [^{]*\.rs-vc-torso/);
    });
  });

  describe("行動: 舌を撃ち出す", () => {
    it("FR-013: 舌は 1 周期に 1 回。撃ち出すのは一瞬で、引き戻すほうが遅い。出したままにしない", () => {
      const { frame, css } = setup({ behavior: "tongue-strike" });
      expect(frame.querySelectorAll(".rs-vc-tongue").length).toBe(1);
      // 舌の先は、柄（線の太さ）より太い塊
      const tip = Number(frame.querySelector("circle.rs-vc-tip")?.getAttribute("r"));
      expect(tip * 2).toBeGreaterThan(
        Number(/\.rs-vc-tongue\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]),
      );
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-tongue{animation:rs-vc-shoot ");
      const hidden = stops(css, "rs-vc-shoot", "transform:scaleX(0)");
      const out = stops(css, "rs-vc-shoot", "transform:scaleX(1)");
      expect(hidden).toEqual([0, 38, 58, 100]);
      expect(out).toEqual([41, 46]);
      const shoot = (out[0] ?? 0) - (hidden[1] ?? 0);
      const retract = (hidden[2] ?? 0) - (out[1] ?? 0);
      expect(shoot).toBeLessThanOrEqual(3);
      expect(retract).toBeGreaterThanOrEqual(shoot * 3);
      // 舌が出ているのは、周期の 4 分の 1 より短い
      expect((hidden[2] ?? 0) - (hidden[1] ?? 0)).toBeLessThan(25);
      // 先の塊は、柄と同じ時刻に出入りする（潰さずに、丸いままずらす）
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-tip{animation:rs-vc-tip ");
      expect(stops(css, "rs-vc-tip", "transform:translateX(18px)")).toEqual(hidden);
      expect(stops(css, "rs-vc-tip", "transform:translateX(0px)")).toEqual(out);
      // 動きを止めたとき（アニメーション無し）は、舌を引っ込めている（先の塊は頭の後ろ）
      expect(css).toMatch(/\.rs-vc-tongue\{[^}]*transform:scaleX\(0\)\}/);
      expect(css).toMatch(/\.rs-vc-tip\{[^}]*transform:translateX\(18px\)\}/);
    });

    it("FR-014: 撃つ前に身を乗り出し、眼は前に向けたまま動かさない（見回さない）", () => {
      const { css } = setup({ behavior: "tongue-strike" });
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-rock{animation:rs-vc-lean ");
      // 舌が出ている間（38〜58 %）は、乗り出したまま
      expect(keyframes(css, "rs-vc-lean")).toMatch(/34%,60%\{transform:skewX\([\d.]+deg\)\}/);
      expect(css).not.toMatch(/\.rs-vc-b-tongue-strike [^{]*\.rs-vc-pupil/);
    });

    it("FR-014: 帯の色を変えず、尾も動かさない（誇示や見回しの動きを混ぜない）", () => {
      const { css } = setup({ behavior: "tongue-strike" });
      expect(css).not.toMatch(/\.rs-vc-b-tongue-strike [^{]*\.rs-vc-(glow|torso|t)[ {]/);
    });
  });

  describe("行動: 体色で誇示する", () => {
    it("FR-015: 帯が明るくなって戻る。暗くはしない（明るい帯を重ねるだけで、消えきらない）", () => {
      const { frame, css } = setup({ behavior: "display" });
      expect(css).toContain(".rs-vc-b-display .rs-vc-glow{animation:rs-vc-flare ");
      expect(keyframes(css, "rs-vc-flare")).toBe("0%,100%{opacity:.1}35%,75%{opacity:1}");
      // 明るい帯は、帯と同じ道筋の上に重なる（白黒では同じ抜きなので、色は変わらない）
      const bands = [...frame.querySelectorAll(".rs-vc-band")].map((e) => e.getAttribute("d"));
      const glows = [...frame.querySelectorAll(".rs-vc-glow")].map((e) => e.getAttribute("d"));
      expect(bands.length).toBe(2);
      expect(glows).toEqual(bands);
      // 体や帯を暗くする色の動き（fill · stroke の keyframes）は無い
      expect(css).not.toMatch(/@keyframes [\w-]+\{[^@]*(fill|stroke):/);
    });

    it("FR-016: 胴を高く見せ、尾を固く巻き（正の角度）、見回すときより速く揺れる", () => {
      const { css } = setup({ behavior: "display" });
      expect(css).toContain(".rs-vc-b-display .rs-vc-torso{animation:rs-vc-flat ");
      expect(keyframes(css, "rs-vc-flat")).toMatch(/scale\(1\.\d+,1\.\d+\)/);
      expect(css).toContain(".rs-vc-b-display .rs-vc-t{animation:rs-vc-curl ");
      expect(keyframes(css, "rs-vc-curl")).toMatch(/35%,75%\{transform:rotate\(\d+deg\)\}/);
      expect(css).toMatch(
        /\.rs-vc-b-display \.rs-vc-rock\{animation:rs-vc-rock calc\(1s \/ var\(--rs-speed\)\)/,
      );
    });

    it("FR-016: 舌を出さず、眼も回さない", () => {
      const { css } = setup({ behavior: "display" });
      expect(css).not.toMatch(/\.rs-vc-b-display [^{]*\.rs-vc-(tongue|tip|pupil)/);
    });
  });

  describe("配色とモルフ", () => {
    it("FR-008: ノーマルは、緑の体に黄の帯。明るくなった帯は青緑", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#58a83c");
      expect(frame.style.getPropertyValue("--rs-band")).toBe("#d9b534");
      expect(frame.style.getPropertyValue("--rs-glow")).toBe("#5ff2e0");
    });

    it("FR-010: 白黒は体 · 枝 · 舌がインク、帯 · 明るい帯 · 瞳が抜き（帯の色は変わらない）", () => {
      const { frame } = setup({ variant: "mono" });
      for (const token of ["body", "branch", "flesh"]) {
        expect(frame.style.getPropertyValue(`--rs-${token}`), token).toBe("var(--rs-ink)");
      }
      for (const token of ["band", "glow", "eye"]) {
        expect(frame.style.getPropertyValue(`--rs-${token}`), token).toBe("var(--rs-paper)");
      }
    });

    it.each(VEILED_CHAMELEON_INFO.morphs.map((m) => [m.id] as const))(
      "モルフ %s を選べる",
      (morph: VeiledChameleonMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-vc-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("FR-017: 色素の抜けた斑（足先から下肢 · 冠 · 顎）は、トランスルーセントでだけ、色素の無い色になる", () => {
      const { frame, css } = setup();
      // 斑になる部位: 下肢（2 本）· 足 · 冠と顎の斑
      expect(frame.querySelector(".rs-vc-shin")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(frame.querySelectorAll(".rs-vc-foot").length).toBe(1);
      expect(frame.querySelector(".rs-vc-patch")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // 既定（ノーマル）では体と同じ色。斑の色を切り替えるのは、トランスルーセントのクラスだけ
      expect(css).toContain(".rs-vc-patch{fill:var(--rs-vc-p,var(--rs-body))}");
      expect(css).toMatch(
        /\.rs-vc-shin,\.rs-vc-foot\{[^}]*stroke:var\(--rs-vc-p,var\(--rs-body\)\)/,
      );
      expect(css).toContain(".rs-vc-m-translucent{--rs-vc-p:var(--rs-flesh)}");
      expect(css).not.toContain(".rs-vc-m-normal");
    });

    it("FR-018: トランスルーセントの体と帯の色はノーマルと同じ。斑の色は行動で変わらない", () => {
      const tokens = (morph: VeiledChameleonMorph) => {
        const { frame } = setup({ morph });
        const values = ["body", "band", "glow", "flesh"].map((t) =>
          frame.style.getPropertyValue(`--rs-${t}`),
        );
        document.body.innerHTML = "";
        return values;
      };
      const [body, band, glow, flesh] = tokens("normal");
      const [tBody, tBand, tGlow, tFlesh] = tokens("translucent");
      expect([tBody, tBand, tGlow]).toEqual([body, band, glow]);
      // 斑は、舌の色とは別の、白に寄せすぎない桃色（白い背景で輪郭が溶けない）
      expect(tFlesh).not.toBe(flesh);
      const lightness = (hex: string) =>
        [1, 3, 5].reduce((sum, i) => sum + Number.parseInt(hex.slice(i, i + 2), 16), 0);
      expect(lightness(tFlesh ?? "")).toBeLessThan(0xe0 * 3);
      // 斑の部位に、動きや色の変化のルールが無い
      const { css } = setup({ morph: "translucent", behavior: "display" });
      expect(css).not.toMatch(/\.rs-vc-b-[a-z-]+ [^{]*\.rs-vc-(patch|shin|foot)/);
    });

    it("FR-019: モルフはノーマルとトランスルーセントの 2 つ（パイドは同じモルフの別名なので、別にしない）", () => {
      expect(VEILED_CHAMELEON_INFO.morphs.map((m) => m.id)).toEqual(["normal", "translucent"]);
    });

    it("FR-019: モルフは形と動きを変えない（モルフのクラスの下に、動きや出し入れのルールが無い）", () => {
      const { css } = setup({ morph: "translucent" });
      expect(css).not.toMatch(/\.rs-vc-m-[a-z-]+ /);
      expect(css).not.toMatch(/\.rs-vc-m-[^{]*\{[^}]*(animation|transform|opacity)/);
    });

    it("color の指定は、どのモルフでも体の色を置き換える", () => {
      const { frame } = setup({ morph: "translucent", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });

  it("FR-003 · FR-004 · FR-009: 描いてはいけないもの（切れた尾 · 再生した尾 · ばらばらの指 · 背景に合わせる色）が無い", () => {
    const { frame, css } = setup();
    // 尾の節は 1 本の渦巻きとしてつながっている（途中で切れた節 · 別の色の節が無い）
    const tail = [...frame.querySelectorAll(".rs-vc-t path")].map((p) => p.getAttribute("d") ?? "");
    tail.forEach((d, i) => {
      const next = tail[i + 1];
      if (next === undefined) return;
      const end = /([\d.]+) ([\d.]+)$/.exec(d);
      expect(next.startsWith(`M${end?.[1]} ${end?.[2]}`), `${d} → ${next}`).toBe(true);
    });
    // 指を 1 本ずつ描く要素（細い線の束）が無い
    expect(frame.querySelector("[class*=toe]")).toBeNull();
    // 背景の色（抜きの色 · Canvas）を体に使わない
    expect(css).not.toMatch(/Canvas|--rs-paper|currentColor/);
  });
});
