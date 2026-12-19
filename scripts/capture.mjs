// Storybook の story を録画 · 撮影する（PR に付ける画像と動画。見た目の確認）。
//
//   pnpm run build-storybook
//   pnpm run capture --story core-common-props--showcase --out /tmp/shots
//
//   --story <id>         story の id（必須）。Storybook の URL の ?path=/story/<id>
//   --out <dir>          出力先（必須）。リポジトリの外に置く（撮ったものはコミットしない）
//   --name <名前>        ファイル名（既定は story の id）
//   --seconds <秒>       録画の長さ（既定 6）
//   --viewport <WxH>     画角（既定 640x640。Showcase の大きさ）
//   --at <秒,秒,…>       アニメーションをその時刻で止めた静止画も撮る（<名前>-t<秒>.png）
//   --args <k:v;k:v>     story の指定（Storybook の URL の args。例: behavior:tongue-flick;morph:albino）
//   --reduced-motion     動きを減らす設定を有効にして撮る
//   --no-video           録画しない（静止画だけ）
//
// 出力: <名前>.webm（動画）· <名前>.png（1 秒たった時点の静止画）
/* global document, requestAnimationFrame -- page.evaluate に渡す関数はブラウザの中で動く */
import { createReadStream, existsSync, mkdirSync, renameSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const { values } = parseArgs({
  // pnpm は `pnpm run capture --story …` の `--` をそのまま渡してくるので、先頭にあれば捨てる。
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
    "使い方: node scripts/capture.mjs --story <id> --out <dir> [--seconds 6] [--at 0.5,1.5]",
  );
  process.exit(2);
}

const root = resolve(values.static);
if (!existsSync(join(root, "iframe.html"))) {
  console.error(`${values.static}/iframe.html が無い。先に pnpm run build-storybook を実行する。`);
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

// ビルドした Storybook を、この場かぎりのサーバーで配る。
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

  // 決まった時刻の姿を見る: すべてのアニメーションを止め、その時刻へ進めて撮る。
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
    for (const t of times) {
      await stillPage.evaluate(async (ms) => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = ms;
        }
        // 止めた姿が描かれるのを待つ（待たないと、1 枚目に止める前の姿が写ることがある）。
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
