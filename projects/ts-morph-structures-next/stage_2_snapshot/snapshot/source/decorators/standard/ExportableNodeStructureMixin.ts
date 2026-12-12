//#region preamble
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type { ExportableNodeStructureClassIfc } from "../../exports.js";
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
import type { ExportableNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const ExportableNodeStructureKey: unique symbol;
export type ExportableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof ExportableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: ExportableNodeStructureClassIfc;
    symbolKey: typeof ExportableNodeStructureKey;
  }
>;

export function ExportableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  ExportableNodeStructureFields["staticFields"],
  ExportableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class ExportableNodeStructureMixin extends baseClass {
    isDefaultExport = false;
    isExported = false;

    /** @internal */
    public static [COPY_FIELDS](
      source: ExportableNodeStructure & Structures,
      target: ExportableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      target.isDefaultExport = source.isDefaultExport ?? false;
      target.isExported = source.isExported ?? false;
    }

    public toJSON(): StructureClassToJSON<ExportableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<ExportableNodeStructureMixin>;
      rv.isDefaultExport = this.isDefaultExport;
      rv.isExported = this.isExported;
      return rv;
    }
  }

  return ExportableNodeStructureMixin;
}

ExportableNodeStructureMixin satisfies SubclassDecorator<
  ExportableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
