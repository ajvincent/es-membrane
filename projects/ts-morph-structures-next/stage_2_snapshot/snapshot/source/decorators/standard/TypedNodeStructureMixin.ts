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
  stringOrWriterFunction,
  TypedNodeStructureClassIfc,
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
import type { Structures, TypedNodeStructure } from "ts-morph";
//#endregion preamble
declare const TypedNodeStructureKey: unique symbol;
export type TypedNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof TypedNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: TypedNodeStructureClassIfc;
    symbolKey: typeof TypedNodeStructureKey;
  }
>;

export function TypedNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  TypedNodeStructureFields["staticFields"],
  TypedNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class TypedNodeStructureMixin extends baseClass {
    readonly #typeAccessors: TypeAccessors;
    // overridden in constructor
    type?: stringOrWriterFunction | undefined = undefined;

    constructor() {
      super();
      // type is getting lost in ts-morph clone operations
      this.#typeAccessors = TypeAccessors.buildTypeAccessors(this, "type");
    }

    get typeStructure(): TypeStructures | undefined {
      return this.#typeAccessors.typeStructure;
    }

    set typeStructure(value: TypeStructures | undefined) {
      this.#typeAccessors.typeStructure = value;
    }

    /** @internal */
    public static [COPY_FIELDS](
      source: TypedNodeStructure & Structures,
      target: TypedNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      const { typeStructure } = source as unknown as TypedNodeStructureMixin;
      if (typeStructure) {
        target.typeStructure = TypeStructureClassesMap.clone(typeStructure);
      } else if (source.type) {
        target.type = source.type;
      }
    }

    /** @internal */
    public *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
      yield* super[STRUCTURE_CHILDREN]();
      if (typeof this.typeStructure === "object") yield this.typeStructure;
    }

    public toJSON(): StructureClassToJSON<TypedNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<TypedNodeStructureMixin>;
      if (this.type) {
        rv.type = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.type);
      } else {
        rv.type = undefined;
      }

      return rv;
    }
  }

  return TypedNodeStructureMixin;
}

TypedNodeStructureMixin satisfies SubclassDecorator<
  TypedNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
