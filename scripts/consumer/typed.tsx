// A consumer's file that uses every prop, the per-species unions and the metadata types.
// scripts/check-consumer.mjs copies it into each throwaway project and type-checks it there,
// against the installed package, under `bundler`, `node16` and `nodenext` with `skipLibCheck: false`.
// It is not part of this repository's own type-check (tsconfig.json excludes scripts/consumer/):
// here, "animal-loader-spinner" would resolve to the working tree, not to what was packed.
import type { ComponentProps } from "react";
import {
  BallPythonSpinner,
  LeopardGeckoSpinner,
  AnimalSpinner,
  SPECIES,
  type BehaviorInfo,
  type LeopardGeckoBehavior,
  type LeopardGeckoMorph,
  type MorphInfo,
  type AnimalSpinnerByNameProps,
  type AnimalSpinnerProps,
  type SpeciesId,
  type SpeciesInfo,
  type SpinnerVariant,
} from "animal-loader-spinner";
import {
  LeopardGeckoSpinner as FromGroup,
  REPTILES,
  ReptileSpinner,
  type LeopardGeckoMorph as MorphFromGroup,
  type ReptileId,
  type ReptileSpinnerByNameProps,
} from "animal-loader-spinner/reptiles";
import {
  LEOPARD_GECKO_INFO,
  LeopardGeckoSpinner as FromSpecies,
  type LeopardGeckoBehavior as BehaviorFromSpecies,
} from "animal-loader-spinner/reptiles/leopard-gecko";

const morph: LeopardGeckoMorph = "albino";
const behavior: LeopardGeckoBehavior = "tongue-flick";
const variant: SpinnerVariant = "mono";
const id: SpeciesId = "leopard-gecko";
const first: SpeciesInfo = SPECIES[0];
const morphs: readonly MorphInfo[] = first.morphs;
const behaviors: readonly BehaviorInfo[] = first.behaviors;
const common: AnimalSpinnerProps = { size: "2rem" };
const byName: AnimalSpinnerByNameProps = { species: id, ...common };
const geckoProps: ComponentProps<typeof LeopardGeckoSpinner> = { morph, behavior };

// Every prop of the contract (specs/001-spinner-core/contracts/public-api.md), and attributes that
// pass through to the outer span.
export const EveryProp = () => (
  <LeopardGeckoSpinner
    loading
    size={32}
    variant={variant}
    morph={morph}
    behavior={behavior}
    color="rebeccapurple"
    secondaryColor="#fff"
    speedMultiplier={1.5}
    label="Loading data"
    className="spinner"
    style={{ margin: 4 }}
    id="spinner"
    data-testid="spinner"
    aria-live="polite"
    onClick={() => undefined}
  />
);
export const LengthAsString = () => (
  <BallPythonSpinner size="2rem" morph="piebald" behavior="ball" />
);
export const Spread = () => <LeopardGeckoSpinner {...geckoProps} />;
// The generic component takes morph and behavior as strings.
export const ByName = () => (
  <AnimalSpinner {...byName} morph={morphs[0]?.id} behavior={behaviors[0]?.id} />
);
export const All = () => (
  <>
    {SPECIES.map((species) => (
      <AnimalSpinner key={species.id} species={species.id} variant="mono" />
    ))}
  </>
);
export const ids: SpeciesId[] = SPECIES.map((species) => species.id);

// The same component at each depth of the import path (FR-043).
export const sameAtEachDepth: (typeof LeopardGeckoSpinner)[] = [FromGroup, FromSpecies];
const reptile: ReptileId = REPTILES[0].id;
const reptileProps: ReptileSpinnerByNameProps = { species: reptile, size: 24 };
export const ByNameInGroup = () => <ReptileSpinner {...reptileProps} />;
const groupMorph: MorphFromGroup = LEOPARD_GECKO_INFO.morphs[1].id;
const speciesBehavior: BehaviorFromSpecies = LEOPARD_GECKO_INFO.behaviors[1].id;
export const Mixed = () => <FromSpecies morph={groupMorph} behavior={speciesBehavior} />;

// These must be errors. If the package's types stopped resolving and its exports became `any`, the
// compiler would report each directive below as unused, and the check would fail on that.
// @ts-expect-error -- "piebald" is a ball python morph, not a leopard gecko morph
export const WrongMorph = () => <LeopardGeckoSpinner morph="piebald" />;
// @ts-expect-error -- "ball" is a ball python behavior
export const WrongBehavior = () => <LeopardGeckoSpinner behavior="ball" />;
// @ts-expect-error -- not a species
export const WrongSpecies = () => <AnimalSpinner species="dragon" />;
// @ts-expect-error -- variant is "color" or "mono"
export const WrongVariant = () => <LeopardGeckoSpinner variant="sepia" />;
// @ts-expect-error -- size is a number or a string
export const WrongSize = () => <LeopardGeckoSpinner size={true} />;
// @ts-expect-error -- speedMultiplier is a number
export const WrongSpeed = () => <LeopardGeckoSpinner speedMultiplier="fast" />;
// @ts-expect-error -- the generic component needs a species
export const NoSpecies = () => <AnimalSpinner />;
// @ts-expect-error -- a spinner takes no children
export const WithChildren = () => <LeopardGeckoSpinner>text</LeopardGeckoSpinner>;
// @ts-expect-error -- not a name the package exports
export { NoSuchSpinner } from "animal-loader-spinner";
// @ts-expect-error -- "piebald" is not a leopard gecko morph, also at the species' own path
export const WrongMorphAtPath = () => <FromSpecies morph="piebald" />;
// @ts-expect-error -- not a reptile
export const WrongInGroup = () => <ReptileSpinner species="axolotl" />;
// @ts-expect-error -- not a name of that species' path
export { BallPythonSpinner as WrongPath } from "animal-loader-spinner/reptiles/leopard-gecko";
// @ts-expect-error -- not a species
export * as noSuchSpecies from "animal-loader-spinner/reptiles/no-such-species";
// @ts-expect-error -- an internal file
export * as internal from "animal-loader-spinner/core/types";
