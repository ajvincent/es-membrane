//#region preamble
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type { GeneratorableNodeStructureClassIfc } from "../../exports.js";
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
import type { GeneratorableNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const GeneratorableNodeStructureKey: unique symbol;
export type GeneratorableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof GeneratorableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: GeneratorableNodeStructureClassIfc;
    symbolKey: typeof GeneratorableNodeStructureKey;
  }
>;

export function GeneratorableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  GeneratorableNodeStructureFields["staticFields"],
  GeneratorableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class GeneratorableNodeStructureMixin extends baseClass {
    isGenerator = false;

    /** @internal */
    public static [COPY_FIELDS](
      source: GeneratorableNodeStructure & Structures,
      target: GeneratorableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      target.isGenerator = source.isGenerator ?? false;
    }

    public toJSON(): StructureClassToJSON<GeneratorableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<GeneratorableNodeStructureMixin>;
      rv.isGenerator = this.isGenerator;
      return rv;
    }
  }

  return GeneratorableNodeStructureMixin;
}

GeneratorableNodeStructureMixin satisfies SubclassDecorator<
  GeneratorableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
