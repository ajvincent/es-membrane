import {
  type AugmentedStructures,
  UnknownStringExpressionImpl,
  UnknownStringStatementImpl,
  isExpressionStructure,
} from "#stage_two/snapshot/source/exports.js";

it("isExpressionStructure works", () => {
  let structure: AugmentedStructures = new UnknownStringExpressionImpl("hello");
  expect(isExpressionStructure(structure)).toBeTrue();

  structure = new UnknownStringStatementImpl("hello");
  expect(isExpressionStructure(structure)).toBeFalse();
});
