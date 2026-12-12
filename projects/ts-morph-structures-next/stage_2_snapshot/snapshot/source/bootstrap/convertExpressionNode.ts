import { SyntaxKind } from "ts-morph";

import type {
  BigIntLiteral,
  Expression,
  Identifier,
  NumericLiteral,
  PropertyAccessExpression,
  StringLiteral,
} from "ts-morph";

import {
  LiteralExpressionImpl,
  QualifiedNameExpressionImpl,
} from "../structures/expression/allExpressions.js";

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
    case SyntaxKind.Identifier:
      return new QualifiedNameExpressionImpl([(node as Identifier).getText()]);
    case SyntaxKind.NullKeyword:
      return new QualifiedNameExpressionImpl(["null"]);
    case SyntaxKind.NumericLiteral:
      return new LiteralExpressionImpl(
        (node as NumericLiteral).getLiteralValue(),
      );
    case SyntaxKind.PropertyAccessExpression:
      return new QualifiedNameExpressionImpl(
        getQualifiedNameSequence(node as PropertyAccessExpression),
      );
    case SyntaxKind.StringLiteral:
      return new LiteralExpressionImpl(
        (node as StringLiteral).getLiteralValue(),
      );
    case SyntaxKind.SuperKeyword:
      return new QualifiedNameExpressionImpl(["super"]);
    case SyntaxKind.ThisKeyword:
      return new QualifiedNameExpressionImpl(["this"]);
    case SyntaxKind.TrueKeyword:
      return new LiteralExpressionImpl(true);
    case SyntaxKind.UndefinedKeyword:
      return new QualifiedNameExpressionImpl(["undefined"]);

    default:
      return undefined;
  }
}

function getQualifiedNameSequence(node: PropertyAccessExpression): string[] {
  const collectedNames: string[] = [];
  const leftHand = node.getExpression();
  switch (leftHand.getKind()) {
    case SyntaxKind.PropertyAccessExpression:
      collectedNames.push(
        ...getQualifiedNameSequence(leftHand as PropertyAccessExpression),
      );
      break;

    case SyntaxKind.Identifier:
      collectedNames.push((leftHand as Identifier).getText());
      break;

    case SyntaxKind.SuperKeyword:
      collectedNames.push("super");
      break;

    case SyntaxKind.ThisKeyword:
      collectedNames.push("this");
      break;

    default:
      throw new Error(
        "unknown syntax kind: " +
          leftHand.getKindName() +
          " at " +
          leftHand.getStartLineNumber(),
      );
  }

  const tailName = node.getName();
  if (tailName) collectedNames.push(tailName);
  return collectedNames;
}
