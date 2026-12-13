// #region preamble
import type {
  Node,
} from "ts-morph";

import type {
  AugmentedStructures,
} from "../types/AugmentedStructures.js";

import type {
  StructureImpls,
} from "../types/StructureImplUnions.js";

import {
  AugmentedStructureAndNodeData,
} from "./StructureToNodeData/Augmented.js";

import type {
  NodeWithStructures,
} from "./types/conversions.js";
// #endregion preamble

interface MapAndRootStructure {
  readonly map: ReadonlyMap<AugmentedStructures, Node>;
  readonly rootStructure: StructureImpls;
}

/**
 * Get structures for a node and its descendants.
 * @param nodeWithStructures - The node.
 * @returns a map of structures to their original nodes.
 * @internal
 */
export function structureImplToNodeMap(
  nodeWithStructures: NodeWithStructures,
): MapAndRootStructure
{
  const data = new AugmentedStructureAndNodeData(nodeWithStructures);
  const rootStructure = data.fill();
  return {
    map: data.augmentedStructureToNodeMap,
    rootStructure
  };
}
