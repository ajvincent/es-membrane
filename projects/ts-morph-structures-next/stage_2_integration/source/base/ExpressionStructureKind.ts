import type {
  NodeWriter
} from "../types/ts-morph-nodewriter.js";

export enum ExpressionStructureKind {
  UnknownString = 1001000000 - 1,
  QualifiedName = 1001000000,
  Call, // ordering is not final
  Parentheses,
  TypeArgumented,
  ArrayLiteral,
  Function,
  Primitive,
  Unary,
  Binary,
  Ternary,
  ObjectLiteral,
}

export interface KindedExpressionStructure<
  TKind extends ExpressionStructureKind
> extends NodeWriter
{
  readonly kind: TKind;
}
