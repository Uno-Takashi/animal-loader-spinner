import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vitest globals are not used, so Testing Library's cleanup is registered here by hand.
afterEach(() => {
  cleanup();
});
