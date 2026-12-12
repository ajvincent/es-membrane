import type {
  Class
} from "type-fest";

import {
  ExpressionStructureClassesMap
} from "#stage_two/snapshot/source/base/ExpressionStructureClassesMap.js";

import {
  ExpressionStructureKind
} from "#stage_two/snapshot/source/base/ExpressionStructureKind.js";

import {
  LiteralExpressionImpl,
  type ExpressionStructures,
} from "#stage_two/snapshot/source/exports.js";

import {
  serializeWriter
} from "../../../support/serializeWriter.js";

import {
  ExpressionStructureBase
} from "#stage_two/snapshot/source/structures/expression/ExpressionStructureBase.js";

describe("ExpressionStructure implementations:", () => {
  function checkCloneAndRegistration(
    structure: ExpressionStructures,
    _class: Class<ExpressionStructures>
  ): void
  {
    const cloneStructure = ExpressionStructureClassesMap.clone(structure);
    expect(cloneStructure).toBeInstanceOf(_class);
    expect(cloneStructure).not.toBe(structure);

    expect(
      ExpressionStructureBase.getWriterStructureForCallback(cloneStructure.writerFunction)
    ).toBe(cloneStructure);
    expect(cloneStructure.kind).toBe(structure.kind);
    expect(
      ExpressionStructureBase.getWriterStructureForCallback(structure.writerFunction)
    ).toBe(structure);
  }

  describe("LiteralExpressionImpl", () => {
    it("with bigint", () => {
      const literal = new LiteralExpressionImpl(14n);
      expect(literal.kind).toBe(ExpressionStructureKind.Literal);
      expect(serializeWriter(literal.writerFunction)).toBe("14n");

      checkCloneAndRegistration(literal, LiteralExpressionImpl);
    });

    it("with false", () => {
      const literal = new LiteralExpressionImpl(false);
      expect(literal.kind).toBe(ExpressionStructureKind.Literal);
      expect(serializeWriter(literal.writerFunction)).toBe("false");

      checkCloneAndRegistration(literal, LiteralExpressionImpl);
    });

    it("with number", () => {
      const literal = new LiteralExpressionImpl(14.3);
      expect(literal.kind).toBe(ExpressionStructureKind.Literal);
      expect(serializeWriter(literal.writerFunction)).toBe("14.3");

      checkCloneAndRegistration(literal, LiteralExpressionImpl);
    });

    it("with string", () => {
      const literal = new LiteralExpressionImpl(`foo "bar"`);
      expect(literal.kind).toBe(ExpressionStructureKind.Literal);
      expect(serializeWriter(literal.writerFunction)).toBe(`"foo \\"bar\\""`);

      checkCloneAndRegistration(literal, LiteralExpressionImpl);
    });

    it("with true", () => {
      const literal = new LiteralExpressionImpl(true);
      expect(literal.kind).toBe(ExpressionStructureKind.Literal);
      expect(serializeWriter(literal.writerFunction)).toBe("true");

      checkCloneAndRegistration(literal, LiteralExpressionImpl);
    });
  });

  xit("QualifiedNameExpressionImpl", () => {
    // a
    // super
    // this
    // Promise.resolve
    // super.myValue
    // this.value
    // a.b.c
  });
});
