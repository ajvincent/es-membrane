//#region preamble
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type { ScopedNodeStructureClassIfc } from "../../exports.js";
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
import type { Scope, ScopedNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const ScopedNodeStructureKey: unique symbol;
export type ScopedNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof ScopedNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: ScopedNodeStructureClassIfc;
    symbolKey: typeof ScopedNodeStructureKey;
  }
>;

export function ScopedNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  ScopedNodeStructureFields["staticFields"],
  ScopedNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class ScopedNodeStructureMixin extends baseClass {
    scope?: Scope = undefined;

    /** @internal */
    public static [COPY_FIELDS](
      source: ScopedNodeStructure & Structures,
      target: ScopedNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      if (source.scope) {
        target.scope = source.scope;
      }
    }

    public toJSON(): StructureClassToJSON<ScopedNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<ScopedNodeStructureMixin>;
      if (this.scope) {
        rv.scope = this.scope;
      } else {
        rv.scope = undefined;
      }

      return rv;
    }
  }

  return ScopedNodeStructureMixin;
}

ScopedNodeStructureMixin satisfies SubclassDecorator<
  ScopedNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
