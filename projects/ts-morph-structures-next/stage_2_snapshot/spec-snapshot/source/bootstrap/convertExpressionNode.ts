import {
  ExpressionStatement,
  SyntaxKind
} from "ts-morph";

import {
  convertExpressionNode
} from "#stage_two/snapshot/source/bootstrap/convertExpressionNode.js";

import {
  ExpressionStructureKind,
  type ExpressionStructures,
  LiteralExpressionImpl,
  isExpressionStructure,
} from "#stage_two/snapshot/source/exports.js";

import {
  InMemoryProject
} from "../../support/inMemoryProject.js";

import {
  serializeWriter
} from "../../support/serializeWriter.js";

describe("convertExpressionNode generates correct expressions:", () => {
  let statement: ExpressionStatement;
  let structure: ExpressionStructures | null;

  beforeAll(() => {
    const sourceFile = InMemoryProject.createSourceFile("convertExpressionNode-test.ts",
      `true;`
    );
    statement = sourceFile.getStatementByKindOrThrow(SyntaxKind.ExpressionStatement);
  });

  afterEach(() => structure = null);

  function setExpression(
    rawExpression: string
  ): void
  {
    statement.setExpression(rawExpression);
    structure = convertExpressionNode(statement.getExpression())!;
    expect(isExpressionStructure(structure)).toBeTrue();
  }

  it("bigint literal", () => {
    setExpression("14n");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBe(14n);
    }
  });

  it("false keyword", () => {
    setExpression("false");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBeFalse();
    }
  });

  xit("identifiers", () => {

  });

  xit("null keyword", () => {

  });

  it("number literal", () => {
    setExpression("14");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBe(14);
    }
  });

  xit("property access", () => {
    // Promise.resolve
    // this.value
    // super.property
    // a.b.c
  });

  it("string keyword", () => {
    setExpression(`"foo"`);
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).withContext("no interior quotes").toBe("foo");
    }

    // testing quotes
    setExpression(`"foo \\"bar\\""`);
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).withContext("interior quotes").toBe(`foo "bar"`);

      const actualValue = serializeWriter(structure.writerFunction);
      expect(actualValue).withContext("serialized with quotes").toBe(`"foo \\"bar\\""`);
    }
  });

  xit("super keyword", () => {

  });

  xit("this keyword", () => {

  });

  it("true keyword", () => {
    setExpression("true");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBeTrue();
    }
  });

  xit("undefined keyword", () => {

  });
});
