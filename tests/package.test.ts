import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Tests run at the repository root (in the jsdom environment, import.meta.url is not a file URL).
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  sideEffects?: boolean;
  type?: string;
  exports?: Record<string, unknown>;
};

describe("package.json", () => {
  it("React is the only runtime dependency (FR-020)", () => {
    expect(pkg.dependencies ?? {}).toEqual({});
    expect(Object.keys(pkg.peerDependencies ?? {})).toEqual(["react"]);
  });

  it("ships in a form that lets unused species be dropped (FR-019)", () => {
    expect(pkg.type).toBe("module");
    expect(pkg.sideEffects).toBe(false);
  });

  it("has a single entry point and ships its type declarations (FR-022)", () => {
    expect(pkg.exports?.["."]).toEqual({ types: "./dist/index.d.ts", import: "./dist/index.js" });
  });
});
