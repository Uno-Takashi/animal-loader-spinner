import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GROUPS } from "../src/core/groups";

// Tests run at the repository root (in the jsdom environment, import.meta.url is not a file URL).
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  version: string;
  keywords?: string[];
  homepage?: string;
  bugs?: unknown;
  repository?: unknown;
  main?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  publishConfig?: Record<string, unknown>;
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

  // The package, each group and each species (FR-043), and nothing else (FR-046). `*` stands for the
  // identifier of a species.
  const entries = {
    ".": "index",
    ...Object.fromEntries(
      GROUPS.flatMap((group) => [
        [`./${group}`, group],
        [`./${group}/*`, `${group}/*`],
      ]),
    ),
  };

  it("has an entry for the package, and an entry and a pattern for each group", () => {
    expect(Object.keys(pkg.exports ?? {})).toEqual([...Object.keys(entries), "./package.json"]);
  });

  it.each(Object.entries(entries))(
    "%s ships its types and answers both import and require: `types` first, then `default` (FR-022, FR-031)",
    (entry, file) => {
      // An `import` condition alone is not matched by require(), even where the runtime can require an
      // ES module (ERR_PACKAGE_PATH_NOT_EXPORTED). Conditions are tried in order, so `types` stays first.
      expect(Object.entries(pkg.exports?.[entry] as Record<string, string>)).toEqual([
        ["types", `./dist/${file}.d.ts`],
        ["default", `./dist/${file}.js`],
      ]);
    },
  );
});

describe("package.json as the registry reads it (FR-033)", () => {
  const REPOSITORY = "https://github.com/Uno-Takashi/animal-loader-spinner";

  it("says where the catalog, the issues and the source are", () => {
    expect(pkg.homepage).toBe("https://uno-takashi.github.io/animal-loader-spinner/");
    expect(pkg.bugs).toEqual({ url: `${REPOSITORY}/issues` });
    // npm compares this with the GitHub repository, case-sensitively, when a version is published
    // from the workflow (trusted publishing and provenance). `git+` and `.git` are the form publint
    // asks for. Do not reformat it.
    expect(pkg.repository).toEqual({ type: "git", url: `git+${REPOSITORY}.git` });
  });

  it("names the entry for tools that do not read `exports`", () => {
    expect(pkg.main).toBeTruthy();
    expect(pkg.exports?.["."]).toMatchObject({ default: pkg.main });
  });

  it("is public, and asks for nothing else at publish time", () => {
    // Not `provenance: true`: provenance is added on its own when the workflow publishes, and with
    // the flag a publish from a person's computer fails, which is how the first version is published
    // (docs/publishing.md).
    expect(pkg.publishConfig).toEqual({ access: "public" });
  });

  it("can be found by the words a developer searches for", () => {
    expect(pkg.keywords).toEqual(
      expect.arrayContaining(["react", "spinner", "loading", "loader", "animal", "reptile"]),
    );
    expect(new Set(pkg.keywords).size).toBe(pkg.keywords?.length);
  });

  it("develops on a pinned React while accepting React 18 and later as a peer", () => {
    expect(pkg.peerDependencies?.react).toBe(">=18");
    expect(pkg.devDependencies?.react).toMatch(/^\^\d+\.\d+\.\d+$/);
    expect(pkg.devDependencies?.react).toBe(pkg.devDependencies?.["react-dom"]);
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
    expect(found).toContain("src/index.ts: ./reptiles.js");
  });

  it("every relative specifier in every file under src/ ends in .js", () => {
    const missing = found.filter((entry) => !entry.endsWith(".js"));
    expect(missing, 'write "./x.js", also when the file is x.ts or x.tsx').toEqual([]);
  });
});

describe("CHANGELOG.md (FR-036)", () => {
  // The release notes on GitHub are cut from this file by version heading, so its shape is part of
  // how a version is published. Whether a change got its line is the checkbox in the PR template;
  // what is checked here is that the file can be read by heading.
  const REPOSITORY = "https://github.com/Uno-Takashi/animal-loader-spinner";
  const text = readFileSync("CHANGELOG.md", "utf8");
  const lines = text.split("\n");
  const headings = lines.filter((line) => line.startsWith("## "));
  const links = new Map(
    lines.flatMap((line) => {
      const match = /^\[([^\]]+)\]: (\S+)$/.exec(line);
      return match ? [[match[1], match[2]] as [string, string]] : [];
    }),
  );
  /** The entries (lines that start a list item) under a `## [name]` heading. */
  const entries = (name: string) => {
    const from = lines.findIndex((line) => line.startsWith(`## [${name}]`));
    if (from < 0) return [];
    const rest = lines.slice(from + 1);
    const to = rest.findIndex((line) => line.startsWith("## ") || /^\[[^\]]+\]: /.test(line));
    return (to < 0 ? rest : rest.slice(0, to)).filter((line) => line.startsWith("- "));
  };
  const versions = headings.slice(1).map((line) => /^## \[(\d+\.\d+\.\d+)\]/.exec(line)?.[1]);

  it("starts with Unreleased, followed by dated versions, newest first", () => {
    expect(headings[0]).toBe("## [Unreleased]");
    for (const heading of headings.slice(1)) {
      expect(heading).toMatch(/^## \[\d+\.\d+\.\d+\] - \d{4}-\d{2}-\d{2}$/);
    }
    const order = (version: string | undefined) =>
      (version ?? "").split(".").reduce((sum, part) => sum * 1000 + Number(part), 0);
    expect(versions).toEqual([...versions].sort((a, b) => order(b) - order(a)));
    expect(new Set(versions).size).toBe(versions.length);
  });

  it("groups entries the Keep a Changelog way", () => {
    const groups = lines.filter((line) => line.startsWith("### ")).map((line) => line.slice(4));
    const allowed = ["Added", "Changed", "Deprecated", "Removed", "Fixed", "Security"];
    expect(groups.filter((group) => !allowed.includes(group))).toEqual([]);
  });

  it("links every heading to GitHub", () => {
    const latest = versions[0];
    // Before the first version there is no tag to compare with.
    expect(links.get("Unreleased")).toBe(
      latest ? `${REPOSITORY}/compare/v${latest}...HEAD` : `${REPOSITORY}/commits/main`,
    );
    for (const version of versions) {
      expect(links.get(version ?? "")).toBe(`${REPOSITORY}/releases/tag/v${version}`);
    }
    expect([...links.keys()].sort()).toEqual(["Unreleased", ...versions].sort());
  });

  it("has a section with entries for the version in package.json (SC-015)", () => {
    // 0.0.0 is the placeholder before the first release: what that release will contain is listed
    // under Unreleased. From then on the version in package.json is one that was, or is about to be,
    // published, and the release fails if its section is missing or empty.
    const section = pkg.version === "0.0.0" ? "Unreleased" : pkg.version;
    expect(
      headings.some((line) => line.startsWith(`## [${section}]`)),
      `package.json is at version ${pkg.version}, and CHANGELOG.md has no "## [${section}]" section`,
    ).toBe(true);
    expect(
      entries(section).length,
      `the "## [${section}]" section of CHANGELOG.md has no entry (a line that starts with "- ")`,
    ).toBeGreaterThan(0);
  });
});
