//#region preamble
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import { COPY_FIELDS } from "../../base/symbolKeys.js";
import type {
  TypeParameterDeclarationImpl,
  TypeParameteredNodeStructureClassIfc,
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
  StructureKind,
  type Structures,
  type TypeParameterDeclarationStructure,
  type TypeParameteredNodeStructure,
} from "ts-morph";
//#endregion preamble
declare const TypeParameteredNodeStructureKey: unique symbol;
export type TypeParameteredNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof TypeParameteredNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: TypeParameteredNodeStructureClassIfc;
    symbolKey: typeof TypeParameteredNodeStructureKey;
  }
>;

export function TypeParameteredNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  TypeParameteredNodeStructureFields["staticFields"],
  TypeParameteredNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class TypeParameteredNodeStructureMixin extends baseClass {
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[] = [];

    /** @internal */
    public static [COPY_FIELDS](
      source: TypeParameteredNodeStructure & Structures,
      target: TypeParameteredNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      if (source.typeParameters) {
        target.typeParameters.push(
          ...StructureClassesMap.cloneArrayWithKind<
            TypeParameterDeclarationStructure,
            StructureKind.TypeParameter,
            TypeParameterDeclarationImpl | string
          >(
            StructureKind.TypeParameter,
            StructureClassesMap.forceArray(source.typeParameters),
          ),
        );
      }
    }

    public toJSON(): StructureClassToJSON<TypeParameteredNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<TypeParameteredNodeStructureMixin>;
      rv.typeParameters = this.typeParameters;
      return rv;
    }
  }

  return TypeParameteredNodeStructureMixin;
}

TypeParameteredNodeStructureMixin satisfies SubclassDecorator<
  TypeParameteredNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
