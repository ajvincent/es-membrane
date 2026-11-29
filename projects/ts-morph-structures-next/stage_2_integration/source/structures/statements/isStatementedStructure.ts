
import {
  StatementStructureKind
} from "../../base/StatementStructureKind.js";

import type {
  AugmentedStructures
} from "../../types/AugmentedStructures.js";

import {
  isTSMorphStatementedStructure
} from "../standard/isStructureOfType.js";

import type {
  AugmentedStatementedStructures
} from "./AugmentedStatements.js";

export function isStatementedStructure(
  structure: AugmentedStructures,
): structure is AugmentedStatementedStructures
{
  if (isTSMorphStatementedStructure(structure))
    return true;

  switch (structure.kind) {
    case StatementStructureKind.Block:
      return true;
  }

  return false;
}
