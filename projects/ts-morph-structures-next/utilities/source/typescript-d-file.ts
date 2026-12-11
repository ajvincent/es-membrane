import {
  performance
} from "node:perf_hooks";

import {
  monorepoRoot
} from "@ajvincent/build-utilities";

import getTS_SourceFile from "./getTS_SourceFile.js";

const start = performance.now();
export const TYPESCRIPT_D_FILE = getTS_SourceFile({
  isAbsolutePath: true,
  pathToDirectory: monorepoRoot
}, "node_modules/@ts-morph/common/lib/typescript.d.ts");

const end = performance.now();

console.log("time to load typescript.d.ts: " + (end - start) + "ms");
