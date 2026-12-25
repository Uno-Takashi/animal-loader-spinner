// Compiled with `declaration: true` by scripts/check-consumer.mjs, like a library that wraps a spinner. It
// imports from the path of one species only: TypeScript has to be able to name the type of its props from
// there, or it stops with TS2883 (TS2742 before TypeScript 6).
import { lazy } from "react";
import type { ComponentType } from "react";
import { LeopardGeckoSpinner } from "animal-loader-spinner/reptiles/leopard-gecko";

declare function wrap<P>(component: ComponentType<P>): ComponentType<P>;

export const Wrapped = wrap(LeopardGeckoSpinner);
export const Lazy = lazy(() =>
  import("animal-loader-spinner/reptiles/leopard-gecko").then((module) => ({
    default: module.LeopardGeckoSpinner,
  })),
);
