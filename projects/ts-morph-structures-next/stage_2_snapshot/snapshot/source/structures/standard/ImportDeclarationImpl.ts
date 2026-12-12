//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
} from "../../base/symbolKeys.js";
import {
  type StructureFields,
  StructureMixin,
} from "../../decorators/standard/StructureMixin.js";
import type {
  ImportAttributeImpl,
  ImportDeclarationStructureClassIfc,
  ImportSpecifierImpl,
  stringOrWriterFunction,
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
  type ImportAttributeStructure,
  type ImportDeclarationStructure,
  type ImportSpecifierStructure,
  type OptionalKind,
  StructureKind,
} from "ts-morph";
import type { Class } from "type-fest";
//#endregion preamble
const ImportDeclarationStructureBase = MultiMixinBuilder<
  [StructureFields],
  typeof StandardStructureBase
>([StructureMixin], StandardStructureBase);

export class ImportDeclarationImpl
  extends ImportDeclarationStructureBase
  implements
    ImportDeclarationStructureClassIfc,
    InnerTypeElement<ImportDeclarationImpl>
{
  readonly kind: StructureKind.ImportDeclaration =
    StructureKind.ImportDeclaration;
  attributes?: ImportAttributeImpl[];
  defaultImport?: string = undefined;
  isTypeOnly = false;
  moduleSpecifier: string;
  readonly namedImports: (ImportSpecifierImpl | stringOrWriterFunction)[] = [];
  namespaceImport?: string = undefined;

  constructor(moduleSpecifier: string) {
    super();
    this.moduleSpecifier = moduleSpecifier;
  }

  /** @internal */
  public static [COPY_FIELDS](
    source: OptionalKind<ImportDeclarationStructure>,
    target: ImportDeclarationImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    if (source.attributes) {
      target.attributes = [];
      target.attributes.push(
        ...StructureClassesMap.cloneArrayWithKind<
          ImportAttributeStructure,
          StructureKind.ImportAttribute,
          ImportAttributeImpl
        >(
          StructureKind.ImportAttribute,
          StructureClassesMap.forceArray(source.attributes),
        ),
      );
    }

    if (source.defaultImport) {
      target.defaultImport = source.defaultImport;
    }

    target.isTypeOnly = source.isTypeOnly ?? false;
    target.moduleSpecifier = source.moduleSpecifier;
    if (source.namedImports) {
      target.namedImports.push(
        ...StructureClassesMap.cloneArrayWithKind<
          ImportSpecifierStructure,
          StructureKind.ImportSpecifier,
          ImportSpecifierImpl | stringOrWriterFunction
        >(
          StructureKind.ImportSpecifier,
          StructureClassesMap.forceArray(source.namedImports),
        ),
      );
    }

    if (source.namespaceImport) {
      target.namespaceImport = source.namespaceImport;
    }
  }

  static #namedImportsTypeFilter(
    this: void,
    namedImport: ImportSpecifierImpl | stringOrWriterFunction,
    withTypes: boolean,
  ): boolean {
    if (typeof namedImport !== "object") {
      throw new Error("cannot process string or writer functions");
    }
    return namedImport.isTypeOnly === withTypes;
  }

  /**
   * Create a `ImportDeclarationImpl` from a `ImportDeclarationStructure`.
   * @param source - The structure to clone.
   * @param withTypesArg - When "typesOnly", the clone has only type imports.  When "excludeTypes", the clone has no type imports.
   */
  public static clone(
    source: OptionalKind<ImportDeclarationStructure>,
    withTypesArg?: "typesOnly" | "excludeTypes",
  ): ImportDeclarationImpl {
    const target = new ImportDeclarationImpl(source.moduleSpecifier);
    this[COPY_FIELDS](source, target);

    if (withTypesArg) {
      const typesOnly = withTypesArg === "typesOnly";
      const filteredImports = target.namedImports.filter((namedImport) =>
        this.#namedImportsTypeFilter(namedImport, typesOnly),
      ) as readonly ImportSpecifierImpl[];
      for (const namedImport of filteredImports) {
        namedImport.isTypeOnly = false;
      }
      target.namedImports.splice(
        0,
        target.namedImports.length,
        ...filteredImports,
      );
      target.isTypeOnly = typesOnly;
      if (typesOnly) delete target.defaultImport;
    }

    return target;
  }

  /** @internal */
  public [GET_OUTER_TYPE](): this {
    return this;
  }

  public toJSON(): StructureClassToJSON<ImportDeclarationImpl> {
    const rv = super.toJSON() as StructureClassToJSON<ImportDeclarationImpl>;
    if (this.attributes) {
      rv.attributes = this.attributes;
    } else {
      rv.attributes = undefined;
    }

    if (this.defaultImport) {
      rv.defaultImport = this.defaultImport;
    } else {
      rv.defaultImport = undefined;
    }

    rv.isTypeOnly = this.isTypeOnly;
    rv.kind = this.kind;
    rv.moduleSpecifier = this.moduleSpecifier;
    rv.namedImports = this.namedImports.map((value) => {
      if (typeof value === "object") {
        return value;
      }
      return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
    });
    if (this.namespaceImport) {
      rv.namespaceImport = this.namespaceImport;
    } else {
      rv.namespaceImport = undefined;
    }

    return rv;
  }
}

ImportDeclarationImpl satisfies CloneableStructure<
  ImportDeclarationStructure,
  ImportDeclarationImpl
> &
  Class<ExtractStructure<ImportDeclarationStructure["kind"]>>;
StructureClassesMap.set(StructureKind.ImportDeclaration, ImportDeclarationImpl);
