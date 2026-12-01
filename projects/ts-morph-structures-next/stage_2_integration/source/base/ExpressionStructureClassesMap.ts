import type {
  Class,
} from "type-fest";

import type {
  ExpressionStructures
} from "../structures/expression/ExpressionStructures.js";

import type {
  CloneableExpressionStructure
} from "../types/CloneableStructure.js";

import type {
  KindedExpressionStructure,
  ExpressionStructureKind,
} from "./ExpressionStructureKind.js";

class ExpressionStructureClassesMapClass extends Map<
  ExpressionStructureKind,
  CloneableExpressionStructure<ExpressionStructures> & Class<KindedExpressionStructure<ExpressionStructureKind>>
>
{
  clone(
    structure: ExpressionStructures
  ): ExpressionStructures
  {
    return this.get(structure.kind)!.clone(structure);
  }

  cloneArray(
    structures: (ExpressionStructures)[]
  ): (ExpressionStructures)[]
  {
    return structures.map(structure => this.clone(structure));
  }
}

const ExpressionStructureClassesMap = new ExpressionStructureClassesMapClass;
export { ExpressionStructureClassesMap };
