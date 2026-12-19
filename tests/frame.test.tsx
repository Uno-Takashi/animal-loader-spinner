import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EggSpinner } from "../src/stories/fixtures/EggSpinner";

// 共通の指定（specs/001-spinner-core/contracts/public-api.md）を、見本の絵（卵）で確かめる。

function frame(): HTMLElement {
  return screen.getByRole("status");
}

describe("US1: 1 行でスピナーを置く", () => {
  it("指定なしで、状態を表す要素の中に SVG が描画される", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.tagName).toBe("SPAN");
    expect(el.classList.contains("reptiles-spinner")).toBe(true);
    expect(el.getAttribute("data-species")).toBe("egg");
    const svg = el.querySelector("svg");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 100 100");
    // 動きの CSS は、部品と一緒に描画される（CSS の import が要らない）
    expect(svg?.querySelector("style")?.textContent).toContain("@keyframes rs-egg-wobble");
  });

  it("loading が偽なら何も描画しない", () => {
    const { container } = render(<EggSpinner loading={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("大きさの既定は 64px の正方形", () => {
    render(<EggSpinner />);
    expect(frame().style.width).toBe("64px");
    expect(frame().style.height).toBe("64px");
    expect(frame().style.display).toBe("inline-block");
  });

  it.each([
    [32, "32px"],
    [16, "16px"],
    [256, "256px"],
    ["2rem", "2rem"],
    ["48px", "48px"],
    ["100%", "100%"],
    ["calc(1em + 4px)", "calc(1em + 4px)"],
  ])("size=%j は %s になる", (size, expected) => {
    render(<EggSpinner size={size} />);
    expect(frame().style.width).toBe(expected);
    expect(frame().style.height).toBe(expected);
  });

  it.each([[-10], [0], [Number.NaN], ["40"], ["big"], ["-3px"], ["0px"]])(
    "不正な size=%j は既定の大きさになる",
    (size) => {
      render(<EggSpinner size={size} />);
      expect(frame().style.width).toBe("64px");
    },
  );

  it("速さの倍率は --rs-speed に渡り、既定は 1", () => {
    const { unmount } = render(<EggSpinner />);
    expect(frame().style.getPropertyValue("--rs-speed")).toBe("1");
    unmount();
    render(<EggSpinner speedMultiplier={2} />);
    expect(frame().style.getPropertyValue("--rs-speed")).toBe("2");
  });

  it.each([[0], [-1], [Number.NaN], [Number.POSITIVE_INFINITY]])(
    "不正な speedMultiplier=%j は等倍になる",
    (speed) => {
      render(<EggSpinner speedMultiplier={speed} />);
      expect(frame().style.getPropertyValue("--rs-speed")).toBe("1");
    },
  );

  it("動きの長さは速さの倍率で割られる", () => {
    render(<EggSpinner />);
    expect(frame().querySelector("style")?.textContent).toContain("calc(1.6s / var(--rs-speed))");
  });

  it("className · style · そのほかの属性は外側の要素に渡り、style は既定より優先する", () => {
    render(
      <EggSpinner
        className="mine"
        style={{ width: "10px", margin: "4px" }}
        data-testid="loader"
        id="spin"
      />,
    );
    const el = screen.getByTestId("loader");
    expect(el).toBe(frame());
    expect(el.className).toBe("reptiles-spinner mine");
    expect(el.id).toBe("spin");
    expect(el.style.width).toBe("10px");
    expect(el.style.height).toBe("64px");
    expect(el.style.margin).toBe("4px");
  });

  it("同じ部品を並べても、互いの指定が混ざらない", () => {
    render(
      <>
        <EggSpinner data-testid="a" size={20} variant="mono" color="red" speedMultiplier={3} />
        <EggSpinner data-testid="b" />
      </>,
    );
    const a = screen.getByTestId("a");
    const b = screen.getByTestId("b");
    expect(a.style.width).toBe("20px");
    expect(b.style.width).toBe("64px");
    expect(a.getAttribute("data-variant")).toBe("mono");
    expect(b.getAttribute("data-variant")).toBe("color");
    expect(a.style.getPropertyValue("--rs-speed")).toBe("3");
    expect(b.style.getPropertyValue("--rs-speed")).toBe("1");
  });
});

describe("US2: カラーと白黒を選ぶ", () => {
  it("既定はカラーで、トークンに種の色が入る", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.getAttribute("data-variant")).toBe("color");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#f3ead7");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#b89a6a");
    expect(el.style.getPropertyValue("--rs-ink")).toBe("");
  });

  it("白黒は、インクが文字色、紙が Canvas（CSS で上書きできる）で、トークンはそのどちらかを指す", () => {
    render(<EggSpinner variant="mono" />);
    const el = frame();
    expect(el.getAttribute("data-variant")).toBe("mono");
    expect(el.style.getPropertyValue("--rs-ink")).toBe("currentColor");
    expect(el.style.getPropertyValue("--rs-paper")).toBe("var(--reptiles-spinner-paper, Canvas)");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("var(--rs-paper)");
  });

  it("白黒の color は描く色を、secondaryColor は抜きの色を置き換える", () => {
    render(<EggSpinner variant="mono" color="#123456" secondaryColor="#abcdef" />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-ink")).toBe("#123456");
    expect(el.style.getPropertyValue("--rs-paper")).toBe("#abcdef");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
  });

  it("カラーの color は主なトークンを、secondaryColor は 2 つ目のトークンを置き換える", () => {
    render(<EggSpinner color="#123456" secondaryColor="#abcdef" />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#abcdef");
    // ほかのトークンは変わらない
    expect(el.style.getPropertyValue("--rs-shade")).toBe("#d9c9a6");
  });

  it("実行時に知らない variant が来たらカラーにする", () => {
    render(<EggSpinner variant={"sepia" as never} />);
    expect(frame().getAttribute("data-variant")).toBe("color");
  });
});

describe("US6: モルフと行動を選ぶ", () => {
  it("既定は、最初のモルフと最初の行動", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("cream");
    expect(el.getAttribute("data-behavior")).toBe("wobble");
    const svg = el.querySelector("svg");
    expect(svg?.getAttribute("class")).toBe("rs-svg rs-egg-m-cream rs-egg-b-wobble");
  });

  it("行動を選ぶと、SVG のクラスが変わる（種の CSS が、その下で動きを切り替える）", () => {
    render(<EggSpinner behavior="hop" />);
    const el = frame();
    expect(el.getAttribute("data-behavior")).toBe("hop");
    expect(el.querySelector("svg")?.classList.contains("rs-egg-b-hop")).toBe(true);
    expect(el.querySelector("style")?.textContent).toContain(
      ".rs-egg-b-hop .rs-egg-body{animation:rs-egg-hop ",
    );
  });

  it("モルフを選ぶと、配色の差分が重なる（書いたトークンだけが変わる）", () => {
    render(<EggSpinner morph="green" />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("green");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#cfe8d5");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#2d6a4f");
  });

  it("模様を消すモルフは、白黒でも斑を抜かない", () => {
    const { unmount } = render(<EggSpinner morph="plain" />);
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("#f3ead7");
    expect(frame().style.getPropertyValue("--rs-shade")).toBe("#d9c9a6");
    unmount();
    render(<EggSpinner morph="plain" variant="mono" />);
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("var(--rs-ink)");
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
  });

  it("color の指定は、モルフの色より優先する", () => {
    render(<EggSpinner morph="green" color="#123456" />);
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("#2d6a4f");
  });

  it("実行時に知らないモルフ · 行動が来たら、既定にする", () => {
    render(<EggSpinner morph={"purple" as never} behavior={"fly" as never} />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("cream");
    expect(el.getAttribute("data-behavior")).toBe("wobble");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#f3ead7");
  });
});

describe("US5: 誰にでも「待っている」ことが伝わる", () => {
  it("状態を表す要素で、既定のラベルは Loading…", () => {
    render(<EggSpinner />);
    // ラベルは、状態を表す要素の中の、視覚的に隠した文字として存在する
    const label = screen.getByText("Loading…");
    expect(frame().contains(label)).toBe(true);
    expect(label.style.position).toBe("absolute");
    expect(label.style.overflow).toBe("hidden");
  });

  it("ラベルを指定できる", () => {
    render(<EggSpinner label="読み込み中" />);
    expect(frame().contains(screen.getByText("読み込み中"))).toBe(true);
    expect(screen.queryByText("Loading…")).toBeNull();
  });

  it("絵は支援技術から隠し、フォーカスも受けない", () => {
    render(<EggSpinner />);
    const svg = frame().querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("focusable")).toBe("false");
  });

  it("利用側は aria 属性を足せる", () => {
    render(<EggSpinner aria-busy="true" aria-describedby="hint" />);
    expect(frame().getAttribute("aria-busy")).toBe("true");
    expect(frame().getAttribute("aria-describedby")).toBe("hint");
  });
});
