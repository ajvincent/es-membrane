import {
  type SourceFile,
  StructureKind,
  VariableDeclarationKind,
  printStructure,
} from "ts-morph";

import {
  BlockStatementImpl,
  LiteralTypeStructureImpl,
  SourceFileImpl,
  StatementStructureKind,
  VariableDeclarationImpl,
  VariableStatementImpl,
  VoidNodeToStructureConsole,
  getAugmentedStructure,
} from "#stage_two/snapshot/source/exports.js";

import {
  serializeWriter
} from "../../../support/serializeWriter.js";

import {
  InMemoryProject
} from "../../../support/inMemoryProject.js";

it("BlockStatementImpl works", () => {
  const block = new BlockStatementImpl();
  const numbers = new VariableStatementImpl();
  {
    numbers.declarationKind = VariableDeclarationKind.Const;
    numbers.declarations.push(new VariableDeclarationImpl("one", LiteralTypeStructureImpl.get("number"), "1"));
  }
  block.statementsSequence.push(numbers);

  const serializedBlock = `{\n    const one: number = 1;\n}`;

  expect(block.kind).toBe(StatementStructureKind.Block);
  expect(serializeWriter(block.writerFunction)).toBe(serializedBlock);

  const sourceImpl = new SourceFileImpl();
  sourceImpl.statementsSequence.push(block);
  expect(sourceImpl.statements[0]).toBe(block.writerFunction);

  expect(printStructure(sourceImpl)).toBe(serializedBlock + "\n");

  const sourceFile: SourceFile = InMemoryProject.createSourceFile("BlockStatementImpl-test.ts");
  sourceFile.set(sourceImpl);

  const {
    rootStructure: newSourceFile
  } = getAugmentedStructure(sourceFile, VoidNodeToStructureConsole, true, StructureKind.SourceFile);
  expect(newSourceFile.statementsSequence.length).toBe(1);

  const [firstStatement] = newSourceFile.statementsSequence;
  expect(firstStatement.kind).toBe(StatementStructureKind.Block);
  if (firstStatement.kind === StatementStructureKind.Block) {
    expect(firstStatement.statementsSequence[0].kind).toBe(StructureKind.VariableStatement);
    expect(serializeWriter(firstStatement.writerFunction)).toBe(serializedBlock);
  }
});
