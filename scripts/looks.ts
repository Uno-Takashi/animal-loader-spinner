// What capture.mjs captures and how it checks that Storybook took it. Apart from capture.mjs, so that
// tests/capture.test.ts can check it without a browser.

/** The [name, value] pairs of an --args or --globals. */
export const pairs = (text: string): [string, string][] =>
  text
    .split(";")
    .filter((pair) => pair.trim() !== "")
    .map((pair) => {
      const colon = pair.indexOf(":");
      return [pair.slice(0, colon), pair.slice(colon + 1)];
    });

export interface Look {
  label: string;
  args: string;
  globals: string;
}

/** The rows of a sheet: every combination. `papers` are the backgrounds of the catalog. */
export function sheetLooks(
  options: { args: string[]; globals: string[]; sizes: string[] },
  papers: { light: string; dark: string },
): Look[] {
  return options.args.flatMap((args) =>
    options.globals.flatMap((globals) =>
      options.sizes.map((size) => {
        const given = Object.fromEntries(pairs(args));
        const paper =
          papers[Object.fromEntries(pairs(globals)).scheme === "dark" ? "dark" : "light"];
        // As in the Showcase: the lines inside a mono silhouette are cut out of it.
        const cutOut = given.variant === "mono" && !("secondaryColor" in given);
        return {
          label: [args || "the args of the story", globals, size && `${size} px`]
            .filter(Boolean)
            .join(" · "),
          args: [
            args,
            size && `size:${size}`,
            cutOut && `secondaryColor:!hex(${paper.replace("#", "")})`,
          ]
            .filter(Boolean)
            .join(";"),
          globals,
        };
      }),
    ),
  );
}

/** The args or the globals of the open story: what each can be, if that is a list, and what it is. */
export type Known = Record<string, { options?: string[]; value: string }>;

/** What Storybook ignored of an --args or --globals. It says nothing and draws the default. */
export function ignored(option: string, text: string, known: Known): string | undefined {
  for (const [key, value] of pairs(text)) {
    const entry = known[key];
    if (!entry) {
      return `--${option}: unknown name ${key}. Known here: ${Object.keys(known).join(", ")}`;
    }
    // A value that starts with ! is one of Storybook's own notations, such as !hex(…).
    if (value.startsWith("!")) continue;
    if (entry.options ? !entry.options.includes(value) : entry.value !== value) {
      const choices = entry.options ? `. Choose from: ${entry.options.join(", ")}` : "";
      return `--${option}: ${key} cannot be ${value}${choices}`;
    }
  }
  return undefined;
}
