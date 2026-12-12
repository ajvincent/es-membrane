//#region preamble
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type { OverrideableNodeStructureClassIfc } from "../../exports.js";
import type {
  RightExtendsLeft,
  StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "../../structures/standard/StandardStructureBase.js";
import type {
  MixinClass,
  StaticAndInstance,
  SubclassDecorator,
} from "mixin-decorators";
import type { OverrideableNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const OverrideableNodeStructureKey: unique symbol;
export type OverrideableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof OverrideableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: OverrideableNodeStructureClassIfc;
    symbolKey: typeof OverrideableNodeStructureKey;
  }
>;

export function OverrideableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  OverrideableNodeStructureFields["staticFields"],
  OverrideableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class OverrideableNodeStructureMixin extends baseClass {
    hasOverrideKeyword = false;

    /** @internal */
    public static [COPY_FIELDS](
      source: OverrideableNodeStructure & Structures,
      target: OverrideableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      target.hasOverrideKeyword = source.hasOverrideKeyword ?? false;
    }

    public toJSON(): StructureClassToJSON<OverrideableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<OverrideableNodeStructureMixin>;
      rv.hasOverrideKeyword = this.hasOverrideKeyword;
      return rv;
    }
  }

  return OverrideableNodeStructureMixin;
}

OverrideableNodeStructureMixin satisfies SubclassDecorator<
  OverrideableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
