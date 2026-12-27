import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ignored, sheetLooks } from "../scripts/looks";

// scripts/capture.mjs without a browser: what it says about wrong input before it starts one, and
// scripts/looks.ts. The build it is given holds the list of stories and nothing to draw.

describe("scripts/capture.mjs", () => {
  let root = "";
  const capture = (...args: string[]) =>
    spawnSync(
      "node",
      ["scripts/capture.mjs", "--static", root, "--out", join(root, "out"), ...args],
      { encoding: "utf8" },
    );
  const sheet = (...args: string[]) =>
    capture("--story", "nothing--here", "--at", "0", "--sheet", ...args);

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "capture-test-"));
    writeFileSync(join(root, "iframe.html"), "");
    writeFileSync(
      join(root, "index.json"),
      JSON.stringify({ entries: { "cats--playground": { type: "story" } } }),
    );
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it.each([
    ["a sheet without times", ["--sheet"], "--sheet needs the times in --at"],
    ["several args without a sheet", ["--args", "a:1", "--args", "a:2"], "need --sheet"],
    ["several globals without a sheet", ["--globals", "a:1", "--globals", "a:2"], "need --sheet"],
    ["sizes without a sheet", ["--size", "16"], "need --sheet"],
  ])("refuses %s", (_, args, message) => {
    const { status, stderr } = capture("--story", "cats--playground", ...args);
    expect(stderr.split("\n")[0]).toContain(message);
    expect(status).toBe(2);
  });

  it.each([
    [["--args", "a:1", "--args", "behavior=walk"], "--args behavior=walk: expected"],
    [["--args", "behavior:"], "--args behavior:: expected"],
    [["--globals", "dark"], "--globals dark: expected"],
    [["--size", "32,16px"], "--size 32,16px: expected"],
    [["--size", "0"], "--size 0: expected"],
    [["--size", ""], "--size : expected"],
    [["--size", "16", "--args", "a:1;size:24"], "not in both"],
  ])("refuses a sheet with %j", (args, message) => {
    const { status, stderr } = sheet(...args);
    expect(stderr.split("\n")[0]).toContain(message);
    expect(status).toBe(2);
  });

  it("finds a build by a relative path as well, and says when there is none", () => {
    const from = (dir: string) => capture("--story", "nothing--here", "--static", dir).stderr;
    expect(from(relative(process.cwd(), root))).toContain("Unknown story");
    expect(from(join(root, "none"))).toContain("missing. Run pnpm run build-storybook first.");
  });

  it("takes several looks, one of them the story's own, and goes on to look for the story", () => {
    const { status, stderr } = sheet(
      "--args",
      "",
      "--args",
      "variant:mono;secondaryColor:!hex(0d1117);",
      "--globals",
      "scheme:light",
      "--globals",
      "scheme:dark",
      "--size",
      "120,16",
    );
    expect(stderr).toBe("Unknown story nothing--here. The components with stories: cats\n");
    expect(status).toBe(2);
  });
});

describe("scripts/looks.ts", () => {
  const papers = { light: "#ffffff", dark: "#0d1117" };

  it("makes a labeled row of every combination", () => {
    const rows = sheetLooks(
      { args: ["", "morph:albino"], globals: ["", "scheme:dark"], sizes: ["120", "16"] },
      papers,
    );
    expect(rows).toHaveLength(8);
    expect(rows[0]).toEqual({
      label: "the args of the story · 120 px",
      args: "size:120",
      globals: "",
    });
    expect(rows[7]).toEqual({
      label: "morph:albino · scheme:dark · 16 px",
      args: "morph:albino;size:16",
      globals: "scheme:dark",
    });
  });

  it.each([
    ["variant:mono", "", "variant:mono;secondaryColor:!hex(ffffff)"],
    ["variant:mono", "locale:ja;scheme:dark", "variant:mono;secondaryColor:!hex(0d1117)"],
    ["variant:mono;secondaryColor:red", "scheme:dark", "variant:mono;secondaryColor:red"],
    ["variant:color", "scheme:dark", "variant:color"],
  ])("cuts mono out in the color of the page: %s on %j", (args, globals, expected) => {
    const [row] = sheetLooks({ args: [args], globals: [globals], sizes: [""] }, papers);
    expect(row?.args).toBe(expected);
  });

  it.each([
    ["behavior:walk;size:32;color:!hex(f00);label:a:b", undefined],
    ["", undefined],
    ["speed:2", "--args: unknown name speed. Known here: behavior, size, color, label"],
    ["behavior:wlak", "--args: behavior cannot be wlak. Choose from: walk, rest"],
    ["size:32;label:50%", "--args: label cannot be 50%"],
  ])("reports what Storybook ignored of %j", (args, message) => {
    const known = {
      behavior: { options: ["walk", "rest"], value: "walk" },
      size: { value: "32" },
      color: { value: "undefined" },
      label: { value: "a:b" },
    };
    expect(ignored("args", args, known)).toBe(message);
  });
});
