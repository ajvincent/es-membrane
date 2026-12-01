import {
  CodeBlockWriter,
  type SourceFile,
  StructureKind,
  VariableStatementStructure,
  printStructure,
} from "ts-morph";

import getTS_SourceFile from "#utilities/source/getTS_SourceFile.js";

import {
  fixturesDir
} from "../constants.js";

it("sourceFile.getStructure() does not preserve leading or trailing trivia", () => {
  const sourceFile: SourceFile = getTS_SourceFile(fixturesDir, "trivia.ts");
  const structure = sourceFile.getStructure();
  expect(structure.leadingTrivia).withContext("source file leading trivia").toBeUndefined();
  expect(structure.trailingTrivia).withContext("source file trailing trivia").toBeUndefined();

  expect(Array.isArray(structure.statements)).toBeTrue();
  expect(structure.statements?.length).toBe(1);
  if (Array.isArray(structure.statements) && structure.statements.length === 1) {
    const firstStatement = structure.statements[0];
    expect(typeof firstStatement).toBe("object");
    if (typeof firstStatement === "object") {
      expect(firstStatement.leadingTrivia).withContext("firstStatement.leadingTrivia").toBeUndefined();
      expect(firstStatement.trailingTrivia).withContext("firstStatement.trailingTrivia").toBeUndefined();
    }
  }
});

it("Leading and trailing trivia show up in printStructure calls, but without unnecessary new lines", () => {
  const structure: VariableStatementStructure = {
    declarations: [
      {
        kind: StructureKind.VariableDeclaration,
        name: "x",
        type: "number"
      },
    ],
    kind: StructureKind.VariableStatement,

    leadingTrivia: [
      "hello",
      (writer: CodeBlockWriter) => {
        writer.write("world\n");
      }
    ],

    trailingTrivia: [
      "welcome"
    ],
  };

  expect(printStructure(structure)).toEqual(`hello\nworld\nlet x: number;welcome`);
});
