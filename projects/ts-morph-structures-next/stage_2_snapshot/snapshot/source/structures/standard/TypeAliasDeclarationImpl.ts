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
  type AmbientableNodeStructureFields,
  AmbientableNodeStructureMixin,
} from "../../decorators/standard/AmbientableNodeStructureMixin.js";
import {
  type ExportableNodeStructureFields,
  ExportableNodeStructureMixin,
} from "../../decorators/standard/ExportableNodeStructureMixin.js";
import {
  type JSDocableNodeStructureFields,
  JSDocableNodeStructureMixin,
} from "../../decorators/standard/JSDocableNodeStructureMixin.js";
import {
  type NamedNodeStructureFields,
  NamedNodeStructureMixin,
} from "../../decorators/standard/NamedNodeStructureMixin.js";
import {
  type StructureFields,
  StructureMixin,
} from "../../decorators/standard/StructureMixin.js";
import {
  type TypeParameteredNodeStructureFields,
  TypeParameteredNodeStructureMixin,
} from "../../decorators/standard/TypeParameteredNodeStructureMixin.js";
import type {
  AugmentedStructures,
  stringOrWriterFunction,
  TypeAliasDeclarationStructureClassIfc,
  TypeStructures,
} from "../../exports.js";
import {
  type CloneableStructure,
  type ExtractStructure,
  GET_OUTER_TYPE,
  type InnerTypeElement,
  type StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "./StandardStructureBase.js";
import MultiMixinBuilder from "mixin-decorators";
import {
  type OptionalKind,
  StructureKind,
  type TypeAliasDeclarationStructure,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const TypeAliasDeclarationStructureBase = MultiMixinBuilder<
  [
    ExportableNodeStructureFields,
    AmbientableNodeStructureFields,
    TypeParameteredNodeStructureFields,
    NamedNodeStructureFields,
    JSDocableNodeStructureFields,
    StructureFields,
  ],
  typeof StandardStructureBase
>(
  [
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    TypeParameteredNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
  ],
  StandardStructureBase,
);

export class TypeAliasDeclarationImpl
  extends TypeAliasDeclarationStructureBase
  implements
    TypeAliasDeclarationStructureClassIfc,
    InnerTypeElement<TypeAliasDeclarationImpl>
{
  readonly kind: StructureKind.TypeAlias = StructureKind.TypeAlias;
  readonly #typeAccessors: TypeAccessors;
  // overridden in constructor
  type: stringOrWriterFunction = "";

  constructor(name: string, type: stringOrWriterFunction | TypeStructures) {
    super();
    // type is getting lost in ts-morph clone operations
    this.#typeAccessors = TypeAccessors.buildTypeAccessors(this, "type", "");
    this.name = name;
    if (typeof type === "object") {
      this.typeStructure = type;
    } else {
      this.type = type;
    }
  }

  get typeStructure(): TypeStructures {
    return this.#typeAccessors.typeStructure!;
  }

  set typeStructure(value: TypeStructures) {
    this.#typeAccessors.typeStructure = value;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<TypeAliasDeclarationStructure>,
    target: TypeAliasDeclarationImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    const { typeStructure } = source as unknown as TypeAliasDeclarationImpl;
    if (typeStructure) {
      target.typeStructure = TypeStructureClassesMap.clone(typeStructure);
    } else target.type = source.type;
  }

  /**
   * Create a `TypeAliasDeclarationImpl` from a `TypeAliasDeclarationStructure`.
   * @param source - The structure to clone.
   */
  public static clone(
    source: OptionalKind<TypeAliasDeclarationStructure>,
  ): TypeAliasDeclarationImpl {
    const target = new TypeAliasDeclarationImpl(source.name, source.type);
    this[COPY_FIELDS](source, target);
    return target;
  }

  /** @internal */
  public [GET_OUTER_TYPE](): this {
    return this;
  }

  /** @internal */
  public *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
    yield* super[STRUCTURE_CHILDREN]();
    if (typeof this.typeStructure === "object") yield this.typeStructure;
  }

  public toJSON(): StructureClassToJSON<TypeAliasDeclarationImpl> {
    const rv = super.toJSON() as StructureClassToJSON<TypeAliasDeclarationImpl>;
    rv.kind = this.kind;
    rv.type = StandardStructureBase[REPLACE_WRITER_WITH_STRING](this.type);
    return rv;
  }
}

TypeAliasDeclarationImpl satisfies CloneableStructure<
  TypeAliasDeclarationStructure,
  TypeAliasDeclarationImpl
> &
  Class<ExtractStructure<TypeAliasDeclarationStructure["kind"]>>;
StructureClassesMap.set(StructureKind.TypeAlias, TypeAliasDeclarationImpl);
