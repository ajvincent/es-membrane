import assert from "node:assert/strict";

import {
  StructureKind,
  SyntaxKind,
} from "ts-morph";

import type {
  ClassDeclaration,
  FunctionDeclaration,
  ModuleDeclaration,
  Statement,
  SwitchStatement,
  SourceFile,
  TypeAliasDeclaration,
  TypeReferenceNode,
} from "ts-morph";

import getTS_SourceFile from "#utilities/source/getTS_SourceFile.js";

import {
  type InterfaceDeclarationImpl,
  type TypeAliasDeclarationImpl,
  TypeStructureKind,
  VoidNodeToStructureConsole,
  getAugmentedStructure,
} from "#stage_two/snapshot/source/exports.js";

import {
  getLeafSubclassesClassesOf,
  TS_MORPH_D,
} from "#utilities/source/ts-morph-d-file.js";

import {
  TYPESCRIPT_D_FILE
} from "#utilities/source/typescript-d-file.js";

import {
  stageDir
} from "../../pre-build/constants.js";

import {
  serializeWriter
} from "./serializeWriter.js";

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

export function getUnusedExpressionKinds(
  relativeFilePath: string,
  functionName: string,
): ReadonlySet<SyntaxKindProperty>
{
  const expressionsSet: Set<SyntaxKindProperty> = getExpressionSyntaxKinds();
  const switchStmt: SwitchStatement = extractSwitchStatement(relativeFilePath, functionName);
  removeUsedSyntaxKinds(expressionsSet, switchStmt);

  return expressionsSet;
}

export function getUnusedKeywords(
  relativeFilePath: string,
  functionName: string,
): ReadonlySet<SyntaxKindProperty>
{
  const keywordsSet: Set<SyntaxKindProperty> = getKeywordSyntaxKinds();
  const switchStmt: SwitchStatement = extractSwitchStatement(relativeFilePath, functionName);
  removeUsedSyntaxKinds(keywordsSet, switchStmt);

  return keywordsSet;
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

function getExpressionSyntaxKinds(): Set<SyntaxKindProperty> {
  const KindToExpressionIfc: InterfaceDeclarationImpl = getAugmentedStructure(
    TS_MORPH_D.getInterfaceOrThrow("KindToExpressionMappings"),
    VoidNodeToStructureConsole,
    true,
    StructureKind.Interface
  ).rootStructure;

  type SyntaxKindProperty = `SyntaxKind.${string}`;

  const syntaxKinds: SyntaxKindProperty[] = [];

  for (const { name } of KindToExpressionIfc.properties) {
    assert(/^\[.+\]$/.test(name));
    const innerName = name.substring(1, name.length - 1);
    assert(/^SyntaxKind\./.test(innerName));
    syntaxKinds.push(innerName as SyntaxKindProperty);
  }
  syntaxKinds.sort();

  return new Set(syntaxKinds);
}

function getKeywordSyntaxKinds(): Set<SyntaxKindProperty> {
  const namespaceDecl: ModuleDeclaration = TYPESCRIPT_D_FILE.getStatementByKindOrThrow(SyntaxKind.ModuleDeclaration);
  const keywordAlias: TypeAliasDeclaration = namespaceDecl.getStatement(
    s => s.asKind(SyntaxKind.TypeAliasDeclaration)?.getName() === "KeywordSyntaxKind"
  )!.asKindOrThrow(SyntaxKind.TypeAliasDeclaration);

  const structure: TypeAliasDeclarationImpl = getAugmentedStructure(
    keywordAlias, VoidNodeToStructureConsole, true, StructureKind.TypeAlias
  ).rootStructure;

  const { typeStructure: unionType } = structure;
  assert(unionType.kind === TypeStructureKind.Union);

  const { childTypes } = unionType;
  const syntaxKinds: readonly SyntaxKindProperty[] = childTypes.map(c => {
    assert(c.kind === TypeStructureKind.QualifiedName);
    const contents = serializeWriter(c.writerFunction);
    assert(contents.startsWith("SyntaxKind."));
    return contents as SyntaxKindProperty;
  });

  return new Set(syntaxKinds);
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
