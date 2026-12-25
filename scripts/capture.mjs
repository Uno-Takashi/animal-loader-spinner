// Records and screenshots a Storybook story (images and videos attached to PRs; a visual check).
// The options are in USAGE below, which --help prints.
/* global document, requestAnimationFrame -- functions passed to page.evaluate run in the browser */
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
} from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { staleReason } from "./stale.mjs";

const USAGE = `Usage:
  pnpm run build-storybook
  pnpm run capture --story core-common-props--showcase --out /tmp/shots

  --story <id>         Story id (required). The <id> in ?path=/story/<id> of the Storybook URL
  --out <dir>          Output directory (required). Keep it outside the repository (captures are
                       not committed)
  --name <name>        File name (defaults to the story id)
  --seconds <s>        Length of the recording (default 6)
  --viewport <WxH>     Viewport (default 640x640, the size of the Showcase)
  --at <s,s,...>       Also take stills with the animation paused at each time (<name>-t<s>.png)
  --sheet              With --at: also put the first spinner at every one of those times in one
                       picture, the time under each (<name>-sheet.png)
  --args <k:v;k:v>     Story args (the args of the Storybook URL, e.g.
                       behavior:tongue-flick;morph:albino)
  --globals <k:v;k:v>  The toolbar of the catalog (the globals of the Storybook URL, e.g.
                       locale:ja;scheme:dark)
  --reduced-motion     Capture with reduced motion (prefers-reduced-motion) enabled
  --no-video           Do not record (stills only)
  --static <dir>       A built Storybook other than storybook-static/, such as an earlier build to
                       compare with. Its age is not checked against the sources
  --help               Print this

Output: <name>.webm (video), <name>.png (a still taken 1 second in)`;

/** Ends the script over how it was called. */
function usageError(message) {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(2);
}

function readOptions() {
  try {
    return parseArgs({
      // pnpm passes the `--` of `pnpm run capture --story …` through as is, so drop it when it comes
      // first.
      args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
      options: {
        story: { type: "string" },
        out: { type: "string" },
        name: { type: "string" },
        seconds: { type: "string", default: "6" },
        viewport: { type: "string", default: "640x640" },
        at: { type: "string", default: "" },
        sheet: { type: "boolean", default: false },
        args: { type: "string" },
        globals: { type: "string" },
        "reduced-motion": { type: "boolean", default: false },
        "no-video": { type: "boolean", default: false },
        static: { type: "string" },
        help: { type: "boolean", default: false },
      },
    }).values;
  } catch (error) {
    return usageError(error.message);
  }
}

const values = readOptions();
if (values.help) {
  console.log(USAGE);
  process.exit(0);
}
if (!values.story || !values.out) usageError("--story and --out are required.");

const seconds = Number(values.seconds);
if (!Number.isFinite(seconds) || seconds <= 0) {
  usageError(`--seconds ${values.seconds}: expected a number of seconds above 0`);
}
const [, width, height] = (/^([1-9]\d*)x([1-9]\d*)$/.exec(values.viewport) ?? []).map(Number);
if (!width || !height) {
  usageError(`--viewport ${values.viewport}: expected <width>x<height> in pixels, such as 640x480`);
}
const times = values.at
  .split(",")
  .filter((item) => item.trim() !== "")
  .map(Number);
if (times.some((t) => !Number.isFinite(t) || t < 0)) {
  usageError(`--at ${values.at}: expected seconds separated by commas, such as 0,1.5,3`);
}

if (values.sheet && times.length === 0) usageError("--sheet needs the times in --at");

const built = values.static ?? "storybook-static";
const stale = staleReason({
  root: process.cwd(),
  name: `${built}/`,
  outputs: ["iframe.html", "index.json"].map((file) => join(built, file)),
  // A build given with --static is meant to differ from the sources here.
  inputs: values.static === undefined ? ["src", ".storybook"] : [],
  command: "pnpm run build-storybook",
});
if (stale) {
  console.error(stale);
  process.exit(1);
}
const root = resolve(built);

