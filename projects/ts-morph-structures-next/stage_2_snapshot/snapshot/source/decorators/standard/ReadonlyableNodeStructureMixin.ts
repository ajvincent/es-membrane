//#region preamble
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type { ReadonlyableNodeStructureClassIfc } from "../../exports.js";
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
import type { ReadonlyableNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const ReadonlyableNodeStructureKey: unique symbol;
export type ReadonlyableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof ReadonlyableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: ReadonlyableNodeStructureClassIfc;
    symbolKey: typeof ReadonlyableNodeStructureKey;
  }
>;

export function ReadonlyableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  ReadonlyableNodeStructureFields["staticFields"],
  ReadonlyableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class ReadonlyableNodeStructureMixin extends baseClass {
    isReadonly = false;

    /** @internal */
    public static [COPY_FIELDS](
      source: ReadonlyableNodeStructure & Structures,
      target: ReadonlyableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      target.isReadonly = source.isReadonly ?? false;
    }

    public toJSON(): StructureClassToJSON<ReadonlyableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<ReadonlyableNodeStructureMixin>;
      rv.isReadonly = this.isReadonly;
      return rv;
    }
  }

  return ReadonlyableNodeStructureMixin;
}

ReadonlyableNodeStructureMixin satisfies SubclassDecorator<
  ReadonlyableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
