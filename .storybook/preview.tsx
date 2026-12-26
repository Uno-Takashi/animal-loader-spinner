import type { Preview } from "@storybook/react-vite";
import { CatalogProvider } from "../src/stories/catalog";
import { DEFAULT_LOCALE, LOCALES, toLocale } from "../src/stories/messages";
import { SCHEMES, toScheme } from "../src/stories/scheme";
import { DARK, LIGHT } from "../src/stories/theme";
import { LocalizedPage, ThemedContainer } from "./DocsPage";

const preview: Preview = {
  // The language and the color scheme of the catalog (FR-047, FR-048). They are in the URL, so a link
  // opens what its sender saw: …&globals=locale:ja;scheme:dark
  globalTypes: {
    locale: {
      description: "Language",
      toolbar: {
        icon: "globe",
        items: Object.entries(LOCALES).map(([value, title]) => ({ value, title })),
        dynamicTitle: true,
      },
    },
    scheme: {
      description: "Light or dark",
      toolbar: {
        icon: "mirror",
        items: SCHEMES.map((value) => ({
          value,
          title: { auto: "Auto", light: "Light", dark: "Dark" }[value],
          icon: ({ auto: "browser", light: "sun", dark: "moon" } as const)[value],
        })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { locale: DEFAULT_LOCALE, scheme: "auto" },
  decorators: [
    (Story, { globals, viewMode }) => {
      // The whole canvas, not only what the story draws. On a Docs page the theme of the container does it.
      if (viewMode === "story") {
        const scheme = toScheme(globals.scheme);
        const { background, color } = scheme === "dark" ? DARK : LIGHT;
        // The language also picks the shapes of the characters Chinese, Japanese and Korean share.
        document.documentElement.lang = toLocale(globals.locale);
        Object.assign(document.documentElement.style, { colorScheme: scheme });
        Object.assign(document.body.style, { background, color });
      }
      return (
        <CatalogProvider globals={globals}>
          <Story />
        </CatalogProvider>
      );
    },
  ],
  parameters: {
    layout: "centered",
    // The scheme in the toolbar sets the background.
    backgrounds: { disable: true },
    controls: {
      expanded: true,
      matchers: { color: /color$/i },
    },
    docs: { container: ThemedContainer, page: LocalizedPage },
    options: {
      storySort: {
        order: [
          "Gallery",
          "Reptiles",
          "Amphibians",
          "Mammals",
          "Insects",
          "Birds",
          "Fishes",
          "Arachnids",
          "Mollusks",
          "Jellyfishes",
          "Crustaceans",
          "Core",
        ],
      },
    },
  },
};

export default preview;
