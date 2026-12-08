import {
  ClassDeclaration,
  type FunctionDeclaration,
  type Statement,
  SyntaxKind,
  type SourceFile,
  TypeReferenceNode,
  SwitchStatement,
} from "ts-morph";

import {
  getLeafSubclassesClassesOf,
  TS_MORPH_D,
} from "#utilities/source/ts-morph-d-file.js";

import getTS_SourceFile from "#utilities/source/getTS_SourceFile.js";

import {
  stageDir
} from "../../pre-build/constants.js";


it("convertTypeNode covers all possible type nodes", () => {
  type SyntaxKindProperty = `SyntaxKind.${string}`;

  // The leaf nodes are the ones which are unique classes.
  const leafTypeNodeClasses: ReadonlyMap<string, ClassDeclaration> = getLeafSubclassesClassesOf("TypeNode");
  const SyntaxKindSet = new Set<SyntaxKindProperty>;

  const classProperties = TS_MORPH_D.getInterfaceOrThrow("ImplementedKindToNodeMappings").getProperties();
  classProperties.forEach(classProp => {
    const reference: TypeReferenceNode = classProp.getTypeNodeOrThrow().asKindOrThrow(SyntaxKind.TypeReference);
    const className: string = reference.getTypeName().getText();
    if (leafTypeNodeClasses.has(className) === false)
      return;

    const computedName = classProp.getNameNode().asKindOrThrow(SyntaxKind.ComputedPropertyName);
    const expression = computedName.getExpression().asKindOrThrow(SyntaxKind.PropertyAccessExpression);
    const expressionFullName = expression.getFullText() as SyntaxKindProperty;

    SyntaxKindSet.add(expressionFullName);
  });

  let switchStmt: SwitchStatement;
  {
    const CONVERT_FILE: SourceFile = getTS_SourceFile(stageDir, "snapshot/source/bootstrap/convertTypeNode.ts");
    const fnNode: FunctionDeclaration = CONVERT_FILE.getFunctionOrThrow("convertTypeNode");
    const fnStatements: Statement[] = Array.from(fnNode.getStatements());
    switchStmt = fnStatements.at(-1)!.asKindOrThrow(SyntaxKind.SwitchStatement);
  }

  const clauses = switchStmt.getClauses();

  for (const clause of clauses) {
    if (clause.getKind() === SyntaxKind.DefaultClause)
      continue;
    const expression = clause.asKindOrThrow(SyntaxKind.CaseClause).getExpression();
    const expressionFullName = expression.getFullText().trim() as SyntaxKindProperty;
    SyntaxKindSet.delete(expressionFullName);
  }

  expect(Array.from(SyntaxKindSet).toSorted()).toEqual([
    "SyntaxKind.LiteralType", // this is handled before the switch statement
  ]);
});

xit("convertTypeNode covers all possible type nodes (using structures to assess)", () => {
  // do nothing.  This is a test case for stage 3, but it's here to remind me to move it there.
});

xit("convertTypeNode covers all possible keyword nodes", () => {
  // not yet implemented... writing this test because I realized I missed `bigint`.
});
