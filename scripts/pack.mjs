// The packed archive of this package, for the checks that look at what would be published
// (check-pack.mjs and check-consumer.mjs).
//
// `pnpm pack` is what a release runs, so its tarball is the file that reaches the registry. The
// checks read that file, not a list of what a packer says it would include.
//
// Neither check builds. dist/ has to be there and has to be newer than every file under src/ and
// than the build configuration; otherwise the checks would pass on a package that is not the one
// the sources describe.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { staleReason } from "./stale.mjs";

/** The repository root (the directory that holds package.json). */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** What the build writes that the package cannot do without. */
const OUTPUTS = ["dist/index.js", "dist/index.d.ts"];
/** What the build reads besides src/. */
const BUILD_CONFIG = ["vite.config.ts", "tsconfig.build.json", "tsconfig.json"];

/**
 * Why dist/ cannot be packed as it is, or null when it is fresh.
 * @returns {string | null}
 */
export function staleDist(root = ROOT) {
  return staleReason({
    root,
    name: "dist/",
    outputs: OUTPUTS,
    inputs: ["src", ...BUILD_CONFIG],
    command: "pnpm run build",
  });
}

/**
 * Packs the package into a new temporary directory with `pnpm pack`.
 * @returns {{ tarball: string, dir: string }} `dir` is the caller's to remove.
 */
export function pack(root = ROOT) {
  const reason = staleDist(root);
  if (reason) throw new Error(reason);
  const dir = mkdtempSync(join(tmpdir(), "animal-loader-spinner-pack-"));
  try {
    execFileSync("pnpm", ["pack", "--pack-destination", dir], {
      cwd: root,
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
    });
  } catch (error) {
    throw new Error(`pnpm pack failed:\n${error.stdout ?? ""}${error.stderr ?? ""}`, {
      cause: error,
    });
  }
  const tarballs = readdirSync(dir).filter((file) => file.endsWith(".tgz"));
  if (tarballs.length !== 1) {
    throw new Error(`pnpm pack wrote ${tarballs.length} tarballs into ${dir}; expected 1`);
  }
  return { tarball: join(dir, tarballs[0]), dir };
}

/**
 * The files in a package tarball, sorted by path, with the leading `package/` removed.
 * Reads plain ustar entries and pax `path` records, which is what npm and pnpm write; anything
 * else is an error, not something to skip.
 * @returns {{ path: string, size: number, data: Buffer }[]}
 */
export function readTarball(tarball) {
  const tar = gunzipSync(readFileSync(tarball));
  const text = (from, length) => {
    const field = tar.subarray(from, from + length);
    const end = field.indexOf(0);
    return field.subarray(0, end < 0 ? length : end).toString("utf8");
  };
  const files = [];
  let offset = 0;
  let paxPath = null;
  while (offset + 512 <= tar.length) {
    // Two empty blocks end the archive.
    if (tar.subarray(offset, offset + 512).every((byte) => byte === 0)) break;
    const name = text(offset, 100);
    const size = Number.parseInt(text(offset + 124, 12).trim() || "0", 8);
    const type = text(offset + 156, 1) || "0";
    const prefix = text(offset + 345, 155);
    const data = tar.subarray(offset + 512, offset + 512 + size);
    offset += 512 + Math.ceil(size / 512) * 512;
    if (type === "x") {
      // A pax header for the next entry: records of the form "<length> <key>=<value>\n".
      paxPath = /(?:^|\n)\d+ path=([^\n]*)\n/.exec(data.toString("utf8"))?.[1] ?? null;
      continue;
    }
    if (type === "g") continue;
    const path = paxPath ?? (prefix ? `${prefix}/${name}` : name);
    paxPath = null;
    if (type === "5") continue;
    if (type !== "0") {
      throw new Error(`${tarball}: entry ${path} has tar type "${type}"; only files are expected`);
    }
    if (!path.startsWith("package/")) {
      throw new Error(`${tarball}: entry ${path} is not under package/`);
    }
    files.push({ path: path.slice("package/".length), size, data });
  }
  return files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
}

/** A path for messages: relative to the repository when it is inside it. */
export function display(path, root = ROOT) {
  const rel = relative(root, path);
  return rel && !rel.startsWith("..") ? rel : path;
}

/** `1234567` → `1.23 MB`, in decimal units, as `npm pack` and the registry's page print sizes. */
export function bytes(n) {
  if (n < 1000) return `${n} B`;
  if (n < 1_000_000) return `${(n / 1000).toFixed(2)} kB`;
  return `${(n / 1_000_000).toFixed(2)} MB`;
}
