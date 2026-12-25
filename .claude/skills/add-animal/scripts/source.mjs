#!/usr/bin/env node
// Finds papers, checks a source before it goes into a spec, and finds passages in it.
//
//   node source.mjs --search '<Europe PMC query>'    papers, with their DOIs
//   node source.mjs <DOI or URL> [...]               what is behind each
//   node source.mjs <DOI> --find "<regular expression>"
//
// For a DOI: what Crossref has under it (compare title, authors, journal and year with the citation) and
// whether Europe PMC has the text. For a URL: whether it opens. With --find: where the text of a DOI
// matches, case ignored, with what stands around it. A paper found this way was read only where it was
// read: say so in the spec.
//
// Europe PMC can take half a minute for a text, so a text is kept in the system's temporary directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const USAGE = `Usage: node source.mjs --search '<Europe PMC query>'
       node source.mjs <DOI or URL> [...]
       node source.mjs <DOI> --find "<regular expression>"`;
const EUROPE_PMC = "https://www.ebi.ac.uk/europepmc/webservices/rest";
/** How much of a paragraph is printed on each side of a match. */
const AROUND = 400;

/** Ends the script over how it was called. */
function usageError(message) {
  console.error(`${message}\n${USAGE}`);
  process.exit(2);
}

const doiOf = (text) => /10\.\d{4,9}\/[^\s?#]+/.exec(text)?.[0];

const get = (url, seconds = 30) =>
  fetch(url, {
    headers: { "User-Agent": "citation-check/1.0" },
    signal: AbortSignal.timeout(seconds * 1000),
  });

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
/** Marked-up text as plain text on one line. */
const plain = (text = "") =>
  text
    .replace(/<\/?(?:i|b|em|sub|sup|italic|bold|xref)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) =>
      String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)),
    )
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();

const access = (paper) => {
  if (!paper) return "not in Europe PMC";
  return paper.isOpenAccess === "Y" && paper.pmcid ? `open (${paper.pmcid})` : "abstract only";
};

async function papers(query, size) {
  const parameters = new URLSearchParams({ query, format: "json", pageSize: String(size) });
  const response = await get(`${EUROPE_PMC}/search?${parameters}`);
  if (!response.ok) throw new Error(`Europe PMC: HTTP ${response.status}`);
  const { hitCount, resultList } = await response.json();
  return { hitCount, found: resultList.result };
}

async function search(query) {
  const { hitCount, found } = await papers(query, 25);
  console.log(
    `${hitCount} papers${hitCount > found.length ? `, the first ${found.length}` : ""}\n`,
  );
  for (const paper of found) {
    console.log(
      `${paper.doi ?? "(no DOI)"}  ${paper.pubYear}  ${access(paper)}\n  ${plain(paper.title)}`,
    );
  }
  return found.length > 0;
}

/** What is behind a DOI or a URL, as [text, whether it is there]. */
async function describe(source) {
  const doi = doiOf(source);
  if (!doi) {
    const response = await get(source);
    await response.body?.cancel();
    const refused = [401, 403, 429].includes(response.status)
      ? " (refuses automated access; it may open in a browser)"
      : "";
    return [`${response.status} ${source}${refused}`, response.ok];
  }
  const response = await get(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
  if (!response.ok) return [`${doi}: not in Crossref (HTTP ${response.status})`, false];
  const { message: work } = await response.json();
  const authors = (work.author ?? []).map((a) => [a.family ?? a.name, a.given].join(", "));
  const text = await papers(`DOI:"${doi}"`, 1).then(
    ({ found }) => access(found[0]),
    (error) => `unknown (${error.message})`,
  );
  const journal = [
    plain(work["container-title"]?.[0]),
    work.volume,
    `(${work.issued?.["date-parts"]?.[0]?.[0]})`,
    work.page ?? work["article-number"],
  ];
  return [
    [
      doi,
      `  ${plain(work.title?.[0])}`,
      `  ${authors.join("; ")}`,
      `  ${journal.filter(Boolean).join(" ")}`,
      `  Text: ${text}`,
    ].join("\n"),
    true,
  ];
}

/** The article in JATS XML, from the temporary directory or from Europe PMC. */
async function article(pmcid) {
  const folder = join(tmpdir(), "add-animal-sources");
  const file = join(folder, `${pmcid}.xml`);
  try {
    return readFileSync(file, "utf8");
  } catch {
    // Not fetched yet
  }
  let problem = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await get(`${EUROPE_PMC}/${pmcid}/fullTextXML`, 90);
      const xml = await response.text();
      // An error can come as a page
      if (response.ok && xml.includes("<article")) {
        mkdirSync(folder, { recursive: true });
        writeFileSync(file, xml);
        return xml;
      }
      problem = `HTTP ${response.status}, not an article`;
    } catch (error) {
      problem = error.message;
    }
  }
  throw new Error(`Europe PMC did not give the text of ${pmcid}: ${problem}`);
}

async function find(doi, pattern) {
  const { found } = await papers(`DOI:"${doi}"`, 1);
  const paper = found[0];
  if (!access(paper).startsWith("open")) throw new Error(`${doi}: ${access(paper)}`);
  const xml = await article(paper.pmcid);
  const abstract = /<abstract[\s\S]*?<\/abstract>/.exec(xml)?.[0] ?? "";
  const body = /<body[\s\S]*<\/body>/.exec(xml)?.[0] ?? "";
  const matches = `${abstract}${body}`
    .replace(/<table[\s\S]*?<\/table>/g, " ")
    .split(/<\/(?:p|title)>/)
    .map(plain)
    .flatMap((text) => {
      const at = text.search(pattern);
      if (at < 0) return [];
      const [start, end] = [Math.max(0, at - AROUND), at + AROUND];
      return `${start > 0 ? "… " : ""}${text.slice(start, end)}${end < text.length ? " …" : ""}`;
    });
  console.log(`${plain(paper.title)}\n${matches.length} paragraphs match (tables left out)`);
  for (const text of matches) console.log(`\n${text}`);
  return matches.length > 0;
}

let options;
try {
  options = parseArgs({
    allowPositionals: true,
    options: { find: { type: "string" }, search: { type: "string" } },
  });
} catch (error) {
  usageError(error.message);
}
const { positionals, values } = options;

let ok = true;
try {
  if (values.search !== undefined) {
    if (positionals.length > 0 || values.find !== undefined) usageError("--search goes alone");
    ok = await search(values.search);
  } else if (values.find !== undefined) {
    const doi = positionals.length === 1 && doiOf(positionals[0]);
    if (!doi) usageError("--find needs one DOI");
    let pattern;
    try {
      pattern = new RegExp(values.find, "i");
    } catch (error) {
      usageError(error.message);
    }
    ok = await find(doi, pattern);
  } else {
    if (positionals.length === 0) usageError("No source given");
    const results = await Promise.allSettled(positionals.map(describe));
    results.forEach((result, i) => {
      const [text, there] =
        result.status === "fulfilled"
          ? result.value
          : [`failed ${positionals[i]}: ${result.reason.message}`, false];
      console.log(text);
      ok &&= there;
    });
  }
} catch (error) {
  console.error(error.message);
  ok = false;
}
process.exitCode = ok ? 0 : 1;
