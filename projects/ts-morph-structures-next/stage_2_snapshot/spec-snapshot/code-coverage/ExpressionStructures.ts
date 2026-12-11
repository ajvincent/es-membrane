import {
  getUnusedSyntaxKinds,
  type SyntaxKindProperty,
} from "../support/syntaxKindSet.js";

it("convertExpressionNode covers all possible expression nodes", () => {
  // The leaf nodes are the ones which are unique classes.
  const syntaxKindSet: ReadonlySet<SyntaxKindProperty> = getUnusedSyntaxKinds(
    "Expression", "snapshot/source/bootstrap/convertExpressionNode.ts", "convertExpressionNode"
  );

  const expectedKindSet: ReadonlySet<SyntaxKindProperty> = new Set([
    "SyntaxKind.ArrayLiteralExpression",
    "SyntaxKind.ArrowFunction",
    "SyntaxKind.AsExpression",
    "SyntaxKind.AwaitExpression",
    "SyntaxKind.CallExpression",
    "SyntaxKind.ClassExpression",
    "SyntaxKind.CommaListExpression",
    "SyntaxKind.ConditionalExpression",
    "SyntaxKind.DeleteExpression",
    "SyntaxKind.FunctionExpression",
    "SyntaxKind.Identifier",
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
    "SyntaxKind.NullKeyword",
    "SyntaxKind.ObjectLiteralExpression",
    "SyntaxKind.OmittedExpression",
    "SyntaxKind.ParenthesizedExpression",
    "SyntaxKind.PartiallyEmittedExpression",
    "SyntaxKind.PostfixUnaryExpression",
    "SyntaxKind.PrefixUnaryExpression",
    "SyntaxKind.RegularExpressionLiteral",
    "SyntaxKind.SatisfiesExpression",
    "SyntaxKind.SpreadElement",
    "SyntaxKind.SuperKeyword",
    "SyntaxKind.TaggedTemplateExpression",
    "SyntaxKind.TemplateExpression",
    "SyntaxKind.ThisKeyword",
    "SyntaxKind.TypeAssertionExpression",
    "SyntaxKind.TypeOfExpression",
    "SyntaxKind.VoidExpression",
    "SyntaxKind.YieldExpression",
  ]);

  expect(Array.from(syntaxKindSet.difference(expectedKindSet)).toSorted()).toEqual([]);
  expect(Array.from(expectedKindSet.difference(syntaxKindSet)).toSorted()).toEqual([]);
});

xit("convertExpressionNode covers all possible expressions nodes (using structures to assess)", () => {
  // not ready yet
});
