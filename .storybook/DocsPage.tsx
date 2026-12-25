import {
  Anchor,
  Canvas,
  Controls,
  DocsContainer,
  DocsContext,
  Markdown,
  Primary,
  Subheading,
  Title,
} from "@storybook/addon-docs/blocks";
import { useContext, useEffect, useMemo, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { themes } from "storybook/theming";
import { MESSAGES, propDescription, toLocale } from "../src/stories/messages";
import type { Messages } from "../src/stories/messages";
import type { SpeciesInfo } from "../src/core/types";
import { speciesDocs } from "../src/stories/speciesDocs";
import { speciesTexts } from "../src/stories/speciesTexts";
import { useScheme } from "../src/stories/catalog";

type Context = ComponentProps<typeof DocsContainer>["context"];

/** The values of the toolbar, kept up to date: a Docs page is not rendered again when they change. */
function useGlobals(context: Context) {
  const [globals, setGlobals] = useState<Record<string, unknown>>(
    () => context.getStoryContext(context.componentStories()[0] ?? context.storyById()).globals,
  );
  useEffect(() => {
    const update = (changed: { globals: Record<string, unknown> }) => setGlobals(changed.globals);
    context.channel.on(GLOBALS_UPDATED, update);
    return () => context.channel.off(GLOBALS_UPDATED, update);
  }, [context]);
  return globals;
}

/** The container of every Docs page, in the color scheme picked in the toolbar. */
export function ThemedContainer({ context, children }: { context: Context; children?: ReactNode }) {
  const scheme = useScheme(useGlobals(context).scheme);
  return (
    <DocsContainer context={context} theme={themes[scheme]}>
      {children}
    </DocsContainer>
  );
}

/**
 * The Docs page of a component, in the language picked in the toolbar: the description, the first story
 * with its controls, and the other stories. Storybook's own page takes its texts from the parameters and
 * from comments, which hold one language.
 */
export function LocalizedPage() {
  const context = useContext(DocsContext);
  const locale = toLocale(useGlobals(context).locale);
  const t = MESSAGES[locale];
  const [primary, ...others] = context.componentStories();
  const species = primary?.parameters.species as SpeciesInfo | undefined;

  // <Controls> reads the descriptions of the props from the story.
  const translated = useMemo(() => {
    const resolveOf: Context["resolveOf"] = (...args) => {
      const resolved = context.resolveOf(...args);
      if (resolved.type !== "story") return resolved;
      const argTypes = Object.fromEntries(
        Object.entries(resolved.story.argTypes).map(([name, type]) => [
          name,
          { ...type, description: propDescription(locale, name, type.description) },
        ]),
      );
      return { ...resolved, story: { ...resolved.story, argTypes } } as typeof resolved;
    };
    return Object.assign(Object.create(context) as Context, { resolveOf });
  }, [context, locale]);

  return (
    <div lang={locale}>
      <Title>{species ? speciesTexts(locale, species).name : t.names["Common props"]}</Title>
      <Markdown>{species ? speciesDocs(species, locale) : t.core}</Markdown>
      <Primary />
      <DocsContext.Provider value={translated}>
        {primary && <Controls of={primary.moduleExport} />}
      </DocsContext.Provider>
      {others.map((story) => {
        const text = (story.parameters.text ?? story.name) as keyof Messages["stories"];
        return (
          <Anchor key={story.id} storyId={story.id}>
            <Subheading>{t.names[story.name as keyof Messages["names"]]}</Subheading>
            <Markdown>{t.stories[text]}</Markdown>
            <Canvas of={story.moduleExport} />
          </Anchor>
        );
      })}
    </div>
  );
}
