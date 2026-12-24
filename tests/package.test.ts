import { readdirSync, readFileSync } from "node:fs";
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
    expect(Object.keys(pkg.exports ?? {})).toEqual([".", "./package.json"]);
    expect(pkg.exports?.["."]).toMatchObject({ types: "./dist/index.d.ts" });
  });

  it("the entry answers both import and require: `types` first, then `default` (FR-031)", () => {
    // An `import` condition alone is not matched by require(), even where the runtime can require an
    // ES module (ERR_PACKAGE_PATH_NOT_EXPORTED). Conditions are tried in order, so `types` stays first.
    const entry = pkg.exports?.["."] as Record<string, string>;
    expect(Object.entries(entry)).toEqual([
      ["types", "./dist/index.d.ts"],
      ["default", "./dist/index.js"],
    ]);
  });
});

describe("Relative specifiers in src/ (FR-030)", () => {
  // tsc copies specifiers into the shipped .d.ts files as written. Without the extension they do not
  // resolve under moduleResolution node16 / nodenext: the consumer gets TS2834 errors, or with
  // skipLibCheck every export silently becomes `any`. The declaration build (tsconfig.build.json,
  // nodenext) already fails on the files that ship; this holds the stories and fixtures, which that
  // build leaves out, to the same spelling, so that src/ has one rule.
  const files = readdirSync("src", { recursive: true, encoding: "utf8" })
    .filter((file) => /\.tsx?$/.test(file))
    .sort();
  // `from "./x"`, `import "./x"` and `import("./x")`, in either quote style.
  const specifier = /(?:\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.{1,2}\/[^"']*)\1/g;
  const found = files.flatMap((file) =>
    [...readFileSync(`src/${file}`, "utf8").matchAll(specifier)].map(
      (match) => `src/${file}: ${match[2]}`,
    ),
  );

  it("the check sees the source files and their relative specifiers", () => {
    expect(files).toContain("index.ts");
    expect(files).toContain("stories/Showcase.tsx");
    expect(found).toContain("src/index.ts: ./species.js");
  });

  it("every relative specifier in every file under src/ ends in .js", () => {
    const missing = found.filter((entry) => !entry.endsWith(".js"));
    expect(missing, 'write "./x.js", also when the file is x.ts or x.tsx').toEqual([]);
  });
});
