import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import * as api from "../src/index";
import { ReptileSpinner, SPECIES } from "../src/index";
import type { ReptileSpinnerProps } from "../src/index";

// 種の名前で選ぶ汎用の部品（US3）と、どの種にも共通の指定が同じ意味で効くこと（FR-023）。

const pascal = (id: string) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("ReptileSpinner", () => {
  it.each(SPECIES.map((s) => [s.id] as const))("species=%s でその種を描く", (id) => {
    render(<ReptileSpinner species={id} />);
    expect(screen.getByRole("status").getAttribute("data-species")).toBe(id);
  });

  it("知らない種の名前が実行時に来たら、何も描画しない", () => {
    const { container } = render(<ReptileSpinner species={"unicorn" as never} />);
    expect(container.firstChild).toBeNull();
    const proto = render(<ReptileSpinner species={"toString" as never} />);
    expect(proto.container.firstChild).toBeNull();
  });

  it("loading が偽なら何も描画しない", () => {
    const { container } = render(<ReptileSpinner species="leopard-gecko" loading={false} />);
    expect(container.firstChild).toBeNull();
  });

  it.each(SPECIES.map((s) => [s.id, s] as const))(
    "%s: 行動とモルフを名前で選べ、既定は最初のもの",
    (id, species) => {
      const first = render(<ReptileSpinner species={id} />);
      const frame = first.getByRole("status");
      expect(frame.getAttribute("data-behavior")).toBe(species.behaviors[0].id);
      expect(frame.getAttribute("data-morph")).toBe(species.morphs[0].id);
      first.unmount();

      for (const behavior of species.behaviors) {
        for (const morph of species.morphs) {
          const view = render(
            <ReptileSpinner species={id} behavior={behavior.id} morph={morph.id} />,
          );
          const el = view.getByRole("status");
          expect(el.getAttribute("data-behavior")).toBe(behavior.id);
          expect(el.getAttribute("data-morph")).toBe(morph.id);
          view.unmount();
        }
      }
    },
  );

  it("その種に無い行動 · モルフの名前なら、既定にする", () => {
    render(<ReptileSpinner species="leopard-gecko" behavior="swim" morph="neon" />);
    const frame = screen.getByRole("status");
    expect(frame.getAttribute("data-behavior")).toBe(SPECIES[0].behaviors[0].id);
    expect(frame.getAttribute("data-morph")).toBe(SPECIES[0].morphs[0].id);
  });
});

describe.each(SPECIES.map((s) => [s.id] as const))("%s: 共通の指定（FR-023）", (id) => {
  const exported = (api as unknown as Record<string, ComponentType<ReptileSpinnerProps>>)[
    `${pascal(id)}Spinner`
  ];
  if (!exported) throw new Error(`${pascal(id)}Spinner を公開していない`);
  const Spinner = exported;

  it("同じ座標系の正方形に描く", () => {
    render(<Spinner size={40} />);
    const frame = screen.getByRole("status");
    expect(frame.style.width).toBe("40px");
    expect(frame.style.height).toBe("40px");
    expect(frame.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 100 100");
  });

  it("指定が、汎用の部品と同じように効く", () => {
    const species = SPECIES.find((s) => s.id === id);
    const props: ReptileSpinnerProps = {
      behavior: species?.behaviors.at(-1)?.id,
      morph: species?.morphs.at(-1)?.id,
      size: "3rem",
      variant: "mono",
      color: "#123456",
      secondaryColor: "#fedcba",
      speedMultiplier: 2,
      label: "待機中",
      className: "x",
    };
    const direct = render(<Spinner {...props} />).container.innerHTML;
    const byName = render(<ReptileSpinner species={id} {...props} />).container.innerHTML;
    expect(byName).toBe(direct);
    expect(direct).toContain("待機中");
    expect(direct).toContain("--rs-ink: #123456");
    expect(direct).toContain("--rs-paper: #fedcba");
    expect(direct).toContain("--rs-speed: 2");
  });

  it("サーバーで描画した HTML に、絵と動きが入る", async () => {
    const { renderToString } = await import("react-dom/server");
    const html = renderToString(<Spinner />);
    expect(html).toContain(`data-species="${id}"`);
    expect(html).toContain("@keyframes");
  });
});
