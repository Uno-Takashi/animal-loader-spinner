import type { ReptileSpinnerProps } from "../core/types.js";
import type { SpeciesId } from "../species.js";
import { SPINNERS } from "./registry.js";

export interface ReptileSpinnerByNameProps extends ReptileSpinnerProps {
  /** Species ID: an `id` in `SPECIES`. */
  species: SpeciesId;
  /**
   * Morph ID (an `id` in the `morphs` of `SPECIES`). A name the species does not have gives the
   * default morph.
   */
  morph?: string;
  /**
   * Behavior ID (an `id` in the `behaviors` of `SPECIES`). A name the species does not have gives
   * the default behavior.
   */
  behavior?: string;
}

/**
 * A generic spinner that picks the species by name.
 *
 * It imports every species, so if you know which species you use, importing the per-species
 * component (such as `LeopardGeckoSpinner`) directly makes the bundle smaller.
 */
export function ReptileSpinner({ species, ...props }: ReptileSpinnerByNameProps) {
  // The types prevent this, but if an unknown name arrives at runtime, render nothing.
  if (!Object.hasOwn(SPINNERS, species)) return null;
  const Spinner = SPINNERS[species];
  return <Spinner {...props} />;
}
