// #region preamble
import assert from "node:assert/strict";

import { Node, StructureKind } from "ts-morph";

import type {
  ClassDeclaration,
  IndexSignatureDeclaration,
  ReturnTypedNode,
  TypeNode,
  TypeParameterDeclaration,
  TypedNode,
} from "ts-morph";

import type { TypeStructureSequence } from "../base/TypeStructureSequence.js";

import type { ClassDeclarationImpl } from "../structures/standard/ClassDeclarationImpl.js";

import type { InterfaceDeclarationImpl } from "../structures/standard/InterfaceDeclarationImpl.js";

import type {
  TypeStructures,
  TypeStructuresOrNull,
} from "../structures/type/TypeStructures.js";

import type { AugmentedStructures } from "../types/AugmentedStructures.js";

import type { StructureImpls } from "../types/StructureImplUnions.js";

import type {
  ConversionFailureMessage,
  SubstructureResolver,
  TypeNodeToTypeStructure,
  NodeToStructureConsole,
} from "./types/conversions.js";
// #endregion preamble

type TypeStructureKey<Key extends string> = {
  [key in Key]: TypeStructures | undefined | TypeStructureSequence;
};

/**
 * Build type structures for structures with types.
 * @param structureMap - the map of structures to original nodes.
 * @param userConsole - a callback for conversion failures.
 * @param subStructureResolver - when we discover a node with its own structures to investigate.
 * @param converter - a callback to convert a type node to a type structure.
 * @returns the messages and nodes where conversion fails.
 *
 * This is really a routing mechanism.  For each node, it determines which type
 * nodes we need to create type structures for, then passes them off to the
 * converter to generate the type structure.  Finally, it assigns the resulting
 * type structure to the appropriate structure field.
 */
export default function buildTypesForStructures(
  structureMap: ReadonlyMap<AugmentedStructures, Node>,
  userConsole: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): ConversionFailureMessage[] {
  const failures: ConversionFailureMessage[] = [];

  function consoleTrap(message: string, failingNode: Node): void {
    userConsole(message, failingNode);
    failures.push({ message, failingNode });
  }
  consoleTrap satisfies NodeToStructureConsole;

  for (const [structure, node] of structureMap) {
    switch (structure.kind) {
      case StructureKind.Parameter:
      case StructureKind.Property:
      case StructureKind.PropertySignature:
      case StructureKind.TypeAlias:
      case StructureKind.VariableDeclaration: {
        assert(Node.isTyped(node), "we should have a typed node");
        convertTypeField(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        break;
      }

      case StructureKind.IndexSignature: {
        assert(
          Node.isIndexSignatureDeclaration(node),
          "we should have an index signature node",
        );
        convertKeyTypeField(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        // fall through to returnTypeStructure builder
      }

      case StructureKind.CallSignature:
      case StructureKind.Constructor:
      case StructureKind.ConstructorOverload:
      case StructureKind.ConstructSignature:
      case StructureKind.Function:
      case StructureKind.FunctionOverload:
      case StructureKind.GetAccessor:
      case StructureKind.Method:
      case StructureKind.MethodOverload:
      case StructureKind.MethodSignature:
      case StructureKind.SetAccessor: {
        assert(Node.isReturnTyped(node), "we should have a return-typed node");
        convertReturnTypeField(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        break;
      }

      case StructureKind.TypeParameter: {
        assert(
          Node.isTypeParameterDeclaration(node),
          "we should have a type parameter declaration",
        );
        convertConstraintField(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        convertDefaultField(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        break;
      }

      case StructureKind.Class: {
        assert(
          Node.isClassDeclaration(node),
          "we should have a class declaration",
        );
        convertExtendsFieldForClass(
          structure,
          node,
          consoleTrap,
          subStructureResolver,
          converter,
        );
        structure.implementsSequence.length = 0;
        const implementsTypeNodes: TypeNode[] = node.getImplements();
        implementsTypeNodes.forEach((implementsTypeNode) => {
          convertImplementsTypeNodeForClass(
            structure,
            implementsTypeNode,
            consoleTrap,
            subStructureResolver,
            converter,
          );
        });
        break;
      }

      case StructureKind.Interface: {
        assert(
          Node.isInterfaceDeclaration(node),
          "we should have an interface declaration",
        );
        structure.extendsSequence.length = 0;
        const extendsTypeNodes: TypeNode[] = node.getExtends();
        extendsTypeNodes.forEach((extendsTypeNode) => {
          convertExtendsTypeNodeForInterface(
            structure,
            extendsTypeNode,
            consoleTrap,
            subStructureResolver,
            converter,
          );
        });
        break;
      }
    }
  }

  return failures;
}

function convertTypeField(
  structure: Extract<StructureImpls, TypeStructureKey<"typeStructure">>,
  node: TypedNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getTypeNode(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.typeStructure = typeStructure),
  );
}

function convertKeyTypeField(
  structure: Extract<StructureImpls, TypeStructureKey<"keyTypeStructure">>,
  node: IndexSignatureDeclaration,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getKeyTypeNode(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.keyTypeStructure = typeStructure),
  );
}

function convertReturnTypeField(
  structure: Extract<StructureImpls, TypeStructureKey<"returnTypeStructure">>,
  node: ReturnTypedNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getReturnTypeNode(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.returnTypeStructure = typeStructure),
  );
}

function convertConstraintField(
  structure: Extract<StructureImpls, TypeStructureKey<"constraintStructure">>,
  node: TypeParameterDeclaration,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getConstraint(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.constraintStructure = typeStructure),
  );
}

function convertDefaultField(
  structure: Extract<StructureImpls, TypeStructureKey<"defaultStructure">>,
  node: TypeParameterDeclaration,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getDefault(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.defaultStructure = typeStructure),
  );
}

function convertExtendsFieldForClass(
  structure: Extract<StructureImpls, TypeStructureKey<"extendsStructure">>,
  node: ClassDeclaration,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    node.getExtends(),
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => (structure.extendsStructure = typeStructure),
  );
}

function convertImplementsTypeNodeForClass(
  structure: ClassDeclarationImpl,
  typeNode: TypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    typeNode,
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => structure.implementsSequence.push(typeStructure),
  );
}

function convertExtendsTypeNodeForInterface(
  structure: InterfaceDeclarationImpl,
  typeNode: TypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
): void {
  runConversion(
    typeNode,
    consoleTrap,
    subStructureResolver,
    converter,
    (typeStructure) => structure.extendsSequence.push(typeStructure),
  );
}

/**
 * Attempt to convert one type node to a type structure.
 * @param typeNode - the type node.  May be undefined, in which case this is a no-op.
 * @param consoleTrap - a callback for conversion failures.
 * @param subStructureResolver - when we discover a node with its own structures to investigate.
 * @param converter - a callback to convert a type node to a type structure.
 * @param callback - internal callback to use the returned type structure.
 * @returns
 *
 * @internal
 */
function runConversion(
  typeNode: TypeNode | undefined,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
  converter: TypeNodeToTypeStructure,
  callback: (typeStructure: TypeStructures) => void,
): void {
  if (!typeNode) return;
  const typeStructure: TypeStructuresOrNull = converter(
    typeNode,
    consoleTrap,
    subStructureResolver,
  );
  if (typeStructure) callback(typeStructure);
}
