//#region preamble
import type {
  TypedNodeStructure,
} from "ts-morph";

import {
  DEREGISTER_WRITER
} from "../structures/WriterStructuresBase.js";

import {
  LiteralTypeStructureImpl
} from "../structures/type/LiteralTypeStructureImpl.js";

import type {
  TypeStructures
} from "../structures/type/TypeStructures.js";

import TypeStructuresBase from "../structures/type/TypeStructuresBase.js";

import {
  WriterTypeStructureImpl
} from "../structures/type/WriterTypeStructureImpl.js";

import type {
  TypedNodeTypeStructure,
} from "../types/TypeAndTypeStructureInterfaces.js";

import type {
  stringOrWriterFunction,
} from "../types/stringOrWriterFunction.js";

import {
  TypeStructureClassesMap
} from "./TypeStructureClassesMap.js";

import {
  TypeStructureKind
} from "./TypeStructureKind.js";

// #endregion preamble

/**
 * This provides an API for converting between a type (`WriterFunction`) and a `TypeStructure`.
 *
 * For any class providing a type (return type, constraint, extends, etc.), you can have an instance of
 * `TypeAccessors` as a private class field, and provide getters and setters for type and typeStructure
 * referring to the private TypeAccessors.
 *
 * See `../decorators/TypedNode.ts` for an example.
 */
export class TypeAccessors
implements TypedNodeStructure, TypedNodeTypeStructure
{
  static buildTypeAccessors(
    this: void,
    thisObj: object,
    fieldName: PropertyKey,
    defaultValue?: stringOrWriterFunction
  ): TypeAccessors
  {
    const accessors = new TypeAccessors;
    Reflect.defineProperty(thisObj, fieldName, {
      configurable: false,
      enumerable: true,

      get: function(): stringOrWriterFunction | undefined {
        return accessors.type;
      },

      set: function(value: stringOrWriterFunction | undefined): void {
        accessors.type = value ?? defaultValue;
      }
    });

    return accessors;
  }

  typeStructure: TypeStructures | undefined = undefined;

  get type(): stringOrWriterFunction | undefined
  {
    if (typeof this.typeStructure === "undefined")
      return undefined;

    if (this.typeStructure.kind === TypeStructureKind.Literal) {
      return this.typeStructure.stringValue;
    }

    return this.typeStructure.writerFunction;
  }

  set type(
    value: stringOrWriterFunction | undefined
  )
  {
    if (typeof value === "undefined") {
      this.typeStructure = undefined;
      return;
    }

    if (typeof value === "string") {
      this.typeStructure = LiteralTypeStructureImpl.get(value);
      return;
    }

    const knownTypeStructure = TypeStructuresBase.getWriterStructureForCallback(value);
    if (knownTypeStructure instanceof TypeStructuresBase) {
      this.typeStructure = knownTypeStructure as TypeStructures;
      return;
    }

    this.typeStructure = new WriterTypeStructureImpl(value);
    this.typeStructure[DEREGISTER_WRITER]();
  }

  /**
   * Create a clone of an existing type, if it belongs to a type structure.
   *
   * If the underlying type structure exists, this will register the clone's type structure
   * for later retrieval.
   * @param type - the type to clone.
   * @returns the cloned type, or the original type if the type is not cloneable.
   */
  static cloneType(
    type: stringOrWriterFunction | undefined
  ): stringOrWriterFunction | undefined
  {
    if (typeof type !== "function")
      return type;

    const typeStructure = TypeStructuresBase.getWriterStructureForCallback(type);
    if (typeStructure instanceof TypeStructuresBase) {
      if (typeStructure.kind === TypeStructureKind.Literal)
        return (typeStructure as LiteralTypeStructureImpl).stringValue;

      const value = TypeStructureClassesMap.clone(typeStructure as TypeStructures);
      return value.writerFunction;
    }

    return type;
  }
}
