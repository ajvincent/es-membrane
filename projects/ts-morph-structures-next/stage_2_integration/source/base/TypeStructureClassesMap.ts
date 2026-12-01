import type {
  Class,
} from "type-fest";

import type {
  TypeStructures,
} from "../structures/type/TypeStructures.js";

import type {
  CloneableTypeStructure
} from "../types/CloneableStructure.js";

import type {
  KindedTypeStructure,
  TypeStructureKind
} from "./TypeStructureKind.js";

class TypeStructureClassesMapClass extends Map<
  TypeStructureKind,
  CloneableTypeStructure<TypeStructures> & Class<KindedTypeStructure<TypeStructureKind>>
>
{
  clone(
    structure: TypeStructures
  ): TypeStructures
  {
    return this.get(structure.kind)!.clone(structure);
  }

  cloneArray(
    structures: (TypeStructures)[]
  ): (TypeStructures)[]
  {
    return structures.map(structure => this.clone(structure));
  }
}

const TypeStructureClassesMap = new TypeStructureClassesMapClass;
export { TypeStructureClassesMap };
