import getTS_SourceFile from "#utilities/source/getTS_SourceFile.js";

import {
  getLeafSubclassesClassesOf,
  TS_MORPH_D,
} from "#utilities/source/ts-morph-d-file.js";

import {
  SyntaxKind,
} from "ts-morph";

import type {
  ClassDeclaration,
  FunctionDeclaration,
  Statement,
  SwitchStatement,
  SourceFile,
  TypeReferenceNode,
} from "ts-morph";

import {
  stageDir
} from "../../pre-build/constants.js";

export type SyntaxKindProperty = `SyntaxKind.${string}`;

export function getUnusedSyntaxKinds(
  branchClassName: string,
  relativeFilePath: string,
  functionName: string,
): ReadonlySet<SyntaxKindProperty>
{
  const syntaxKindSet: Set<SyntaxKindProperty> = getSyntaxKindSet(branchClassName);
  const switchStmt: SwitchStatement = extractSwitchStatement(relativeFilePath, functionName);
  removeUsedSyntaxKinds(syntaxKindSet, switchStmt);

  return syntaxKindSet;
}

function getSyntaxKindSet(
  branchClassName: string
): Set<SyntaxKindProperty>
{
  const leafClasses: ReadonlyMap<string, ClassDeclaration> = getLeafSubclassesClassesOf(branchClassName);
  const syntaxKindSet = new Set<SyntaxKindProperty>;

  const classProperties = TS_MORPH_D.getInterfaceOrThrow("ImplementedKindToNodeMappings").getProperties();
  classProperties.forEach(classProp => {
    const reference: TypeReferenceNode = classProp.getTypeNodeOrThrow().asKindOrThrow(SyntaxKind.TypeReference);
    const className: string = reference.getTypeName().getText();
    if (leafClasses.has(className) === false)
      return;

    const computedName = classProp.getNameNode().asKindOrThrow(SyntaxKind.ComputedPropertyName);
    const expression = computedName.getExpression().asKindOrThrow(SyntaxKind.PropertyAccessExpression);
    const expressionFullName = expression.getFullText() as SyntaxKindProperty;

    syntaxKindSet.add(expressionFullName);
  });

  return syntaxKindSet;
}

function extractSwitchStatement(
  relativeFilePath: string,
  functionName: string
): SwitchStatement
{
  const CONVERT_FILE: SourceFile = getTS_SourceFile(stageDir, relativeFilePath);
  const fnNode: FunctionDeclaration = CONVERT_FILE.getFunctionOrThrow(functionName);
  const fnStatements: Statement[] = Array.from(fnNode.getStatements());
  return fnStatements.at(-1)!.asKindOrThrow(SyntaxKind.SwitchStatement);
}

function removeUsedSyntaxKinds(
  syntaxKindSet: Set<SyntaxKindProperty>,
  switchStmt: SwitchStatement
): void
{
  for (const clause of switchStmt.getClauses()) {
    if (clause.getKind() === SyntaxKind.DefaultClause)
      continue;
    const expression = clause.asKindOrThrow(SyntaxKind.CaseClause).getExpression();
    const expressionFullName = expression.getFullText().trim() as SyntaxKindProperty;
    syntaxKindSet.delete(expressionFullName);
  }
}
