// Whether something that was built is older than what it is built from. The checks and the captures
// read build output without building it, so without this they would report on the previous sources.
// Used by pack.mjs and check-size.mjs (on dist/) and by capture.mjs (on storybook-static/).
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * Why the build output cannot be used as it is, or null when it is fresh.
 * @param {object} build
 * @param {string} build.root The directory relative paths start from.
 * @param {string} build.name How a message names the output, such as `dist/`.
 * @param {string[]} build.outputs Files the build writes. The oldest one counts.
 * @param {string[]} build.inputs Files and directories the build reads. Missing ones are left out.
 * @param {string} build.command What to run to build again.
 * @returns {string | null}
 */
export function staleReason({ root, name, outputs, inputs, command }) {
  const missing = outputs.filter((file) => !existsSync(resolve(root, file)));
  if (missing.length > 0) return `${missing.join(" and ")} missing. Run ${command} first.`;

  const mtime = (file) => statSync(resolve(root, file)).mtimeMs;
  const built = outputs
    .map((file) => ({ file, at: mtime(file) }))
    .reduce((oldest, output) => (output.at < oldest.at ? output : oldest));
  const newest = inputs
    .filter((path) => existsSync(resolve(root, path)))
    .flatMap((path) =>
      statSync(resolve(root, path)).isDirectory()
        ? readdirSync(resolve(root, path), { recursive: true, encoding: "utf8" })
            .map((file) => join(path, file))
            .filter((file) => statSync(resolve(root, file)).isFile())
        : [path],
    )
    .map((file) => ({ file, at: mtime(file) }))
    .reduce((latest, input) => (input.at > latest.at ? input : latest), { file: "", at: 0 });
  if (newest.at <= built.at) return null;

  const time = (ms) => new Date(ms).toISOString().replace(/\.\d+Z$/, "Z");
  return (
    `${name} is older than the sources: ${newest.file} changed at ${time(newest.at)}, ` +
    `${built.file} was built at ${time(built.at)}. Run ${command} first.`
  );
}
