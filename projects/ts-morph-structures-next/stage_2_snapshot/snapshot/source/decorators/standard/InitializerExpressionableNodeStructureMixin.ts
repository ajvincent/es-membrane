//#region preamble
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
} from "../../base/symbolKeys.js";
import type {
  InitializerExpressionableNodeStructureClassIfc,
  stringOrWriterFunction,
} from "../../exports.js";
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
import type {
  InitializerExpressionableNodeStructure,
  Structures,
} from "ts-morph";
//#endregion preamble
declare const InitializerExpressionableNodeStructureKey: unique symbol;
export type InitializerExpressionableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof InitializerExpressionableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: InitializerExpressionableNodeStructureClassIfc;
    symbolKey: typeof InitializerExpressionableNodeStructureKey;
  }
>;

export function InitializerExpressionableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  InitializerExpressionableNodeStructureFields["staticFields"],
  InitializerExpressionableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class InitializerExpressionableNodeStructureMixin extends baseClass {
    initializer?: stringOrWriterFunction = undefined;

    /** @internal */
    public static [COPY_FIELDS](
      source: InitializerExpressionableNodeStructure & Structures,
      target: InitializerExpressionableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      if (source.initializer) {
        target.initializer = source.initializer;
      }
    }

    public toJSON(): StructureClassToJSON<InitializerExpressionableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<InitializerExpressionableNodeStructureMixin>;
      if (this.initializer) {
        rv.initializer = StandardStructureBase[REPLACE_WRITER_WITH_STRING](
          this.initializer,
        );
      } else {
        rv.initializer = undefined;
      }

      return rv;
    }
  }

  return InitializerExpressionableNodeStructureMixin;
}

InitializerExpressionableNodeStructureMixin satisfies SubclassDecorator<
  InitializerExpressionableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
