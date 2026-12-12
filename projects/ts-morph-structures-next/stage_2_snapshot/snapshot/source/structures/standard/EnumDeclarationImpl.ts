//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import { COPY_FIELDS } from "../../base/symbolKeys.js";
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
import type {
  EnumDeclarationStructureClassIfc,
  EnumMemberImpl,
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
  type EnumDeclarationStructure,
  type EnumMemberStructure,
  type OptionalKind,
  StructureKind,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const EnumDeclarationStructureBase = MultiMixinBuilder<
  [
    ExportableNodeStructureFields,
    AmbientableNodeStructureFields,
    NamedNodeStructureFields,
    JSDocableNodeStructureFields,
    StructureFields,
  ],
  typeof StandardStructureBase
>(
  [
    ExportableNodeStructureMixin,
    AmbientableNodeStructureMixin,
    NamedNodeStructureMixin,
    JSDocableNodeStructureMixin,
    StructureMixin,
  ],
  StandardStructureBase,
);

export class EnumDeclarationImpl
  extends EnumDeclarationStructureBase
  implements
    EnumDeclarationStructureClassIfc,
    InnerTypeElement<EnumDeclarationImpl>
{
  readonly kind: StructureKind.Enum = StructureKind.Enum;
  isConst = false;
  readonly members: EnumMemberImpl[] = [];

  constructor(name: string) {
    super();
    this.name = name;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<EnumDeclarationStructure>,
    target: EnumDeclarationImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    target.isConst = source.isConst ?? false;
    if (source.members) {
      target.members.push(
        ...StructureClassesMap.cloneArrayWithKind<
          EnumMemberStructure,
          StructureKind.EnumMember,
          EnumMemberImpl
        >(
          StructureKind.EnumMember,
          StructureClassesMap.forceArray(source.members),
        ),
      );
    }
  }

  /**
   * Create a `EnumDeclarationImpl` from a `EnumDeclarationStructure`.
   * @param source - The structure to clone.
   */
  public static clone(
    source: OptionalKind<EnumDeclarationStructure>,
  ): EnumDeclarationImpl {
    const target = new EnumDeclarationImpl(source.name);
    this[COPY_FIELDS](source, target);
    return target;
  }

  /** @internal */
  public [GET_OUTER_TYPE](): this {
    return this;
  }

  public toJSON(): StructureClassToJSON<EnumDeclarationImpl> {
    const rv = super.toJSON() as StructureClassToJSON<EnumDeclarationImpl>;
    rv.isConst = this.isConst;
    rv.kind = this.kind;
    rv.members = this.members;
    return rv;
  }
}

EnumDeclarationImpl satisfies CloneableStructure<
  EnumDeclarationStructure,
  EnumDeclarationImpl
> &
  Class<ExtractStructure<EnumDeclarationStructure["kind"]>>;
StructureClassesMap.set(StructureKind.Enum, EnumDeclarationImpl);
