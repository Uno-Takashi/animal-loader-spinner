// Records and screenshots a Storybook story (images and videos attached to PRs; a visual check).
// The options are in USAGE below, which --help prints.
/* global document, requestAnimationFrame, window -- functions passed to page.evaluate run in the browser */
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
import { DARK, LIGHT } from "../src/stories/theme.ts";
import { ignored, pairs, sheetLooks } from "./looks.ts";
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
  --sheet              With --at: also put the first spinner at every one of those times, and its
                       reduced-motion pose, in one picture (<name>-sheet.png). Repeat --args or
                       --globals to compare: each combination is a row. A spinner of 48 px or less is
                       also shown enlarged, and one with variant:mono in --args gets the color of the
                       page as secondaryColor. The other files show the first combination
  --size <px,px,...>   With --sheet: every row at each of these sizes (a --playground story)
  --args <k:v;k:v>     Story args (the args of the Storybook URL, e.g.
                       behavior:tongue-flick;morph:albino). "" for the args of the story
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
        size: { type: "string" },
        args: { type: "string", multiple: true, default: [""] },
        globals: { type: "string", multiple: true, default: [""] },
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
if (
  !values.sheet &&
  (values.args.length > 1 || values.globals.length > 1 || values.size !== undefined)
) {
  usageError("--size, and more than one --args or --globals, need --sheet");
}

for (const option of ["args", "globals"]) {
  for (const text of values[option]) {
    if (text.split(";").some((pair) => pair.trim() !== "" && !/^[^:]+:./.test(pair))) {
      usageError(`--${option} ${text}: expected <name>:<value> pairs separated by semicolons`);
    }
  }
}
const sizes = values.size?.split(",") ?? [""];
if (values.size !== undefined && sizes.some((size) => !/^[1-9]\d*$/.test(size))) {
  usageError(`--size ${values.size}: expected pixels separated by commas, such as 160,32,16`);
}
if (values.size && values.args.some((args) => pairs(args).some(([key]) => key === "size"))) {
  usageError("Give the size in --size or in --args, not in both");
}

// What is captured: one combination, or with --sheet a row for each.
const looks = values.sheet
  ? sheetLooks(
      { args: values.args, globals: values.globals, sizes },
      { light: LIGHT.background, dark: DARK.background },
    )
  : [{ args: values.args[0], globals: values.globals[0] }];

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
const url = ({ args, globals }) =>
  `http://127.0.0.1:${server.address().port}/iframe.html?id=${values.story}&viewMode=story${
    args ? `&args=${encodeURIComponent(args)}` : ""
  }${globals ? `&globals=${encodeURIComponent(globals)}` : ""}`;

/** Input that only the page can tell is wrong. */
class InputError extends Error {}

/** Opens the story and waits for its first spinner, which it returns. */
async function open(page, look) {
  await page.goto(url(look));
  const spinner = page.locator(".animal-loader-spinner").first();
  await spinner.waitFor({ state: "visible", timeout: 30_000 });
  const known = await page.evaluate(() => {
    const { currentRender, storyStoreValue: store } = window.__STORYBOOK_PREVIEW__;
    const { id, argTypes } = currentRender.story;
    const { globalTypes } = store.projectAnnotations;
    const describe = (names, current, optionsOf) =>
      Object.fromEntries(
        names.map((name) => [
          name,
          { value: String(current[name]), options: optionsOf(name)?.map(String) },
        ]),
      );
    const globals = store.userGlobals.get();
    return {
      args: describe(Object.keys(argTypes), store.args.get(id), (name) => argTypes[name].options),
      globals: describe(Object.keys(globals), globals, (name) =>
        globalTypes[name]?.toolbar?.items.map((item) => item.value),
      ),
    };
  });
  const problem =
    ignored("args", look.args, known.args) ?? ignored("globals", look.globals, known.globals);
  if (problem) throw new InputError(problem);
  return spinner;
}

