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
  QualifiedNameExpressionImpl,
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

  it("identifiers", () => {
    setExpression("Promise");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["Promise"]);
    }
  });

  it("null keyword", () => {
    setExpression("null");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["null"]);
    }
  });

  it("number literal", () => {
    setExpression("14");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBe(14);
    }
  });

  it("property access", () => {
    setExpression("Promise.resolve");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["Promise", "resolve"]);
    }

    setExpression("this.value");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["this", "value"]);
    }

    setExpression("super.property");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["super", "property"]);
    }

    setExpression("a.b.c");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["a", "b", "c"]);
    }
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

  it("super keyword", () => {
    setExpression("super");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["super"]);
    }
  });

  it("this keyword", () => {
    setExpression("this");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["this"]);
    }
  });

  it("true keyword", () => {
    setExpression("true");
    expect(structure).toBeInstanceOf(LiteralExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.Literal) {
      expect(structure.value).toBeTrue();
    }
  });

  it("undefined keyword", () => {
    setExpression("undefined");
    expect(structure).toBeInstanceOf(QualifiedNameExpressionImpl);
    if (structure?.kind === ExpressionStructureKind.QualifiedName) {
      expect(structure.names).toEqual(["undefined"]);
    }
  });
});
