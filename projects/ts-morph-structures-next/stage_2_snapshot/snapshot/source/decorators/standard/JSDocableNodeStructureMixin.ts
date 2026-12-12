//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type {
  JSDocableNodeStructureClassIfc,
  JSDocImpl,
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
import {
  type JSDocableNodeStructure,
  type JSDocStructure,
  StructureKind,
  type Structures,
} from "ts-morph";
//#endregion preamble
declare const JSDocableNodeStructureKey: unique symbol;
export type JSDocableNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof JSDocableNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: JSDocableNodeStructureClassIfc;
    symbolKey: typeof JSDocableNodeStructureKey;
  }
>;

export function JSDocableNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  JSDocableNodeStructureFields["staticFields"],
  JSDocableNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class JSDocableNodeStructureMixin extends baseClass {
    readonly docs: (JSDocImpl | string)[] = [];

    /** @internal */
    public static [COPY_FIELDS](
      source: JSDocableNodeStructure & Structures,
      target: JSDocableNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      if (source.docs) {
        target.docs.push(
          ...StructureClassesMap.cloneArrayWithKind<
            JSDocStructure,
            StructureKind.JSDoc,
            JSDocImpl | string
          >(StructureKind.JSDoc, StructureClassesMap.forceArray(source.docs)),
        );
      }
    }

    public toJSON(): StructureClassToJSON<JSDocableNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<JSDocableNodeStructureMixin>;
      rv.docs = this.docs;
      return rv;
    }
  }

  return JSDocableNodeStructureMixin;
}

JSDocableNodeStructureMixin satisfies SubclassDecorator<
  JSDocableNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
