import { SPECIES, type SpeciesId } from "../species";

const SPEC_URL = "https://github.com/Uno-Takashi/reptiles-spinner/blob/main/specs";

/** 種の story の説明（Docs のページの冒頭に出る）。種のメタデータから作る。 */
export function speciesDocs(id: SpeciesId): string {
  const species = SPECIES.find((s) => s.id === id);
  if (!species) return "";
  return [
    `**${species.nameJa}**（${species.nameEn} · *${species.scientificName}*）`,
    "",
    `動きに取り込んだ行動: ${species.behaviorJa}`,
    "",
    `仕様（姿 · 動き · 描いてはいけないもの · 出典）: [specs/${species.spec}/spec.md](${SPEC_URL}/${species.spec}/spec.md)`,
  ].join("\n");
}
