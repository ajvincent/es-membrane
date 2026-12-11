import {
  getUnusedSyntaxKinds,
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

xit("convertTypeNode covers all possible keyword nodes", () => {
  // not yet implemented... writing this test because I realized I missed `bigint`.
});
