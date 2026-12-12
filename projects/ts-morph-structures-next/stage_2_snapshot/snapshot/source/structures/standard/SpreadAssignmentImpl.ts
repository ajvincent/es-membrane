//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
} from "../../base/symbolKeys.js";
import {
  type StructureFields,
  StructureMixin,
} from "../../decorators/standard/StructureMixin.js";
import type {
  SpreadAssignmentStructureClassIfc,
  stringOrWriterFunction,
} from "../../exports.js";
import type {
  CloneableStructure,
  ExtractStructure,
  StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "./StandardStructureBase.js";
import MultiMixinBuilder from "mixin-decorators";
import {
  type OptionalKind,
  type SpreadAssignmentStructure,
  StructureKind,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const SpreadAssignmentStructureBase = MultiMixinBuilder<
  [StructureFields],
  typeof StandardStructureBase
>([StructureMixin], StandardStructureBase);

export class SpreadAssignmentImpl
  extends SpreadAssignmentStructureBase
  implements SpreadAssignmentStructureClassIfc
{
  readonly kind: StructureKind.SpreadAssignment =
    StructureKind.SpreadAssignment;
  expression: stringOrWriterFunction;

  constructor(expression: stringOrWriterFunction) {
    super();
    this.expression = expression;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<SpreadAssignmentStructure>,
    target: SpreadAssignmentImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    target.expression = source.expression;
  }

  /**
   * Create a `SpreadAssignmentImpl` from a `SpreadAssignmentStructure`.
   * @param source - The structure to clone.
   */
  public static clone(
    source: OptionalKind<SpreadAssignmentStructure>,
  ): SpreadAssignmentImpl {
    const target = new SpreadAssignmentImpl(source.expression);
    this[COPY_FIELDS](source, target);
    return target;
  }

  public toJSON(): StructureClassToJSON<SpreadAssignmentImpl> {
    const rv = super.toJSON() as StructureClassToJSON<SpreadAssignmentImpl>;
    rv.expression = StandardStructureBase[REPLACE_WRITER_WITH_STRING](
      this.expression,
    );
    rv.kind = this.kind;
    return rv;
  }
}

SpreadAssignmentImpl satisfies CloneableStructure<
  SpreadAssignmentStructure,
  SpreadAssignmentImpl
> &
  Class<ExtractStructure<SpreadAssignmentStructure["kind"]>>;
StructureClassesMap.set(StructureKind.SpreadAssignment, SpreadAssignmentImpl);
