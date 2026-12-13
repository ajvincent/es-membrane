import type { Class } from "type-fest";

import type { OptionalKind, Structure } from "ts-morph";

import type { ExpressionStructures } from "../structures/expression/ExpressionStructures.ts";

import type { AugmentedStatementStructures } from "../structures/statement/AugmentedStatements.ts";

import type { TypeStructures } from "../structures/type/TypeStructures.ts";

import type { StructureImpls } from "./StructureImplUnions.js";

export type CloneableStructure<
  Base extends Structure,
  Result extends StructureImpls,
> = Class<Base> & {
  clone(other: OptionalKind<Base> | Base): Result;
};

export type CloneableTypeStructure<Base extends TypeStructures> =
  Class<Base> & {
    clone(other: Base): Base;
  };

export type CloneableStatementStructure<
  Base extends AugmentedStatementStructures,
> = Class<Base> & {
  clone(other: Base): Base;
};

export type CloneableExpressionStructure<Base extends ExpressionStructures> =
  Class<Base> & {
    clone(other: Base): Base;
  };
