import {
  type CodeBlockWriter,
  printStructure,
} from "ts-morph";

import {
  BlockStatementImpl,
  LiteralTypeStructureImpl,
  SourceFileImpl,
  VariableDeclarationImpl,
  VariableStatementImpl,
} from "#stage_two/snapshot/source/exports.js";

it("Leading and trailing trivia we serialize just like ts-morph", () => {
  const block = new BlockStatementImpl();
  {
    const statement = new VariableStatementImpl();
    const decl = new VariableDeclarationImpl("x", LiteralTypeStructureImpl.get("number"));
    statement.declarations.push(decl);
    block.statementsSequence.push(statement);
  }

  block.leadingTrivia.push(
    "hello",
    (writer: CodeBlockWriter) => {
      writer.write("world");
    }
  );

  block.trailingTrivia.push(
    "welcome"
  );

  const sourceFile = new SourceFileImpl();
  sourceFile.statementsSequence.push(block);

  const contents = printStructure(sourceFile);

  // CodeBlockWriter inserts a newline after the block ends but before writing "welcome" courtesy of calling .block()
  // source file appends trailing newline
  expect(contents).toEqual(`hello\nworld {\n    let x: number;\n}\nwelcome`.trim() + "\n");
});