import {
  StatementStructureKind
} from "../../base/StatementStructureKind.js";

import type {
  AugmentedStructures
} from "../../types/AugmentedStructures.js";

import {
  isTSMorphStatementStructure
} from "../standard/isStructureOfType.js";

import type {
  AugmentedStatementStructures
} from "./AugmentedStatements.js";

export function isStatementStructure(
  structure: AugmentedStructures,
): structure is AugmentedStatementStructures
{
  switch (structure.kind) {
    case StatementStructureKind.Block:
    case StatementStructureKind.Keyword:
    case StatementStructureKind.UnknownString:
    case StatementStructureKind.UnknownWriter:
      return true;
  }

  return isTSMorphStatementStructure(structure);
}
