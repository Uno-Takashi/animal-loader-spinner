import { createContext, use, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { MESSAGES, toLocale } from "./messages.js";
import type { Locale } from "./messages.js";
import { onSystemScheme, toScheme } from "./scheme.js";
import type { Scheme } from "./scheme.js";
import { DARK, LIGHT } from "./theme.js";

// The language and the color scheme picked in the catalog's toolbar. They are Storybook globals
// (.storybook/preview.tsx), so they are part of the URL. The decorator there provides them to the layouts.

/** `toScheme`, kept up to date while the component is on the page. */
export function useScheme(value: unknown): Scheme {
  return useSyncExternalStore(
    onSystemScheme,
    () => toScheme(value),
    () => toScheme(value),
  );
}

interface Catalog {
  locale: Locale;
  scheme: Scheme;
}
const CatalogContext = createContext<Catalog>({ locale: toLocale(undefined), scheme: "light" });

export function CatalogProvider({
  globals,
  children,
}: {
  globals: Record<string, unknown>;
  children: ReactNode;
}) {
  const scheme = useScheme(globals.scheme);
  return (
    <CatalogContext value={{ locale: toLocale(globals.locale), scheme }}>{children}</CatalogContext>
  );
}

/** The language, its texts, and the colors of the page. */
export function useCatalog() {
  const { locale, scheme } = use(CatalogContext);
  return { locale, scheme, t: MESSAGES[locale], page: scheme === "dark" ? DARK : LIGHT };
}
