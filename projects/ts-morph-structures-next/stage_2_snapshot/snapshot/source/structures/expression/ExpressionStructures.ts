import { LiteralExpressionImpl } from "./LiteralExpressionImpl.js";
import { UnknownStringExpressionImpl } from "./UnknownStringExpressionImpl.js";

export type ExpressionStructures =
  | LiteralExpressionImpl
  | UnknownStringExpressionImpl;
