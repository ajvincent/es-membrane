import {
  type Expression,
  type ExpressionStatement,
  type SourceFile,
  SyntaxKind,
} from "ts-morph";

import {
  InMemoryProject
} from "./support/inMemoryProject.js";

describe("Expressions:", () => {
  let statement: ExpressionStatement;
  let expression: Expression;

  beforeAll(() => {
    const sourceFile: SourceFile = InMemoryProject.createSourceFile("convertExpressionNode-test.ts",
      `true;`
    );
    statement = sourceFile.getStatementByKindOrThrow(SyntaxKind.ExpressionStatement);
  });

  function setExpression(
    rawExpression: string
  ): void
  {
    statement.setExpression(rawExpression);
    expression = statement.getExpression();
  }

  // a?.[b?.c]

  it("ElementAccess can contain PropertyAccess", () => {
    setExpression("a[b.c]");
    expect(expression.getKind()).toBe(SyntaxKind.ElementAccessExpression);
  });

  it("PropertyAccess does not contain ElementAccess", () => {
    setExpression("b.c[a]");
    expect(expression.getKind()).toBe(SyntaxKind.ElementAccessExpression);
  });

  it("QuestionDotDotDotToken is something to pay attention to", () => {
    setExpression("b?.c");
    expect(expression.asKindOrThrow(SyntaxKind.PropertyAccessExpression).hasQuestionDotToken()).toBeTrue();

    setExpression("b.c");
    expect(expression.asKindOrThrow(SyntaxKind.PropertyAccessExpression).hasQuestionDotToken()).toBeFalse();

    setExpression("a?.[b]");
    expect(expression.asKindOrThrow(SyntaxKind.ElementAccessExpression).hasQuestionDotToken()).toBeTrue();

    setExpression("Promise.resolve?.('hi')");
    expect(expression.asKindOrThrow(SyntaxKind.CallExpression).hasQuestionDotToken()).toBeTrue();
  });
});
