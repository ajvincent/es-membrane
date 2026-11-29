import { Node } from "ts-morph";

import type { Statement } from "ts-morph";

import { StatementStructureKind } from "../base/StatementStructureKind.js";
import {
  type AugmentedStatementStructures,
  BlockStatementImpl,
  KeywordStatementEnum,
  KeywordStatementImpl,
  UnknownStringStatementImpl,
} from "../structures/statements/statementExports.js";

import type { StatementWithTrivia } from "../structures/statements/StatementWithTrivia.js";

import type {
  StructureImpls,
  StatementStructureImpls,
} from "../types/StructureImplUnions.js";

import type {
  AugmentedStructureAndNodeData,
  TSMorphStatementResolver,
} from "./StructureToNodeData/Augmented.js";

export function convertStatementNode(
  statementNode: Statement,
  structureImplToNodeMap: Map<
    AugmentedStatementStructures | StructureImpls,
    Node
  >,
  tsMorphStatementResolver: TSMorphStatementResolver,
): AugmentedStatementStructures {
  if (
    Node.isClassDeclaration(statementNode) ||
    Node.isEnumDeclaration(statementNode) ||
    Node.isExportAssignment(statementNode) ||
    Node.isExportDeclaration(statementNode) ||
    Node.isFunctionDeclaration(statementNode) ||
    Node.isImportDeclaration(statementNode) ||
    Node.isInterfaceDeclaration(statementNode) ||
    Node.isModuleDeclaration(statementNode) ||
    Node.isTypeAliasDeclaration(statementNode) ||
    Node.isVariableDeclaration(statementNode)
  ) {
    const descendantData: AugmentedStructureAndNodeData =
      tsMorphStatementResolver(statementNode);
    const structure = descendantData.fill() as StatementStructureImpls;
    for (const [
      descendantStructure,
      descendantNode,
    ] of descendantData.augmentedStructureToNodeMap.entries()) {
      structureImplToNodeMap.set(descendantStructure, descendantNode);
    }
    return structure;
  }

  const recursionCallback = (statementNode: Statement) =>
    convertStatementNode(
      statementNode,
      structureImplToNodeMap,
      tsMorphStatementResolver,
    );

  let structure: AugmentedStatementStructures | undefined;

  if (Node.isBlock(statementNode)) {
    structure = new BlockStatementImpl();
    const childNodes: Statement[] = statementNode.getStatementsWithComments();
    structure.statementsSequence.push(...childNodes.map(recursionCallback));
  } else if (Node.isBreakStatement(statementNode)) {
    const label = statementNode.getLabel()?.getText();
    structure = new KeywordStatementImpl(KeywordStatementEnum.Break, label);
  } else if (Node.isContinueStatement(statementNode)) {
    const label = statementNode.getLabel()?.getText();
    structure = new KeywordStatementImpl(KeywordStatementEnum.Continue, label);
  } else if (Node.isDebuggerStatement(statementNode)) {
    structure = new KeywordStatementImpl(KeywordStatementEnum.Debugger);
  } else if (Node.isEmptyStatement(statementNode)) {
    structure = new KeywordStatementImpl(KeywordStatementEnum.Empty);
  } else {
    structure = new UnknownStringStatementImpl(statementNode.getFullText());
  }

  if (structure.kind !== StatementStructureKind.UnknownString)
    defineTrivia(statementNode, structure);
  structureImplToNodeMap.set(structure, statementNode);

  return structure;
}

function defineTrivia(
  node: Statement,
  structure: StatementWithTrivia<StatementStructureKind>,
): void {
  // TBD
  void node;
  void structure;
}
