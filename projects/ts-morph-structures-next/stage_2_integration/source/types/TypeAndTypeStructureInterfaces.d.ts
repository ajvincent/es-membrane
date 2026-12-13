import type {
  TypeStructureSequence
} from "../base/TypeStructureSequence.ts";

import type {
  TypeStructures,
} from "../structures/type/TypeStructures.ts";

import type {
  stringOrWriterFunction
} from "./stringOrWriterFunction.js";

export interface TypedNodeTypeStructure
{
  typeStructure: TypeStructures | undefined;
  type: stringOrWriterFunction | undefined;
}

export interface ReturnTypedNodeTypeStructure
{
  returnTypeStructure: TypeStructures | undefined;
  returnType: stringOrWriterFunction | undefined;
}

export interface TypeParameterWithTypeStructures
{
  constraintStructure: TypeStructures | undefined;
  constraint: stringOrWriterFunction | undefined;

  defaultStructure: TypeStructures | undefined;
  default: stringOrWriterFunction | undefined;
}

export interface ClassDeclarationWithImplementsTypeStructures
{
  implementsSequence: TypeStructureSequence;
  implements: stringOrWriterFunction[];
}

export interface InterfaceDeclarationWithExtendsTypeStructures
{
  extendsSequence: TypeStructureSequence;
  extends: stringOrWriterFunction[];
}
