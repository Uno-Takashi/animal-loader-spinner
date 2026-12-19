import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// テストはリポジトリのルートで走る（jsdom の環境では import.meta.url がファイルの URL にならない）。
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  sideEffects?: boolean;
  type?: string;
  exports?: Record<string, unknown>;
};

describe("package.json", () => {
  it("実行時の依存は React だけ（FR-020）", () => {
    expect(pkg.dependencies ?? {}).toEqual({});
    expect(Object.keys(pkg.peerDependencies ?? {})).toEqual(["react"]);
  });

  it("使わない種を落とせる形で配る（FR-019）", () => {
    expect(pkg.type).toBe("module");
    expect(pkg.sideEffects).toBe(false);
  });

  it("入口は 1 つで、型定義を同梱する（FR-022）", () => {
    expect(pkg.exports?.["."]).toEqual({ types: "./dist/index.d.ts", import: "./dist/index.js" });
  });
});
