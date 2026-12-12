import {
  getUnusedExpressionKinds,
  type SyntaxKindProperty,
} from "../support/syntaxKindSet.js";

it("convertExpressionNode covers all possible expression nodes", () => {
  // The leaf nodes are the ones which are unique classes.
  const syntaxKindSet: ReadonlySet<SyntaxKindProperty> = getUnusedExpressionKinds(
    "snapshot/source/bootstrap/convertExpressionNode.ts", "convertExpressionNode"
  );

  const expectedKindSet: ReadonlySet<SyntaxKindProperty> = new Set([
    "SyntaxKind.AnyKeyword",
    "SyntaxKind.ArrayLiteralExpression",
    "SyntaxKind.ArrowFunction",
    "SyntaxKind.AsExpression",
    "SyntaxKind.AwaitExpression",
    "SyntaxKind.BinaryExpression",
    "SyntaxKind.BooleanKeyword",
    "SyntaxKind.CallExpression",
    "SyntaxKind.ClassExpression",
    "SyntaxKind.CommaListExpression",
    "SyntaxKind.ConditionalExpression",
    "SyntaxKind.DeleteExpression",
    "SyntaxKind.ElementAccessExpression",
    "SyntaxKind.FunctionExpression",
    "SyntaxKind.ImportKeyword",
    "SyntaxKind.JsxClosingFragment",
    "SyntaxKind.JsxElement",
    "SyntaxKind.JsxExpression",
    "SyntaxKind.JsxFragment",
    "SyntaxKind.JsxOpeningElement",
    "SyntaxKind.JsxOpeningFragment",
    "SyntaxKind.JsxSelfClosingElement",
    "SyntaxKind.MetaProperty",
    "SyntaxKind.NewExpression",
    "SyntaxKind.NoSubstitutionTemplateLiteral",
    "SyntaxKind.NonNullExpression",
    "SyntaxKind.NumberKeyword",
    "SyntaxKind.ObjectKeyword",
    "SyntaxKind.ObjectLiteralExpression",
    "SyntaxKind.OmittedExpression",
    "SyntaxKind.ParenthesizedExpression",
    "SyntaxKind.PartiallyEmittedExpression",
    "SyntaxKind.PostfixUnaryExpression",
    "SyntaxKind.PrefixUnaryExpression",
    "SyntaxKind.RegularExpressionLiteral",
    "SyntaxKind.SatisfiesExpression",
    "SyntaxKind.SpreadElement",
    "SyntaxKind.StringKeyword",
    "SyntaxKind.SymbolKeyword",
    "SyntaxKind.TaggedTemplateExpression",
    "SyntaxKind.TemplateExpression",
    "SyntaxKind.TypeAssertionExpression",
    "SyntaxKind.TypeOfExpression",
    "SyntaxKind.VoidExpression",
    "SyntaxKind.YieldExpression",
  ]);

  expect(
    Array.from(syntaxKindSet.difference(expectedKindSet)).toSorted()
  ).withContext("missed kinds").toEqual([]);
  expect(
    Array.from(expectedKindSet.difference(syntaxKindSet)).toSorted()
  ).withContext("already supported kinds").toEqual([]);
});

xit("convertExpressionNode covers all possible expressions nodes (using structures to assess)", () => {
  // not ready yet
});
