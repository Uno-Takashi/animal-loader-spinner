import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CORN_SNAKE_INFO, CornSnakeSpinner } from "../../src/spinners/CornSnake";
import type { CornSnakeBehavior, CornSnakeMorph } from "../../src/spinners/CornSnake";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// specs/005-corn-snake/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props: Parameters<typeof CornSnakeSpinner>[0] = {}) {
  render(<CornSnakeSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** `#rrggbb` を、赤 · 緑 · 青の 3 つの数にする。 */
function channels(hex: string): [number, number, number] {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** 道筋の上の線（体と斑）の、頭から後ろへの長さ（`--rs-cs-o`）と太さ。CSS に書いた順。 */
function lines(css: string, name: string): { width: number; length: number }[] {
  return [
    ...css.matchAll(
      new RegExp(`\\.rs-cs-${name}\\{stroke-width:([\\d.]+);--rs-cs-o:([\\d.]+)px\\}`, "g"),
    ),
  ].map((m) => ({ width: Number(m[1]), length: Number(m[2]) }));
}

const TOKENS = ["--rs-body", "--rs-blotch", "--rs-edge", "--rs-eye", "--rs-tongue"] as const;

describe("コーンスネーク", () => {
  it("種の識別子は corn-snake で、仕様は 005", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("corn-snake");
    expect(CORN_SNAKE_INFO.id).toBe("corn-snake");
    expect(CORN_SNAKE_INFO.spec).toBe("005-corn-snake");
  });

  it("全種共通の書き方を守る（どの行動も 1 周期は 4 秒）", () => {
    expectSpinnerConventions(setup().css, "cs", CORN_SNAKE_INFO);
    expect(CORN_SNAKE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it("既定は、行動が「蛇行して進む」、モルフが「ノーマル」", () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("slither");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-cs-b-slither")).toBe(true);
    expect(svg?.classList.contains("rs-cs-m-normal")).toBe(true);
  });

  it.each(CORN_SNAKE_INFO.behaviors.map((b) => [b.id] as const))(
    "行動 %s を選べる",
    (behavior: CornSnakeBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-cs-b-${behavior}`)).toBe(true);
    },
  );

  it("知らない行動 · モルフが実行時に来たら、既定にする", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("slither");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("形", () => {
    it("FR-004: 体 · 斑 · 頭 · 尾の先が、1 つの道筋を共有する", () => {
      const { frame, css } = setup();
      const onTrack = [...frame.querySelectorAll(".rs-cs-ln")];
      expect(onTrack.length).toBeGreaterThanOrEqual(10);
      const track = onTrack[0]?.getAttribute("d") ?? "";
      expect(track.endsWith("Z")).toBe(true);
      for (const line of onTrack) {
        expect(line.getAttribute("d")).toBe(track);
        // 長さを 100 に正規化している（線の長さとずれを、道筋に対する割合で書ける）
        expect(line.getAttribute("pathLength")).toBe("100");
      }
      // 頭と尾の先は、同じ道筋に載る
      expect(css).toContain(`.rs-cs-on{offset-path:path("${track}");offset-rotate:auto}`);
      expect(frame.querySelectorAll(".rs-cs-on").length).toBe(2);
      expect(frame.querySelector(".rs-cs-on.rs-cs-head")).not.toBeNull();
      expect(frame.querySelector(".rs-cs-on.rs-cs-tail")).not.toBeNull();
    });

    it("FR-002 · FR-014: 尾は先へ向かって、小さな段で細くなる", () => {
      const taper = lines(setup().css, "t\\d+");
      expect(taper.length).toBeGreaterThanOrEqual(10);
      // CSS に書いた順（尾の先から）に、太くなり、短くなる
      taper.forEach((line, i) => {
        const next = taper[i + 1];
        if (!next) return;
        expect(next.width).toBeGreaterThan(line.width);
        expect(next.length).toBeLessThan(line.length);
        // 1 段は 1 未満（段が大きいと、尾が節に見える）
        expect(next.width - line.width).toBeLessThan(1);
      });
      expect(taper[0]?.width).toBeLessThanOrEqual(1.5);
    });

    it("FR-008: 体は輪を閉じない（頭が自分の尾に届かない）", () => {
      const { css } = setup();
      const longest = Math.max(...lines(css, "t\\d+").map((l) => l.length));
      // 道筋の全長は 100。尾の先の三角を足しても、頭との間が 3 割ほど空く
      expect(longest).toBeLessThanOrEqual(70);
      // 尾の先は、いちばん長い線の端にある
      expect(css).toContain(`.rs-cs-tail{offset-distance:${100 - longest}%}`);
    });

    it("FR-014: 尾の先は細く尖り、ガラガラ（発音器）· 節 · 膨らみが無い", () => {
      const { frame } = setup();
      // 尾の先は、三角 1 つ
      const tip = frame.querySelectorAll(".rs-cs-tail *");
      expect(tip.length).toBe(1);
      expect(tip[0]?.tagName.toLowerCase()).toBe("path");
      expect(tip[0]?.getAttribute("d")).toMatch(/^M[^MCQA]+Z$/);
      // 円 · 楕円は、眼の 2 つだけ（尾に、丸い節を置かない）
      expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
      expect(frame.querySelectorAll("svg circle").length).toBe(2);
      expect(frame.querySelector("[class*=rattle-seg],[class*=bead],[class*=button]")).toBeNull();
    });

    it("FR-002 · FR-015: 眼は両側に 1 つずつの丸い瞳。頭の上に、槍の穂先の形の斑", () => {
      const { frame } = setup();
      const eyes = [...frame.querySelectorAll(".rs-cs-head .rs-cs-eye")];
      expect(eyes.length).toBe(2);
      for (const eye of eyes) expect(eye.tagName.toLowerCase()).toBe("circle");
      // 頭の中心線（y = 0）をはさんで、左右に対称
      const [left, right] = eyes.map((eye) => Number(eye.getAttribute("cy")));
      expect(left).toBe(-(right ?? Number.NaN));
      expect(eyes[0]?.getAttribute("cx")).toBe(eyes[1]?.getAttribute("cx"));
      expect(frame.querySelectorAll(".rs-cs-head .rs-cs-blotch").length).toBe(1);
      // 牙 · 開いた口を描かない
      expect(frame.querySelector("[class*=fang],[class*=mouth],[class*=hood]")).toBeNull();
    });

    it("FR-007: まぶたが無く、まばたきをしない", () => {
      const { frame, css } = setup();
      expect(frame.querySelector("[class*=lid],[class*=blink]")).toBeNull();
      const names = [...css.matchAll(/@keyframes rs-cs-([\w-]+)/g)].map((m) => m[1]);
      expect(names.sort()).toEqual(["flick", "go", "lead", "rattle", "reach", "strike"]);
      // 眼を動かすルールが無い
      expect(css).not.toMatch(/\.rs-cs-eye\{[^}]*(animation|transform)/);
    });
  });

  describe("行動: 蛇行して進む", () => {
    it("FR-003 · FR-005: 体と斑は、同じ動きで、一定の速さで道筋を 1 周する", () => {
      const { frame, css } = setup();
      // 体も斑も rs-cs-ln。1 つのルールで動くので、斑が体の上を滑らない
      expect(frame.querySelectorAll(".rs-cs-ln.rs-cs-mk").length).toBe(3);
      expect(css).toContain(
        ".rs-cs-b-slither .rs-cs-ln{animation:rs-cs-go calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-cs-go")).toBe(
        "0%{stroke-dashoffset:var(--rs-cs-o)}100%{stroke-dashoffset:calc(var(--rs-cs-o) - 100px)}",
      );
      // 頭と尾の先も、同じ 4 秒で 1 周する
      expect(css).toContain(
        ".rs-cs-b-slither .rs-cs-on{animation:rs-cs-lead calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-cs-lead")).toBe("0%{offset-distance:0%}100%{offset-distance:100%}");
    });

    it("FR-004: 尾の先は、止まっているときの位置のぶんだけ遅れて、同じ道筋を進む", () => {
      const { css } = setup();
      const at = Number(/\.rs-cs-tail\{offset-distance:([\d.]+)%\}/.exec(css)?.[1]);
      const delay = Number(
        /\.rs-cs-b-slither \.rs-cs-tail\{animation-delay:calc\(-([\d.]+)s/.exec(css)?.[1],
      );
      expect(delay).toBeCloseTo((4 * at) / 100, 5);
    });

    it("FR-006: 舌は二叉で、1 周期に 2 回だけ出し、出したままにしない", () => {
      const { frame, css } = setup();
      const tongues = frame.querySelectorAll(".rs-cs-tongue");
      expect(tongues.length).toBe(1);
      // 1 本の柄から、先が 2 つに分かれる（M が 2 つ = 枝が 2 本）
      expect(tongues[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(css).toContain(".rs-cs-b-slither .rs-cs-tongue{animation:rs-cs-flick ");
      const flick = keyframes(css, "rs-cs-flick");
      const hidden = /^([\d%,]+)\{transform:scaleX\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "27%", "39%", "77%", "89%", "100%"]);
      // 動きを止めたとき（アニメーション無し）は、舌を引っ込めている
      expect(css).toMatch(/\.rs-cs-tongue\{[^}]*transform:scaleX\(0\)\}/);
    });

    it("FR-013: 尾を震わせず、頭を突き出さない（移動と威嚇を混ぜない）", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-cs-b-slither [^{]*\.rs-cs-(rt|nk)\b/);
      expect(css).not.toMatch(/\.rs-cs-b-slither [^{]*\{[^}]*rs-cs-(rattle|strike|reach)/);
      // 震わせる尾は、既定では隠してある
      expect(css).toMatch(/\.rs-cs-rt\{opacity:0;/);
    });
  });

  describe("行動: 尾を震わせて威嚇する", () => {
    it("FR-012: 体は進まない", () => {
      const { css } = setup({ behavior: "tail-rattle" });
      expect(css).not.toMatch(/\.rs-cs-b-tail-rattle [^{]*\{[^}]*rs-cs-(go|lead)/);
      expect(css).not.toMatch(/\.rs-cs-b-tail-rattle \.rs-cs-(ln|on)\{/);
    });

    it("FR-012: 尾の先を、根元から細かく震わせ続ける", () => {
      const { frame, css } = setup({ behavior: "tail-rattle" });
      // 線で描いた尾（細い線と先端）を隠し、同じ位置 · 同じ形の 1 つの塗りに差し替える
      expect(frame.querySelectorAll(".rs-cs-rt").length).toBe(1);
      expect(frame.querySelectorAll(".rs-cs-a").length).toBeGreaterThanOrEqual(4);
      expect(frame.querySelector(".rs-cs-tail.rs-cs-a")).not.toBeNull();
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-a{opacity:0}");
      const rule =
        /\.rs-cs-b-tail-rattle \.rs-cs-rt\{opacity:1;animation:rs-cs-rattle calc\(([\d.]+)s /.exec(
          css,
        );
      // 途切れなく、1 秒に 4 回以上
      expect(Number(rule?.[1])).toBeLessThanOrEqual(0.25);
      expect(keyframes(css, "rs-cs-rattle")).toMatch(
        /^0%,100%\{transform:rotate\(-(\d+)deg\)\}50%\{transform:rotate\(\1deg\)\}$/,
      );
      // 回す中心（尾の根元）を決めてある
      expect(css).toMatch(/\.rs-cs-rt\{opacity:0;transform-origin:[\d.]+px [\d.]+px\}/);
    });

    it("FR-012: 1 周期に 1 回、頭を短く突き出して戻す。首がその間を埋める", () => {
      const { frame, css } = setup({ behavior: "tail-rattle" });
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-head{animation:rs-cs-strike calc(4s ");
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-nk{animation:rs-cs-reach calc(4s ");
      expect(frame.querySelectorAll(".rs-cs-nk").length).toBe(1);
      // 止まっている時間のほうが長く、突き出すのは 1 回だけ
      const strike = keyframes(css, "rs-cs-strike");
      expect(strike).toMatch(
        /^0%,50%,82%,100%\{offset-distance:0%\}56%\{offset-distance:[\d.]+%\}$/,
      );
      const reach = Number(/56%\{offset-distance:([\d.]+)%\}/.exec(strike)?.[1]);
      expect(reach).toBeGreaterThan(0);
      // 首の伸びる分（長さ 6）より短い。頭と体が離れない
      expect(reach).toBeLessThan(6);
      expect(keyframes(css, "rs-cs-reach")).toBe(
        `0%,50%,82%,100%{stroke-dashoffset:6px}56%{stroke-dashoffset:${6 - reach}px}`,
      );
    });

    it("舌は出さない", () => {
      expect(setup({ behavior: "tail-rattle" }).css).not.toMatch(
        /\.rs-cs-b-tail-rattle [^{]*\.rs-cs-tongue/,
      );
    });
  });

  describe("配色とモルフ", () => {
    it("FR-009: ノーマルは、橙色の体に、暗色で縁取った赤褐色の斑", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#e8872b");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("#b3361c");
      expect(frame.style.getPropertyValue("--rs-edge")).toBe("#3a1c14");
    });

    it("FR-010: 白黒は体と斑の縁がインク、斑と眼が抜き", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-edge")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(CORN_SNAKE_INFO.morphs.map((m) => [m.id] as const))(
      "モルフ %s を選べる",
      (morph: CornSnakeMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-cs-m-${morph}`)).toBe(true);
        for (const token of TOKENS) {
          expect(frame.style.getPropertyValue(token), token).toMatch(/^#[0-9a-f]{6}$/);
        }
      },
    );

    it("モルフごとに、体の色と斑の色が違う", () => {
      for (const token of ["--rs-body", "--rs-blotch"]) {
        const colors = CORN_SNAKE_INFO.morphs.map((m) => {
          const { frame } = setup({ morph: m.id });
          const color = frame.style.getPropertyValue(token);
          document.body.innerHTML = "";
          return color;
        });
        expect(new Set(colors).size, token).toBe(colors.length);
      }
    });

    it("FR-016: アメラニスティックは黒い色素を使わない。斑の縁は白っぽく、眼は赤い", () => {
      const { frame } = setup({ morph: "amelanistic" });
      for (const token of TOKENS) {
        const hex = frame.style.getPropertyValue(token);
        expect(Math.max(...channels(hex)), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      const edge = channels(frame.style.getPropertyValue("--rs-edge"));
      expect(Math.min(...edge)).toBeGreaterThan(0xd0);
      const [red, green, blue] = channels(frame.style.getPropertyValue("--rs-eye"));
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
    });

    it("FR-017: アネリスリスティックは赤 · 橙を使わない（灰 · 黒 · 灰褐色）", () => {
      const { frame } = setup({ morph: "anerythristic" });
      for (const token of TOKENS) {
        const hex = frame.style.getPropertyValue(token);
        const rgb = channels(hex);
        // 彩度が低い（赤と、ほかの色の差が小さい）
        expect(Math.max(...rgb) - Math.min(...rgb), `${token} ${hex}`).toBeLessThanOrEqual(0x18);
      }
    });

    it("FR-018: モルフは配色だけを変える（モルフごとの形 · 動きのルールが無い）", () => {
      const { css } = setup({ morph: "lavender" });
      expect(css).not.toMatch(/\.rs-cs-m-/);
      // 白黒では、どのモルフも同じ割り当て
      document.body.innerHTML = "";
      const mono = setup({ morph: "lavender", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-paper)");
    });

    it("color の指定は、どのモルフでも体の色を置き換える", () => {
      const { frame } = setup({ morph: "caramel", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
