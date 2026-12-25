// The color scheme of the catalog. Without React: Storybook's own frame (.storybook/manager.tsx) uses it
// too, and has a React of its own.

/** What the toolbar offers. `auto` follows the operating system, and is the default. */
export const SCHEMES = ["auto", "light", "dark"] as const;
export type Scheme = "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const systemIsDark = () =>
  typeof window !== "undefined" && (window.matchMedia?.(DARK_QUERY).matches ?? false);

/** The scheme to draw for a value of the toolbar. */
export function toScheme(value: unknown): Scheme {
  if (value === "light" || value === "dark") return value;
  return systemIsDark() ? "dark" : "light";
}

/** Calls back when the operating system switches. Returns how to stop. */
export function onSystemScheme(callback: () => void) {
  const query = window.matchMedia?.(DARK_QUERY);
  query?.addEventListener("change", callback);
  return () => query?.removeEventListener("change", callback);
}
