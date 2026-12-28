import type { CSSProperties, ReactNode } from "react";
import { BASE_CSS } from "./baseCss.js";
import { normalizeSize, normalizeSpeed } from "./normalize.js";
import { paletteVars } from "./palette.js";
import type { Palette, AnimalSpinnerProps } from "./types.js";

export interface SpinnerFrameProps extends AnimalSpinnerProps {
  /** Species ID. Appears in `data-species`. */
  species: string;
  /**
   * Short code in the species' CSS prefix (the `<code>` in `rs-<code>-`). Used to build the morph
   * and behavior classes.
   */
  prefix: string;
  /** IDs of the available morphs. The first is the default. */
  morphs: readonly string[];
  /** IDs of the available behaviors. The first is the default. */
  behaviors: readonly string[];
  /** The species' palette. */
  palette: Palette;
  /** The species' CSS (classes and keyframes). Names carry the per-species prefix. */
  css: string;
  /** The artwork: SVG elements drawn inside `viewBox="0 0 100 100"`. */
  children: ReactNode;
}

/** Visually hidden; read only by assistive technology. */
const VISUALLY_HIDDEN: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  border: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

/** Returns the value if it is one of the available names, otherwise the first (the default). */
function pick(options: readonly string[], value: string | undefined): string {
  return value !== undefined && options.includes(value) ? value : (options[0] ?? "");
}

/**
 * The frame of every spinner. Takes the common props and places the artwork inside a status
 * element (`role="status"`).
 *
 * The morph and behavior are added to the SVG as the classes `rs-<code>-m-<morph>` and
 * `rs-<code>-b-<behavior>`. The species' CSS switches motion and pattern under these classes.
 *
 * Uses no hooks (server rendering and browser rendering come out the same, and it also works
 * from Server Components).
 */
export function SpinnerFrame({
  species,
  prefix,
  morphs,
  behaviors,
  palette,
  css,
  children,
  loading = true,
  size,
  variant,
  morph,
  behavior,
  color,
  secondaryColor,
  speedMultiplier,
  label = "Loading…",
  className,
  style,
  ...rest
}: SpinnerFrameProps) {
  if (!loading) return null;

  // The types prevent this, but if an unknown value arrives at runtime, fall back to the default.
  const resolvedVariant = variant === "mono" ? "mono" : "color";
  const resolvedMorph = pick(morphs, morph);
  const resolvedBehavior = pick(behaviors, behavior);
  const length = normalizeSize(size);
  const frameStyle = {
    display: "inline-block",
    position: "relative",
    width: length,
    height: length,
    lineHeight: 0,
    verticalAlign: "middle",
    "--rs-speed": String(normalizeSpeed(speedMultiplier)),
    ...paletteVars(palette, resolvedVariant, color, secondaryColor, resolvedMorph),
    ...style,
  } as CSSProperties;

  // The order of the attributes is part of the contract (contracts/public-api.md): what is written
  // before `{...rest}` can be replaced by the consumer (`role`), what is written after it cannot.
  return (
    <span
      role="status"
      {...rest}
      className={className ? `animal-loader-spinner ${className}` : "animal-loader-spinner"}
      data-species={species}
      data-variant={resolvedVariant}
      data-morph={resolvedMorph}
      data-behavior={resolvedBehavior}
      style={frameStyle}
    >
      <svg
        className={`rs-svg rs-${prefix}-m-${resolvedMorph} rs-${prefix}-b-${resolvedBehavior}`}
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        {/* oxlint-disable-next-line react/no-danger -- the CSS of this library; no value of a consumer goes into it */}
        <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
        {children}
      </svg>
      <span style={VISUALLY_HIDDEN}>{label}</span>
    </span>
  );
}
