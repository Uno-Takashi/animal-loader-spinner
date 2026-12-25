// A consumer's file that uses every prop, the per-species unions and the metadata types.
// scripts/check-consumer.mjs copies it into each throwaway project and type-checks it there,
// against the installed package, under `bundler`, `node16` and `nodenext` with `skipLibCheck: false`.
// It is not part of this repository's own type-check (tsconfig.json excludes scripts/consumer/):
// here, "animal-loader-spinner" would resolve to the working tree, not to what was packed.
import type { ComponentProps } from "react";
import {
  BallPythonSpinner,
  LeopardGeckoSpinner,
  ReptileSpinner,
  SPECIES,
  type BehaviorInfo,
  type LeopardGeckoBehavior,
  type LeopardGeckoMorph,
  type MorphInfo,
  type ReptileSpinnerByNameProps,
  type ReptileSpinnerProps,
  type SpeciesId,
  type SpeciesInfo,
  type SpinnerVariant,
} from "animal-loader-spinner";

const morph: LeopardGeckoMorph = "albino";
const behavior: LeopardGeckoBehavior = "tongue-flick";
const variant: SpinnerVariant = "mono";
const id: SpeciesId = "leopard-gecko";
const first: SpeciesInfo = SPECIES[0];
const morphs: readonly MorphInfo[] = first.morphs;
const behaviors: readonly BehaviorInfo[] = first.behaviors;
const common: ReptileSpinnerProps = { size: "2rem" };
const byName: ReptileSpinnerByNameProps = { species: id, ...common };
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
  <ReptileSpinner {...byName} morph={morphs[0]?.id} behavior={behaviors[0]?.id} />
);
export const All = () => (
  <>
    {SPECIES.map((species) => (
      <ReptileSpinner key={species.id} species={species.id} variant="mono" />
    ))}
  </>
);
export const ids: SpeciesId[] = SPECIES.map((species) => species.id);

// These must be errors. If the package's types stopped resolving and its exports became `any`, the
// compiler would report each directive below as unused, and the check would fail on that.
// @ts-expect-error -- "piebald" is a ball python morph, not a leopard gecko morph
export const WrongMorph = () => <LeopardGeckoSpinner morph="piebald" />;
// @ts-expect-error -- "ball" is a ball python behavior
export const WrongBehavior = () => <LeopardGeckoSpinner behavior="ball" />;
// @ts-expect-error -- not a species
export const WrongSpecies = () => <ReptileSpinner species="dragon" />;
// @ts-expect-error -- variant is "color" or "mono"
export const WrongVariant = () => <LeopardGeckoSpinner variant="sepia" />;
// @ts-expect-error -- size is a number or a string
export const WrongSize = () => <LeopardGeckoSpinner size={true} />;
// @ts-expect-error -- speedMultiplier is a number
export const WrongSpeed = () => <LeopardGeckoSpinner speedMultiplier="fast" />;
// @ts-expect-error -- the generic component needs a species
export const NoSpecies = () => <ReptileSpinner />;
// @ts-expect-error -- a spinner takes no children
export const WithChildren = () => <LeopardGeckoSpinner>text</LeopardGeckoSpinner>;
// @ts-expect-error -- not a name the package exports
export { NoSuchSpinner } from "animal-loader-spinner";
