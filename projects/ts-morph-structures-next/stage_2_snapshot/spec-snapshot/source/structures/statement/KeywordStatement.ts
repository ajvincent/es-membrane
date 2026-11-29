import {
  type SourceFile,
  StructureKind,
  printStructure,
} from "ts-morph";

import {
  KeywordStatementEnum,
  KeywordStatementImpl,
  SourceFileImpl,
  StatementStructureKind,
  VoidNodeToStructureConsole,
  getAugmentedStructure,
} from "#stage_two/snapshot/source/exports.js";

import {
  serializeWriter
} from "../../../support/serializeWriter.js";

import {
  InMemoryProject
} from "../../../support/inMemoryProject.js";

describe("KeywordStatement works for", () => {
  xit("BreakStatement without label", () => {

  });

  xit("BreakStatement with label", () => {

  });

  xit("ContinueStatement without label", () => {

  });

  xit("ContinueStatement with label", () => {

  });

  it("DebuggerStatement", () => {
    const statement = new KeywordStatementImpl(KeywordStatementEnum.Debugger);
    expect(statement.kind).toBe(StatementStructureKind.Keyword);
    expect(statement.keyword).toBe(KeywordStatementEnum.Debugger);
    expect(serializeWriter(statement.writerFunction)).toBe("debugger;\n");

    const sourceImpl = new SourceFileImpl();
    sourceImpl.statementsSequence.push(statement);
    expect(sourceImpl.statements[0]).toBe(statement.writerFunction);

    expect(printStructure(sourceImpl)).toBe("debugger;\n");

    const sourceFile: SourceFile = InMemoryProject.createSourceFile("KeywordStatementImpl-test.ts");
    sourceFile.set(sourceImpl);

    const {
      rootStructure: newSourceFile
    } = getAugmentedStructure(sourceFile, VoidNodeToStructureConsole, true, StructureKind.SourceFile);
    expect(newSourceFile.statementsSequence.length).toBe(1);

    const [firstStatement] = newSourceFile.statementsSequence;
    expect(firstStatement.kind).toBe(StatementStructureKind.Keyword);
    if (firstStatement.kind === StatementStructureKind.Keyword) {
      expect(firstStatement.keyword).toBe(KeywordStatementEnum.Debugger);
    }
  });

  it("EmptyStatement", () => {
    const statement = new KeywordStatementImpl(KeywordStatementEnum.Empty);
    expect(serializeWriter(statement.writerFunction)).toBe(";\n");

    // other tests for reading/writing keyword statements cover the same functionality
  });
});