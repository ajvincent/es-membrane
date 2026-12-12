//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
  STRUCTURE_CHILDREN,
} from "../../base/symbolKeys.js";
import { TypeAccessors } from "../../base/TypeAccessors.js";
import { TypeStructureClassesMap } from "../../base/TypeStructureClassesMap.js";
import {
  type NamedNodeStructureFields,
  NamedNodeStructureMixin,
} from "../../decorators/standard/NamedNodeStructureMixin.js";
import {
  type StructureFields,
  StructureMixin,
} from "../../decorators/standard/StructureMixin.js";
import type {
  AugmentedStructures,
  stringOrWriterFunction,
  TypeParameterDeclarationStructureClassIfc,
  TypeStructures,
} from "../../exports.js";
import type {
  CloneableStructure,
  ExtractStructure,
  StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "./StandardStructureBase.js";
import MultiMixinBuilder from "mixin-decorators";
import {
  type OptionalKind,
  StructureKind,
  type TypeParameterDeclarationStructure,
  type TypeParameterVariance,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const TypeParameterDeclarationStructureBase = MultiMixinBuilder<
  [NamedNodeStructureFields, StructureFields],
  typeof StandardStructureBase
>([NamedNodeStructureMixin, StructureMixin], StandardStructureBase);

export class TypeParameterDeclarationImpl
  extends TypeParameterDeclarationStructureBase
  implements TypeParameterDeclarationStructureClassIfc
{
  readonly kind: StructureKind.TypeParameter = StructureKind.TypeParameter;
  readonly #constraintAccessors: TypeAccessors;
  readonly #defaultAccessors: TypeAccessors;
  // overridden in constructor
  constraint?: stringOrWriterFunction | undefined = undefined;
  // overridden in constructor
  default?: stringOrWriterFunction | undefined = undefined;
  isConst = false;
  variance?: TypeParameterVariance = undefined;

  constructor(name: string) {
    super();
    // constraint is getting lost in ts-morph clone operations
    this.#constraintAccessors = TypeAccessors.buildTypeAccessors(
      this,
      "constraint",
    );
    // default is getting lost in ts-morph clone operations
    this.#defaultAccessors = TypeAccessors.buildTypeAccessors(this, "default");
    this.name = name;
  }

  get constraintStructure(): TypeStructures | undefined {
    return this.#constraintAccessors.typeStructure;
  }

  set constraintStructure(value: TypeStructures | undefined) {
    this.#constraintAccessors.typeStructure = value;
  }

  get defaultStructure(): TypeStructures | undefined {
    return this.#defaultAccessors.typeStructure;
  }

  set defaultStructure(value: TypeStructures | undefined) {
    this.#defaultAccessors.typeStructure = value;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<TypeParameterDeclarationStructure>,
    target: TypeParameterDeclarationImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    const { constraintStructure } =
      source as unknown as TypeParameterDeclarationImpl;
    if (constraintStructure) {
      target.constraintStructure =
        TypeStructureClassesMap.clone(constraintStructure);
    } else if (source.constraint) {
      target.constraint = source.constraint;
    }

    const { defaultStructure } =
      source as unknown as TypeParameterDeclarationImpl;
    if (defaultStructure) {
      target.defaultStructure = TypeStructureClassesMap.clone(defaultStructure);
    } else if (source.default) {
      target.default = source.default;
    }

    target.isConst = source.isConst ?? false;
    if (source.variance) {
      target.variance = source.variance;
    }
  }

  /**
   * Create a `TypeParameterDeclarationImpl` from a `TypeParameterDeclarationStructure`.
   * @param source - The structure to clone.
   */
  public static clone(
    source: OptionalKind<TypeParameterDeclarationStructure>,
  ): TypeParameterDeclarationImpl {
    const target = new TypeParameterDeclarationImpl(source.name);
    this[COPY_FIELDS](source, target);
    return target;
  }

  /** @internal */
  public *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
    yield* super[STRUCTURE_CHILDREN]();
    if (typeof this.constraintStructure === "object")
      yield this.constraintStructure;
    if (typeof this.defaultStructure === "object") yield this.defaultStructure;
  }

  public toJSON(): StructureClassToJSON<TypeParameterDeclarationImpl> {
    const rv =
      super.toJSON() as StructureClassToJSON<TypeParameterDeclarationImpl>;
    if (this.constraint) {
      rv.constraint = StandardStructureBase[REPLACE_WRITER_WITH_STRING](
        this.constraint,
      );
    } else {
      rv.constraint = undefined;
    }

    if (this.default) {
      rv.default = StandardStructureBase[REPLACE_WRITER_WITH_STRING](
        this.default,
      );
    } else {
      rv.default = undefined;
    }

    rv.isConst = this.isConst;
    rv.kind = this.kind;
    if (this.variance) {
      rv.variance = this.variance;
    } else {
      rv.variance = undefined;
    }

    return rv;
  }
}

TypeParameterDeclarationImpl satisfies CloneableStructure<
  TypeParameterDeclarationStructure,
  TypeParameterDeclarationImpl
> &
  Class<ExtractStructure<TypeParameterDeclarationStructure["kind"]>>;
StructureClassesMap.set(
  StructureKind.TypeParameter,
  TypeParameterDeclarationImpl,
);
