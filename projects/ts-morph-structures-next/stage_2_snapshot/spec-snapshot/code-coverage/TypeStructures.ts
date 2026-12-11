import {
  getUnusedSyntaxKinds,
  getUnusedKeywords,
  type SyntaxKindProperty,
} from "../support/syntaxKindSet.js";

it("convertTypeNode covers all possible type nodes", () => {
  // The leaf nodes are the ones which are unique classes.
  const syntaxKindSet: ReadonlySet<SyntaxKindProperty> = getUnusedSyntaxKinds(
    "TypeNode", "snapshot/source/bootstrap/convertTypeNode.ts", "convertTypeNode"
  );

  expect(Array.from(syntaxKindSet).toSorted()).toEqual([
    "SyntaxKind.LiteralType", // this is handled before the switch statement
  ]);
});

xit("convertTypeNode covers all possible type nodes (using structures to assess)", () => {
  // not ready yet
});

it("convertTypeNode covers all possible keyword nodes", () => {
  const syntaxKindSet: ReadonlySet<SyntaxKindProperty> = getUnusedKeywords(
    "snapshot/source/bootstrap/convertTypeNode.ts", "convertTypeNode"
  );

  // This should be a complete list of keywords that can't come from a type.
  const expectedSet: ReadonlySet<SyntaxKindProperty> = new Set([
    "SyntaxKind.AbstractKeyword",
    "SyntaxKind.AccessorKeyword",
    "SyntaxKind.AsKeyword",
    "SyntaxKind.AssertKeyword",
    "SyntaxKind.AssertsKeyword", // CODEREVIEW
    "SyntaxKind.AsyncKeyword",
    "SyntaxKind.AwaitKeyword",
    "SyntaxKind.BreakKeyword",
    "SyntaxKind.CaseKeyword",
    "SyntaxKind.CatchKeyword",
    "SyntaxKind.ClassKeyword",
    "SyntaxKind.ConstKeyword",
    "SyntaxKind.ConstructorKeyword",
    "SyntaxKind.ContinueKeyword",
    "SyntaxKind.DebuggerKeyword",
    "SyntaxKind.DeclareKeyword",
    "SyntaxKind.DefaultKeyword",
    "SyntaxKind.DeferKeyword",
    "SyntaxKind.DeleteKeyword",
    "SyntaxKind.DoKeyword",
    "SyntaxKind.ElseKeyword",
    "SyntaxKind.EnumKeyword",
    "SyntaxKind.ExportKeyword",
    "SyntaxKind.ExtendsKeyword",
    "SyntaxKind.FinallyKeyword",
    "SyntaxKind.ForKeyword",
    "SyntaxKind.FromKeyword",
    "SyntaxKind.FunctionKeyword", // CODEREVIEW
    "SyntaxKind.GetKeyword",
    "SyntaxKind.GlobalKeyword",
    "SyntaxKind.IfKeyword",
    "SyntaxKind.ImplementsKeyword",
    "SyntaxKind.ImportKeyword",
    "SyntaxKind.InKeyword",
    "SyntaxKind.InferKeyword",
    "SyntaxKind.InstanceOfKeyword",
    "SyntaxKind.InterfaceKeyword",
    "SyntaxKind.IntrinsicKeyword",
    "SyntaxKind.IsKeyword",
    "SyntaxKind.KeyOfKeyword",
    "SyntaxKind.LetKeyword",
    "SyntaxKind.ModuleKeyword",
    "SyntaxKind.NamespaceKeyword",
    "SyntaxKind.NewKeyword",
    "SyntaxKind.OfKeyword",
    "SyntaxKind.OutKeyword",
    "SyntaxKind.OverrideKeyword",
    "SyntaxKind.PackageKeyword",
    "SyntaxKind.PrivateKeyword",
    "SyntaxKind.ProtectedKeyword",
    "SyntaxKind.PublicKeyword",
    "SyntaxKind.ReadonlyKeyword", // CODEREVIEW
    "SyntaxKind.RequireKeyword",
    "SyntaxKind.ReturnKeyword",
    "SyntaxKind.SatisfiesKeyword",
    "SyntaxKind.SetKeyword",
    "SyntaxKind.StaticKeyword",
    "SyntaxKind.SuperKeyword",
    "SyntaxKind.SwitchKeyword",
    "SyntaxKind.ThisKeyword", // CODEREVIEW
    "SyntaxKind.ThrowKeyword",
    "SyntaxKind.TryKeyword",
    "SyntaxKind.TypeKeyword",
    "SyntaxKind.TypeOfKeyword", // CODEREVIEW
    "SyntaxKind.UniqueKeyword", // CODEREVIEW
    "SyntaxKind.UsingKeyword",
    "SyntaxKind.VarKeyword",
    "SyntaxKind.WhileKeyword",
    "SyntaxKind.WithKeyword",
    "SyntaxKind.YieldKeyword",
  ]);

  const unexpectedKeywords: ReadonlySet<SyntaxKindProperty> = syntaxKindSet.difference(expectedSet);

  expect(Array.from(unexpectedKeywords).toSorted()).toEqual([]);

  // this asserts that the sets are equal
  expect(syntaxKindSet.size).toEqual(expectedSet.size);
});
