import type { ArgTypes } from "@storybook/react-vite";
import type { SpeciesInfo } from "../core/types";
import { spinnerArgTypes } from "./argTypes";

const SPEC_URL = "https://github.com/Uno-Takashi/reptiles-spinner/blob/main/specs";

/** 種の story の説明（Docs のページの冒頭に出る）。種のメタデータから作る。 */
export function speciesDocs(species: SpeciesInfo): string {
  return [
    `**${species.nameJa}**（${species.nameEn} · *${species.scientificName}*）`,
    "",
    "**行動（`behavior`）**",
    "",
    ...species.behaviors.map(
      (b, i) => `- \`${b.id}\`${i === 0 ? "（既定）" : ""} — **${b.nameJa}**: ${b.descriptionJa}`,
    ),
    "",
    "**モルフ（`morph`）**",
    "",
    ...species.morphs.map((m, i) => `- \`${m.id}\`${i === 0 ? "（既定）" : ""} — ${m.nameJa}`),
    "",
    `仕様（姿 · 動き · 描いてはいけないもの · 出典）: [specs/${species.spec}/spec.md](${SPEC_URL}/${species.spec}/spec.md)`,
  ].join("\n");
}

/** 種の story の操作（controls）。共通の指定に、その種のモルフと行動の選択を足す。 */
export function speciesArgTypes(species: SpeciesInfo) {
  return {
    ...spinnerArgTypes,
    behavior: {
      control: "select",
      options: species.behaviors.map((b) => b.id),
      description: "行動（アニメーションの種類）。",
      table: { defaultValue: { summary: species.behaviors[0]?.id } },
    },
    morph: {
      control: "select",
      options: species.morphs.map((m) => m.id),
      description: "モルフ（品種の色と模様）。",
      table: { defaultValue: { summary: species.morphs[0]?.id } },
    },
  } satisfies ArgTypes;
}
