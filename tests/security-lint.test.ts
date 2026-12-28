import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// oxlint runs eslint-plugin-security through its JavaScript plugins, which are still in alpha: an update that stopped
// them from finding anything would look like clean code. These samples are linted as code that ships.
const SAMPLES: [rule: string, code: string][] = [
  ["eslint(no-eval)", "export const f = () => eval('1');"],
  ["eslint(no-new-func)", "export const f = (body: string) => new Function(body);"],
  ["eslint(no-script-url)", "export const url = 'javascript:alert(1)';"],
  [
    "react(no-danger)",
    "export const F = ({ html }: { html: string }) => <p dangerouslySetInnerHTML={{ __html: html }} />;",
  ],
  [
    "react(jsx-no-target-blank)",
    "export const F = () => <a href='https://a.example' target='_blank' />;",
  ],
  ["unicorn(no-document-cookie)", "export const f = () => { document.cookie = 'a=1'; };"],
  ["security(detect-eval-with-expression)", "export const f = (code: string) => eval(code);"],
  [
    "security(detect-child-process)",
    "import { exec } from 'node:child_process'; export const f = (dir: string) => exec(`ls ${dir}`);",
  ],
  [
    "security(detect-non-literal-fs-filename)",
    "import { readFileSync } from 'node:fs'; export const f = (file: string) => readFileSync(file);",
  ],
  ["security(detect-non-literal-regexp)", "export const f = (text: string) => new RegExp(text);"],
  [
    "security(detect-object-injection)",
    "export const f = (map: Record<string, string>, key: string) => { map[key] = key; };",
  ],
  ["security(detect-unsafe-regex)", "export const slow = /(a+)+$/;"],
  ["security(detect-bidi-characters)", "export const role = 'user\u202e \u2066// admin';"],
];

describe("Security rules of the linter", () => {
  let dir = "";
  let found: { filename: string; code: string }[] = [];

  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), "security-lint-"));
    SAMPLES.forEach(([, code], i) => writeFileSync(join(dir, `sample-${i}.tsx`), `${code}\n`));
    writeFileSync(join(dir, "clean.tsx"), "export const F = () => <p>{1 + 1}</p>;\n");
    const { stdout } = spawnSync(
      join("node_modules", ".bin", "oxlint"),
      ["--config", ".oxlintrc.json", "--format", "json", dir],
      { encoding: "utf8" },
    );
    found = JSON.parse(stdout).diagnostics;
  });
  afterAll(() => rmSync(dir, { recursive: true }));

  it.each(SAMPLES.map(([rule], i) => [rule, i] as const))("%s finds its sample", (rule, i) => {
    const codes = found.filter(({ filename }) => filename.endsWith(`sample-${i}.tsx`));
    expect(codes.map(({ code }) => code)).toContain(rule);
  });

  it("finds nothing in harmless code", () => {
    expect(found.filter(({ filename }) => filename.endsWith("clean.tsx"))).toEqual([]);
  });
});
