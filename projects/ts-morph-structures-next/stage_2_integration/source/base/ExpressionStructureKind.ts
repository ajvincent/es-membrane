import type {
  NodeWriter
} from "../types/ts-morph-nodewriter.js";

export enum ExpressionStructureKind {
  UnknownString = 1001000000 - 1,
  QualifiedName = 1001000000,
  Literal,
  Call, // ordering is not final
  Parentheses,
  TypeArgumented,
  Array,
  Function,
  Primitive,
  Unary,
  Binary,
  Ternary,
  Object,
  Template,
}

export interface KindedExpressionStructure<
  TKind extends ExpressionStructureKind
> extends NodeWriter
{
  readonly kind: TKind;
}
