/** 種のメタデータ。動きに取り込んだ行動の説明を持つ。 */
export interface SpeciesInfo {
  /** 識別子（kebab-case）。`data-species` と `ReptileSpinner` の `species` に使う。 */
  id: string;
  /** 和名。 */
  nameJa: string;
  /** 英名。 */
  nameEn: string;
  /** 学名。 */
  scientificName: string;
  /** 動きに取り込んだ主題の行動（日本語）。 */
  behaviorJa: string;
  /** 動きに取り込んだ主題の行動（英語）。 */
  behaviorEn: string;
  /** 種ごとの仕様のディレクトリ名（`specs/` の下）。 */
  spec: string;
}

/** 提供している種。並びは仕様の番号順。種を足すときは、種ごとの仕様を先に書く。 */
export const SPECIES = [
  {
    id: "leopard-gecko",
    nameJa: "ヒョウモントカゲモドキ",
    nameEn: "Leopard gecko",
    scientificName: "Eublepharis macularius",
    behaviorJa:
      "獲物を狙うときのように尾をゆっくり波打たせ、尾先を小刻みに震わせる。ヤモリの仲間では例外的にまぶたがあり、まばたきをする。",
    behaviorEn:
      "Slowly waves its raised tail, as it does when stalking prey, then rattles the tip. Unlike most geckos it has movable eyelids, so it blinks.",
    spec: "002-leopard-gecko",
  },
] as const satisfies readonly SpeciesInfo[];

/** 提供している種の識別子。 */
export type SpeciesId = (typeof SPECIES)[number]["id"];
