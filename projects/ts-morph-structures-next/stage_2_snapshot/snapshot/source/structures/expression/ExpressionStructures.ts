import type { LiteralExpressionImpl } from "./LiteralExpressionImpl.js";
import type { QualifiedNameExpressionImpl } from "./QualifiedNameExpressionImpl.js";
import type { UnknownStringExpressionImpl } from "./UnknownStringExpressionImpl.js";

export type ExpressionStructures =
  | LiteralExpressionImpl
  | QualifiedNameExpressionImpl
  | UnknownStringExpressionImpl;
