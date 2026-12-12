//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import {
  type StructureFields,
  StructureMixin,
} from "../../decorators/standard/StructureMixin.js";
import type { JsxSpreadAttributeStructureClassIfc } from "../../exports.js";
import type {
  CloneableStructure,
  ExtractStructure,
  StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "./StandardStructureBase.js";
import MultiMixinBuilder from "mixin-decorators";
import {
  type JsxSpreadAttributeStructure,
  type OptionalKind,
  StructureKind,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const JsxSpreadAttributeStructureBase = MultiMixinBuilder<
  [StructureFields],
  typeof StandardStructureBase
>([StructureMixin], StandardStructureBase);

export class JsxSpreadAttributeImpl
  extends JsxSpreadAttributeStructureBase
  implements JsxSpreadAttributeStructureClassIfc
{
  readonly kind: StructureKind.JsxSpreadAttribute =
    StructureKind.JsxSpreadAttribute;
  expression: string;

  constructor(expression: string) {
    super();
    this.expression = expression;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<JsxSpreadAttributeStructure>,
    target: JsxSpreadAttributeImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    target.expression = source.expression;
  }

  /**
   * Create a `JsxSpreadAttributeImpl` from a `JsxSpreadAttributeStructure`.
   * @param source - The structure to clone.
   */
  public static clone(
    source: OptionalKind<JsxSpreadAttributeStructure>,
  ): JsxSpreadAttributeImpl {
    const target = new JsxSpreadAttributeImpl(source.expression);
    this[COPY_FIELDS](source, target);
    return target;
  }

  public toJSON(): StructureClassToJSON<JsxSpreadAttributeImpl> {
    const rv = super.toJSON() as StructureClassToJSON<JsxSpreadAttributeImpl>;
    rv.expression = this.expression;
    rv.kind = this.kind;
    return rv;
  }
}

JsxSpreadAttributeImpl satisfies CloneableStructure<
  JsxSpreadAttributeStructure,
  JsxSpreadAttributeImpl
> &
  Class<ExtractStructure<JsxSpreadAttributeStructure["kind"]>>;
StructureClassesMap.set(
  StructureKind.JsxSpreadAttribute,
  JsxSpreadAttributeImpl,
);