// Storybook answers an unknown id with an error page, on which the wait for a spinner runs into its
// timeout. index.json lists every story of the build.
const { entries } = JSON.parse(readFileSync(join(root, "index.json"), "utf8"));
if (entries[values.story]?.type !== "story") {
  const stories = Object.keys(entries).filter((id) => entries[id].type === "story");
  const component = `${values.story.split("--")[0]}--`;
  const near = stories.filter((id) => id.startsWith(component));
  console.error(
    `Unknown story ${values.story}. ${
      near.length > 0
        ? `The stories of ${component.slice(0, -2)}: ${near.join(", ")}`
        : `The components with stories: ${[...new Set(stories.map((id) => id.split("--")[0]))].join(", ")}`
    }`,
  );
  process.exit(2);
}

const out = resolve(values.out);
mkdirSync(out, { recursive: true });
const name = values.name ?? values.story;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

// Serve the built Storybook from a one-off server.
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  let file = join(root, path);
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}/iframe.html?id=${values.story}&viewMode=story${
  values.args ? `&args=${encodeURIComponent(values.args)}` : ""
}${values.globals ? `&globals=${encodeURIComponent(values.globals)}` : ""}`;

const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: values["reduced-motion"] ? "reduce" : "no-preference",
    recordVideo: values["no-video"] ? undefined : { dir: out, size: { width, height } },
  });
  const page = await context.newPage();
  const video = page.video();
  let recorded = false;
  try {
    await page.goto(url);
    await page
      .locator(".animal-loader-spinner")
      .first()
      .waitFor({ state: "visible", timeout: 30_000 });

    await page.waitForTimeout(1000);
    await page.screenshot({ path: join(out, `${name}.png`) });
    if (video) await page.waitForTimeout(Math.max(0, seconds - 1) * 1000);
    recorded = true;
  } finally {
    // The video is complete once the context is closed. After a failure it is a file with a random name
    // that shows nothing.
    await context.close();
    if (video && !recorded) await video.delete();
  }
  if (video) renameSync(await video.path(), join(out, `${name}.webm`));

  // To see the pose at a fixed time: pause every animation, seek to that time and take the shot.
  if (times.length > 0) {
    const still = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion: values["reduced-motion"] ? "reduce" : "no-preference",
    });
    const stillPage = await still.newPage();
    await stillPage.goto(url);
    await stillPage
      .locator(".animal-loader-spinner")
      .first()
      .waitFor({ state: "visible", timeout: 30_000 });
    // Let every animation start before the first still. Without this the first time in the list can be
    // captured before the pause is painted when the motion is fast (the later times are unaffected).
    await stillPage.waitForTimeout(400);
    await stillPage.evaluate(async () => {
      for (const animation of document.getAnimations()) animation.pause();
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    const sheet = [];
    for (const t of times) {
      await stillPage.evaluate(async (ms) => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = ms;
        }
        // Wait for the paused pose to be painted (otherwise the first shot can show the pose from
        // before the pause).
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      }, t * 1000);
      await stillPage.screenshot({ path: join(out, `${name}-t${t}.png`) });
      if (values.sheet) {
        const picture = await stillPage.locator(".animal-loader-spinner").first().screenshot();
        sheet.push(
          `<figure><img src="data:image/png;base64,${picture.toString("base64")}"><figcaption>${t}s</figcaption></figure>`,
        );
      }
    }
    if (values.sheet) {
      await stillPage.setViewportSize({ width: 1000, height: 200 });
      await stillPage.setContent(
        `<style>body{margin:0;display:flex;flex-wrap:wrap;font:12px sans-serif}figure{margin:2px;border:1px solid #bbb}</style>${sheet.join("")}`,
      );
      await stillPage.screenshot({ path: join(out, `${name}-sheet.png`), fullPage: true });
    }
    await still.close();
  }
} finally {
  await browser.close();
  server.close();
}

const written = [
  `${name}.png`,
  ...(values["no-video"] ? [] : [`${name}.webm`]),
  ...times.map((t) => `${name}-t${t}.png`),
  ...(values.sheet ? [`${name}-sheet.png`] : []),
];
console.log(`${out}/${written.join(" · ")}`);
