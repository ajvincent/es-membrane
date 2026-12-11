import {
  BigIntLiteral,
  type Expression,
  NumericLiteral,
  StringLiteral,
  SyntaxKind,
} from "ts-morph";

import { LiteralExpressionImpl } from "../structures/expression/allExpressions.js";

import type { ExpressionStructures } from "../structures/expression/ExpressionStructures.js";

export function convertExpressionNode(
  node: Expression,
): ExpressionStructures | undefined {
  switch (node.getKind()) {
    case SyntaxKind.BigIntLiteral:
      return new LiteralExpressionImpl(
        (node as BigIntLiteral).getLiteralValue() as bigint,
      );
    case SyntaxKind.FalseKeyword:
      return new LiteralExpressionImpl(false);
    case SyntaxKind.NumericLiteral:
      return new LiteralExpressionImpl(
        (node as NumericLiteral).getLiteralValue(),
      );
    case SyntaxKind.StringLiteral:
      return new LiteralExpressionImpl(
        (node as StringLiteral).getLiteralValue(),
      );
    case SyntaxKind.TrueKeyword:
      return new LiteralExpressionImpl(true);

    default:
      return undefined;
  }
}
