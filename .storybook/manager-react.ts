import React from "react";

// Storybook compiles the manager's files so that JSX calls a global `React`. The species files, which
// manager.tsx reads for their names, are written for the automatic runtime and do not import it.
Object.assign(globalThis, { React });
