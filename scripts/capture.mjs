// Records and screenshots a Storybook story (images and videos attached to PRs; a visual check).
//
//   pnpm run build-storybook
//   pnpm run capture --story core-common-props--showcase --out /tmp/shots
//
//   --story <id>         Story id (required). The <id> in ?path=/story/<id> of the Storybook URL
//   --out <dir>          Output directory (required). Keep it outside the repository (captures are
//                        not committed)
//   --name <name>        File name (defaults to the story id)
//   --seconds <s>        Length of the recording (default 6)
//   --viewport <WxH>     Viewport (default 640x640, the size of the Showcase)
//   --at <s,s,…>         Also take stills with the animation paused at each time (<name>-t<s>.png)
//   --args <k:v;k:v>     Story args (the args of the Storybook URL, e.g.
//                        behavior:tongue-flick;morph:albino)
//   --reduced-motion     Capture with reduced motion (prefers-reduced-motion) enabled
//   --no-video           Do not record (stills only)
//
// Output: <name>.webm (video) · <name>.png (a still taken 1 second in)
/* global document, requestAnimationFrame -- functions passed to page.evaluate run in the browser */
import { createReadStream, existsSync, mkdirSync, renameSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const { values } = parseArgs({
  // pnpm passes the `--` of `pnpm run capture --story …` through as is, so drop it when it comes
  // first.
  args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
  options: {
    story: { type: "string" },
    out: { type: "string" },
    name: { type: "string" },
    seconds: { type: "string", default: "6" },
    viewport: { type: "string", default: "640x640" },
    at: { type: "string" },
    args: { type: "string" },
    "reduced-motion": { type: "boolean", default: false },
    "no-video": { type: "boolean", default: false },
    static: { type: "string", default: "storybook-static" },
  },
});

if (!values.story || !values.out) {
  console.error(
    "Usage: node scripts/capture.mjs --story <id> --out <dir> [--seconds 6] [--at 0.5,1.5]",
  );
  process.exit(2);
}

const root = resolve(values.static);
if (!existsSync(join(root, "iframe.html"))) {
  console.error(`${values.static}/iframe.html is missing. Run pnpm run build-storybook first.`);
  process.exit(1);
}

const out = resolve(values.out);
mkdirSync(out, { recursive: true });
const name = values.name ?? values.story;
const seconds = Number(values.seconds);
const [width, height] = values.viewport.split("x").map(Number);
const times = values.at ? values.at.split(",").map(Number) : [];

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
}`;

const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: values["reduced-motion"] ? "reduce" : "no-preference",
    recordVideo: values["no-video"] ? undefined : { dir: out, size: { width, height } },
  });
  const page = await context.newPage();
  await page.goto(url);
  await page.locator(".reptiles-spinner").first().waitFor({ state: "visible", timeout: 30_000 });

  await page.waitForTimeout(1000);
  await page.screenshot({ path: join(out, `${name}.png`) });
  if (!values["no-video"]) await page.waitForTimeout(Math.max(0, seconds - 1) * 1000);

  const video = page.video();
  await context.close();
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
      .locator(".reptiles-spinner")
      .first()
      .waitFor({ state: "visible", timeout: 30_000 });
    // Let every animation start before the first still. Without this the first time in the list can be
    // captured before the pause is painted when the motion is fast (the later times are unaffected).
    await stillPage.waitForTimeout(400);
    await stillPage.evaluate(async () => {
      for (const animation of document.getAnimations()) animation.pause();
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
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
    }
    await still.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(`${out}/${name}.png${values["no-video"] ? "" : ` · ${name}.webm`}`);