/** Stops every animation of the page at a time, and waits until that pose is painted. */
const seek = (page, ms) =>
  page.evaluate(async (time) => {
    for (const animation of document.getAnimations()) {
      animation.pause();
      if (time !== null) animation.currentTime = time;
    }
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, ms);

/** A frame of the sheet. A small spinner is also shown enlarged, by a whole factor and unsmoothed. */
async function frame(spinner, caption) {
  const picture = (await spinner.screenshot()).toString("base64");
  const { width: side } = await spinner.boundingBox();
  const factor = Math.floor(96 / side);
  const img = (scale) =>
    `<img style="width:${side * scale}px" src="data:image/png;base64,${picture}">`;
  return `<figure>${img(1)}${factor > 1 ? img(factor) : ""}<figcaption>${caption}</figcaption></figure>`;
}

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
    await open(page, looks[0]);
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
    const rows = [];
    for (const look of looks) {
      const spinner = await open(stillPage, look);
      // Let every animation start before the first still. Without this the first time in the list can be
      // captured before the pause is painted when the motion is fast (the later times are unaffected).
      await stillPage.waitForTimeout(400);
      await seek(stillPage, null);
      if (values.sheet) {
        // A story such as the Showcase sets some props itself, and the label of the row would be wrong.
        const drawn = {
          ...(await spinner.evaluate((element) => ({ ...element.dataset }))),
          size: String((await spinner.boundingBox()).width),
        };
        const other = pairs(look.args).find(([key, value]) => key in drawn && drawn[key] !== value);
        if (other) {
          throw new InputError(
            `${values.story} draws its first spinner with ${other[0]} ${drawn[other[0]]}, not ${other[1]}. Use the --playground story`,
          );
        }
        // Centered between two pixels, a small spinner would be blurred and a pixel too large.
        await spinner.evaluate((element) => {
          const { x, y } = element.getBoundingClientRect();
          Object.assign(element.style, {
            position: "relative",
            left: `${Math.round(x) - x}px`,
            top: `${Math.round(y) - y}px`,
          });
        });
      }
      const frames = [];
      for (const t of times) {
        await seek(stillPage, t * 1000);
        if (look === looks[0]) {
          await stillPage.screenshot({ path: join(out, `${name}-t${t}.png`) });
        }
        if (values.sheet) frames.push(await frame(spinner, `${t}s`));
      }
      if (!values.sheet) continue;
      if (!values["reduced-motion"]) {
        await stillPage.emulateMedia({ reducedMotion: "reduce" });
        await seek(stillPage, 0);
        frames.push(await frame(spinner, "reduced motion"));
        await stillPage.emulateMedia({ reducedMotion: "no-preference" });
      }
      const label = look.label.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
      rows.push(`<h2>${label}</h2><div>${frames.join("")}</div>`);
    }
    if (values.sheet) {
      // Eight frames of 120 px side by side.
      await stillPage.setViewportSize({ width: 1024, height: 200 });
      await stillPage.setContent(
        `<style>body{margin:4px;font:12px sans-serif}h2{margin:8px 2px 2px;font-size:13px}div{display:flex;flex-wrap:wrap}figure{margin:2px;border:1px solid #bbb}img{image-rendering:pixelated;vertical-align:top}img+img{margin-left:4px}</style>${rows.join("")}`,
      );
      await stillPage.screenshot({ path: join(out, `${name}-sheet.png`), fullPage: true });
    }
    await still.close();
  }

  const written = [
    `${name}.png`,
    ...(values["no-video"] ? [] : [`${name}.webm`]),
    ...times.map((t) => `${name}-t${t}.png`),
    ...(values.sheet ? [`${name}-sheet.png`] : []),
  ];
  console.log(`${out}/${written.join(" · ")}`);
} catch (error) {
  if (!(error instanceof InputError)) throw error;
  console.error(error.message);
  process.exitCode = 2;
} finally {
  await browser.close();
  server.close();
}
