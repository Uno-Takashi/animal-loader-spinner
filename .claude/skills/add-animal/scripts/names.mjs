#!/usr/bin/env node
// The names of a species: the accepted one, its synonyms, and the common names in the languages of the
// catalog, from iNaturalist and Wikipedia.
//
//   node names.mjs "Correlophus ciliatus"
//
// It proposes; it does not decide. A Wikipedia article can be about the genus, and a common name can be
// shared by several species: check the one you take.

/** The languages of the catalog (LOCALES in src/stories/messages.ts), as the two sites write them. */
const LANGUAGES = ["en", "ja", "zh", "ko", "es", "fr", "de", "pt"];

const name = process.argv[2]?.trim();
if (!name || !/^[A-Z][a-z]+ [a-z-]+/.test(name) || process.argv.length > 3) {
  console.error('Usage: node names.mjs "<Genus species>"');
  process.exit(2);
}

async function json(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "species-name-lookup/1.0" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`${new URL(url).host}: HTTP ${response.status}`);
  return response.json();
}

async function iNaturalist() {
  const api = "https://api.inaturalist.org/v1/taxa";
  const { results } = await json(`${api}?rank=species&q=${encodeURIComponent(name)}`);
  // A former name finds the taxon under its present one
  const found = results.find((taxon) => taxon.name === name) ?? results[0];
  if (!found) return "iNaturalist: not found";
  const taxon = (await json(`${api}/${found.id}?all_names=true`)).results[0];
  const scientific = taxon.names.filter((item) => item.locale === "sci").map((item) => item.name);
  const lines = [
    `iNaturalist: ${taxon.name}${taxon.name === name ? "" : `  (searched: ${name})`}`,
    `  ${["class", "order", "family"].map((rank) => taxon.ancestors?.find((a) => a.rank === rank)?.name ?? "?").join(" > ")}`,
    `  https://www.inaturalist.org/taxa/${taxon.id}`,
    `  synonyms: ${scientific.filter((item) => item !== taxon.name).join(", ") || "none listed"}`,
  ];
  for (const language of LANGUAGES) {
    const names = taxon.names
      .filter((item) => item.locale === language || item.locale?.startsWith(`${language}-`))
      .map((item) => (item.locale === language ? item.name : `${item.name} [${item.locale}]`));
    lines.push(`  ${language}: ${[...new Set(names)].join(" / ") || "—"}`);
  }
  return lines.join("\n");
}

async function wikipedia() {
  const query = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    redirects: "1",
    prop: "langlinks",
    lllimit: "500",
    titles: name,
  });
  const { query: found } = await json(`https://en.wikipedia.org/w/api.php?${query}`);
  const page = found.pages[0];
  if (!page || page.missing) return "Wikipedia: no article under this name";
  const titles = new Map((page.langlinks ?? []).map((link) => [link.lang, link.title]));
  titles.set("en", page.title);
  return [
    "Wikipedia (titles of the articles):",
    ...LANGUAGES.map((language) => {
      const title = titles.get(language);
      const scientific = /^[A-Z][a-z]+ [a-z]+$/.test(title ?? "") && language !== "en";
      return `  ${language}: ${title ?? "—"}${scientific ? "  (perhaps the scientific name)" : ""}`;
    }),
  ].join("\n");
}

let failed = false;
for (const result of await Promise.allSettled([iNaturalist(), wikipedia()])) {
  if (result.status === "fulfilled") console.log(result.value);
  else {
    failed = true;
    console.error(`Failed: ${result.reason.message}`);
  }
}
process.exitCode = failed ? 1 : 0;
