// Renders everything the installed package exports, on the server, the way an app's server would.
// scripts/check-consumer.mjs copies this file into each throwaway project and runs it there with
// that project's React. It prints one line of JSON; on a failure it lists what failed on stderr and
// exits with 1.
import { createElement, version } from "react";
import { renderToString } from "react-dom/server";
import * as library from "animal-loader-spinner";

const { AnimalSpinner, SPECIES } = library;
const VARIANTS = ["color", "mono"];
const failures = [];

// React reports its warnings (an unknown attribute, a missing key, an invalid nesting) through
// console.error and console.warn. None is acceptable from a spinner.
const output = [];
for (const method of ["error", "warn"]) {
  console[method] = (...args) => output.push(`console.${method}: ${args.map(String).join(" ")}`);
}

function render(what, component, props) {
  let markup;
  try {
    markup = renderToString(createElement(component, props));
  } catch (error) {
    failures.push(`${what}: threw ${error instanceof Error ? error.message : String(error)}`);
    return "";
  }
  const expected = [
    "<span",
    'role="status"',
    `data-variant="${props.variant}"`,
    "<svg",
    "<style>",
    "@keyframes",
    "Loading…",
  ];
  const missing = expected.filter((text) => !markup.includes(text));
  if (missing.length > 0) failures.push(`${what}: the markup has no ${missing.join(", ")}`);
  return markup;
}
const attribute = (markup, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(markup)?.[1];

const names = Object.keys(library).sort();
const spinners = names.filter((name) => name.endsWith("Spinner"));
// The components that pick a species by name (AnimalSpinner, and one per group) draw nothing without one.
const byName = spinners.filter((name) => renderToString(createElement(library[name])) === "");
const components = spinners.filter((name) => !byName.includes(name));
if (!Array.isArray(SPECIES) || SPECIES.length === 0)
  failures.push("SPECIES is not a list of species");
if (typeof AnimalSpinner !== "function") failures.push("AnimalSpinner is not exported");

// Every per-species component, in color and mono, with no other prop.
const componentOf = new Map();
let renders = 0;
for (const name of components) {
  for (const variant of VARIANTS) {
    const markup = render(`<${name} variant="${variant}">`, library[name], { variant });
    renders++;
    const species = attribute(markup, "data-species");
    if (species) componentOf.set(species, name);
  }
}
const ids = (SPECIES ?? []).map((species) => species.id);
for (const id of ids) {
  if (!componentOf.has(id))
    failures.push(`species "${id}" is in SPECIES but no exported component draws it`);
}
if (components.length !== ids.length) {
  failures.push(
    `${components.length} per-species components are exported for ${ids.length} species`,
  );
}

const groups = new Set((SPECIES ?? []).map((species) => species.group));
if (byName.length !== groups.size + 1) {
  failures.push(
    `${byName.length} components draw nothing without a species (${byName.join(", ")}); expected AnimalSpinner and one per group (${groups.size})`,
  );
}

// The generic component, for every species, in color and mono, with every morph and behavior.
for (const species of SPECIES ?? []) {
  for (const variant of VARIANTS) {
    for (const morph of species.morphs) {
      for (const behavior of species.behaviors) {
        const props = { species: species.id, variant, morph: morph.id, behavior: behavior.id };
        const what = `<AnimalSpinner species="${species.id}" variant="${variant}" morph="${morph.id}" behavior="${behavior.id}">`;
        const markup = render(what, AnimalSpinner, props);
        renders++;
        for (const [name, value] of [
          ["data-species", species.id],
          ["data-morph", morph.id],
          ["data-behavior", behavior.id],
        ]) {
          if (markup && attribute(markup, name) !== value) {
            failures.push(`${what}: ${name} is "${attribute(markup, name)}"`);
          }
        }
      }
    }
  }
}

// Nothing is rendered when loading is false, or for a species that does not exist.
if (components.length > 0) {
  const hidden = renderToString(createElement(library[components[0]], { loading: false }));
  if (hidden !== "")
    failures.push(`<${components[0]} loading={false}> rendered ${hidden.length} characters`);
}
if (typeof AnimalSpinner === "function") {
  const unknown = renderToString(createElement(AnimalSpinner, { species: "no-such-species" }));
  if (unknown !== "")
    failures.push(
      `<AnimalSpinner species="no-such-species"> rendered ${unknown.length} characters`,
    );
}

if (output.length > 0) {
  failures.push(
    `React wrote ${output.length} message${output.length === 1 ? "" : "s"}, the first: ${output[0].slice(0, 400)}`,
  );
}

process.stdout.write(
  `${JSON.stringify({
    react: version,
    names,
    components: components.length,
    species: ids.length,
    renders,
    // The component of the first species, for the bundle check.
    first: componentOf.get(ids[0]) ?? components[0] ?? null,
  })}\n`,
);
if (failures.length > 0) {
  process.stderr.write(`${failures.length} failure${failures.length === 1 ? "" : "s"}:\n`);
  for (const failure of failures.slice(0, 20)) process.stderr.write(`  - ${failure}\n`);
  if (failures.length > 20) process.stderr.write(`  … and ${failures.length - 20} more\n`);
  process.exit(1);
}
