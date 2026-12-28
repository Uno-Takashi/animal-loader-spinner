import { createElement } from "react";
import type { ComponentType } from "react";
import type { AnimalSpinnerProps } from "./types.js";

/** Props of a component that picks the species by name. `Id` is the union of the species it knows. */
export interface SpinnerByNameProps<Id extends string> extends AnimalSpinnerProps {
  /** Species ID: an `id` in the metadata list exported next to the component. */
  species: Id;
  /** Morph ID. A name the species does not have gives the default morph. */
  morph?: string;
  /** Behavior ID. A name the species does not have gives the default behavior. */
  behavior?: string;
}

// Each per-species component narrows the morph and behavior names to those of its species. The lookup
// takes the names as strings, and the frame (SpinnerFrame) falls back to the default for unknown names.
export type AnySpinner = ComponentType<AnimalSpinnerProps>;

/** Draws the species with that name. The registries (src/registry/) call it with their own lookup table. */
export function spinnerByName<Id extends string>(
  spinners: Record<Id, AnySpinner>,
  { species, ...props }: SpinnerByNameProps<Id>,
) {
  // The types prevent this, but if an unknown name arrives at runtime, render nothing.
  if (!Object.hasOwn(spinners, species)) return null;
  // oxlint-disable-next-line security/detect-object-injection -- a key of its own, by the line above
  return createElement(spinners[species], props);
}
