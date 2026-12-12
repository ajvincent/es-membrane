import {
  ExpressionStructureKind
} from "../../base/ExpressionStructureKind.js";

import type {
  AugmentedStructures
} from "../../types/AugmentedStructures.js";

import type {
  ExpressionStructures
} from "./ExpressionStructures.js";

export function isExpressionStructure(
  structure: AugmentedStructures
): structure is ExpressionStructures
{
  switch (structure.kind) {
    case ExpressionStructureKind.Literal:
    case ExpressionStructureKind.QualifiedName:
    case ExpressionStructureKind.UnknownString:
      return true;
  }

  return false;
}
