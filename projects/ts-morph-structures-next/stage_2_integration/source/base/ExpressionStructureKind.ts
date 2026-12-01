import type {
  NodeWriter
} from "../types/ts-morph-nodewriter.js";

export enum ExpressionStructureKind {
  UnknownString = 1001000000 - 1,
}

export interface KindedExpressionStructure<
  TKind extends ExpressionStructureKind
> extends NodeWriter
{
  readonly kind: TKind;
}
