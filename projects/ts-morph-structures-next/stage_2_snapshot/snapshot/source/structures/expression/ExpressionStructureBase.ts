import {
  ExpressionStructureKind,
  KindedExpressionStructure,
} from "../../base/ExpressionStructureKind.js";
import { STRUCTURE_CHILDREN } from "../../base/symbolKeys.js";

import type { AugmentedStructures } from "../../types/AugmentedStructures.js";

import { WriterStructuresBase } from "../WriterStructuresBase.js";

export abstract class ExpressionStructureBase<
  Kind extends ExpressionStructureKind,
>
  extends WriterStructuresBase
  implements KindedExpressionStructure<Kind>
{
  public abstract readonly kind: Kind;

  /** @internal */
  public *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
    // do nothing, expression structures are typically leaves
  }
}
