import type { ExpressionStructures } from "../structures/expression/ExpressionStructures.ts";

import type { AugmentedStatementStructures } from "../structures/statements/AugmentedStatements.ts";

import type { TypeStructures } from "../structures/type/TypeStructures.ts";

import type { StructureImpls } from "./StructureImplUnions.d.ts";

export type AugmentedStructures =
  | StructureImpls
  | TypeStructures
  | AugmentedStatementStructures
  | ExpressionStructures;
