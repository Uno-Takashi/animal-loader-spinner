import type { ComponentType, CSSProperties } from "react";
import type { ReptileSpinnerProps, SpeciesInfo } from "../core/types";

// 1 つの種の、選べる行動とモルフをすべて並べる。種ごとの story と、PR に付ける画像 · 動画の撮影が使う。
//
// - 行動: 既定のモルフで、行動ごとにカラーと白黒を並べる。
// - モルフ: 既定の行動で、モルフごとにカラーを並べる（白黒は、模様を消すモルフだけ見た目が変わる）。

const WRAP: CSSProperties = {
  display: "grid",
  gap: 16,
  padding: 16,
  width: 640,
  boxSizing: "border-box",
  background: "#ffffff",
  color: "#1f2328",
  fontFamily: "system-ui, sans-serif",
};

const ROW: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 12 };

const CARD: CSSProperties = {
  display: "grid",
  justifyItems: "center",
  gap: 6,
  padding: "10px 10px 8px",
  border: "1px solid #d1d9e0",
  borderRadius: 10,
};

const DARK: CSSProperties = { background: "#0d1117", color: "#e6edf3", borderColor: "#0d1117" };

const CAPTION: CSSProperties = {
  fontSize: 11,
  lineHeight: 1.3,
  textAlign: "center",
  maxWidth: 132,
};

const HEADING: CSSProperties = { margin: 0, fontSize: 13, fontWeight: 600 };

export interface VariationsProps<Morph extends string, Behavior extends string> {
  /** 並べるスピナー。 */
  Spinner: ComponentType<ReptileSpinnerProps<Morph, Behavior>>;
  /** 種のメタデータ（行動とモルフの一覧）。 */
  info: SpeciesInfo;
  /** どちらを並べるか。 */
  show: "behaviors" | "morphs";
  /** 1 つあたりの大きさ（px）。 */
  size?: number;
  /** 速さの倍率。 */
  speedMultiplier?: number;
}

export function Variations<Morph extends string, Behavior extends string>({
  Spinner,
  info,
  show,
  size = 132,
  speedMultiplier,
}: VariationsProps<Morph, Behavior>) {
  if (show === "behaviors") {
    return (
      <div style={WRAP} data-variations="behaviors">
        <h3 style={HEADING}>行動（behavior）— 左: カラー、右: 白黒</h3>
        <div style={ROW}>
          {info.behaviors.map((behavior) => (
            <div key={behavior.id} style={{ display: "flex", gap: 4 }}>
              <div style={CARD}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  size={size}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  {behavior.nameJa}
                  <br />
                  <code>{behavior.id}</code>
                </span>
              </div>
              <div style={{ ...CARD, ...DARK }}>
                <Spinner
                  behavior={behavior.id as Behavior}
                  variant="mono"
                  secondaryColor="#0d1117"
                  size={size}
                  speedMultiplier={speedMultiplier}
                />
                <span style={CAPTION}>
                  mono
                  <br />
                  <code>{behavior.id}</code>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div style={WRAP} data-variations="morphs">
      <h3 style={HEADING}>モルフ（morph）</h3>
      <div style={ROW}>
        {info.morphs.map((morph) => (
          <div key={morph.id} style={CARD}>
            <Spinner morph={morph.id as Morph} size={size} speedMultiplier={speedMultiplier} />
            <span style={CAPTION}>
              {morph.nameJa}
              <br />
              <code>{morph.id}</code>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
