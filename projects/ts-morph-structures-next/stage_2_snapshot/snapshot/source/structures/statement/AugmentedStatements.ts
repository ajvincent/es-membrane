import type {
  StatementStructureImpls,
  TSMorphStatementedStructureImpls,
} from "../../types/StructureImplUnions.js";

import type { BlockStatementImpl } from "./BlockStatementImpl.js";
import type { KeywordStatementImpl } from "./KeywordStatementImpl.js";
import type { UnknownStringStatementImpl } from "./UnknownStringStatementImpl.js";
import type { UnknownWriterStatementImpl } from "./UnknownWriterStatementImpl.js";

export type AugmentedStatementStructures =
  | BlockStatementImpl
  | KeywordStatementImpl
  | UnknownStringStatementImpl
  | UnknownWriterStatementImpl
  | StatementStructureImpls;

export type AugmentedStatementedStructures = TSMorphStatementedStructureImpls;
