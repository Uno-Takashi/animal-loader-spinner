// Which species a piece of bundled code contains, read from the CSS prefixes in it.
//
// Every class and keyframes name of a species carries its prefix (rs-<abbreviation>-), in the CSS
// and in the artwork alike. Two or more prefixes in a bundle that imports one species mean another
// species' CSS or artwork came along (tree-shaking is not working). The names of the shared frame
// (`rs-svg`, `rs-pulse` and so on) have nothing after a second hyphen, so they do not match. Used by check-size.mjs (on dist/) and check-consumer.mjs (on the installed
// package).

/** The species prefixes found in `code`, without the `rs-` and the trailing `-`. */
export function speciesPrefixes(code) {
  return [...new Set([...code.matchAll(/\brs-([a-z]+)-/g)].map((m) => m[1]))];
}
