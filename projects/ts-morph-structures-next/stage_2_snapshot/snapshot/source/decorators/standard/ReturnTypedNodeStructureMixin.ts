//#region preamble
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
  STRUCTURE_CHILDREN,
} from "../../base/symbolKeys.js";
import { TypeAccessors } from "../../base/TypeAccessors.js";
import { TypeStructureClassesMap } from "../../base/TypeStructureClassesMap.js";
import type {
  AugmentedStructures,
  ReturnTypedNodeStructureClassIfc,
  stringOrWriterFunction,
  TypeStructures,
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
import type { ReturnTypedNodeStructure, Structures } from "ts-morph";
//#endregion preamble
declare const ReturnTypedNodeStructureKey: unique symbol;
export type ReturnTypedNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof ReturnTypedNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: ReturnTypedNodeStructureClassIfc;
    symbolKey: typeof ReturnTypedNodeStructureKey;
  }
>;

export function ReturnTypedNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  ReturnTypedNodeStructureFields["staticFields"],
  ReturnTypedNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class ReturnTypedNodeStructureMixin extends baseClass {
    readonly #returnTypeAccessors: TypeAccessors;
    // overridden in constructor
    returnType?: stringOrWriterFunction | undefined = undefined;

    constructor() {
      super();
      // returnType is getting lost in ts-morph clone operations
      this.#returnTypeAccessors = TypeAccessors.buildTypeAccessors(
        this,
        "returnType",
      );
    }

    get returnTypeStructure(): TypeStructures | undefined {
      return this.#returnTypeAccessors.typeStructure;
    }

    set returnTypeStructure(value: TypeStructures | undefined) {
      this.#returnTypeAccessors.typeStructure = value;
    }

    /** @internal */
    public static [COPY_FIELDS](
      source: ReturnTypedNodeStructure & Structures,
      target: ReturnTypedNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      const { returnTypeStructure } =
        source as unknown as ReturnTypedNodeStructureMixin;
      if (returnTypeStructure) {
        target.returnTypeStructure =
          TypeStructureClassesMap.clone(returnTypeStructure);
      } else if (source.returnType) {
        target.returnType = source.returnType;
      }
    }

    /** @internal */
    public *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
      yield* super[STRUCTURE_CHILDREN]();
      if (typeof this.returnTypeStructure === "object")
        yield this.returnTypeStructure;
    }

    public toJSON(): StructureClassToJSON<ReturnTypedNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<ReturnTypedNodeStructureMixin>;
      if (this.returnType) {
        rv.returnType = StandardStructureBase[REPLACE_WRITER_WITH_STRING](
          this.returnType,
        );
      } else {
        rv.returnType = undefined;
      }

      return rv;
    }
  }

  return ReturnTypedNodeStructureMixin;
}

ReturnTypedNodeStructureMixin satisfies SubclassDecorator<
  ReturnTypedNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
